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

**Network:** WATR Testnet (Chain ID: 1002)  
**Deployment Date:** October 1, 2025

<details>
<summary><b>📋 Contract Addresses</b></summary>

### Main Contracts

| Contract               | Address                                      |
| ---------------------- | -------------------------------------------- |
| **eWATR (Standalone)** | `0x5BB4B5Bd01A5FA7725c546D9b7b3CF0546211cAc` |
| **EERC Converter**     | `0xdc0dfB1699AB187586A06Fd6503E0e28A44B781D` |
| **Test ERC20**         | `0xdD70d1c83899c700D357d1c44E1b922972e6eB0d` |
| **Registrar**          | `0xE1a3A0C37AA8c24Ad1f8063fBdc53D985bB6C7e9` |

### Verifier Contracts

| Operation        | Address                                      |
| ---------------- | -------------------------------------------- |
| **Registration** | `0x309D6bDA5CeE45DF2Ec5044a506eCF86126fe4a9` |
| **Mint**         | `0x774A9b91B323DD2457DA8612a1ADE1DCBFaF7705` |
| **Transfer**     | `0x3ac614BacE1cDE705BfC1d70282d65A1AC3b09d0` |
| **Withdraw**     | `0x7ef62EDc224790F8B520649E1838E791B7998D1A` |
| **Burn**         | `0x49c1B754Fc208c426CCEa19571fCA440EF663A05` |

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
├── components/          # React components
│   ├── eerc/           # EERC-specific components
│   ├── operations/     # Mint, Transfer, Burn, etc.
│   ├── wallet/         # Wallet connection
│   └── ui/             # Reusable UI components
├── config/             # Contract addresses & configs
├── pages/              # Page components
├── stores/             # State management (Zustand)
├── utils/              # Helper functions
├── public/             # Circuit files (.wasm, .zkey)
└── styles/             # Global styles
```

---

## 🎯 Operations Guide

<table>
<tr>
<td width="50%">

### 1️⃣ Registration

**One-time setup**

- Generate ZK credentials
- Register on-chain

### 2️⃣ Mint (Standalone)

**Create encrypted tokens**

- Enter amount
- Generate proof
- Confirm transaction

### 3️⃣ Deposit (Converter)

**Wrap public tokens**

- Approve ERC-20
- Deposit amount
- Receive encrypted balance

</td>
<td width="50%">

### 4️⃣ Transfer

**Send privately**

- Enter recipient's public key
- Enter amount
- Both balances updated privately

### 5️⃣ Withdraw

**Convert to public**

- Enter amount
- Proof generated
- Receive ERC-20 tokens

### 6️⃣ Burn

**Destroy tokens**

- Enter amount
- Permanent deletion
- Balance reduced

</td>
</tr>
</table>

---

## 🔧 Configuration

### Network Setup

Add WATR Testnet to MetaMask:

```json
{
  "chainId": 1002,
  "chainName": "WATR Testnet",
  "rpcUrls": ["https://rpc-watr-testnet.cogitus.io"],
  "blockExplorerUrls": ["https://explorer-watr-testnet.cogitus.io"],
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
# Add any required environment variables here
VITE_CHAIN_ID=1002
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

All circuit files are in `public/` directory:

- `*Circuit.wasm` - Witness generation
- `*Circuit.groth16.zkey` - Proving keys

**Important:** After regenerating circuits, update both WASM and zkey files to avoid proof mismatches.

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
