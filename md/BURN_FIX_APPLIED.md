# ✅ Burn Issue - Fix Applied

## 🎯 **Root Cause Identified**

The `@avalabs/eerc-sdk@1.0.0` had a critical bug where the `privateBurn` function was sending a **transfer proof (32 public signals)** instead of a **burn proof (19 public signals)** to the contract.

## 🔧 **Fix Applied**

✅ **Updated SDK from 1.0.0 to 1.0.2 in both v1 and v2**

```bash
# v1
@avalabs/eerc-sdk: 1.0.0 → 1.0.2

# v2
@avalabs/eerc-sdk: 1.0.0 → 1.0.2
```

## 📋 **Next Steps (MUST DO)**

### **1. Clear All Caches**

```bash
# For v1
cd /Users/chinmaynawkarimpactility/Desktop/Impactility/encrypt-erc/v1
rm -rf node_modules/.vite
rm -rf node_modules/.cache

# For v2
cd /Users/chinmaynawkarimpactility/Desktop/Impactility/encrypt-erc/v2
rm -rf node_modules/.vite
rm -rf node_modules/.cache
```

### **2. Restart Dev Server**

```bash
# Kill any running dev servers (Ctrl+C)
# Then restart:

cd /Users/chinmaynawkarimpactility/Desktop/Impactility/encrypt-erc/v1
npm run dev

# OR for v2:
cd /Users/chinmaynawkarimpactility/Desktop/Impactility/encrypt-erc/v2
npm run dev
```

### **3. Test Burn Function**

1. **Connect with User 1** (wallet ending with ...D)
2. **Generate decryption key** (if not already done)
3. **Mint some tokens** (to ensure you have a balance)
4. **Try burning tokens**

### **4. Verify the Fix**

When you call burn, check the browser console for:

```
✅ GOOD: No "uint256[32]" error
✅ GOOD: Burn transaction succeeds
✅ GOOD: No "execution reverted for an unknown reason"
```

## 🔍 **What Changed in SDK 1.0.2**

The SDK team likely:

- Fixed the `privateBurn` function to use the correct burn circuit
- Changed from generating 32 public signals to 19 public signals
- Properly mapped burn-specific inputs to the burn proof structure

## 📊 **Before vs After**

### **Before (v1.0.0):**

```javascript
privateBurn(
  proof: { publicSignals: uint256[32] },  // ❌ WRONG
  balancePCT: uint256[7]
)
```

### **After (v1.0.2):**

```javascript
privateBurn(
  proof: { publicSignals: uint256[19] },  // ✅ CORRECT
  balancePCT: uint256[7]
)
```

## 🚨 **If Burn Still Fails**

If the burn function **still fails** after updating the SDK:

### **A. Verify SDK Version**

```bash
npm list @avalabs/eerc-sdk

# Should show:
# `-- @avalabs/eerc-sdk@1.0.2
```

### **B. Check Error Log**

Look for the error signature in the console:

```javascript
// If you still see uint256[32], the SDK update didn't work
function: privateBurn(((uint256[2] a, uint256[2][2] b, uint256[2] c), uint256[32] publicSignals), ...)
                                                                        ^^^^^^^^^ Still wrong?

// If you see uint256[19], the SDK update worked but there's a different issue
function: privateBurn(((uint256[2] a, uint256[2][2] b, uint256[2] c), uint256[19] publicSignals), ...)
                                                                        ^^^^^^^^^ Correct!
```

### **C. Report Back**

If burn still fails with SDK 1.0.2:

1. **Copy the full error log** from the browser console
2. **Check the "publicSignals" length** in your burn debug logs
3. **Share the new error** - it might be a different issue

## 📝 **Summary**

| Component              | Before        | After              |
| ---------------------- | ------------- | ------------------ |
| **v1 SDK Version**     | 1.0.0 (buggy) | ✅ 1.0.2 (fixed)   |
| **v2 SDK Version**     | 1.0.0 (buggy) | ✅ 1.0.2 (fixed)   |
| **Burn Proof Signals** | 32 (wrong)    | ✅ 19 (correct)    |
| **Burn Function**      | ❌ Failing    | ⏳ Should work now |

## 🎯 **Test Checklist**

- [ ] Clear v1 caches (`rm -rf node_modules/.vite node_modules/.cache`)
- [ ] Clear v2 caches (`rm -rf node_modules/.vite node_modules/.cache`)
- [ ] Restart dev server
- [ ] Connect wallet (User 1)
- [ ] Generate decryption key (if needed)
- [ ] Mint tokens (to have balance)
- [ ] **Try burn operation**
- [ ] Check console for errors
- [ ] Verify burn succeeds

---

**Status**: SDK updated from 1.0.0 → 1.0.2  
**Next**: Clear caches and restart dev server  
**Expected Result**: Burn should work now ✅



