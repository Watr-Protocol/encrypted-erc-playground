import { CONTRACTS } from "./contracts";

// Copper Token (Test ERC20) configuration
// Address is sourced from the shared CONTRACTS config.
export const COPPER_TOKEN_ADDRESS = CONTRACTS.ERC20;

// Copper Token uses 18 decimals (standard ERC-20).
// If this ever changes on-chain, update this constant accordingly.
export const COPPER_TOKEN_DECIMALS = 18;

// Minimal ABI needed for the frontend faucet + basic balance reads.
export const COPPER_TOKEN_ABI = [
  // mintLimited(address to, uint256 amount)
  {
    inputs: [
      { internalType: "address", name: "to", type: "address" },
      { internalType: "uint256", name: "amount", type: "uint256" },
    ],
    name: "mintLimited",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  // decimals()
  {
    inputs: [],
    name: "decimals",
    outputs: [{ internalType: "uint8", name: "", type: "uint8" }],
    stateMutability: "view",
    type: "function",
  },
  // balanceOf(address account)
  {
    inputs: [
      { internalType: "address", name: "account", type: "address" },
    ],
    name: "balanceOf",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
] as const;

