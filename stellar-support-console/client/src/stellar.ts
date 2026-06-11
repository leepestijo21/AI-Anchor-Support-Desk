import * as StellarSdk from "@stellar/stellar-sdk";
import type { StellarNetwork } from "./types";

export const NETWORKS: Record<
  StellarNetwork,
  { label: string; horizonUrl: string; networkPassphrase: string }
> = {
  testnet: {
    label: "Testnet",
    horizonUrl: "https://horizon-testnet.stellar.org",
    networkPassphrase: StellarSdk.Networks.TESTNET
  },
  mainnet: {
    label: "Mainnet",
    horizonUrl: "https://horizon.stellar.org",
    networkPassphrase: StellarSdk.Networks.PUBLIC
  }
};

export function isLikelyTransactionHash(value: string): boolean {
  return /^[A-Fa-f0-9]{64}$/.test(value.trim());
}

export function isLikelyAccount(value: string): boolean {
  return /^G[A-Z2-7]{55}$/.test(value.trim());
}

export function classifyInput(value: string): "transaction" | "account" | "reference" {
  const trimmed = value.trim();
  if (isLikelyTransactionHash(trimmed)) return "transaction";
  if (isLikelyAccount(trimmed)) return "account";
  return "reference";
}

export function shorten(value: string, head = 8, tail = 8): string {
  if (value.length <= head + tail + 3) return value;
  return `${value.slice(0, head)}...${value.slice(-tail)}`;
}
