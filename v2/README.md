# 🔐 Encrypted ERC-20 (eERC) - Privacy-Preserving Token Platform

<div align="center">

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2+-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.2+-61dafb.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.0+-646cff.svg)](https://vitejs.dev/)
[![EERC SDK](https://img.shields.io/badge/EERC%20SDK-1.0.2-green.svg)](#)

**A next-generation encrypted token platform leveraging zero-knowledge proofs for private, secure token operations on WATR Testnet.**

[Features](#-features) • [Demo](#-live-demo) • [Getting Started](#-getting-started) • [Architecture](#-architecture) • [Documentation](#-documentation)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Live Demo](#-live-demo)
- [Technology Stack](#-technology-stack)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Development](#development)
  - [Build](#build)
- [Architecture](#-architecture)
- [Operations](#-operations)
- [Project Structure](#-project-structure)
- [Smart Contracts](#-smart-contracts)
- [Circuit Configuration](#-circuit-configuration)
- [Environment Setup](#-environment-setup)
- [Testing](#-testing)
- [Deployment](#-deployment)
- [Troubleshooting](#-troubleshooting)
- [Contributing](#-contributing)
- [License](#-license)
- [Acknowledgments](#-acknowledgments)

---

## 🌟 Overview

**Encrypted ERC-20 (eERC)** is a privacy-preserving token platform that combines the flexibility of ERC-20 tokens with the privacy guarantees of zero-knowledge proofs. Built on the WATR Testnet, eERC enables users to perform confidential token operations while maintaining complete transparency and auditability.

### Key Highlights

- 🔒 **Zero-Knowledge Privacy**: All token operations are protected by zk-SNARK proofs
- 🔄 **Dual Mode Operation**: Standalone encrypted tokens or converter mode for existing ERC-20 tokens
- ⚡ **Instant Transactions**: Fast, secure operations with real-time transaction tracking
- 🎨 **Modern UI/UX**: Beautiful, responsive interface built with React and Tailwind CSS
- 🔗 **Web3 Integration**: Seamless wallet connection via RainbowKit and Wagmi
- 📊 **Real-time Balances**: Track both encrypted and public balances in real-time

---

## ✨ Features

### Core Functionality

#### 🔐 Privacy Operations

- **Registration**: Generate and register zero-knowledge credentials
- **Private Mint**: Mint tokens directly to encrypted balance
- **Private Transfer**: Transfer tokens between encrypted accounts without revealing amounts
- **Private Burn**: Burn encrypted tokens while maintaining privacy
- **Withdraw**: Convert encrypted balance back to public ERC-20 tokens

#### 🔄 Dual Modes

1. **Standalone Mode (eWATR)**

   - Native encrypted token implementation
   - Direct minting and burning
   - Complete privacy from creation to destruction

2. **Converter Mode**
   - Wrap existing ERC-20 tokens into encrypted form
   - Deposit public tokens → receive encrypted balance
   - Withdraw encrypted balance → receive public tokens
   - Bridge between public and private token economies

### Technical Features

- ✅ **Type-Safe Development**: Full TypeScript implementation
- ✅ **State Management**: Zustand for efficient state handling
- ✅ **Form Validation**: React Hook Form with schema validation
- ✅ **Real-time Updates**: Live transaction status and balance updates
- ✅ **Error Handling**: Comprehensive error handling with user-friendly messages
- ✅ **Responsive Design**: Mobile-first, fully responsive UI
- ✅ **Theme Support**: Light/dark mode with system preference detection
- ✅ **Transaction History**: Track all operations with blockchain explorer integration

---

## 🌐 Live Demo

> **Note**: This application is deployed on WATR Testnet. You'll need testnet tokens to interact with the platform.

**Network Details:**

- **Chain**: WATR Testnet
- **Chain ID**: 1002
- **RPC**: https://rpc-watr-testnet.cogitus.io
- **Explorer**: https://explorer-watr-testnet.cogitus.io

---

## 🛠 Technology Stack

### Frontend

- **Framework**: [React 18.2](https://reactjs.org/) - Modern UI library
- **Language**: [TypeScript 5.2+](https://www.typescriptlang.org/) - Type-safe development
- **Build Tool**: [Vite 5.0](https://vitejs.dev/) - Lightning-fast build tool
- **Styling**: [Tailwind CSS 3.3](https://tailwindcss.com/) - Utility-first CSS framework
- **UI Components**:
  - [Radix UI](https://www.radix-ui.com/) - Headless UI primitives
  - [Shadcn/ui](https://ui.shadcn.com/) - Re-usable components
  - [Lucide Icons](https://lucide.dev/) - Beautiful icon library
- **Animation**: [Framer Motion 10](https://www.framer.com/motion/) - Production-ready animations

### Web3 & Blockchain

- **Wallet Connection**: [RainbowKit 2.2](https://www.rainbowkit.com/) - Best-in-class wallet connection
- **Web3 Hooks**: [Wagmi 2.14](https://wagmi.sh/) - React hooks for Ethereum
- **Ethereum Client**: [Viem 2.26](https://viem.sh/) - Type-safe Ethereum interface
- **EERC SDK**: eerc-sdk 1.0.2 - Encrypted token operations

### Zero-Knowledge Cryptography

- **Circuit Library**: [Circomlib](https://github.com/iden3/circomlibjs) - Circom circuits in JS
- **Baby JubJub**: [@zk-kit/baby-jubjub](https://zkkit.pse.dev/) - Elliptic curve operations
- **Poseidon**: [@zk-kit/poseidon-cipher](https://zkkit.pse.dev/) - Encryption using Poseidon hash
- **Hashing**: [@darkforest_eth/hashing](https://github.com/darkforest-eth/packages) - Efficient cryptographic hashing

### State & Data Management

- **State Management**: [Zustand 5.0](https://zustand-demo.pmnd.rs/) - Lightweight state management
- **Query Management**: [TanStack Query 5.72](https://tanstack.com/query) - Powerful async state management
- **Forms**: [React Hook Form 7.62](https://react-hook-form.com/) - Performant forms
- **Routing**: [React Router 7.8](https://reactrouter.com/) - Client-side routing

### Developer Tools

- **Linting**: [ESLint 9](https://eslint.org/) - Code quality
- **Type Checking**: TypeScript strict mode
- **Notifications**: [Sonner](https://sonner.emilkowal.ski/) - Toast notifications
- **Analytics**: [Vercel Analytics 1.5](https://vercel.com/analytics) - Usage analytics

---

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: v18.0.0 or higher ([Download](https://nodejs.org/))
- **npm**: v9.0.0 or higher (comes with Node.js)
- **Git**: Latest version ([Download](https://git-scm.com/))
- **MetaMask** or compatible Web3 wallet

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/encrypt-erc.git
   cd encrypt-erc/v2
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Verify installation**
   ```bash
   npm run type-check
   ```

### Development

Start the development server with hot module replacement:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

Create a production-ready build:

```bash
# Type check
npm run type-check

# Build
npm run build

# Preview production build
npm run preview
```

The optimized build will be in the `dist/` directory.

---

## 🏗 Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     React Application                        │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Pages      │  │  Components  │  │    Stores    │      │
│  │  - EERC      │  │  - Operations│  │  - App       │      │
│  │  - Dashboard │  │  - Wallet    │  │  - Wallet    │      │
│  │  - ECC       │  │  - UI        │  │  - Crypto    │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────────────────────────────────────────────┐   │
│  │                    EERC SDK                          │   │
│  │  - User Management    - Proof Generation            │   │
│  │  - Balance Tracking   - Transaction Building        │   │
│  └──────────────────────────────────────────────────────┘   │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────────────────────────────────────────────┐   │
│  │         Web3 Layer (Wagmi + Viem + RainbowKit)      │   │
│  │  - Wallet Connection  - Contract Interaction         │   │
│  │  - Transaction Signing - Event Listening             │   │
│  └──────────────────────────────────────────────────────┘   │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────────────────────────────────────────────┐   │
│  │      Zero-Knowledge Proof Generation (Browser)       │   │
│  │  - Circuit WASM files - Proving keys (zkey)          │   │
│  │  - Witness generation - Groth16 proof creation       │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                  WATR Testnet Blockchain                     │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ EERC Contract│  │  Registrar   │  │  Verifiers   │      │
│  │ - Standalone │  │  Contract    │  │  - Register  │      │
│  │ - Converter  │  │              │  │  - Mint      │      │
│  │              │  │              │  │  - Transfer  │      │
│  │              │  │              │  │  - Withdraw  │      │
│  │              │  │              │  │  - Burn      │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
```

### Data Flow

1. **User Initiates Operation** → React Component
2. **Form Validation** → React Hook Form + Zod Schema
3. **Proof Generation** → EERC SDK + Circuit WASM files
4. **Transaction Building** → Viem + Wagmi
5. **Wallet Signature** → RainbowKit + MetaMask
6. **Blockchain Execution** → WATR Testnet
7. **Event Monitoring** → Wagmi hooks
8. **State Update** → Zustand stores
9. **UI Update** → React components

---

## 🎯 Operations

### 1. Registration (One-Time Setup)

```
Purpose: Generate and register zero-knowledge credentials
Input: Wallet address
Output: Private key, public key (Baby JubJub elliptic curve)
Privacy: Public operation (commitment registered on-chain)
```

### 2. Mint (Standalone Mode Only)

```
Purpose: Create new encrypted tokens
Input: Amount to mint
Output: Encrypted balance increase
Privacy: Amount is hidden
```

### 3. Deposit (Converter Mode Only)

```
Purpose: Convert public ERC-20 tokens to encrypted balance
Input: Amount of public tokens
Output: Encrypted balance increase
Privacy: Amount is visible during deposit (public → private conversion)
```

### 4. Transfer

```
Purpose: Send encrypted tokens to another registered user
Input: Recipient's public key, amount
Output: Encrypted balances updated for both parties
Privacy: Amount, sender, and recipient are hidden
```

### 5. Withdraw

```
Purpose: Convert encrypted balance back to public ERC-20 tokens
Input: Amount to withdraw
Output: Public ERC-20 balance increase
Privacy: Amount is visible during withdrawal (private → public conversion)
```

### 6. Burn

```
Purpose: Permanently destroy encrypted tokens
Input: Amount to burn
Output: Encrypted balance decrease
Privacy: Amount is hidden
```

---

## 📁 Project Structure

```
v2/
├── public/                          # Static assets
│   ├── *Circuit.wasm               # Circuit WASM files
│   ├── *Circuit.groth16.zkey       # Proving keys
│   └── *.svg                       # Logos and icons
│
├── components/                      # React components
│   ├── eerc/                       # EERC-specific components
│   │   ├── ConverterMode.tsx       # Converter mode UI
│   │   └── StandaloneMode.tsx      # Standalone mode UI
│   ├── operations/                 # Operation components
│   │   ├── Burn.tsx               # Burn operation
│   │   ├── Deposit.tsx            # Deposit operation
│   │   ├── Mint.tsx               # Mint operation
│   │   ├── Transfer.tsx           # Transfer operation
│   │   └── Withdraw.tsx           # Withdraw operation
│   ├── wallet/                     # Wallet components
│   │   ├── NetworkSwitcher.tsx    # Network switching
│   │   ├── WalletButton.tsx       # Connect wallet button
│   │   └── WalletStatus.tsx       # Wallet status display
│   ├── ui/                         # Reusable UI components
│   │   ├── button.tsx             # Button component
│   │   ├── card.tsx               # Card component
│   │   ├── input.tsx              # Input component
│   │   └── ...                    # Other UI components
│   └── providers/                  # Context providers
│       └── WalletProvider.tsx     # Web3 wallet provider
│
├── config/                         # Configuration files
│   ├── contracts.ts               # Contract addresses & ABIs
│   └── wagmi.ts                   # Wagmi configuration
│
├── hooks/                          # Custom React hooks
│
├── pages/                          # Page components
│   ├── EERC.tsx                   # Main EERC page
│   ├── EERCDashboard.tsx          # Dashboard page
│   └── ECC.tsx                    # ECC page
│
├── stores/                         # Zustand state stores
│   ├── appStore.ts                # Application state
│   ├── cryptoStore.ts             # Cryptographic state
│   └── walletStore.ts             # Wallet state
│
├── utils/                          # Utility functions
│   ├── conversion.ts              # Unit conversion helpers
│   ├── helpers.ts                 # General helpers
│   ├── jub.ts                     # Baby JubJub operations
│   ├── poseidon.ts                # Poseidon hash operations
│   └── router.tsx                 # React Router configuration
│
├── styles/                         # Global styles
│   └── globals.css                # Global CSS + Tailwind
│
├── types/                          # TypeScript type definitions
│   └── index.ts                   # Type definitions
│
├── md/                             # Documentation
│   ├── BURN_FIX_APPLIED.md        # Burn fix documentation
│   ├── BURN_ISSUE_ANALYSIS.md     # Issue analysis
│   └── ...                        # Other docs
│
├── App.tsx                         # Root App component
├── index.tsx                       # Application entry point
├── vite.config.ts                 # Vite configuration
├── tsconfig.json                  # TypeScript configuration
├── tailwind.config.js             # Tailwind CSS configuration
├── package.json                   # Dependencies & scripts
└── README.md                      # This file
```

---

## 📜 Smart Contracts

### Deployed Contracts (WATR Testnet)

| Contract            | Address                                      | Purpose                        |
| ------------------- | -------------------------------------------- | ------------------------------ |
| **EERC Standalone** | `0x5BB4B5Bd01A5FA7725c546D9b7b3CF0546211cAc` | Native encrypted token (eWATR) |
| **EERC Converter**  | `0xdc0dfB1699AB187586A06Fd6503E0e28A44B781D` | ERC-20 wrapper for encryption  |
| **Test ERC20**      | `0xdD70d1c83899c700D357d1c44E1b922972e6eB0d` | Test token for converter mode  |
| **Registrar**       | `0xE1a3A0C37AA8c24Ad1f8063fBdc53D985bB6C7e9` | User registration registry     |
| **BJJ Library**     | `0x1DBFDddb6C9E95Dc5AD4e676701504412924bFF0` | Baby JubJub operations         |

### Verifier Contracts

| Verifier         | Address                                      | Circuit                  |
| ---------------- | -------------------------------------------- | ------------------------ |
| **Registration** | `0x309D6bDA5CeE45DF2Ec5044a506eCF86126fe4a9` | User registration proof  |
| **Mint**         | `0x774A9b91B323DD2457DA8612a1ADE1DCBFaF7705` | Mint operation proof     |
| **Transfer**     | `0x3ac614BacE1cDE705BfC1d70282d65A1AC3b09d0` | Transfer operation proof |
| **Withdraw**     | `0x7ef62EDc224790F8B520649E1838E791B7998D1A` | Withdraw operation proof |
| **Burn**         | `0x49c1B754Fc208c426CCEa19571fCA440EF663A05` | Burn operation proof     |

**Deployment Date**: October 1, 2025  
**Network**: WATR Testnet  
**Explorer**: https://explorer-watr-testnet.cogitus.io

---

## ⚡ Circuit Configuration

Each operation requires a specific circuit for zero-knowledge proof generation:

```typescript
{
  register: {
    wasm: "/RegistrationCircuit.wasm",
    zkey: "/RegistrationCircuit.groth16.zkey"
  },
  mint: {
    wasm: "/MintCircuit.wasm",
    zkey: "/MintCircuit.groth16.zkey"
  },
  transfer: {
    wasm: "/TransferCircuit.wasm",
    zkey: "/TransferCircuit.groth16.zkey"
  },
  withdraw: {
    wasm: "/WithdrawCircuit.wasm",
    zkey: "/WithdrawCircuit.groth16.zkey"
  },
  burn: {
    wasm: "/BurnCircuit.wasm",
    zkey: "/BurnCircuit.groth16.zkey"
  }
}
```

### Circuit Files

All circuit files are located in the `public/` directory and are loaded at runtime:

- **WASM files**: Compiled circuit for witness generation
- **zkey files**: Proving keys for Groth16 proof generation

**Important**: After regenerating circuits, always update both WASM and zkey files to avoid proof generation errors.

---

## 🔧 Environment Setup

### Network Configuration

Add WATR Testnet to your wallet:

```json
{
  "chainId": 1002,
  "chainName": "WATR Testnet",
  "nativeCurrency": {
    "name": "WATR",
    "symbol": "WATR",
    "decimals": 18
  },
  "rpcUrls": ["https://rpc-watr-testnet.cogitus.io"],
  "blockExplorerUrls": ["https://explorer-watr-testnet.cogitus.io"]
}
```

### Getting Testnet Tokens

1. Visit the WATR Testnet faucet (contact WATR team for access)
2. Enter your wallet address
3. Receive testnet WATR tokens
4. Use the application to mint test ERC-20 tokens (for converter mode)

---

## 🧪 Testing

### Manual Testing

The project uses manual testing in Remix IDE:

1. Open [Remix IDE](https://remix.ethereum.org/)
2. Load contract files
3. Deploy to WATR Testnet
4. Test contract interactions
5. Verify circuit proofs offline using snarkjs

### Offline Circuit Verification

Before deploying, verify circuits offline:

```bash
# Install snarkjs
npm install -g snarkjs

# Verify circuit
snarkjs groth16 verify verification_key.json public.json proof.json
```

**Reference**: [snarkjs Documentation](https://github.com/iden3/snarkjs)

---

## 📦 Deployment

### Frontend Deployment

#### Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

#### Manual Deployment

```bash
# Build
npm run build

# Deploy dist/ folder to your hosting provider
```

### Contract Deployment

Contracts are deployed using Remix IDE:

1. Compile contracts in Remix
2. Connect to WATR Testnet via MetaMask
3. Deploy contracts in order:
   - Baby JubJub Library
   - Verifier contracts
   - Registrar contract
   - EERC contracts
4. Update `config/contracts.ts` with new addresses
5. Test all operations

---

## 🐛 Troubleshooting

### Common Issues

#### 1. "Wrong network" error

**Solution**: Switch to WATR Testnet using the network switcher in the app

#### 2. "Insufficient balance" error

**Solution**: Get testnet tokens from the faucet

#### 3. "Public signal mismatch" error

**Solution**: Ensure circuit WASM and zkey files are up to date. Clear cache and reload.

```bash
rm -rf node_modules/.vite
npm run dev
```

#### 4. Transaction fails silently

**Solution**: Check browser console for detailed error messages. Verify contract addresses in `config/contracts.ts`

#### 5. Proof generation takes too long

**Solution**: This is normal for complex circuits. First-time proof generation can take 30-60 seconds. Subsequent proofs are faster due to caching.

### Debug Mode

Enable detailed logging by setting:

```typescript
// In your component
console.log("Debug info:", { user, balance, operation });
```

### Getting Help

- Check existing issues in the repository
- Review documentation in the `md/` folder
- Contact the development team

---

## 🤝 Contributing

We welcome contributions! Here's how you can help:

### Development Workflow

1. **Fork the repository**

   ```bash
   git clone https://github.com/your-username/encrypt-erc.git
   cd encrypt-erc/v2
   ```

2. **Create a feature branch**

   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**

   - Follow the existing code style
   - Add comments for complex logic
   - Update documentation as needed

4. **Test your changes**

   ```bash
   npm run type-check
   npm run lint
   npm run build
   ```

5. **Commit your changes**

   ```bash
   git commit -m "feat: add your feature description"
   ```

6. **Push and create a Pull Request**
   ```bash
   git push origin feature/your-feature-name
   ```

### Code Style

- **TypeScript**: Use strict mode, avoid `any` types
- **React**: Use functional components with hooks
- **Naming**: Use descriptive names (camelCase for variables, PascalCase for components)
- **Comments**: Add JSDoc comments for public functions
- **Imports**: Group and sort imports logically

### Commit Convention

Follow [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `test:` - Test additions or changes
- `chore:` - Build process or tooling changes

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

### Technologies

- [WATR Network](https://watr.network/) - For testnet infrastructure
- [iden3](https://iden3.io/) - For circomlib and zero-knowledge tools
- [ZK-Kit](https://zkkit.pse.dev/) - For Baby JubJub and Poseidon implementations
- EERC SDK - For encrypted token operations and protocol implementation

### Libraries

- [React](https://reactjs.org/) - UI library
- [Vite](https://vitejs.dev/) - Build tool
- [Wagmi](https://wagmi.sh/) - React hooks for Ethereum
- [RainbowKit](https://www.rainbowkit.com/) - Wallet connection UI
- [Radix UI](https://www.radix-ui.com/) - Accessible UI primitives
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS

### Community

- Thanks to all contributors and early testers
- Special thanks to the EERC SDK development team
- Community feedback and suggestions

---

## 📞 Contact & Support

- **Issues**: [GitHub Issues](https://github.com/your-username/encrypt-erc/issues)
- **Discussions**: [GitHub Discussions](https://github.com/your-username/encrypt-erc/discussions)
- **Email**: support@example.com

---

## 🗺 Roadmap

### Current Version: v0.0.1

### Planned Features

- [ ] **Multi-chain support** - Deploy to additional networks
- [ ] **Mobile app** - React Native mobile application
- [ ] **Batch operations** - Execute multiple operations in one transaction
- [ ] **Enhanced privacy** - Additional privacy features and optimizations
- [ ] **Token standards** - Support for NFTs and other token standards
- [ ] **Governance** - Decentralized governance for protocol upgrades
- [ ] **Audit** - Complete security audit of contracts and circuits
- [ ] **Mainnet deployment** - Production deployment on mainnet

---

## 📊 Project Status

| Component       | Status              | Notes                         |
| --------------- | ------------------- | ----------------------------- |
| Frontend        | ✅ Production Ready | v0.0.1                        |
| Smart Contracts | ✅ Deployed         | WATR Testnet                  |
| EERC SDK        | ✅ Latest (1.0.2)   | Bug fixes applied             |
| Circuits        | ✅ Verified         | Offline verification complete |
| Documentation   | ✅ Complete         | Comprehensive docs            |
| Testing         | 🟡 Manual           | Remix IDE testing             |
| Audit           | ⏳ Pending          | Scheduled for Q1 2026         |
| Mainnet         | ⏳ Planned          | After audit completion        |

---

<div align="center">

**Built with ❤️ by the Impactility Team**

⭐ **Star this repo if you find it useful!** ⭐

[Report Bug](https://github.com/your-username/encrypt-erc/issues) · [Request Feature](https://github.com/your-username/encrypt-erc/issues) · [Documentation](./md/)

</div>
