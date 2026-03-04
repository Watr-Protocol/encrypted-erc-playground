// Contract addresses - WATR Testnet (Current test deployment)
export const CONTRACTS = {
	// 🔹 Main Contracts
	EERC_STANDALONE: "0xd0D392d5f4a05505682d52A66F88675BeF94b2BB", // Standalone eERC
	EERC_CONVERTER: "0x7E0e710182f4f9A7Ef6337612adccAA2387a783e", // Converter eERC
	ERC20: "0xcAF06D243780d7B47FC2CAbaFAEE03Ecd0c45183", // Test ERC20 Token
	
	// 🔐 Shared Infrastructure (Required by eERC SDK)
	REGISTRAR: "0x4b61EbA6C1041FD5988F1F4bF034d07BD0E7CFb2",
	BJJ_LIBRARY: "0xcc57d77907b59198BBbaa39DE665f175eD246d79", // BabyJubJub Library
	REGISTRATION_VERIFIER: "0x485E3b1c4A88f94c3668c51bBE263Ee67aE6f278",
	MINT_VERIFIER: "0xe7362a0e2c469999c7E28a84c9E04A7b6C9594B0",
	WITHDRAW_VERIFIER: "0x45c3060dEd588cB0387ddac6F24dDb238D0DA9b1",
	TRANSFER_VERIFIER: "0xD07d5B15Ab6f95fC5d71f9B400dDB5760D92Beb2",
	BURN_VERIFIER: "0xBF9ef079758A434330640F5bfC60950b119720c8",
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
