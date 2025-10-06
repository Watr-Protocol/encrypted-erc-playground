import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CryptoKey {
  id: string;
  name: string;
  type: 'private' | 'public' | 'symmetric';
  algorithm: 'poseidon' | 'ecc' | 'hash';
  value: string;
  createdAt: number;
  metadata?: Record<string, unknown>;
}

export interface ComputationResult {
  id: string;
  type: 'hash' | 'encrypt' | 'decrypt' | 'sign' | 'verify';
  input: string;
  output: string;
  algorithm: string;
  timestamp: number;
  duration?: number;
  metadata?: Record<string, unknown>;
}

export interface ECCPoint {
  x: string;
  y: string;
}

interface CryptoState {
  // Key management
  keys: CryptoKey[];
  addKey: (key: Omit<CryptoKey, 'id' | 'createdAt'>) => void;
  removeKey: (id: string) => void;
  updateKey: (id: string, updates: Partial<CryptoKey>) => void;
  getKey: (id: string) => CryptoKey | undefined;
  clearKeys: () => void;
  
  // Computation history
  computationHistory: ComputationResult[];
  addComputation: (computation: Omit<ComputationResult, 'id' | 'timestamp'>) => void;
  removeComputation: (id: string) => void;
  clearHistory: () => void;
  
  // Current operation state
  currentOperation: {
    type: string | null;
    isProcessing: boolean;
    progress: number;
    result: unknown;
  };
  setCurrentOperation: (operation: Partial<CryptoState['currentOperation']>) => void;
  resetCurrentOperation: () => void;
  
  // ECC specific state
  eccCurve: 'secp256k1' | 'baby-jubjub';
  setEccCurve: (curve: 'secp256k1' | 'baby-jubjub') => void;
  
  // Hash function preferences
  hashFunction: 'poseidon' | 'keccak256' | 'sha256';
  setHashFunction: (func: 'poseidon' | 'keccak256' | 'sha256') => void;
  
  // Poseidon parameters
  poseidonParams: {
    t: number; // Width
    nRoundsF: number; // Full rounds
    nRoundsP: number; // Partial rounds
  };
  setPoseidonParams: (params: CryptoState['poseidonParams']) => void;
  
  // Input/Output formats
  inputFormat: 'hex' | 'decimal' | 'binary' | 'text';
  outputFormat: 'hex' | 'decimal' | 'binary';
  setInputFormat: (format: 'hex' | 'decimal' | 'binary' | 'text') => void;
  setOutputFormat: (format: 'hex' | 'decimal' | 'binary') => void;
  
  // Favorites and bookmarks
  favoriteOperations: string[];
  addFavorite: (operationId: string) => void;
  removeFavorite: (operationId: string) => void;
}

const initialCurrentOperation = {
  type: null,
  isProcessing: false,
  progress: 0,
  result: null,
};

export const useCryptoStore = create<CryptoState>()(
  persist(
    (set, get) => ({
      // Key management
      keys: [],
      addKey: (key) => {
        const id = Math.random().toString(36).substr(2, 9);
        const newKey = {
          ...key,
          id,
          createdAt: Date.now()
        };
        set((state) => ({
          keys: [...state.keys, newKey]
        }));
      },
      removeKey: (id) => set((state) => ({
        keys: state.keys.filter(key => key.id !== id)
      })),
      updateKey: (id, updates) => set((state) => ({
        keys: state.keys.map(key => 
          key.id === id ? { ...key, ...updates } : key
        )
      })),
      getKey: (id) => get().keys.find(key => key.id === id),
      clearKeys: () => set({ keys: [] }),
      
      // Computation history
      computationHistory: [],
      addComputation: (computation) => {
        const id = Math.random().toString(36).substr(2, 9);
        const newComputation = {
          ...computation,
          id,
          timestamp: Date.now()
        };
        set((state) => ({
          computationHistory: [newComputation, ...state.computationHistory].slice(0, 100) // Keep last 100
        }));
      },
      removeComputation: (id) => set((state) => ({
        computationHistory: state.computationHistory.filter(comp => comp.id !== id)
      })),
      clearHistory: () => set({ computationHistory: [] }),
      
      // Current operation
      currentOperation: initialCurrentOperation,
      setCurrentOperation: (operation) => set((state) => ({
        currentOperation: { ...state.currentOperation, ...operation }
      })),
      resetCurrentOperation: () => set({ currentOperation: initialCurrentOperation }),
      
      // ECC settings
      eccCurve: 'baby-jubjub',
      setEccCurve: (curve) => set({ eccCurve: curve }),
      
      // Hash settings
      hashFunction: 'poseidon',
      setHashFunction: (func) => set({ hashFunction: func }),
      
      // Poseidon parameters
      poseidonParams: {
        t: 6,
        nRoundsF: 8,
        nRoundsP: 57
      },
      setPoseidonParams: (params) => set({ poseidonParams: params }),
      
      // Format settings
      inputFormat: 'hex',
      outputFormat: 'hex',
      setInputFormat: (format) => set({ inputFormat: format }),
      setOutputFormat: (format) => set({ outputFormat: format }),
      
      // Favorites
      favoriteOperations: [],
      addFavorite: (operationId) => set((state) => ({
        favoriteOperations: [...new Set([...state.favoriteOperations, operationId])]
      })),
      removeFavorite: (operationId) => set((state) => ({
        favoriteOperations: state.favoriteOperations.filter(id => id !== operationId)
      })),
    }),
    {
      name: 'crypto-store',
      partialize: (state: CryptoState) => ({
        keys: state.keys,
        computationHistory: state.computationHistory,
        eccCurve: state.eccCurve,
        hashFunction: state.hashFunction,
        poseidonParams: state.poseidonParams,
        inputFormat: state.inputFormat,
        outputFormat: state.outputFormat,
        favoriteOperations: state.favoriteOperations,
      }),
    }
  )
);