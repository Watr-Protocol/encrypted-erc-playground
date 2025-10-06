# 🔥 SDK Burn ABI Issue - Resolution Guide

## 🎯 Problem Summary

**Backend Analysis Confirmed:**

- ✅ Contract source: `BurnProof` has `uint256[19]` ✅
- ✅ Compiled ABI: expects `uint256[19]` ✅
- ✅ Burn circuit: generates 19 signals ✅
- ❌ SDK calling: function with `uint256[32]` ❌

**Root Cause:** The `@avalabs/eerc-sdk@1.0.0` has an **internal ABI mismatch** where it's using the wrong function signature for `privateBurn`.

## 🔍 What's Happening

When your frontend calls:

```typescript
const { transactionHash } = await privateBurn(amount);
```

The SDK internally tries to call:

```solidity
privateBurn(((uint256[2] a, uint256[2][2] b, uint256[2] c), uint256[32] publicSignals), uint256[7] balancePCT)
//                                                             ^^^^^^^^^ WRONG!
```

But your deployed contract expects:

```solidity
privateBurn(((uint256[2] a, uint256[2][2] b, uint256[2] c), uint256[19] publicSignals), uint256[7] balancePCT)
//                                                             ^^^^^^^^^ CORRECT!
```

## 🔧 Solutions (In Order of Preference)

### **Solution 1: Check SDK's Internal ABI**

The SDK might be bundled with an old/incorrect ABI. Check the SDK source:

```bash
# Navigate to SDK in node_modules
cd /Users/chinmaynawkarimpactility/Desktop/Impactility/encrypt-erc/v1/node_modules/@avalabs/eerc-sdk

# Check if there's an ABI file
find . -name "*.json" | grep -i abi
find . -name "*EncryptedERC*"

# Check the main source file
cat package.json | grep "main"
```

### **Solution 2: Manually Override SDK ABI (WORKAROUND)**

If the SDK allows you to provide your own ABI, use your correct compiled ABI:

```typescript
// In your EERC.tsx or config
import EncryptedERCABI from "./abis/EncryptedERC.json"; // Your correct ABI

// When initializing useEERC, if it allows ABI override:
const {
  // ...
} = useEERC(
  publicClient,
  walletClient,
  CONTRACTS.EERC_STANDALONE,
  CIRCUIT_CONFIG,
  EncryptedERCABI // Try passing your correct ABI if SDK supports it
);
```

### **Solution 3: Contact SDK Maintainers**

File an issue with Avalabs:

- **Repository**: https://github.com/ava-labs/eerc-sdk (or wherever they maintain it)
- **Issue Title**: "Burn function uses wrong ABI - expects uint256[32] instead of uint256[19]"
- **Details**: Include your error logs showing the signature mismatch

### **Solution 4: Patch the SDK Locally (TEMPORARY FIX)**

If you need an immediate fix, you can patch the SDK locally:

```bash
# 1. Find the SDK's ABI file
cd node_modules/@avalabs/eerc-sdk
grep -r "uint256\[32\]" . | grep -i burn

# 2. If found, edit the file to change [32] to [19] for BurnProof

# 3. Use patch-package to persist the change
npm install patch-package --save-dev

# 4. Create a patch
npx patch-package @avalabs/eerc-sdk

# 5. Add to package.json
"scripts": {
  "postinstall": "patch-package"
}
```

### **Solution 5: Use Direct Contract Call (BYPASS SDK)**

If the SDK is broken, call the contract directly:

```typescript
// Create a direct burn function bypassing the SDK
const burnDirectly = async (amount: bigint) => {
  // 1. Generate burn proof using circuit directly
  const burnProof = await generateBurnProofManually(amount);

  // 2. Call contract directly with correct ABI
  const tx = await walletClient.writeContract({
    address: CONTRACTS.EERC_STANDALONE,
    abi: YOUR_CORRECT_ABI,
    functionName: "privateBurn",
    args: [burnProof, balancePCT],
  });

  return tx;
};
```

## 🔍 Investigation Steps

### **Step 1: Find SDK's ABI Source**

```bash
cd /Users/chinmaynawkarimpactility/Desktop/Impactility/encrypt-erc/v1/node_modules/@avalabs/eerc-sdk

# Look for ABI files
find . -type f \( -name "*.json" -o -name "*.ts" -o -name "*.js" \) | head -20

# Check for burn function definition
grep -r "privateBurn" . --include="*.ts" --include="*.js" | head -10
```

### **Step 2: Compare SDK ABI vs Your ABI**

```bash
# Extract burn function from SDK (if found)
# Compare with your correct ABI at:
# /Users/chinmaynawkarimpactility/Desktop/Impactility/EncryptedERC/artifacts/contracts/EncryptedERC.sol/EncryptedERC.json
```

### **Step 3: Test with Correct ABI**

Create a test file that uses your correct ABI directly:

```typescript
// test-burn-direct.ts
import { parseUnits } from "viem";
import { useWalletClient, usePublicClient } from "wagmi";
import YourCorrectABI from "./path/to/EncryptedERC.json";

// Try calling burn directly with correct ABI
const testBurn = async () => {
  // ... generate proof manually
  // ... call contract with YourCorrectABI
};
```

## 📋 Quick Diagnostic Commands

Run these to gather information:

```bash
# 1. Check SDK version
npm list @avalabs/eerc-sdk

# 2. Check SDK contents
ls -la node_modules/@avalabs/eerc-sdk/

# 3. Check SDK's package.json
cat node_modules/@avalabs/eerc-sdk/package.json

# 4. Search for ABI in SDK
find node_modules/@avalabs/eerc-sdk -name "*.json" | xargs grep -l "privateBurn"

# 5. Check SDK's main entry point
cat node_modules/@avalabs/eerc-sdk/package.json | jq '.main'
```

## 🎯 Expected Next Steps

1. ✅ **Cleared caches** (done)
2. ✅ **Checked SDK version** (1.0.0)
3. ⏳ **Investigate SDK's internal ABI** (next)
4. ⏳ **Find where SDK defines burn function signature**
5. ⏳ **Apply fix or workaround**

## 🚨 Critical Note

**The mismatch is definitely in the SDK**, not your contract or frontend code. The SDK is either:

1. Using an outdated/incorrect bundled ABI
2. Has a hardcoded wrong signature for burn
3. Needs to be pointed to your correct ABI

The error message proves this:

```
function: privateBurn(((uint256[2] a, uint256[2][2] b, uint256[2] c), uint256[32] publicSignals), ...)
```

This signature is coming from the SDK's internal call, not your code.

---

**Status**: Investigating SDK internals  
**Next**: Find SDK's ABI definition  
**Priority**: High - Blocking burn functionality


