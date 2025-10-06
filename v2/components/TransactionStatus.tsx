import React from "react";
import { Button } from "./ui/button";
import { cn } from "@/utils/cn";

type TransactionState = "pending" | "confirmed" | "failed" | "rejected";

interface TransactionStatusProps {
  state: TransactionState;
  hash?: string;
  blockNumber?: number;
  confirmations?: number;
  error?: string;
  explorerUrl?: string;
  className?: string;
  onRetry?: () => void;
}

const stateConfig = {
  pending: {
    label: "Pending",
    color: "text-yellow-600 dark:text-yellow-400",
    bgColor: "bg-yellow-50 dark:bg-yellow-900/20",
    borderColor: "border-yellow-200 dark:border-yellow-800",
    icon: (
      <div className="h-4 w-4 animate-spin rounded-full border-2 border-yellow-600 border-t-transparent dark:border-yellow-400" />
    ),
  },
  confirmed: {
    label: "Confirmed",
    color: "text-green-600 dark:text-green-400",
    bgColor: "bg-green-50 dark:bg-green-900/20",
    borderColor: "border-green-200 dark:border-green-800",
    icon: (
      <svg
        className="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M5 13l4 4L19 7"
        />
      </svg>
    ),
  },
  failed: {
    label: "Failed",
    color: "text-red-600 dark:text-red-400",
    bgColor: "bg-red-50 dark:bg-red-900/20",
    borderColor: "border-red-200 dark:border-red-800",
    icon: (
      <svg
        className="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M6 18L18 6M6 6l12 12"
        />
      </svg>
    ),
  },
  rejected: {
    label: "Rejected",
    color: "text-gray-600 dark:text-gray-400",
    bgColor: "bg-gray-50 dark:bg-gray-900/20",
    borderColor: "border-gray-200 dark:border-gray-800",
    icon: (
      <svg
        className="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728L5.636 5.636"
        />
      </svg>
    ),
  },
};

export function TransactionStatus({
  state,
  hash,
  blockNumber,
  confirmations,
  error,
  explorerUrl,
  className,
  onRetry,
}: TransactionStatusProps) {
  const config = stateConfig[state];

  const getExplorerLink = () => {
    if (!hash || !explorerUrl) return null;
    return `${explorerUrl}/tx/${hash}`;
  };

  const formatHash = (hash: string) => {
    return `${hash.slice(0, 6)}...${hash.slice(-4)}`;
  };

  return (
    <div
      className={cn(
        "rounded-lg border p-4",
        config.bgColor,
        config.borderColor,
        className
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={config.color}>{config.icon}</div>
          <div>
            <div className={cn("font-medium", config.color)}>
              {config.label}
            </div>
            {hash && (
              <div className="text-sm text-muted-foreground">
                Hash: {formatHash(hash)}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {state === "failed" && onRetry && (
            <Button variant="outline" size="sm" onClick={onRetry}>
              Retry
            </Button>
          )}

          {hash && getExplorerLink() && (
            <Button variant="outline" size="sm" asChild>
              <a
                href={getExplorerLink()!}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1"
              >
                <svg
                  className="h-3 w-3"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
                Explorer
              </a>
            </Button>
          )}
        </div>
      </div>

      {blockNumber && (
        <div className="mt-2 text-sm text-muted-foreground">
          Block: #{blockNumber.toLocaleString()}
          {confirmations !== undefined && (
            <span className="ml-2">
              ({confirmations} confirmation{confirmations !== 1 ? "s" : ""})
            </span>
          )}
        </div>
      )}

      {error && (
        <div className="mt-2 text-sm text-destructive">Error: {error}</div>
      )}
    </div>
  );
}
