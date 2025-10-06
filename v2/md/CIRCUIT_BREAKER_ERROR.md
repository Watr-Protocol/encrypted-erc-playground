# 🚨 Circuit Breaker Error - Registration Failure

## 🎯 **Error Analysis**

```
Error: Execution prevented because the circuit breaker is open
Contract: 0xE1a3A0C37AA8c24Ad1f8063fBdc53D985bB6C7e9 (Registrar)
Function: register
User: 0xc661715e18b81B8040fa65D264D3fA263Ba2f5D3 (User 2)
```

## 🔍 **What is a Circuit Breaker?**

A **circuit breaker** is a blockchain security mechanism that:

- **Temporarily pauses** contract operations when unusual activity is detected
- **Protects** against spam, attacks, or network congestion
- **Auto-resets** after a cooldown period (usually 1-5 minutes)

## 🚦 **Why It's Triggered**

Common triggers for circuit breakers on WATR Testnet:

1. **Rapid repeated transactions** from the same address
2. **Multiple failed transactions** in a short time window
3. **Network congestion** or gas price spikes
4. **Rate limiting** on the Registrar contract
5. **Duplicate registration attempts** (User 2 might already be registered)

## ✅ **Solutions**

### **Solution 1: Wait and Retry (RECOMMENDED)**

The circuit breaker will reset automatically after a cooldown period:

```typescript
// 1. Wait 60-120 seconds
// 2. Try registration again
// 3. If still fails, wait another 2 minutes
```

**Steps:**

1. ⏸️ **Wait 1-2 minutes** (circuit breaker cooldown)
2. 🔄 **Refresh the page** (to ensure clean state)
3. 🔌 **Reconnect wallet** (User 2)
4. 🔑 **Generate decryption key** (if needed)
5. ✅ **Try registration again**

### **Solution 2: Check if Already Registered**

The error might be because **User 2 is already registered**:

#### **Method 1: Check in UI**

Look at your registration button:

- ✅ If it says **"✓ Registered"** → User is already registered
- 🔄 If it says **"Register Wallet"** → User needs to register

#### **Method 2: Check Programmatically**

You can use the `isAddressRegistered` function from the SDK:

```typescript
// In your EERC.tsx or console
const { isAddressRegistered } = useEERC(...);

const checkRegistration = async () => {
  const result = await isAddressRegistered("0xc661715e18b81B8040fa65D264D3fA263Ba2f5D3");
  console.log("User 2 registered:", result.isRegistered);
};
```

#### **Method 3: Check on Contract Directly**

```bash
# Using cast or similar tool
cast call 0xE1a3A0C37AA8c24Ad1f8063fBdc53D985bB6C7e9 \
  "getUserPublicKey(address)(uint256,uint256)" \
  0xc661715e18b81B8040fa65D264D3fA263Ba2f5D3 \
  --rpc-url https://your-watr-rpc-url

# If returns (0, 0) → Not registered
# If returns (non-zero, non-zero) → Already registered
```

### **Solution 3: Use Different Registration Timing**

To avoid triggering the circuit breaker:

1. **Space out registrations**: Wait 2-3 minutes between User 1 and User 2 registration
2. **One wallet at a time**: Complete all operations for User 1 before switching to User 2
3. **Fresh session**: After User 1 completes, refresh the page before connecting User 2

### **Solution 4: Check Network Status**

The WATR Testnet might be experiencing issues:

1. **Check WATR status**: Visit their status page or Discord
2. **Try again later**: Network congestion might resolve in 10-30 minutes
3. **Contact support**: If persists, reach out to WATR support

## 🔧 **Enhanced Error Handling (Already Applied to v1)**

The v1 frontend now includes better error messages:

```typescript
catch (error) {
  const errorMessage = (error as any)?.message || String(error);
  if (errorMessage.includes("circuit breaker")) {
    toast.error("⏸️ Network circuit breaker active. Please wait 1-2 minutes and try again.");
  } else if (errorMessage.includes("already registered")) {
    toast.error("✓ Wallet is already registered");
  } else {
    toast.error("Registration failed - " + errorMessage.slice(0, 100));
  }
}
```

## 📋 **Troubleshooting Steps**

### **Step 1: Verify User 2 Registration Status**

```bash
# Open browser console (F12)
# Run this command:
console.log("User 2 registered:", isRegistered);
```

Expected outputs:

- `true` → User 2 is already registered (skip registration)
- `false` → User 2 needs to register (continue to Step 2)

### **Step 2: Wait for Circuit Breaker Reset**

```bash
# Wait 120 seconds
# Check time
console.log("Waited since:", new Date());
```

### **Step 3: Retry Registration**

1. Refresh page
2. Connect User 2 wallet
3. Generate decryption key (if prompted)
4. Click "Register Wallet"

### **Step 4: If Still Failing**

Check the exact error in console:

```javascript
// Look for:
1. "circuit breaker" → Wait longer (5 minutes)
2. "already registered" → User is registered, proceed to operations
3. "insufficient gas" → Add more WATR tokens
4. "nonce too low" → Reset MetaMask account
```

## 🎯 **Expected Timeline**

| Action                   | Time               |
| ------------------------ | ------------------ |
| Circuit breaker triggers | Instant            |
| Wait period              | 1-2 minutes        |
| Retry registration       | < 10 seconds       |
| Success                  | Total: 2-3 minutes |

## 🚨 **If Error Persists After 5 Minutes**

If the circuit breaker error continues after multiple retries:

### **Possible Issues:**

1. **User 2 is already registered** (check `isRegistered`)
2. **WATR Testnet is down** (check status page)
3. **Registrar contract is paused** (check with contract owner)
4. **Your wallet has issues** (reset MetaMask)

### **Actions:**

1. **Check if User 2 can perform operations without re-registering**

   - Try minting or transferring
   - If it works, User 2 is already registered!

2. **Reset MetaMask**

   ```
   Settings → Advanced → Clear activity tab data
   Settings → Advanced → Reset account
   ```

3. **Try with a different wallet**

   - Use a completely fresh wallet address
   - This will help isolate if it's wallet-specific

4. **Contact WATR Support**
   - Provide: Transaction hash, wallet address, error message
   - They can manually check the circuit breaker status

## 📝 **Summary**

| Issue                   | Cause                            | Solution                           |
| ----------------------- | -------------------------------- | ---------------------------------- |
| Circuit breaker error   | Network protection mechanism     | Wait 1-2 minutes, retry            |
| User already registered | Previous successful registration | Check `isRegistered`, skip if true |
| Network congestion      | High traffic on WATR             | Wait 10-30 minutes                 |
| Wallet nonce issue      | MetaMask state corruption        | Reset MetaMask account             |

## 🎯 **Quick Fix Checklist**

- [ ] Wait 2 minutes after seeing circuit breaker error
- [ ] Check if User 2 is already registered (`isRegistered`)
- [ ] Refresh page
- [ ] Reconnect User 2 wallet
- [ ] Try registration again
- [ ] If still fails, wait 5 more minutes
- [ ] Check WATR network status
- [ ] Try operations (mint/transfer) - might already be registered

---

**Status**: Circuit breaker triggered  
**Expected Resolution**: 1-5 minutes  
**Likely Cause**: Rapid transactions or duplicate registration attempt  
**Next Step**: Wait and retry, or check if already registered

