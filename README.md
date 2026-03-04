# 🔐 Encrypted ERC-20 (eERC)

<div align="center">

**Privacy-Preserving Token Platform with Zero-Knowledge Proofs**

[![TypeScript](https://img.shields.io/badge/TypeScript-5.2+-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.2-61dafb?logo=react&logoColor=white)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.0-646cff?logo=vite&logoColor=white)](https://vitejs.dev/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

[Features](#-features) • [Quick Start](#-quick-start) • [Documentation](#-documentation) • [Architecture](#-architecture)

</div>

---

## 🌟 Overview

**eERC** enables private token operations on blockchain using **zero-knowledge proofs**. Transfer, mint, and burn tokens while keeping amounts and balances completely **confidential**.

### Why eERC?

- 🔒 **Complete Privacy** - Amounts and balances remain encrypted
- ⚡ **Fast & Secure** - zk-SNARK proofs verified on-chain
- 🔄 **Dual Mode** - Standalone tokens or wrap existing ERC-20s
- 🎨 **Modern UI** - Beautiful, responsive interface
- 🌐 **WATR Testnet** - Deployed and ready to use

---

## ✨ Features

<table>
<tr>
<td width="50%">

### 🔐 Privacy Operations

- **Registration** - Generate ZK credentials
- **Private Mint** - Create encrypted tokens
- **Private Transfer** - Send without revealing amounts
- **Private Burn** - Destroy tokens privately
- **Withdraw** - Convert to public tokens

</td>
<td width="50%">

### 🔄 Dual Modes

**Standalone Mode (eWATR)**

- Native encrypted token
- Direct minting & burning

**Converter Mode**

- Wrap existing ERC-20 tokens
- Deposit/withdraw freely

</td>
</tr>
</table>

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ and **npm**
- **MetaMask** or compatible Web3 wallet
- **WATR Testnet** tokens ([Get from faucet](#))

### Installation

```bash
# Clone repository
git clone https://github.com/your-username/encrypt-erc.git
cd encrypt-erc

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5173` 🚀

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🛠 Technology Stack

<table>
<tr>
<td valign="top" width="33%">

### Frontend

- **React 18.2** - UI framework
- **TypeScript 5.2** - Type safety
- **Vite 5** - Build tool
- **Tailwind CSS** - Styling
- **Radix UI** - Components

</td>
<td valign="top" width="33%">

### Web3

- **Wagmi 2.14** - React hooks
- **Viem 2.26** - Ethereum client
- **RainbowKit 2.2** - Wallet UI
- **EERC SDK 1.0.2** - Encrypted ops

</td>
<td valign="top" width="33%">

### Zero-Knowledge

- **Circomlibjs** - Circuit library
- **Baby JubJub** - Elliptic curves
- **Poseidon** - Hash function
- **Groth16** - Proof system

</td>
</tr>
</table>

---

## 📜 Smart Contracts

**Network:** WATR Testnet (Chain ID: 92870)  
**Source of truth:** `config/contracts.ts`

<details>
<summary><b>📋 Contract Addresses</b></summary>

### Main Contracts

| Contract                      | Address                                      |
| ----------------------------- | -------------------------------------------- |
| **eERC Standalone (eWATR)**   | `0xd0D392d5f4a05505682d52A66F88675BeF94b2BB` |
| **eERC Converter**            | `0x7E0e710182f4f9A7Ef6337612adccAA2387a783e` |
| **Test ERC20 (Copper Token)** | `0xcAF06D243780d7B47FC2CAbaFAEE03Ecd0c45183` |
| **Registrar**                 | `0x4b61EbA6C1041FD5988F1F4bF034d07BD0E7CFb2` |
| **BabyJubJub Library**        | `0xcc57d77907b59198BBbaa39DE665f175eD246d79` |

### Verifier Contracts

| Operation        | Address                                      |
| ---------------- | -------------------------------------------- |
| **Registration** | `0x485E3b1c4A88f94c3668c51bBE263Ee67aE6f278` |
| **Mint**         | `0xe7362a0e2c469999c7E28a84c9E04A7b6C9594B0` |
| **Transfer**     | `0xD07d5B15Ab6f95fC5d71f9B400dDB5760D92Beb2` |
| **Withdraw**     | `0x45c3060dEd588cB0387ddac6F24dDb238D0DA9b1` |
| **Burn**         | `0xBF9ef079758A434330640F5bfC60950b119720c8` |

</details>

---

## 🏗 Architecture

```
┌──────────────────────────────────────────────────────┐
│              React Application                       │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐          │
│  │  Pages   │  │Components│  │  Stores  │          │
│  └──────────┘  └──────────┘  └──────────┘          │
├──────────────────────────────────────────────────────┤
│              EERC SDK                                │
│  • User Management  • Proof Generation               │
├──────────────────────────────────────────────────────┤
│         Web3 Layer (Wagmi + Viem)                    │
│  • Wallet Connection  • Transaction Signing          │
├──────────────────────────────────────────────────────┤
│         Zero-Knowledge Proof Generation              │
│  • Circuit WASM  • Proving Keys  • Groth16           │
└──────────────────────────────────────────────────────┘
                       ↓
┌──────────────────────────────────────────────────────┐
│              WATR Testnet Blockchain                 │
│  • EERC Contracts  • Registrar  • Verifiers          │
└──────────────────────────────────────────────────────┘
```

---

## 📁 Project Structure

```
encrypt-erc/
├── components/           # React components
│   ├── eerc/             # eERC mode UIs (Standalone / Converter)
│   ├── operations/       # Legacy operation components (mint, burn, transfer, etc.)
│   ├── wallet/           # Wallet connection and status
│   └── ui/               # Reusable UI primitives (buttons, cards, sidebar, etc.)
├── config/               # Contract addresses, circuits, wagmi/rainbowkit config
├── pages/                # Page components (main eERC page, ECC playground, etc.)
├── stores/               # State management (Zustand)
├── utils/                # Helper functions and constants
├── public/               # Circuit files (.wasm, .zkey) used by the eERC SDK
└──
```

The React SPA only type-checks and lints the code at the repo root. The `contract-context/` Hardhat project is intentionally excluded from the root TypeScript and ESLint configs and should be treated as a standalone reference for contracts and circuits.

---

## 🎯 Operations Guide and End-to-End Flow

### 1️⃣ Registration (one-time)

- Connect your wallet to **WATR Testnet**.
- On the main `EERC` page, click **Register** in the top status bar.
- Wait for the registration transaction to confirm.

### 2️⃣ Generate Decryption Key

- After registration, click **Generate** in the Decryption Key card.
- The key is stored locally in the browser and never sent on-chain.
- Required to decrypt balances and generate proofs.

### 3️⃣ Configure Auditor Key (per mode)

- Only the **contract owner** can set the auditor key.
- You must set it **separately** for:
  - Standalone eERC contract (Standalone Mode).
  - Converter eERC contract (Converter Mode).
- Until the auditor key is set, all private operations (mint, burn, deposit, withdraw, transfer) will be blocked with clear UI messages.

### 4️⃣ Standalone Mode: Private Mint, Burn, Transfer

1. Switch to **Standalone Mode** (mode card or URL `?mode=standalone`).
2. Ensure:
   - You are registered.
   - You have generated a decryption key.
   - The auditor key is set for the standalone contract.
3. Use the `StandaloneMode` panel to:
   - **Mint** encrypted tokens (owner flow).
   - **Burn** encrypted tokens (private transfer to identity point `(0, 1)`).
   - **Transfer** privately to another registered address.

### 5️⃣ Converter Mode: Deposit, Withdraw, Private Transfer

1. Switch to **Converter Mode** (URL `?mode=converter`).
2. Ensure the converter’s auditor key is set.
3. Use the `ConverterMode` panel to:
   - **Request Copper Tokens** via the faucet button (calls `mintLimited` on the Copper Token for a fixed 100 token amount).
   - **Approve All** to grant the converter unlimited ERC-20 allowance.
   - **Deposit & Encrypt** to move ERC-20 into private eERC.
   - **Decrypt & Withdraw** to move eERC back to public ERC-20.
   - **Transfer Encrypted Tokens** to another registered user.

### 6️⃣ Transaction Status and Explorer Links

- The top status bar shows:
  - Registration, Decryption Key, Auditor Key, Active Mode, and Transaction state.
- When a transaction is pending:
  - A transaction banner shows the hash and type (e.g., “Private Depositing”).
  - A **View on Explorer** link opens `https://explorer.testnet.watr.org/tx/{hash}`.

For full persona-based flows (Owner, User A/B, optional Auditor), see:

- `docs/create.md`
- `docs/user-guide.md`

---

## 🔧 Configuration

### Network Setup

Add WATR Testnet to MetaMask (matches `config/wagmi.ts`):

```json
{
  "chainId": 92870,
  "chainName": "WATR Testnet",
  "rpcUrls": [
    "https://rpc.testnet.watr.org/XQaJWUCOGOXaPJOt4ros/ext/bc/2ZZiR6T2sJjebQguABb53rRpzme8zfK4R9zt5vMM8MX1oUm3g/rpc"
  ],
  "blockExplorerUrls": ["https://explorer.testnet.watr.org"],
  "nativeCurrency": {
    "name": "WATR",
    "symbol": "WATR",
    "decimals": 18
  }
}
```

### Environment Variables

Create `.env` file:

```bash

# RainbowKit/AppKit project ID used for WalletConnect
VITE_REOWN_PROJECT_ID=your_walletconnect_project_id
```

---

## 🧪 Development

### Available Scripts

| Command              | Description              |
| -------------------- | ------------------------ |
| `npm run dev`        | Start development server |
| `npm run build`      | Build for production     |
| `npm run preview`    | Preview production build |
| `npm run lint`       | Run ESLint               |
| `npm run type-check` | Check TypeScript types   |

### Circuit Files

All circuit files are in the `public/` directory and wired via `CIRCUIT_CONFIG` in `config/contracts.ts`:

- `RegistrationCircuit.wasm` / `RegistrationCircuit.groth16.zkey`
- `MintCircuit.wasm` / `MintCircuit.groth16.zkey`
- `TransferCircuit.wasm` / `TransferCircuit.groth16.zkey`
- `WithdrawCircuit.wasm` / `WithdrawCircuit.groth16.zkey`
- `BurnCircuit.wasm` / `BurnCircuit.groth16.zkey`

**Important:** After regenerating circuits, update both `.wasm` and `.zkey` files and keep names/paths in sync with `CIRCUIT_CONFIG` to avoid proof mismatches.

---

## 🐛 Troubleshooting

<details>
<summary><b>❌ Wrong Network Error</b></summary>

**Solution:** Use the network switcher in the app to switch to WATR Testnet.

</details>

<details>
<summary><b>❌ Insufficient Balance</b></summary>

**Solution:** Get testnet WATR tokens from the faucet.

</details>

<details>
<summary><b>❌ Public Signal Mismatch</b></summary>

**Solution:** Clear cache and ensure circuit files are up to date:

```bash
rm -rf node_modules/.vite
npm run dev
```

</details>

<details>
<summary><b>❌ Proof Generation Slow</b></summary>

**Solution:** This is normal. First-time proof generation takes 30-60 seconds. Subsequent proofs are cached and faster.

</details>

---

## 🤝 Contributing

We welcome contributions! Follow these steps:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'feat: add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Code Style

- Use TypeScript strict mode
- Follow existing patterns
- Add comments for complex logic
- Run `npm run lint` before committing

---

## 📊 Project Status

| Component       | Status              | Version      |
| --------------- | ------------------- | ------------ |
| Frontend        | ✅ Production Ready | v0.0.1       |
| Smart Contracts | ✅ Deployed         | WATR Testnet |
| EERC SDK        | ✅ Latest           | 1.0.2        |
| Documentation   | ✅ Complete         | -            |
| Testing         | 🟡 Manual           | Remix IDE    |
| Audit           | ⏳ Planned          | Q1 2026      |

---

## 🗺 Roadmap

- [ ] **Multi-chain support** - Deploy to additional networks
- [ ] **Batch operations** - Execute multiple operations at once
- [ ] **Mobile app** - React Native implementation
- [ ] **Enhanced privacy** - Additional privacy optimizations
- [ ] **Security audit** - Complete third-party audit
- [ ] **Mainnet launch** - Production deployment

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **WATR Network** - Testnet infrastructure
- **iden3** - Circom circuits and ZK tools
- **ZK-Kit** - Cryptographic libraries
- **EERC SDK Team** - Protocol implementation
- **Open Source Community** - Amazing libraries and tools

---

## 📞 Support

- **Issues:** [GitHub Issues](https://github.com/your-username/encrypt-erc/issues)
- **Documentation:** [/md](/md) folder
- **Explorer:** [WATR Testnet Explorer](https://explorer-watr-testnet.cogitus.io)

---

<div align="center">

**Built with ❤️ for a Privacy-First Future**

⭐ **Star this repo if you find it useful!** ⭐

[Report Bug](https://github.com/your-username/encrypt-erc/issues) • [Request Feature](https://github.com/your-username/encrypt-erc/issues) • [View Demo](#)

</div>
