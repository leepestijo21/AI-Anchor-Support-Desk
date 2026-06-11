import {
  AlertTriangle,
  BadgeCheck,
  Clipboard,
  Clock3,
  Copy,
  ExternalLink,
  FileSearch,
  Hash,
  Loader2,
  Network,
  RadioTower,
  ReceiptText,
  RefreshCw,
  Search,
  ShieldAlert,
  Sparkles,
  UserRoundSearch,
  XCircle
} from "lucide-react";
import { useMemo, useState } from "react";
import { lookupSupportCase } from "./api";
import { classifyInput, NETWORKS, shorten } from "./stellar";
import type {
  CaseStatus,
  EvidenceItem,
  LookupResponse,
  StellarNetwork
} from "./types";

function statusLabel(status: CaseStatus): string {
  if (status === "succeeded") return "Succeeded";
  if (status === "failed") return "Failed";
  if (status === "account_found") return "Account found";
  return "Not found";
}

function statusIcon(status: CaseStatus) {
  if (status === "succeeded") return <BadgeCheck size={18} />;
  if (status === "failed") return <XCircle size={18} />;
  if (status === "account_found") return <UserRoundSearch size={18} />;
  return <ShieldAlert size={18} />;
}

function statusClass(status: CaseStatus): string {
  if (status === "succeeded") return "status good";
  if (status === "failed") return "status bad";
  if (status === "account_found") return "status warn";
  return "status missing";
}

function toneClass(item: EvidenceItem): string {
  return item.tone ? `evidence ${item.tone}` : "evidence neutral";
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  }

  return (
    <button className="icon-button" onClick={copy} type="button" title="Copy">
      {copied ? <BadgeCheck size={16} /> : <Copy size={16} />}
    </button>
  );
}

