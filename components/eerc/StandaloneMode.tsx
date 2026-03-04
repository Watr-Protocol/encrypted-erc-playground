import { useState } from "react";
import { toast } from "sonner";
import { isAddress } from "viem";
import { useAccount } from "wagmi";
import { Button } from "../ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Badge } from "../ui/badge";
import { formatDisplayAmount, formatAmount } from "../../utils/helpers";
import {
  IconCoins,
  IconFlame,
  IconSend,
  IconEye,
  IconEyeOff,
  IconCopy,
  IconCheck,
} from "@tabler/icons-react";

interface StandaloneModeProps {
  showEncryptedDetails: boolean;
  setShowEncryptedDetails: (show: boolean) => void;
  handlePrivateMint: (amount: bigint) => Promise<void>;
  handlePrivateBurn: (amount: bigint) => Promise<void>;
  handlePrivateTransfer: (to: string, amount: string) => Promise<void>;
  owner: string;
  decimals: number;
  symbol: string;
  isAuditorKeySet: boolean;
  encryptedBalance: bigint[];
  decryptedBalance: bigint;
  isDecryptionKeySet: boolean;
  onSetAuditorKey?: () => void;
}

export function StandaloneMode({
  showEncryptedDetails,
  setShowEncryptedDetails,
  handlePrivateMint,
  handlePrivateBurn,
  handlePrivateTransfer,
  owner,
  decimals,
  symbol,
  isAuditorKeySet,
  encryptedBalance,
  decryptedBalance,
  isDecryptionKeySet,
  onSetAuditorKey,
}: StandaloneModeProps) {
  const { address } = useAccount();
  const [selectedOperation, setSelectedOperation] = useState<string>("mint");
  const [mintAmount, setMintAmount] = useState("");
  const [burnAmount, setBurnAmount] = useState("");
  const [transferTo, setTransferTo] = useState("");
  const [transferAmount, setTransferAmount] = useState("");
  const [copied, setCopied] = useState<string | null>(null);
  const [loading, setLoading] = useState<string>("");

  const handleCopy = async (text: string, id: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleMint = async () => {
    if (!isAuditorKeySet) {
      toast.error(
        "Auditor key is not set for this contract. Ask the admin to set it before minting.",
      );
      return;
    }
    if (!mintAmount) {
      toast.error("Please enter amount to mint");
      return;
    }

    try {
      setLoading("mint");
      const amount = formatAmount(mintAmount);
      await handlePrivateMint(amount);
      setMintAmount("");
    } catch (error: unknown) {
      console.error("Mint error:", error);
      const err = error as { reason?: string; message?: string };
      const errorMessage = err.reason || err.message || "Mint failed";
      toast.error(errorMessage);
    } finally {
      setLoading("");
    }
  };

  const handleBurn = async () => {
    if (!isAuditorKeySet) {
      toast.error(
        "Auditor key is not set for this contract. Ask the admin to set it before burning.",
      );
      return;
    }
    if (!burnAmount || !decimals) {
      toast.error("Please enter amount to burn");
      return;
    }

    try {
      setLoading("burn");
      const amount = formatAmount(burnAmount);
      await handlePrivateBurn(amount);
      setBurnAmount("");
    } catch (error: unknown) {
      console.error("Burn error:", error);
      const details = (error as { details?: string }).details;
      const isUserRejected =
        typeof details === "string" && details.includes("User rejected");
      toast.error(isUserRejected ? "Transaction rejected" : "Burn failed");
    } finally {
      setLoading("");
    }
  };

  const handleTransfer = async () => {
    if (!isAuditorKeySet) {
      toast.error(
        "Auditor key is not set for this contract. Ask the admin to set it before transferring.",
      );
      return;
    }
    if (!transferAmount || !transferTo) {
      toast.error("Please fill in all fields");
      return;
    }

    // Validate recipient address
    if (!isAddress(transferTo)) {
      toast.error("Please enter a valid Ethereum address");
      return;
    }

    // Check if trying to transfer to self
    if (transferTo.toLowerCase() === address?.toLowerCase()) {
      toast.error("You cannot transfer tokens to yourself");
      return;
    }

    try {
      setLoading("transfer");
      await handlePrivateTransfer(transferTo, transferAmount);
      setTransferTo("");
      setTransferAmount("");
    } catch (error: unknown) {
      console.error("Transfer error:", error);
      const details = (error as { details?: string }).details;
      const isUserRejected =
        typeof details === "string" && details.includes("User rejected");
      toast.error(isUserRejected ? "Transaction rejected" : "Transfer failed");
    } finally {
      setLoading("");
    }
  };

  // Input validation for amounts (max 2 decimal places)
  const handleAmountChange = (
    value: string,
    setter: (value: string) => void
  ) => {
    const trimmedValue = value.trim();
    if (/^\d*\.?\d{0,2}$/.test(trimmedValue)) {
      setter(trimmedValue);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Top Row - Contract & Balance Information */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Contract Information */}
        <Card className="border border-gray-200 dark:border-slate-700/50 bg-white dark:bg-slate-800/50 backdrop-blur-sm dark:shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <IconCoins size={18} className="text-primary" />
              Contract Information
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-slate-400">
              Standalone encrypted WATR token contract details
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider">
                  Owner
                </Label>
                <div className="flex items-center gap-2">
                  <code className="text-xs bg-gray-50 dark:bg-slate-900/50 px-2 py-1.5 rounded border border-gray-200 dark:border-slate-600/50 flex-1 truncate font-mono text-gray-900 dark:text-slate-200">
                    {owner || "Loading..."}
                  </code>
                  {owner && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 w-7 p-0"
                      onClick={() => handleCopy(owner, "owner")}
                    >
                      {copied === "owner" ? (
                        <IconCheck size={12} className="text-primary" />
                      ) : (
                        <IconCopy size={12} />
                      )}
                    </Button>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <Label className="text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider">
                    Symbol
                  </Label>
                  <Badge variant="outline" className="text-xs">
                    {symbol || "Loading..."}
                  </Badge>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider">
                    Decimals
                  </Label>
                  <Badge variant="outline" className="text-xs">
                    {decimals || "Loading..."}
                  </Badge>
                </div>
              </div>
              <div className="space-y-1">
                <Label className="text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider">
                  Auditor Key Set
                </Label>
                <div className="flex items-center gap-2">
                  <Badge
                    variant={isAuditorKeySet ? "default" : "secondary"}
                    className="text-xs"
                  >
                    {isAuditorKeySet ? "Yes" : "No"}
                  </Badge>
                  {!isAuditorKeySet &&
                    onSetAuditorKey &&
                    address &&
                    owner &&
                    address.toLowerCase() === owner.toLowerCase() && (
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-7 text-[11px] px-2"
                        onClick={onSetAuditorKey}
                      >
                        Set Auditor Key
                      </Button>
                    )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Balance Information */}
        <Card className="border border-gray-200 dark:border-slate-700/50 bg-white dark:bg-slate-800/50 backdrop-blur-sm dark:shadow-lg">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <IconCoins size={18} className="text-primary" />
                  Balance Information
                </CardTitle>
                <CardDescription className="text-sm text-gray-600 dark:text-slate-400">
                  Your encrypted token balance and details
                </CardDescription>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowEncryptedDetails(!showEncryptedDetails)}
                className="text-xs"
                disabled={
                  encryptedBalance.length === 0 ||
                  encryptedBalance.some((balance) => balance === 0n)
                }
              >
                {showEncryptedDetails ? (
                  <IconEyeOff size={14} />
                ) : (
                  <IconEye size={14} />
                )}
                {showEncryptedDetails ? "Hide" : "Show"} Details
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider">
                  Decrypted Balance
                </Label>
                <div className="text-2xl font-bold text-primary dark:text-primary">
                  {formatDisplayAmount(decryptedBalance)}
                  {symbol && ` ${symbol}`}
                </div>
              </div>
              {showEncryptedDetails && encryptedBalance && (
                <div className="p-3 bg-gray-50 dark:bg-slate-900/30 radius-default border border-gray-200 dark:border-slate-600/30 backdrop-blur-sm">
                  <Label className="text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider mb-2 block">
                    Encrypted Balance Points
                  </Label>
                  <div className="grid grid-cols-1 gap-3">
                    <div className="space-y-1">
                      <Label className="text-xs text-gray-400 dark:text-slate-500">
                        C1 Point
                      </Label>
                      <div className="text-xs font-mono space-y-1">
                        <div className="bg-white dark:bg-slate-800/50 p-2 rounded border border-gray-200 dark:border-slate-600/50">
                          <span className="text-gray-500 dark:text-slate-400">
                            x:{" "}
                          </span>
                          <span className="break-all text-gray-900 dark:text-slate-200">
                            {encryptedBalance[0]?.toString() || "0"}
                          </span>
                        </div>
                        <div className="bg-white dark:bg-slate-800/50 p-2 rounded border border-gray-200 dark:border-slate-600/50">
                          <span className="text-gray-500 dark:text-slate-400">
                            y:{" "}
                          </span>
                          <span className="break-all text-gray-900 dark:text-slate-200">
                            {encryptedBalance[1]?.toString() || "0"}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <Label className="text-xs text-gray-400 dark:text-slate-500">
                        C2 Point
                      </Label>
                      <div className="text-xs font-mono space-y-1">
                        <div className="bg-white dark:bg-slate-800/50 p-2 rounded border border-gray-200 dark:border-slate-600/50">
                          <span className="text-gray-500 dark:text-slate-400">
                            x:{" "}
                          </span>
                          <span className="break-all text-gray-900 dark:text-slate-200">
                            {encryptedBalance[2]?.toString() || "0"}
                          </span>
                        </div>
                        <div className="bg-white dark:bg-slate-800/50 p-2 rounded border border-gray-200 dark:border-slate-600/50">
                          <span className="text-gray-500 dark:text-slate-400">
                            y:{" "}
                          </span>
                          <span className="break-all text-gray-900 dark:text-slate-200">
                            {encryptedBalance[3]?.toString() || "0"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row - Operations */}
      <Card className="border border-gray-200 dark:border-gray-700">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <IconSend size={18} className="text-primary" />
            eERC Operations
          </CardTitle>
          <CardDescription className="text-sm text-gray-600 dark:text-slate-400">
            Perform private operations on your encrypted tokens. All operations
            are fully encrypted using elliptic curve cryptography.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <Tabs value={selectedOperation} onValueChange={setSelectedOperation}>
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="mint" className="text-sm">
                <IconCoins size={14} className="mr-1.5" />
                Mint
              </TabsTrigger>
              <TabsTrigger value="burn" className="text-sm">
                <IconFlame size={14} className="mr-1.5" />
                Burn
              </TabsTrigger>
              <TabsTrigger value="transfer" className="text-sm">
                <IconSend size={14} className="mr-1.5" />
                Transfer
              </TabsTrigger>
            </TabsList>

            <TabsContent value="mint">
              <div className="space-y-4">
                <div className="space-y-4">
                  <div className="p-3 bg-blue-50 dark:bg-blue-950/30 rounded-lg border border-blue-200 dark:border-blue-800/30">
                    <p className="text-sm text-blue-800 dark:text-blue-200 leading-relaxed">
                      In private minting, a zero-knowledge proof is generated to
                      prove that the encrypted amount is valid with respect to
                      your public key using ElGamal encryption. The resulting
                      ElGamal ciphertext is homomorphically added to your
                      current balance, allowing you to increase your encrypted
                      balance without revealing any amounts.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="mint-amount" className="text-sm">
                      Amount to Mint
                    </Label>
                    <Input
                      id="mint-amount"
                      type="text"
                      placeholder="100.00"
                      value={mintAmount}
                      onChange={(e) =>
                        handleAmountChange(e.target.value, setMintAmount)
                      }
                    />
                  </div>
                </div>
                <Button
                  onClick={handleMint}
                  className="w-full"
                  disabled={
                    !mintAmount || loading === "mint" || !isDecryptionKeySet
                  }
                >
                  <IconCoins size={16} className="mr-2" />
                  {loading === "mint" ? "Minting..." : "Mint Encrypted Tokens"}
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="burn">
              <div className="space-y-4">
                <div className="space-y-4">
                  <div className="p-3 bg-red-50 dark:bg-red-950/30 rounded-lg border border-red-200 dark:border-red-800/30">
                    <p className="text-sm text-red-800 dark:text-red-200 leading-relaxed">
                      To burn tokens, the protocol performs a private transfer
                      to a special identity account with public key (0, 1) — the
                      identity point on the BabyJubjub curve. This dummy account
                      has no corresponding private key, making the transferred
                      tokens permanently inaccessible.
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="burn-amount" className="text-sm">
                      Amount to Burn
                    </Label>
                    <Input
                      id="burn-amount"
                      type="text"
                      placeholder="50.00"
                      value={burnAmount}
                      onChange={(e) =>
                        handleAmountChange(e.target.value, setBurnAmount)
                      }
                    />
                  </div>
                </div>
                <Button
                  onClick={handleBurn}
                  variant="destructive"
                  className="w-full"
                  disabled={
                    !burnAmount || loading === "burn" || !isDecryptionKeySet
                  }
                >
                  <IconFlame size={16} className="mr-2" />
                  {loading === "burn" ? "Burning..." : "Burn Encrypted Tokens"}
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="transfer">
              <div className="space-y-4">
                <div className="space-y-4">
                  <div className="p-3 bg-green-50 dark:bg-green-950/30 rounded-lg border border-green-200 dark:border-green-800/30">
                    <p className="text-sm text-green-800 dark:text-green-200 leading-relaxed">
                      In a private transfer, the recipient's public key is
                      fetched from the protocol and used to encrypt the
                      transferred amount. The sender proves ownership of their
                      current balance by decrypting their ElGamal-encrypted
                      balance and generating a zero-knowledge proof over it.
                      Thanks to ElGamal's additive homomorphism, this update can
                      be performed without revealing any values on-chain.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="transfer-to" className="text-sm">
                        Recipient Address
                      </Label>
                      <Input
                        id="transfer-to"
                        placeholder="0x..."
                        value={transferTo}
                        onChange={(e) => setTransferTo(e.target.value.trim())}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="transfer-amount" className="text-sm">
                        Amount
                      </Label>
                      <Input
                        id="transfer-amount"
                        type="text"
                        placeholder="25.00"
                        value={transferAmount}
                        onChange={(e) =>
                          handleAmountChange(e.target.value, setTransferAmount)
                        }
                      />
                    </div>
                  </div>
                </div>
                <Button
                  onClick={handleTransfer}
                  className="w-full"
                  disabled={
                    !transferAmount ||
                    !transferTo ||
                    loading === "transfer" ||
                    !isDecryptionKeySet
                  }
                >
                  <IconSend size={16} className="mr-2" />
                  {loading === "transfer"
                    ? "Transferring..."
                    : "Transfer Encrypted Tokens"}
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}

export default StandaloneMode;
