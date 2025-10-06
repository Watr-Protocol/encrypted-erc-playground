// Contract addresses - WATR Testnet (Latest Deployment - Updated 2025-10-01)
export const CONTRACTS = {
	EERC_STANDALONE: "0x5BB4B5Bd01A5FA7725c546D9b7b3CF0546211cAc", // Encrypted WATR (eWATR)
	EERC_CONVERTER: "0xdc0dfB1699AB187586A06Fd6503E0e28A44B781D",
	ERC20: "0xdD70d1c83899c700D357d1c44E1b922972e6eB0d", // Test ERC20 Token
	
	// Shared Infrastructure (Required by eERC SDK)
	REGISTRAR: "0xE1a3A0C37AA8c24Ad1f8063fBdc53D985bB6C7e9",
	BJJ_LIBRARY: "0x1DBFDddb6C9E95Dc5AD4e676701504412924bFF0", // BabyJubJub Library
	REGISTRATION_VERIFIER: "0x309D6bDA5CeE45DF2Ec5044a506eCF86126fe4a9",
	MINT_VERIFIER: "0x774A9b91B323DD2457DA8612a1ADE1DCBFaF7705",
	WITHDRAW_VERIFIER: "0x7ef62EDc224790F8B520649E1838E791B7998D1A",
	TRANSFER_VERIFIER: "0x3ac614BacE1cDE705BfC1d70282d65A1AC3b09d0",
	BURN_VERIFIER: "0x49c1B754Fc208c426CCEa19571fCA440EF663A05",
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
export const EXPLORER_BASE_URL = "https://explorer-watr-testnet.cogitus.io/address/";
export const EXPLORER_BASE_URL_TX = "https://explorer-watr-testnet.cogitus.io/tx/";

// Mode types
export type EERCMode = "standalone" | "converter";
