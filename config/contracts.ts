// Contract addresses - WATR Testnet (Latest Deployment - Updated 2025-10-01)
export const CONTRACTS = {
	// 🔹 Main Contracts
	EERC_STANDALONE: "0xe61c5aAf69EEAcCC6CEf614c25d92d89fF4Ca3Ee", // Standalone eERC
	EERC_CONVERTER: "0xCabFb641B9132058486DA0fAe1773D4A6578A06D", // Converter eERC
	ERC20: "0xfe53e04F38a52bCb79283136b9A1ECBE2Aaca5a4", // Test ERC20 Token
	
	// 🔐 Shared Infrastructure (Required by eERC SDK)
	REGISTRAR: "0x64c090Ce79159c5Ffc20263571Dba955d16e9E46",
	BJJ_LIBRARY: "0x4415cc41C8798831971426A9d01e974F4F6052BD", // BabyJubJub Library
	REGISTRATION_VERIFIER: "0x7140dF08d616fC314b94FcaC26bE3653d2831DD3",
	MINT_VERIFIER: "0xd7f4C9ec467799dF80c6011dc5322600c6Be2E24",
	WITHDRAW_VERIFIER: "0x953EC20E8821982F5ce93A546cF2f1a8EE5E20Fb",
	TRANSFER_VERIFIER: "0x8D0Ce71b7cDfB8108159c0AB1e4d3e1D2890D3f1",
	BURN_VERIFIER: "0x41E99371f53Ea2E58388D9F53149D41c4d40C536",
} as const;

// Circuit configuration
export const CIRCUIT_CONFIG = {
	register: {
		wasm: "/RegistrationCircuit.wasm",
		zkey: "/RegistrationCircuit.groth16.zkey",
	},
	mint: {
		wasm: "/MintCircuit.wasm",
		zkey: "/MintCircuit.groth16.zkey",
	},
	transfer: {
		wasm: "/TransferCircuit.wasm",
		zkey: "/TransferCircuit.groth16.zkey",
	},
	withdraw: {
		wasm: "/WithdrawCircuit.wasm",
		zkey: "/WithdrawCircuit.groth16.zkey",
	},
	burn: {
		wasm: "/BurnCircuit.wasm",
		zkey: "/BurnCircuit.groth16.zkey",
	},
} as const;

// Explorer URL - WATR Testnet
export const EXPLORER_BASE_URL = "https://explorer.testnet.watr.org/address/";
export const EXPLORER_BASE_URL_TX = "https://explorer.testnet.watr.org/tx/";

// Mode types
export type EERCMode = "standalone" | "converter";
