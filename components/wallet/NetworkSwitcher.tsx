import { useChainId, useSwitchChain } from "wagmi";
import { watrTestnet } from "../../config/wagmi";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { AlertTriangle, CheckCircle, Network, Loader2 } from "lucide-react";
import { cn } from "../../utils/cn";

interface NetworkSwitcherProps {
  className?: string;
  compact?: boolean;
}

export function NetworkSwitcher({
  className,
  compact = false,
}: NetworkSwitcherProps) {
  const chainId = useChainId();
  const { switchChain, isPending, error } = useSwitchChain();

  const isCorrectNetwork = chainId === watrTestnet.id;
  const currentChainName = getChainName(chainId);

  const handleSwitchNetwork = () => {
    if (!isCorrectNetwork) {
      switchChain({ chainId: watrTestnet.id });
    }
  };

  if (compact) {
    return (
      <div className={cn("flex items-center gap-2", className)}>
        {isCorrectNetwork ? (
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-green-500" />
            <Badge variant="default">WATR Testnet</Badge>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-yellow-500" />
            <Badge variant="destructive">{currentChainName}</Badge>
            <Button
              variant="outline"
              size="sm"
              onClick={handleSwitchNetwork}
              disabled={isPending}
              className="h-8"
            >
              {isPending ? (
                <>
                  <Loader2 className="h-3 w-3 mr-1 animate-spin" />
                  Switching...
                </>
              ) : (
                "Switch to WATR"
              )}
            </Button>
          </div>
        )}
      </div>
    );
  }

  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2">
          <Network className="h-5 w-5" />
          Network Status
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">
              Current Network:
            </span>
            <div className="flex items-center gap-2">
              {isCorrectNetwork ? (
                <>
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <Badge variant="default">WATR Testnet</Badge>
                </>
              ) : (
                <>
                  <AlertTriangle className="h-4 w-4 text-yellow-500" />
                  <Badge variant="destructive">{currentChainName}</Badge>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">
              Required Network:
            </span>
            <Badge variant="outline">WATR Testnet (Chain ID: 92870)</Badge>
          </div>

          {!isCorrectNetwork && (
            <div className="pt-2 space-y-3">
              <div className="p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-yellow-600 dark:text-yellow-400 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-medium text-yellow-800 dark:text-yellow-200">
                      Wrong Network Detected
                    </p>
                    <p className="text-yellow-700 dark:text-yellow-300 mt-1">
                      This application requires the WATR testnet. Please switch
                      your network to continue.
                    </p>
                  </div>
                </div>
              </div>

              <Button
                onClick={handleSwitchNetwork}
                disabled={isPending}
                className="w-full"
                size="lg"
              >
                {isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Switching Network...
                  </>
                ) : (
                  <>
                    <Network className="h-4 w-4 mr-2" />
                    Switch to WATR Testnet
                  </>
                )}
              </Button>

              {error && (
                <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                  <p className="text-sm text-red-800 dark:text-red-200">
                    <strong>Error:</strong> {error.message}
                  </p>
                </div>
              )}
            </div>
          )}

          {isCorrectNetwork && (
            <div className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                <p className="text-sm text-green-800 dark:text-green-200">
                  <strong>Connected to WATR Testnet</strong> - You're ready to
                  use all features!
                </p>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

// Helper function to get chain name
function getChainName(chainId: number): string {
  const chainNames: Record<number, string> = {
    1: "Ethereum Mainnet",
    11155111: "Sepolia",
    5: "Goerli",
    43113: "Avalanche Fuji",
    43114: "Avalanche Mainnet",
    92870: "WATR Testnet",
    137: "Polygon",
    80001: "Mumbai",
  };

  return chainNames[chainId] || `Chain ${chainId}`;
}
