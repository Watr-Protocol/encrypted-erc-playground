import { useEffect, useState } from "react";
import {
  useAccount,
  useReadContract,
  useWaitForTransactionReceipt,
  useWriteContract,
} from "wagmi";
import { toast } from "sonner";
import { isAddress, parseUnits } from "viem";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Badge } from "../ui/badge";
import {
  IconSend,
  IconDownload,
  IconUpload,
  IconEye,
  IconEyeOff,
  IconCopy,
  IconCheck,
  IconCoins,
} from "@tabler/icons-react";
import { formatDisplayAmount } from "../../utils/helpers";
import { CONTRACTS } from "../../config/contracts";
import { DEMO_TOKEN_ABI, MAX_UINT256 } from "../../utils/constants";
import {
  COPPER_TOKEN_ABI,
  COPPER_TOKEN_DECIMALS,
  COPPER_TOKEN_ADDRESS,
} from "../../config/copperToken";

interface ConverterModeProps {
  showEncryptedDetails: boolean;
  setShowEncryptedDetails: (show: boolean) => void;
  handlePrivateDeposit: (amount: string) => Promise<void>;
  handlePrivateWithdraw: (amount: string) => Promise<void>;
  isDecryptionKeySet: boolean;
  owner: string;
  isAuditorKeySet: boolean;
  encryptedBalance: bigint[];
  decryptedBalance: bigint;
  handlePrivateTransfer: (to: string, amount: string) => Promise<void>;
  onSetAuditorKey?: () => void;
}

