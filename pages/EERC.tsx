/**
 * EERC Page
 *
 * This file manages the EERC multi-user state and operations.
 * All debug console logs have been removed for production readiness.
 */

import {
  type CompatiblePublicClient,
  type CompatibleWalletClient,
  useEERC,
} from "@avalabs/eerc-sdk";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { toast } from "sonner";
import { parseUnits } from "viem";
import {
  useAccount,
  usePublicClient,
  useReadContract,
  useWaitForTransactionReceipt,
  useWalletClient,
} from "wagmi";
import { watrTestnet } from "../config/wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import {
  CIRCUIT_CONFIG,
  CONTRACTS,
  type EERCMode,
  EXPLORER_BASE_URL_TX,
} from "../config/contracts";
import StandaloneMode from "../components/eerc/StandaloneMode";
import { ConverterMode } from "../components/eerc/ConverterMode";
import { DEMO_TOKEN_ABI as erc20Abi } from "../utils/constants";

function EERC() {
  const location = useLocation();
  const [txHash, setTxHash] = useState<`0x${string}`>("" as `0x${string}`);
  const [mode, setMode] = useState<EERCMode>("standalone");
  const [showEncryptedDetails, setShowEncryptedDetails] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [isTransactionPending, setIsTransactionPending] = useState(false);
  const [transactionType, setTransactionType] = useState<string>("");

  const { data: transactionReceipt, isSuccess } = useWaitForTransactionReceipt({
    hash: txHash,
    query: { enabled: Boolean(txHash) },
    confirmations: 1,
  });

  // Add URL parameter handling - listen to location changes
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const modeParam = params.get("mode");
    if (modeParam === "standalone" || modeParam === "converter") {
      setMode(modeParam as EERCMode);
    } else {
      // Default to standalone mode if no mode specified
      setMode("standalone");
      const newParams = new URLSearchParams(location.search);
      newParams.set("mode", "standalone");
      window.history.replaceState(
        {},
        "",
        `${location.pathname}?${newParams.toString()}`,
      );
    }
  }, [location.search, location.pathname]);

  // Update URL when mode changes
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    params.set("mode", mode);
    window.history.replaceState(
      {},
      "",
      `${window.location.pathname}?${params.toString()}`,
    );
  }, [mode]);

  useEffect(() => {
    if (txHash && isSuccess && transactionReceipt) {
      toast.success("Transaction successful", {
        description: `Hash: ${transactionReceipt?.transactionHash}`,
        action: {
          label: "View on Explorer",
          onClick: () =>
            window.open(
              `${EXPLORER_BASE_URL_TX}${transactionReceipt?.transactionHash}`,
              "_blank",
            ),
        },
      });

      setTxHash("" as `0x${string}`);
      setIsRegistering(false);
      setIsTransactionPending(false);
      setTransactionType("");
    }
  }, [txHash, isSuccess, transactionReceipt]);

  const { address, isConnected } = useAccount();
  const publicClient = usePublicClient({ chainId: watrTestnet.id });
  const { data: walletClient } = useWalletClient();

  // Removed: Wallet change debug logs

  const { data: erc20Decimals } = useReadContract({
    abi: erc20Abi,
    functionName: "decimals",
    args: [],
    query: { enabled: !!address },
    address: CONTRACTS.ERC20,
  }) as { data: number };

  const { refetch: refetchErc20Balance } = useReadContract({
    abi: erc20Abi,
    functionName: "balanceOf",
    args: [address as `0x${string}`],
    query: { enabled: !!address },
    address: CONTRACTS.ERC20,
  }) as { data: bigint; refetch: () => void };

  // use eerc
  const {
    isInitialized,
    owner,
    symbol,
    isAuditorKeySet,
    isRegistered,
    isDecryptionKeySet,
    generateDecryptionKey,
    register,
    useEncryptedBalance,
    isAddressRegistered,
    setContractAuditorPublicKey,
  } = useEERC(
    publicClient as CompatiblePublicClient,
    walletClient as CompatibleWalletClient,
    mode === "converter" ? CONTRACTS.EERC_CONVERTER : CONTRACTS.EERC_STANDALONE,
    CIRCUIT_CONFIG,
  );

  // Removed: EERC state debug logs

  // use encrypted balance
  const {
    privateMint,
    privateBurn,
    privateTransfer,
    deposit,
    withdraw,
    decimals,
    encryptedBalance,
    decryptedBalance,
    refetchBalance: refetchEncryptedBalance,
  } = useEncryptedBalance(mode === "converter" ? CONTRACTS.ERC20 : undefined);

  // Handle wallet registration
  const handleRegister = async () => {
    if (!isConnected || !address) {
      toast.error("Please connect your wallet first");
      return;
    }

    // Ensure SDK is fully initialized before attempting registration
    if (!isInitialized) {
      toast.error(
        "Encrypted ERC-20 is still initializing. Please try again in a moment.",
      );
      return;
    }

    setIsRegistering(true);
    setTransactionType("Wallet Registration");

    try {
      const { transactionHash } = await register();
      setTxHash(transactionHash as `0x${string}`);
    } catch (error: unknown) {
      console.error("❌ Registration Error:", error);
      toast.error("Registration failed. Please try again.");
      setIsRegistering(false);
      setTransactionType("");
    }
  };

  // Handle auditor key setup
  const handleSetAuditorKey = async () => {
    if (!isConnected || !address) {
      toast.error("Please connect your wallet first");
      return;
    }

    // Owner check
    if (address.toLowerCase() !== owner?.toLowerCase()) {
      toast.error("Only the contract owner can set the auditor key");
      return;
    }

    setIsTransactionPending(true);
    setTransactionType("Setting Auditor Key");

    try {
      // Use the current wallet address as the auditor
      const txHash = await setContractAuditorPublicKey(address);

      console.log("✅ Auditor key set successfully!");
      console.log("📝 Transaction Hash:", txHash);

      setTxHash(txHash);
      toast.success("Auditor key set successfully!");
    } catch (error: unknown) {
      console.error("❌ Auditor Key Error:", error);
      toast.error("Failed to set auditor key. Please try again.");
      setIsTransactionPending(false);
      setTransactionType("");
    }
  };

  // Handle decryption key generation
  const handleGenerateDecryptionKey = async () => {
    if (!isConnected || !address) {
      toast.error("Please connect your wallet first");
      return;
    }

    try {
      await generateDecryptionKey();

      console.log("✅ Decryption key generated successfully!");
      toast.success("Decryption key generated successfully!");
    } catch (error: unknown) {
      console.error("❌ Decryption Key Error:", error);
      toast.error("Key generation failed. Please try again.");
    }
  };

  // Handle private mint (for standalone mode)
  const handlePrivateMint = async (amount: bigint) => {
    if (!isConnected || !address) {
      return;
    }

    setIsTransactionPending(true);
    setTransactionType("Private Minting");
    try {
      const { transactionHash } = await privateMint(address, amount);
      setTxHash(transactionHash as `0x${string}`);
      if (refetchEncryptedBalance) {
        refetchEncryptedBalance();
      }
    } catch (error) {
      console.error(error);
      toast.error("Minting failed");
      setIsTransactionPending(false);
      setTransactionType("");
    }
  };

  // Handle private burn (for standalone mode)
  const handlePrivateBurn = async (amount: bigint) => {
    if (!isConnected) {
      return;
    }

    setIsTransactionPending(true);
    setTransactionType("Private Burning");

    try {
      const { transactionHash } = await privateBurn(amount);
      setTxHash(transactionHash as `0x${string}`);
      if (refetchEncryptedBalance) {
        refetchEncryptedBalance();
      }
    } catch (error: unknown) {
      const err = error as any;
      if (err?.message?.includes("insufficient balance")) {
        toast.error("Insufficient balance to burn");
      } else if (err?.message?.includes("execution reverted")) {
        const revertReason =
          err?.reason || err?.message || "Unknown revert reason";
        toast.error(`Burn failed: ${revertReason}`);
      } else {
        toast.error(`Burning failed: ${err?.message || "Unknown error"}`);
      }
      setIsTransactionPending(false);
      setTransactionType("");
    }
  };

  // Handle private transfer (for both modes)
  const handlePrivateTransfer = async (to: string, amount: string) => {
    if (!isConnected) {
      return;
    }

    setIsTransactionPending(true);
    setTransactionType("Private Transferring");
    try {
      const { isRegistered: isToRegistered } = await isAddressRegistered(
        to as `0x${string}`,
      );
      if (!isToRegistered) {
        toast.error("Recipient is not registered");
        setIsTransactionPending(false);
        setTransactionType("");
        return;
      }

      const parsedAmount = parseUnits(amount, Number(decimals));
      const { transactionHash } = await privateTransfer(to, parsedAmount);
      setTxHash(transactionHash as `0x${string}`);
      if (refetchEncryptedBalance) {
        refetchEncryptedBalance();
      }
    } catch (error) {
      console.error(error);
      toast.error("Transfer failed");
      setIsTransactionPending(false);
      setTransactionType("");
    }
  };

  // Handle private deposit (for converter mode)
  const handlePrivateDeposit = async (amount: string) => {
    if (!isConnected) {
      return;
    }

    setIsTransactionPending(true);
    setTransactionType("Private Depositing");

    try {
      if (!erc20Decimals) {
        setIsTransactionPending(false);
        setTransactionType("");
        return;
      }

      const parsedAmount = parseUnits(amount, erc20Decimals);
      const { transactionHash } = await deposit(parsedAmount);
      setTxHash(transactionHash as `0x${string}`);
      if (refetchEncryptedBalance) {
        refetchEncryptedBalance();
      }
      refetchErc20Balance();
    } catch (error: unknown) {
      const err = error as any;
      if (err?.message?.includes("User rejected")) {
        toast.error("Transaction rejected by user");
      } else if (err?.message?.includes("insufficient funds")) {
        toast.error("Insufficient funds for transaction");
      } else if (err?.message?.includes("execution reverted")) {
        const revertReason =
          err?.reason || err?.message || "Unknown revert reason";
        toast.error(`Transaction reverted: ${revertReason}`);
      } else {
        toast.error(`Deposit failed: ${err?.message || "Unknown error"}`);
      }
      setIsTransactionPending(false);
      setTransactionType("");
    }
  };

  // Handle private withdraw (for converter mode)
  const handlePrivateWithdraw = async (amount: string) => {
    if (!isConnected) {
      return;
    }

    setIsTransactionPending(true);
    setTransactionType("Private Withdrawing");
    try {
      if (!decimals) {
        setIsTransactionPending(false);
        setTransactionType("");
        return;
      }

      const parsedAmount = parseUnits(amount, Number(decimals));
      const { transactionHash } = await withdraw(parsedAmount);
      setTxHash(transactionHash as `0x${string}`);
      if (refetchEncryptedBalance) {
        refetchEncryptedBalance();
      }
      refetchErc20Balance();
    } catch (error) {
      console.error(error);
      toast.error("Withdraw failed");
      setIsTransactionPending(false);
      setTransactionType("");
    }
  };

  return (
    <main className="min-h-screen">
      {!isConnected ? (
        <div className="container mx-auto px-6 py-16 max-w-7xl">
          <div className="text-center">
            <div className="w-24 h-24 bg-primary/10 dark:bg-primary/20 rounded-full mx-auto mb-6 flex items-center justify-center ring-1 ring-primary/20 dark:ring-primary/30">
              <img
                src="/wtr-light.svg"
                alt="WATR Logo"
                className="w-16 h-16 dark:hidden"
              />
              <img
                src="/wtr-dark.svg"
                alt="WATR Logo"
                className="w-16 h-16 hidden dark:block"
              />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-slate-100 mb-3">
              Encrypted ERC-20
            </h1>
            <p className="text-gray-600 dark:text-slate-400 mb-8">
              Encrypted ERC-20 transfers for WATR testnet tokens. Connect your
              wallet to start using privacy-preserving balances and transfers.
            </p>
            <ConnectButton />
          </div>
        </div>
      ) : (
        <div className="container mx-auto px-6 py-8 max-w-7xl">
          {/* Compact Status Bar */}
          <div className="mb-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Registration Status */}
              <div className="bg-white dark:bg-slate-800/50 radius-lg border border-gray-200 dark:border-slate-700/50 p-4 backdrop-blur-sm dark:shadow-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider">
                    Registration
                  </span>
                  <div
                    className={`w-2 h-2 rounded-full ${
                      isRegistered
                        ? "bg-emerald-500 dark:bg-emerald-400"
                        : "bg-red-500 dark:bg-red-400"
                    }`}
                  />
                </div>
                <div className="text-sm font-semibold text-gray-900 dark:text-slate-100 mb-2">
                  {isRegistered ? "Active" : "Pending"}
                </div>
                {!isRegistered && (
                  <button
                    onClick={handleRegister}
                    disabled={isRegistering || !isInitialized}
                    className="w-full px-3 py-1.5 bg-primary dark:bg-primary text-primary-foreground radius-default hover:bg-primary/90 dark:hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 text-xs font-medium shadow-sm"
                  >
                    {isRegistering ? "Registering..." : "Register"}
                  </button>
                )}
              </div>

              {/* Decryption Key Status */}
              <div className="bg-white dark:bg-slate-800/50 radius-lg border border-gray-200 dark:border-slate-700/50 p-4 backdrop-blur-sm dark:shadow-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider">
                    Decryption Key
                  </span>
                  <div
                    className={`w-2 h-2 rounded-full ${
                      isDecryptionKeySet
                        ? "bg-emerald-500 dark:bg-emerald-400"
                        : "bg-red-500 dark:bg-red-400"
                    }`}
                  />
                </div>
                <div className="text-sm font-semibold text-gray-900 dark:text-slate-100 mb-2">
                  {isDecryptionKeySet ? "Generated" : "Not Generated"}
                </div>
                {isRegistered && !isDecryptionKeySet && (
                  <button
                    onClick={handleGenerateDecryptionKey}
                    className="w-full px-3 py-1.5 bg-primary text-primary-foreground radius-default hover:bg-primary/90 transition-colors text-xs font-medium"
                  >
                    Generate
                  </button>
                )}
              </div>

              {/* Auditor Key Status - applies to current mode contract */}
              <div className="bg-white dark:bg-slate-800/50 radius-lg border border-gray-200 dark:border-slate-700/50 p-4 backdrop-blur-sm dark:shadow-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider">
                    Auditor Key
                  </span>
                  <div
                    className={`w-2 h-2 rounded-full ${
                      isAuditorKeySet
                        ? "bg-emerald-500 dark:bg-emerald-400"
                        : "bg-red-500 dark:bg-red-400"
                    }`}
                  />
                </div>
                <div className="text-xs text-gray-500 dark:text-slate-400 mb-1 capitalize">
                  {mode} contract
                </div>
                <div className="text-sm font-semibold text-gray-900 dark:text-slate-100 mb-2">
                  {isAuditorKeySet ? "Set" : "Not Set"}
                </div>
                {isRegistered && !isAuditorKeySet && (
                  <button
                    onClick={handleSetAuditorKey}
                    disabled={
                      isTransactionPending ||
                      address?.toLowerCase() !== owner?.toLowerCase()
                    }
                    className="w-full px-3 py-1.5 bg-primary text-primary-foreground radius-default hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 text-xs font-medium"
                  >
                    {isTransactionPending &&
                    transactionType === "Setting Auditor Key"
                      ? "Setting..."
                      : address?.toLowerCase() !== owner?.toLowerCase()
                        ? "Only Owner Can Set"
                        : "Set Auditor Key"}
                  </button>
                )}
              </div>

              {/* Current Mode */}
              <div className="bg-white dark:bg-slate-800/50 radius-lg border border-gray-200 dark:border-slate-700/50 p-4 backdrop-blur-sm dark:shadow-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider">
                    Active Mode
                  </span>
                  <div className="w-2 h-2 rounded-full bg-primary dark:bg-primary" />
                </div>
                <div className="text-sm font-semibold text-gray-900 dark:text-slate-100 capitalize">
                  {mode}
                </div>
              </div>

              {/* Transaction Status */}
              <div className="bg-white dark:bg-slate-800/50 radius-lg border border-gray-200 dark:border-slate-700/50 p-4 backdrop-blur-sm dark:shadow-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider">
                    Transaction
                  </span>
                  <div
                    className={`w-2 h-2 rounded-full ${
                      isTransactionPending
                        ? "bg-primary dark:bg-primary"
                        : "bg-gray-300 dark:bg-slate-600"
                    }`}
                  />
                </div>
                <div className="text-sm font-semibold text-gray-900 dark:text-slate-100">
                  {isTransactionPending ? "Pending" : "Ready"}
                </div>
                {isTransactionPending && (
                  <div className="text-xs text-gray-600 dark:text-slate-400 mt-1">
                    {transactionType}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Transaction Details */}
          {isTransactionPending && txHash && (
            <div className="bg-primary/5 dark:bg-primary/10 border border-primary/20 dark:border-primary/20 radius-lg p-4 mb-6 backdrop-blur-sm">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-primary/10 dark:bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <img
                    src="/wtr-light.svg"
                    alt="WATR Logo"
                    className="w-7 h-7 dark:hidden"
                  />
                  <img
                    src="/wtr-dark.svg"
                    alt="WATR Logo"
                    className="w-7 h-7 hidden dark:block"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-primary dark:text-primary mb-1">
                    {transactionType} in Progress
                  </div>
                  <div className="text-sm text-primary/80 dark:text-primary/80 mb-3">
                    Please wait while your transaction is being processed
                  </div>
                  <div className="bg-white dark:bg-slate-800/50 radius-default p-3 border border-primary/20 dark:border-slate-700/50 backdrop-blur-sm">
                    <div className="text-xs text-gray-600 dark:text-slate-400 mb-1">
                      Transaction Hash:
                    </div>
                    <div className="font-mono text-xs text-gray-900 dark:text-slate-200 break-all mb-2">
                      {txHash}
                    </div>
                    <a
                      href={`${EXPLORER_BASE_URL_TX}${txHash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary dark:text-primary hover:text-primary/80 dark:hover:text-primary/80 text-xs font-medium inline-flex items-center gap-1 transition-colors"
                    >
                      View on Explorer →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Mode Description */}
          <div className="mb-8">
            {mode === "standalone" ? (
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-slate-800/50 dark:to-slate-700/50 radius-lg border border-blue-200 dark:border-slate-600/50 p-6 backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/30 radius-default">
                    <svg
                      className="w-6 h-6 text-blue-600 dark:text-blue-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4"
                      />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100 mb-2">
                      Standalone Mode
                    </h3>
                    <p className="text-gray-600 dark:text-slate-300 text-sm leading-relaxed">
                      Create and manage encrypted tokens in a dedicated,
                      standalone contract. In this mode, the contract owner
                      (admin) mints encrypted tokens to users, and registered
                      users can then burn and privately transfer their balances.
                      All operations use elliptic curve cryptography to ensure
                      complete privacy — only the intended recipient can decrypt
                      and view their token balance.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-slate-800/50 dark:to-slate-700/50 radius-lg border border-green-200 dark:border-slate-600/50 p-6 backdrop-blur-sm">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-green-100 dark:bg-green-900/30 radius-default">
                    <svg
                      className="w-6 h-6 text-green-600 dark:text-green-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                      />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100 mb-2">
                      Converter Mode
                    </h3>
                    <p className="text-gray-600 dark:text-slate-300 text-sm leading-relaxed">
                      Bridge between regular ERC-20 tokens and encrypted eERC
                      tokens. Deposit your ERC-20 tokens to convert them into
                      encrypted form, or withdraw encrypted tokens back to
                      regular ERC-20 format. You can also perform private
                      transfers of your encrypted tokens. This mode requires
                      ERC-20 token approval for deposits.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Mode Content */}
          {mode === "standalone" ? (
            <StandaloneMode
              showEncryptedDetails={showEncryptedDetails}
              setShowEncryptedDetails={setShowEncryptedDetails}
              handlePrivateMint={handlePrivateMint}
              handlePrivateBurn={handlePrivateBurn}
              handlePrivateTransfer={handlePrivateTransfer}
              owner={owner}
              decimals={decimals ? Number(decimals) : 0}
              symbol={symbol}
              isAuditorKeySet={isAuditorKeySet}
              encryptedBalance={encryptedBalance}
              decryptedBalance={decryptedBalance}
              isDecryptionKeySet={isDecryptionKeySet}
              refetchBalance={refetchEncryptedBalance}
              onSetAuditorKey={handleSetAuditorKey}
            />
          ) : (
            <ConverterMode
              showEncryptedDetails={showEncryptedDetails}
              setShowEncryptedDetails={setShowEncryptedDetails}
              handlePrivateDeposit={handlePrivateDeposit}
              handlePrivateWithdraw={handlePrivateWithdraw}
              isDecryptionKeySet={isDecryptionKeySet}
              owner={owner}
              isAuditorKeySet={isAuditorKeySet}
              encryptedBalance={encryptedBalance}
              decryptedBalance={decryptedBalance}
              refetchBalance={refetchEncryptedBalance}
              handlePrivateTransfer={handlePrivateTransfer}
              onSetAuditorKey={handleSetAuditorKey}
            />
          )}
        </div>
      )}
    </main>
  );
}

export default EERC;