export default function App() {
  const [network, setNetwork] = useState<StellarNetwork>("testnet");
  const [query, setQuery] = useState("");
  const [lookup, setLookup] = useState<LookupResponse | null>(null);
  const [recent, setRecent] = useState<LookupResponse[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const classification = useMemo(() => classifyInput(query), [query]);
  const canLookup = query.trim().length >= 6 && !loading;

  async function runLookup() {
    if (!canLookup) return;
    setError("");
    setLoading(true);

    try {
      const result = await lookupSupportCase({ network, query: query.trim() });
      setLookup(result);
      setRecent((items) => [result, ...items.filter((item) => item.query !== result.query)].slice(0, 4));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Lookup failed.");
    } finally {
      setLoading(false);
    }
  }

  const explorerHref = lookup?.transactionHash
    ? `${NETWORKS[lookup.network].horizonUrl}/transactions/${lookup.transactionHash}`
    : lookup?.accountId
      ? `${NETWORKS[lookup.network].horizonUrl}/accounts/${lookup.accountId}`
      : undefined;

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">
            <RadioTower size={22} />
          </div>
          <div>
            <h1>Stellar Support Console</h1>
            <p>Resolve transaction hashes, accounts, and failed remittance references from Horizon.</p>
          </div>
        </div>

        <div className="network-switch" aria-label="Network">
          {(["testnet", "mainnet"] as StellarNetwork[]).map((item) => (
            <button
              className={network === item ? "selected" : ""}
              key={item}
              onClick={() => setNetwork(item)}
              type="button"
            >
              <Network size={15} />
              {NETWORKS[item].label}
            </button>
          ))}
        </div>
      </header>

      <section className="console-grid">
        <aside className="panel intake-panel">
          <div className="panel-heading">
            <FileSearch size={20} />
            <div>
              <h2>Case input</h2>
              <span>Paste a hash, G account, or remittance reference.</span>
            </div>
          </div>

          <label>
            Lookup value
            <textarea
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
                  void runLookup();
                }
              }}
              placeholder="Example: 64-char transaction hash, G... account, or REM-2026-0018"
              rows={7}
            />
          </label>

          <div className="classification">
            <span>Detected as</span>
            <strong>
              {classification === "transaction" && <Hash size={16} />}
              {classification === "account" && <UserRoundSearch size={16} />}
              {classification === "reference" && <ReceiptText size={16} />}
              {classification}
            </strong>
          </div>

          <button className="primary" disabled={!canLookup} onClick={runLookup} type="button">
            {loading ? <Loader2 className="spin" size={18} /> : <Search size={18} />}
            Run Horizon lookup
          </button>

          <div className="case-note">
            <Sparkles size={17} />
            <p>
              The Rust API checks Horizon first. If no transaction is found, it builds a support-safe
              response from local rules or OpenAI when `OPENAI_API_KEY` is configured.
            </p>
          </div>

          {recent.length > 0 && (
            <div className="recent-list">
              <span className="section-label">Recent checks</span>
              {recent.map((item) => (
                <button
                  key={`${item.network}-${item.query}`}
                  onClick={() => {
                    setNetwork(item.network);
                    setQuery(item.query);
                    setLookup(item);
                  }}
                  type="button"
                >
                  <span className={statusClass(item.status)}>{statusIcon(item.status)}</span>
                  <strong>{shorten(item.query, 7, 6)}</strong>
                </button>
              ))}
            </div>
          )}
        </aside>

        <section className="panel evidence-panel">
          <div className="result-header">
            <div>
              <span className="section-label">Case status</span>
              <h2>{lookup?.headline || "No case loaded"}</h2>
            </div>
            <div className={lookup ? statusClass(lookup.status) : "status idle"}>
              {lookup ? statusIcon(lookup.status) : <Clock3 size={18} />}
              {lookup ? statusLabel(lookup.status) : "Waiting"}
            </div>
          </div>

          {lookup ? (
            <>
              <div className="evidence-grid">
                {lookup.evidence.map((item) => (
                  <div className={toneClass(item)} key={`${item.label}-${item.value}`}>
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                  </div>
                ))}
              </div>

              <div className="timeline">
                <div className="timeline-head">
                  <ReceiptText size={18} />
                  <div>
                    <h3>Horizon evidence</h3>
                    <p>{lookup.checkedAt ? new Date(lookup.checkedAt).toLocaleString() : "Unchecked"}</p>
                  </div>
                </div>

                <div className="detail-rows">
                  <div>
                    <span>Network</span>
                    <strong>{NETWORKS[lookup.network].label}</strong>
                  </div>
                  <div>
                    <span>Source</span>
                    <strong>{lookup.sourceAccount ? shorten(lookup.sourceAccount) : "Unknown"}</strong>
                  </div>
                  <div>
                    <span>Memo</span>
                    <strong>{lookup.memo || "None"}</strong>
                  </div>
                  <div>
                    <span>Fee</span>
                    <strong>{lookup.feeCharged || "Unknown"}</strong>
                  </div>
                </div>

                <div className="operations">
                  {lookup.operations.length > 0 ? (
                    lookup.operations.map((operation) => (
                      <article key={operation.id}>
                        <div className="operation-icon">
                          <RefreshCw size={16} />
                        </div>
                        <div>
                          <strong>{operation.type}</strong>
                          <p>{operation.detail}</p>
                          {(operation.from || operation.to || operation.amount) && (
                            <span>
                              {[operation.amount, operation.asset, operation.from && `from ${shorten(operation.from, 5, 5)}`, operation.to && `to ${shorten(operation.to, 5, 5)}`]
                                .filter(Boolean)
                                .join(" ")}
                            </span>
                          )}
                        </div>
                      </article>
                    ))
                  ) : (
                    <article className="empty-operation">
                      <div className="operation-icon">
                        <AlertTriangle size={16} />
                      </div>
                      <div>
                        <strong>No operation rows available</strong>
                        <p>The lookup did not return transaction operation details.</p>
                      </div>
                    </article>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="empty-state">
              <Hash size={44} />
              <h2>Paste a support artifact to begin.</h2>
              <p>
                A transaction hash gives the strongest answer. Account searches summarize the account
                and recent activity. References are checked against recent transaction memos.
              </p>
            </div>
          )}
        </section>

        <aside className="panel response-panel">
          <div className="panel-heading">
            <Sparkles size={20} />
            <div>
              <h2>Support response</h2>
              <span>{lookup?.aiProvider || "No model used yet"}</span>
            </div>
          </div>

          <div className="response-card">
            <div className="response-tools">
              <span className="section-label">Plain language</span>
              {lookup?.supportResponse && <CopyButton text={lookup.supportResponse} />}
            </div>
            <p>
              {lookup?.supportResponse ||
                "Run a lookup to generate a customer-safe explanation and next support action."}
            </p>
          </div>

          <div className="action-list">
            <span className="section-label">Suggested actions</span>
            {lookup?.actions.length ? (
              lookup.actions.map((action) => (
                <article key={action.label}>
                  <Clipboard size={17} />
                  <div>
                    <strong>{action.label}</strong>
                    <p>{action.detail}</p>
                  </div>
                </article>
              ))
            ) : (
              <article>
                <Clock3 size={17} />
                <div>
                  <strong>Await lookup</strong>
                  <p>Support guidance will appear after Horizon returns a result.</p>
                </div>
              </article>
            )}
          </div>

          {explorerHref && (
            <a className="hash-link" href={explorerHref} rel="noreferrer" target="_blank">
              <ExternalLink size={15} />
              Open in Horizon
            </a>
          )}
        </aside>
      </section>

      {error && <div className="toast error">{error}</div>}
    </main>
  );
}
