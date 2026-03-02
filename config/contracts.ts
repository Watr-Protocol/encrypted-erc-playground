// Contract addresses - WATR Testnet (Latest Deployment - Updated 2026-03-02)
export const CONTRACTS = {
	// 🔹 Main Contracts
	EERC_STANDALONE: "0xD815Ec202169223047D88701E6e3E98DB19910d6", // Standalone eERC
	EERC_CONVERTER: "0xDC22667eD00163C9BD48adD0b16f44A90B54a49e", // Converter eERC
	ERC20: "0xd25a882bd1B3B88D2cAF185A44744DB1c44ca085", // Test ERC20 Token
	
	// 🔐 Shared Infrastructure (Required by eERC SDK)
	REGISTRAR: "0xF3e710401B090A292056Fc1Be4dB8EE79E01B755",
	BJJ_LIBRARY: "0x4cfd503bECa8E4f3463C2dfd5Df0A93f4411642A", // BabyJubJub Library
	REGISTRATION_VERIFIER: "0xf6553a6584D08bfB3e51359560b6fc16032C04AF",
	MINT_VERIFIER: "0xE4730bbc976d87563ee5a38815591aE8D6E42aFa",
	WITHDRAW_VERIFIER: "0x24DD9019108D98B112c3CdafAFdc65Fe47e8f8D2",
	TRANSFER_VERIFIER: "0x58B02bB6BBBf72274Acc53BeAcD90DcD3c828806",
	BURN_VERIFIER: "0x6F17eC90D74e174d64A91BB7AAD00baC3Ffd11A1",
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
