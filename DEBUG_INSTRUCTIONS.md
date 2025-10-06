# Debug Instructions for Multi-User Issue

## Overview

The v2 EERC page has been enhanced with comprehensive logging to debug the multi-user state management issue where:

- **User 1**: Works for most operations but fails on burn
- **User 2**: Fails on deposit with mysterious error signature `0xe450d38c`

## How to Use the Debug Logs

### 1. Open Browser Developer Console

- **Chrome/Edge**: F12 or Right-click → Inspect → Console tab
- **Firefox**: F12 or Right-click → Inspect Element → Console tab
- **Safari**: Develop → Show Web Inspector → Console tab

### 2. Reproduce the Issue

1. **Connect as User 1 (First Wallet)**

   - Connect wallet
   - Generate decryption key
   - Register wallet
   - Set auditor key (converter mode)
   - Try deposit/mint operations (should work)
   - Try burn operation (should fail)

2. **Switch to User 2 (Second Wallet)**
   - Disconnect first wallet
   - Connect second wallet
   - Generate decryption key
   - Register wallet
   - Try deposit operation (should fail with 0xe450d38c)

### 3. Debug Log Categories

#### 🔄 Wallet Changes

```
🔄 === WALLET CHANGED ===
💳 New Address: 0x...
🔗 Connected: true
📋 Mode: converter
📅 Timestamp: 2024-01-01T...
========================
```

#### 📊 EERC State Updates

```
📊 === EERC STATE UPDATE ===
💳 Address: 0x...
👤 Owner: 0x...
✅ Is Registered: true/false
🔑 Decryption Key Set: true/false
👤 Auditor Key Set: true/false
📋 Contract: 0x...
==========================
```

#### 🚨 Error Analysis (Most Important)

```
🚨 === DETAILED ERROR ANALYSIS ===
❌ Full Error Object: {...}
📝 Error Message: "execution reverted"
📊 Error Data: "0xe450d38c"
🎯 Extracted Signature: 0xe450d38c
🔍 Custom error signature detected: 0xe450d38c
```

### 4. Key Things to Look For

#### A. Error Signature Analysis

- Look for `🎯 Extracted Signature:` logs
- If you see `0xe450d38c`, this is the mystery error
- If you see `0x08c379a0`, this is a standard `Error(string)`

#### B. State Transitions

- Compare EERC state between User 1 and User 2
- Pay attention to `👤 Auditor Key Set` status
- Check if registration status differs

#### C. Auditor Key Behavior

- Watch for auditor key operations in converter mode
- Look for any changes in auditor state after User 1's operations

### 5. Expected Findings

Based on backend analysis, you should see:

1. **User 1 Success Pattern**: All operations work except burn
2. **User 2 Failure Pattern**: Deposit fails with `0xe450d38c`
3. **Auditor State Issues**: Auditor key validation might be failing
4. **Balance History Problems**: Nonce/transaction index corruption

### 6. Report Format

When reporting findings, include:

```
## User 1 Operations
- Registration: ✅/❌
- Auditor Key: ✅/❌
- Deposit/Mint: ✅/❌
- Burn: ✅/❌
- Error Signatures: [list any found]

## User 2 Operations
- Registration: ✅/❌
- Deposit: ✅/❌
- Error Signatures: [list any found]

## State Differences
- Auditor key status between users
- Any state corruption observed
```

## Quick Test Commands

In browser console, you can also run:

```javascript
// Check current EERC state
console.log("Current address:", window.ethereum?.selectedAddress);

// Monitor wallet changes
window.ethereum?.on("accountsChanged", (accounts) => {
  console.log("🔄 Wallet switched to:", accounts[0]);
});
```

## Next Steps

Once you have the debug logs:

1. **Identify the Real Error**: Decode the actual error signature
2. **Compare States**: Look for differences between User 1 and User 2
3. **Focus on Auditor Logic**: Check if auditor validation is the culprit
4. **Test Contract Directly**: Use the findings to create targeted contract tests

The enhanced logging will help you pinpoint exactly where the state management breaks down between users.

