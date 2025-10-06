# 🔥 Burn Function Failure - Root Cause Analysis

## 📊 Issue Summary

**Error**: `execution reverted for an unknown reason`  
**Function**: `privateBurn`  
**Contract**: Standalone eERC (`0x5BB4B5Bd01A5FA7725c546D9b7b3CF0546211cAc`)

## 🔍 Root Cause Identified

The burn operation is failing because the **@avalabs/eerc-sdk** is generating a proof with **32 public signals** (transfer proof structure) instead of **19 public signals** (burn proof structure).

### Contract Expected Structure

```solidity
struct BurnProof {
    ProofPoints proofPoints;
    uint256[19] publicSignals;  // ✅ BURN expects 19 signals
}
```

### What Your Frontend is Sending

```javascript
"publicSignals": [
    "0x1a7e6b25...",
    "0x200d121e...",
    // ... total of 32 signals (WRONG!)
]
```

## 🎯 Proof Structure Reference

| Operation    | Public Signals Count | Proof Type        |
| ------------ | -------------------- | ----------------- |
| **Register** | Variable             | RegistrationProof |
| **Mint**     | 24                   | MintProof         |
| **Transfer** | 32                   | TransferProof     |
| **Burn**     | 19                   | BurnProof         |
| **Withdraw** | Variable             | WithdrawProof     |

## 🚨 Why This is Happening

The `@avalabs/eerc-sdk` `privateBurn()` function is internally calling the **wrong circuit** or has a bug where it's using the transfer circuit instead of the burn circuit.

### Your Current Flow

```typescript
// In EERC.tsx
const handlePrivateBurn = async (amount: bigint) => {
  // This calls the SDK's privateBurn function
  const { transactionHash } = await privateBurn(amount);
  // ❌ SDK generates TRANSFER proof (32 signals) instead of BURN proof (19 signals)
};
```

## 🔧 Possible Solutions

### Solution 1: Verify Circuit Files (DONE ✅)

Your circuit files are correctly placed:

- `/public/BurnCircuit.wasm` ✅
- `/public/BurnCircuit.groth16.zkey` ✅

Circuit configuration is correct:

```typescript
burn: {
  wasm: "/BurnCircuit.wasm",
  zkey: "/BurnCircuit.groth16.zkey",
}
```

### Solution 2: SDK Version Issue

Check if you're using an outdated or buggy version of `@avalabs/eerc-sdk`:

```bash
npm list @avalabs/eerc-sdk
```

**Recommended Action**: Update to the latest version:

```bash
npm update @avalabs/eerc-sdk
# or
npm install @avalabs/eerc-sdk@latest
```

### Solution 3: Clear Browser Cache

The SDK might be caching old circuit files:

1. Clear browser cache completely
2. Hard refresh (Cmd+Shift+R on Mac, Ctrl+Shift+R on Windows)
3. Restart the dev server

### Solution 4: Add Debug Logging

Add this to your `handlePrivateBurn` to see what's being sent:

```typescript
const handlePrivateBurn = async (amount: bigint) => {
  if (!isConnected) {
    console.log("Not connected");
    return;
  }

  console.log("🔥 === BURN DEBUG START ===");
  console.log("💰 Burn Amount:", amount.toString());
  console.log("🏦 Current Balance:", decryptedBalance?.toString());
  console.log("📋 Circuit Config:", CIRCUIT_CONFIG.burn);

  setIsTransactionPending(true);
  setTransactionType("Private Burning");

  try {
    // Log before calling SDK
    console.log("🔄 Calling SDK privateBurn...");

    const result = await privateBurn(amount);

    console.log("✅ Burn successful!");
    console.log("📝 Transaction Hash:", result.transactionHash);

    setTxHash(result.transactionHash as `0x${string}`);
    refetchBalance();
  } catch (error: any) {
    console.log("🚨 === BURN ERROR ANALYSIS ===");
    console.error("❌ Full Error:", error);
    console.log("📝 Error Message:", error?.message);
    console.log("📊 Error Data:", error?.data);

    // Try to extract the proof that was sent
    if (error?.transaction?.data) {
      console.log("🔍 Transaction Data:", error.transaction.data);
    }

    console.log("🚨 === BURN ERROR END ===");

    toast.error("Burning failed");
    setIsTransactionPending(false);
    setTransactionType("");
  }

  console.log("🏁 === BURN DEBUG END ===");
};
```

### Solution 5: Check SDK Source

The issue might be in the SDK's burn implementation. Check if the SDK is using the correct circuit:

```typescript
// Inside @avalabs/eerc-sdk node_modules
// Look for: src/EERC.ts or similar
// Find the privateBurn function and check if it's calling:
await this.burnCircuit.generateProof(...)  // ✅ CORRECT
// NOT:
await this.transferCircuit.generateProof(...)  // ❌ WRONG
```

## 🎯 Recommended Immediate Actions

1. **Update SDK**:

   ```bash
   cd /Users/chinmaynawkarimpactility/Desktop/Impactility/encrypt-erc/v1
   npm install @avalabs/eerc-sdk@latest
   ```

2. **Clear Cache**:

   - Delete `node_modules/.vite` folder
   - Clear browser cache
   - Restart dev server

3. **Add Debug Logging**: Implement the enhanced logging above

4. **Test with Fresh State**:
   - Use a fresh wallet that hasn't burned before
   - Clear localStorage
   - Try burning a small amount first

## 🔍 Additional Diagnostics

### Check SDK Configuration

Make sure the SDK is initialized correctly:

```typescript
const {
  // ...other exports
  useEncryptedBalance,
} = useEERC(
  publicClient,
  walletClient,
  CONTRACTS.EERC_STANDALONE, // ✅ Correct contract
  CIRCUIT_CONFIG // ✅ Has burn circuit config
);

const {
  privateBurn, // This should use CIRCUIT_CONFIG.burn
  // ...
} = useEncryptedBalance();
```

### Verify Contract ABI

Make sure your contract ABI includes the correct burn function signature:

```solidity
function privateBurn(
    uint256 burnAmount,
    BurnProof calldata burnProof,
    uint256[7] calldata balancePCT
) external
```

## 📋 Next Steps

1. ✅ Update SDK to latest version
2. ✅ Add comprehensive debug logging
3. ✅ Clear all caches
4. ✅ Test burn with small amount
5. ✅ Compare proof structure with contract expectations
6. ❌ If still failing, inspect SDK source code or file a bug report

## 🚨 Critical Note

**The burn failure is NOT an access control issue or auditor key issue.** It's a **proof structure mismatch** where the SDK is generating the wrong proof type for the burn operation.

The error happens because:

- Contract expects: `BurnProof` with 19 public signals
- SDK is sending: `TransferProof` with 32 public signals
- Result: Contract reverts with "execution reverted for an unknown reason"

---

**Date**: 2025-10-01  
**Status**: Under Investigation  
**Priority**: High  
**Affected Operations**: Burn (standalone mode)


