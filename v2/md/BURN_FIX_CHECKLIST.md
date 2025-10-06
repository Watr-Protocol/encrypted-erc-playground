# 🔥 Burn Issue - Quick Fix Checklist

## ✅ Immediate Actions (Do These First)

### 1. Update SDK to Latest Version

```bash
cd /Users/chinmaynawkarimpactility/Desktop/Impactility/encrypt-erc/v1
npm install @avalabs/eerc-sdk@latest
```

### 2. Clear All Caches

```bash
# Delete Vite cache
rm -rf node_modules/.vite

# Restart dev server
npm run dev
```

### 3. Clear Browser Data

- Open DevTools (F12)
- Go to Application tab
- Clear Storage:
  - ✅ Local Storage
  - ✅ Session Storage
  - ✅ Cache Storage
- Hard refresh: Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)

### 4. Test Burn with Debug Logs

1. Connect with User 1 (owner wallet ending in D)
2. Make sure you have some minted tokens
3. Try to burn a small amount (e.g., 1 token)
4. Check console for detailed logs starting with 🔥

## 📊 What to Look For in Console

### Expected Debug Output

```
🔥 === BURN DEBUG START ===
💳 User Address: 0x...
💰 Burn Amount: 1000000000000000000
🏦 Current Balance: 5000000000000000000
✅ Is Registered: true
🔑 Decryption Key Set: true
👤 Auditor Key Set: true
📋 Contract: 0x5BB4B5Bd01A5FA7725c546D9b7b3CF0546211cAc
🎯 Circuit Config: {wasm: '/BurnCircuit.wasm', zkey: '/BurnCircuit.groth16.zkey'}
🔄 Calling SDK privateBurn...
```

### If It Fails, Look For

- **⚠️ PROOF-RELATED ERROR DETECTED** - Confirms proof mismatch
- **🎯 Extracted Signature** - Shows the actual error from contract
- **📝 Error Message** - May contain "proof", "verifier", or "invalid"

## 🔍 Diagnostic Steps

### Step 1: Verify SDK Version

```bash
npm list @avalabs/eerc-sdk
```

Expected: Latest version (check npm for current version)

### Step 2: Check Circuit Files

Verify these files exist in `/v1/public/`:

- ✅ BurnCircuit.wasm
- ✅ BurnCircuit.groth16.zkey

### Step 3: Inspect Network Tab

1. Open DevTools → Network tab
2. Try burn operation
3. Find the failing transaction
4. Look at Request Payload
5. Count the `publicSignals` array length:
   - ✅ Should be **19** for burn
   - ❌ If **32**, it's using transfer circuit (BUG!)

### Step 4: Check Contract Events

1. Go to WATR Explorer
2. Look at your contract: `0x5BB4B5Bd01A5FA7725c546D9b7b3CF0546211cAc`
3. Check recent transactions
4. Look for failed burn attempts

## 🎯 Known Solutions

### Solution 1: SDK Bug (Most Likely)

If SDK is sending 32 public signals instead of 19:

- **Cause**: SDK using wrong circuit internally
- **Fix**: Update SDK or wait for bug fix
- **Workaround**: Use converter mode instead of standalone

### Solution 2: Circuit File Mismatch

If circuit files are corrupted or wrong version:

- **Cause**: Old circuit files from previous deployment
- **Fix**: Get correct circuit files for new contract
- **Check**: Verify burn verifier address matches: `0x49c1B754Fc208c426CCEa19571fCA440EF663A05`

### Solution 3: Contract Deployment Issue

If contract expects different proof structure:

- **Cause**: Contract deployed with wrong verifier
- **Fix**: Redeploy contract with correct burn verifier
- **Verify**: Check contract ABI for `privateBurn` function signature

## 📋 Report Template

If issue persists, provide this information:

```
### Burn Failure Report

**SDK Version**: [from `npm list @avalabs/eerc-sdk`]
**Browser**: [Chrome/Firefox/Safari + version]
**User Address**: [your wallet address]
**Contract**: 0x5BB4B5Bd01A5FA7725c546D9b7b3CF0546211cAc

**Console Logs**:
[Paste the full burn debug output from console]

**Network Tab**:
- Public Signals Count: [19 or 32?]
- Error Signature: [e.g., 0xe450d38c]

**What I Tried**:
- [ ] Updated SDK to latest
- [ ] Cleared all caches
- [ ] Verified circuit files exist
- [ ] Tested with fresh wallet
```

## 🚨 Critical Notes

1. **Access Control is Working**: The `OwnableUnauthorizedAccount` error was for mint, not burn. Burn has a different issue.

2. **Proof Mismatch**: If you see 32 public signals being sent, it's definitely a proof structure bug.

3. **SDK Dependency**: Since you're using `@avalabs/eerc-sdk`, you're dependent on their implementation. The bug is likely in the SDK, not your code.

4. **Workaround**: If burn continues to fail, you can:
   - Use converter mode (deposit/withdraw works)
   - Transfer to a burn address manually
   - Wait for SDK update

## ✅ Success Indicators

You'll know burn is working when:

1. ✅ Console shows: "✅ Burn successful!"
2. ✅ Transaction appears on WATR Explorer
3. ✅ Your balance decreases correctly
4. ✅ No revert errors in console

---

**Last Updated**: 2025-10-01  
**Status**: Testing with enhanced debug logs  
**Next Review**: After trying SDK update + cache clear


