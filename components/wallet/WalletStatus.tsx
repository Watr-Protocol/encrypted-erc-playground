import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useAccount, useBalance, useChainId } from "wagmi";
import { watrTestnet } from "../../config/wagmi";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Wallet, AlertCircle, CheckCircle, Copy } from "lucide-react";

import { cn } from "../../utils/cn";

interface WalletStatusProps {
  className?: string;
  showBalance?: boolean;
  compact?: boolean;
}

export function WalletStatus({
  className,
  showBalance = true,
  compact = false,
}: WalletStatusProps) {
  const { address, isConnected } = useAccount();
  const chainId = useChainId();
  const { data: balance } = useBalance({ address });

  const isCorrectNetwork = chainId === watrTestnet.id;

  const copyAddress = async () => {
    if (address) {
      await navigator.clipboard.writeText(address);
    }
  };

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  const formatBalance = (bal: string) => {
    const num = parseFloat(bal);
    return num.toFixed(4);
  };

  if (compact) {
    return (
      <div className={cn("flex items-center gap-2", className)}>
        {isConnected ? (
          <>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                {isCorrectNetwork ? (
                  <CheckCircle className="h-4 w-4 text-green-500" />
                ) : (
                  <AlertCircle className="h-4 w-4 text-yellow-500" />
                )}
                <span className="text-sm font-medium">
                  {formatAddress(address!)}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={copyAddress}
                  className="h-6 w-6 p-0"
                >
                  <Copy className="h-3 w-3" />
                </Button>
              </div>
              {showBalance && balance && (
                <Badge variant="secondary">
                  {formatBalance(balance.formatted)} {balance.symbol}
                </Badge>
              )}
            </div>
            <ConnectButton
              showBalance={false}
              chainStatus="icon"
              accountStatus="avatar"
            />
          </>
        ) : (
          <ConnectButton />
        )}
      </div>
    );
  }

  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2">
          <Wallet className="h-5 w-5" />
          Wallet Status
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {isConnected ? (
          <>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Address:</span>
                <div className="flex items-center gap-2">
                  <code className="text-sm bg-muted px-2 py-1 rounded">
                    {formatAddress(address!)}
                  </code>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={copyAddress}
                    className="h-8 w-8 p-0"
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Network:</span>
                <div className="flex items-center gap-2">
                  {isCorrectNetwork ? (
                    <>
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <Badge variant="default">WATR Testnet</Badge>
                    </>
                  ) : (
                    <>
                      <AlertCircle className="h-4 w-4 text-yellow-500" />
                      <Badge variant="destructive">Wrong Network</Badge>
                    </>
                  )}
                </div>
              </div>

              {showBalance && balance && (
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    Balance:
                  </span>
                  <Badge variant="secondary">
                    {formatBalance(balance.formatted)} {balance.symbol}
                  </Badge>
                </div>
              )}
            </div>

            <div className="pt-2">
              <ConnectButton />
            </div>
          </>
        ) : (
          <div className="text-center space-y-4">
            <div className="text-sm text-muted-foreground">
              Connect your wallet to get started
            </div>
            <ConnectButton />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