export function ConverterMode({
  showEncryptedDetails,
  setShowEncryptedDetails,
  handlePrivateDeposit,
  handlePrivateWithdraw,
  isDecryptionKeySet,
  owner,
  isAuditorKeySet,
  encryptedBalance,
  decryptedBalance,
  handlePrivateTransfer,
  onSetAuditorKey,
}: ConverterModeProps) {
  const [selectedOperation, setSelectedOperation] = useState<string>("deposit");
  const [depositAmount, setDepositAmount] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [transferTo, setTransferTo] = useState("");
  const [transferAmount, setTransferAmount] = useState("");
  const [copied, setCopied] = useState<string | null>(null);
  const [loading, setLoading] = useState<string>("");

  const { address } = useAccount();
  const { writeContractAsync: writeApprove } = useWriteContract();
  const { writeContractAsync: writeRequestTokens } = useWriteContract();

  const [approveHash, setApproveHash] = useState<`0x${string}` | undefined>();
  const [requestHash, setRequestHash] = useState<`0x${string}` | undefined>();

  // Read ERC20 token data
  const { data: erc20Balance, refetch: refetchErc20Balance } = useReadContract({
    address: CONTRACTS.ERC20,
    abi: DEMO_TOKEN_ABI,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
    query: { enabled: Boolean(address) },
  }) as { data: bigint; refetch: () => void };

  const { data: erc20Allowance, refetch: refetchAllowance } = useReadContract({
    address: CONTRACTS.ERC20,
    abi: DEMO_TOKEN_ABI,
    functionName: "allowance",
    args: address ? [address, CONTRACTS.EERC_CONVERTER] : undefined,
    query: { enabled: Boolean(address) },
  }) as { data: bigint; refetch: () => void };

  const { data: erc20Symbol } = useReadContract({
    address: CONTRACTS.ERC20,
    abi: DEMO_TOKEN_ABI,
    functionName: "symbol",
  }) as { data: string };

  const { data: erc20Decimals } = useReadContract({
    address: CONTRACTS.ERC20,
    abi: DEMO_TOKEN_ABI,
    functionName: "decimals",
  }) as { data: number };

  const { isSuccess: approveSuccess } = useWaitForTransactionReceipt({
    hash: approveHash,
    query: { enabled: Boolean(approveHash) },
    confirmations: 1,
  });

  const { isSuccess: requestSuccess } = useWaitForTransactionReceipt({
    hash: requestHash,
    query: { enabled: Boolean(requestHash) },
    confirmations: 1,
  });

  const handleCopy = async (text: string, id: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const formatAllowanceDisplay = (
    allowance: bigint | undefined,
    decimals: number | undefined,
    symbol: string | undefined,
  ) => {
    if (!allowance || !decimals) return "Loading...";

    // Check if allowance is MAX_UINT256 (unlimited approval)
    if (allowance === MAX_UINT256) {
      return "MAX";
    }

    // Format normal allowance amounts
    return `${formatDisplayAmount(allowance, decimals)}${
      symbol ? ` ${symbol}` : ""
    }`;
  };

  const handleApprove = async () => {
    try {
      setLoading("approve");
      toast.info("Approve in progress...");

      const hash = await writeApprove({
        address: CONTRACTS.ERC20,
        abi: DEMO_TOKEN_ABI,
        functionName: "approve",
        args: [CONTRACTS.EERC_CONVERTER, MAX_UINT256],
      });

      setApproveHash(hash);
      toast.success("Approval transaction submitted successfully!");
    } catch (error) {
      console.error("Approval failed:", error);
      toast.error("Approval transaction failed. Please try again.");
    } finally {
      setLoading("");
    }
  };

  const handleRequestTokens = async () => {
    if (!address) {
      toast.error("Connect your wallet to request Copper Tokens.");
      return;
    }

    // Use either the on-chain decimals (if loaded) or the known constant.
    const decimals = erc20Decimals ?? COPPER_TOKEN_DECIMALS;

    try {
      setLoading("request");
      toast.info("Requesting 100 Copper Tokens...");

      const amount = parseUnits("100", decimals);

      const hash = await writeRequestTokens({
        address: COPPER_TOKEN_ADDRESS,
        abi: COPPER_TOKEN_ABI,
        functionName: "mintLimited",
        args: [address, amount],
      });

      setRequestHash(hash);
      toast.success("Copper token request submitted successfully!");
    } catch (error) {
      console.error("Request Copper Tokens failed:", error);
      toast.error("Copper token request failed. Please try again.");
    } finally {
      setLoading("");
    }
  };

  useEffect(() => {
    if (approveSuccess) {
      refetchAllowance();
    }
  }, [approveSuccess, refetchAllowance]);

  useEffect(() => {
    if (requestSuccess) {
      refetchErc20Balance();
    }
  }, [requestSuccess, refetchErc20Balance]);

  const handleDeposit = async () => {
    if (!isAuditorKeySet) {
      toast.error(
        "Auditor key is not set for this contract. Ask the admin to set it before depositing.",
      );
      return;
    }
    if (!depositAmount) {
      toast.error("Please enter a valid deposit amount");
      return;
    }

    try {
      setLoading("deposit");
      await handlePrivateDeposit(depositAmount);
      setDepositAmount("");
    } catch (error: unknown) {
      console.error("Deposit failed:", error);
      const err = error as { details?: string } | { message?: string } | unknown;
      const details = (err as { details?: string }).details;
      const isUserRejected = typeof details === "string" && details.includes("User rejected");
      toast.error(isUserRejected ? "Transaction rejected" : "Deposit failed");
    } finally {
      setLoading("");
    }
  };

  const handleWithdraw = async () => {
    if (!isAuditorKeySet) {
      toast.error(
        "Auditor key is not set for this contract. Ask the admin to set it before withdrawing.",
      );
      return;
    }
    if (!withdrawAmount) {
      toast.error("Please enter withdrawal amount");
      return;
    }

    try {
      setLoading("withdraw");
      await handlePrivateWithdraw(withdrawAmount);
      setWithdrawAmount("");
    } catch (error: unknown) {
      console.error("Withdraw failed:", error);
      const message = (error as { message?: string }).message;
      const isUserRejected =
        typeof message === "string" && message.includes("User rejected");
      toast.error(
        isUserRejected ? "Transaction rejected" : "Withdrawal failed",
      );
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
      toast.error("Please enter transfer amount and recipient address");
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
      setTransferAmount("");
      setTransferTo("");
    } catch (error: unknown) {
      console.error("Transfer failed:", error);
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
    setter: (value: string) => void,
  ) => {
    const trimmedValue = value.trim();
    if (/^\d*\.?\d{0,2}$/.test(trimmedValue)) {
      setter(trimmedValue);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Top Row - Contract & ERC-20 Information */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Contract Information */}
        <Card className="border border-gray-200 dark:border-slate-700/50 bg-white dark:bg-slate-800/50 backdrop-blur-sm dark:shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <IconDownload size={18} className="text-primary" />
              Converter Mode Contract
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-slate-400">
              Convert between ERC-20 tokens and encrypted eERC tokens
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider">
                  Contract Owner
                </Label>
                <div className="flex items-center gap-2">
                  <code className="text-xs bg-gray-50 dark:bg-slate-900/50 px-2 py-1.5 rounded border border-gray-200 dark:border-slate-600/50 flex-1 truncate font-mono text-gray-900 dark:text-slate-200">
                    {owner
                      ? `${owner.slice(0, 6)}...${owner.slice(-4)}`
                      : "Loading..."}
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
              <div className="space-y-2">
                <Label className="text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider">
                  Contract Address
                </Label>
                <div className="flex items-center gap-2">
                  <code className="text-xs bg-gray-50 dark:bg-slate-900/50 px-2 py-1.5 rounded border border-gray-200 dark:border-slate-600/50 flex-1 truncate font-mono text-gray-900 dark:text-slate-200">
                    {CONTRACTS.EERC_CONVERTER}
                  </code>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 w-7 p-0"
                    onClick={() =>
                      handleCopy(CONTRACTS.EERC_CONVERTER, "contract")
                    }
                  >
                    {copied === "contract" ? (
                      <IconCheck size={12} className="text-primary" />
                    ) : (
                      <IconCopy size={12} />
                    )}
                  </Button>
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

        {/* ERC-20 Token Information */}
        <Card className="border border-gray-200 dark:border-slate-700/50 bg-white dark:bg-slate-800/50 backdrop-blur-sm dark:shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg font-semibold flex items-center gap-2">
              <IconCoins size={18} className="text-primary" />
              ERC-20 Token Information
            </CardTitle>
            <CardDescription className="text-sm text-gray-600 dark:text-slate-400">
              Manage your ERC-20 tokens for conversion
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-1">
                  <Label className="text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider">
                    Token Symbol
                  </Label>
                  <Badge variant="outline" className="text-xs">
                    {erc20Symbol || "Loading..."}
                  </Badge>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider">
                    Decimals
                  </Label>
                  <Badge variant="outline" className="text-xs">
                    {erc20Decimals?.toString() || "Loading..."}
                  </Badge>
                </div>
                <div className="space-y-1">
                  <Label className="text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider">
                    Your Balance
                  </Label>
                  <div className="text-lg font-bold text-primary dark:text-primary">
                    {erc20Balance && erc20Decimals
                      ? formatDisplayAmount(erc20Balance, erc20Decimals)
                      : "0.00"}
                    {erc20Symbol && ` ${erc20Symbol}`}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <Label className="text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider">
                    Allowance
                  </Label>
                  <div className="flex items-center gap-2">
                    <div className="font-semibold text-sm">
                      {formatAllowanceDisplay(
                        erc20Allowance,
                        erc20Decimals,
                        erc20Symbol,
                      )}
                    </div>
                    <Button
                      onClick={handleApprove}
                      variant="outline"
                      size="sm"
                      className="h-7 text-xs shadow-sm"
                      disabled={loading === "approve"}
                    >
                      {loading === "approve" ? "Approving..." : "Approve All"}
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider">
                    Request Copper Tokens
                  </Label>
                  <div className="flex items-center gap-2">
                    <div className="text-xs text-gray-600 dark:text-slate-400 flex-1">
                      Request 100 Copper Tokens to test converter mode.
                    </div>
                    <Button
                      onClick={handleRequestTokens}
                      variant="outline"
                      size="sm"
                      className="h-7 text-xs shadow-sm"
                      disabled={loading === "request"}
                    >
                      {loading === "request"
                        ? "Requesting..."
                        : "Request Copper Tokens"}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Middle Row - Encrypted Balance */}
      <div className="mb-6">
        <Card className="border border-gray-200 dark:border-slate-700/50 bg-white dark:bg-slate-800/50 backdrop-blur-sm dark:shadow-lg">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <IconEye size={18} className="text-primary" />
                  Encrypted Balance
                </CardTitle>
                <CardDescription className="text-sm text-gray-600 dark:text-slate-400">
                  Your private eERC token balance
                </CardDescription>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowEncryptedDetails(!showEncryptedDetails)}
                className="text-xs"
                disabled={encryptedBalance.length === 0}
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
            {showEncryptedDetails && encryptedBalance && (
              <div className="mb-4 p-3 bg-gray-50 dark:bg-slate-900/30 radius-default border border-gray-200 dark:border-slate-600/30 backdrop-blur-sm">
                <Label className="text-xs font-medium text-gray-500 dark:text-slate-400 uppercase tracking-wider mb-2 block">
                  Encrypted Balance Points
                </Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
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

            <div className="space-y-2">
              <Label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                Decrypted Balance
              </Label>
              <div className="text-2xl font-bold text-primary dark:text-primary">
                {formatDisplayAmount(decryptedBalance)}
                {erc20Symbol && ` e.${erc20Symbol}`}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row - Operations */}
      <Card className="border border-gray-200 dark:border-gray-700">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <IconSend size={18} className="text-primary" />
            Operations
          </CardTitle>
          <CardDescription className="text-sm text-gray-600 dark:text-slate-400">
            Convert between ERC-20 and eERC tokens, or perform private
            transfers. All operations are fully encrypted using elliptic curve
            cryptography.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-0">
          <Tabs value={selectedOperation} onValueChange={setSelectedOperation}>
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="deposit" className="text-sm">
                <IconDownload size={14} className="mr-1.5" />
                Deposit
              </TabsTrigger>
              <TabsTrigger value="withdraw" className="text-sm">
                <IconUpload size={14} className="mr-1.5" />
                Withdraw
              </TabsTrigger>
              <TabsTrigger value="transfer" className="text-sm">
                <IconSend size={14} className="mr-1.5" />
                Transfer
              </TabsTrigger>
            </TabsList>

            <TabsContent value="deposit">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="deposit-amount" className="text-sm">
                    Amount to Deposit
                  </Label>
                  <Input
                    id="deposit-amount"
                    type="text"
                    placeholder="Amount in ether (eg. 1.5, 0.01)"
                    value={depositAmount}
                    onChange={(e) =>
                      handleAmountChange(e.target.value, setDepositAmount)
                    }
                  />
                </div>
                <Button
                  onClick={handleDeposit}
                  className="w-full"
                  disabled={
                    !depositAmount ||
                    loading === "deposit" ||
                    !isDecryptionKeySet
                  }
                >
                  <IconDownload size={16} className="mr-2" />
                  {loading === "deposit"
                    ? "Depositing..."
                    : "Deposit & Encrypt"}
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="withdraw">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="withdraw-amount" className="text-sm">
                    Amount to Withdraw
                  </Label>
                  <Input
                    id="withdraw-amount"
                    type="text"
                    placeholder="Amount in ether (eg. 1.5, 0.01)"
                    value={withdrawAmount}
                    onChange={(e) =>
                      handleAmountChange(e.target.value, setWithdrawAmount)
                    }
                  />
                </div>
                <Button
                  onClick={handleWithdraw}
                  className="w-full"
                  disabled={
                    !withdrawAmount ||
                    loading === "withdraw" ||
                    !isDecryptionKeySet
                  }
                >
                  <IconUpload size={16} className="mr-2" />
                  {loading === "withdraw"
                    ? "Withdrawing..."
                    : "Decrypt & Withdraw"}
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="transfer">
              <div className="space-y-4">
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
