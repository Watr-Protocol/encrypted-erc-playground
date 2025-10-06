// Re-export all stores and their types
export { useAppStore, type Theme, type Notification } from './appStore';
export { 
  useWalletStore, 
  type WalletAccount, 
  type Transaction 
} from './walletStore';
export { 
  useCryptoStore, 
  type CryptoKey, 
  type ComputationResult, 
  type ECCPoint 
} from './cryptoStore';

// Import stores for utilities
import { useAppStore } from './appStore';
import { useWalletStore } from './walletStore';
import { useCryptoStore } from './cryptoStore';

// Store utilities and helpers
export const resetAllStores = () => {
  useAppStore.getState().clearNotifications();
  useAppStore.getState().clearError();
  useWalletStore.getState().clearTransactions();
  useCryptoStore.getState().clearHistory();
};