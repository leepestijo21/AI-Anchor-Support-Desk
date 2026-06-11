export type StellarNetwork = "testnet" | "mainnet";

export type LookupKind = "transaction" | "account" | "reference";

export type CaseStatus = "succeeded" | "failed" | "not_found" | "account_found";

export interface LookupRequest {
  network: StellarNetwork;
  query: string;
}

export interface EvidenceItem {
  label: string;
  value: string;
  tone?: "neutral" | "good" | "warn" | "bad";
}

export interface OperationSummary {
  id: string;
  type: string;
  from?: string;
  to?: string;
  asset?: string;
  amount?: string;
  detail: string;
}

export interface SupportAction {
  label: string;
  detail: string;
}

export interface LookupResponse {
  network: StellarNetwork;
  query: string;
  lookupKind: LookupKind;
  status: CaseStatus;
  headline: string;
  supportResponse: string;
  aiProvider: string;
  checkedAt: string;
  horizonUrl: string;
  transactionHash?: string;
  accountId?: string;
  reference?: string;
  ledger?: number;
  createdAt?: string;
  memo?: string;
  feeCharged?: string;
  resultCode?: string;
  sourceAccount?: string;
  successful?: boolean;
  evidence: EvidenceItem[];
  operations: OperationSummary[];
  actions: SupportAction[];
}
