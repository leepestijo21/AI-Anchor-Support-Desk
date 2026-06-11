# StellarX Duplicate-Aware Codex Project Prompts

Checked against open issues in `shashis132/stellarX-workshop` on 2026-06-10. I avoided close duplicates of already-submitted ideas such as split remittance, inheritance switches, emergency fund triggers, POS terminals, QR payment generators, jeepney fare apps, savings vaults, tokenized rice inventory, scholarship payout vaults, freelancer escrow, game funding, esports prize pools, charity receipt apps, and generic aid distribution.

Use any prompt below directly in Codex.

## 1. OFW Remittance Receipt Reconciliation

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: OFW Remittance Receipt Reconciliation
Track: Track 1 - Remittance & Cross-Border Payments
Product type: Remittance record app, not a wallet product
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use `rpc`, not `SorobanRpc`.
- Use `Networks.TESTNET`, Horizon testnet, and `https://soroban-testnet.stellar.org`.
- Dynamically import Freighter APIs.
- Treat `sendTransaction` as submission only. Poll `getTransaction` until SUCCESS or failure.
- Use Horizon for payment history and balances.
- Handle loading, empty, signing, submitting, polling, success, and error states.

Build an app for OFWs who need clean proof that each remittance was sent for a specific household purpose. The sender connects Freighter, chooses a recipient, amount, asset, and purpose tag such as rent, tuition, groceries, or medicine. The app creates a Stellar payment with a memo containing a compact remittance reference. A recipient view loads Horizon history for the recipient address, groups incoming payments by purpose tag, and lets the recipient mark each as acknowledged offchain. The demo must execute a real testnet payment, show finality polling, and display a reconciliation table with tx hash, sender, recipient, purpose, amount, timestamp, and Stellar Expert link.

README must explain the problem, why Stellar public payment history matters, how memos are used, setup steps, network details, limitations, and novelty.
```

## 2. Anchor Corridor Failover Planner

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Anchor Corridor Failover Planner
Track: Track 1 - Remittance & Cross-Border Payments
Product type: Remittance infrastructure tool
Wallet pattern: Freighter for sample payment signing
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use `rpc`, not `SorobanRpc`.
- Use Stellar testnet, Horizon testnet, and Soroban RPC testnet.
- Dynamically import Freighter APIs.
- Poll finality after submitting transactions.
- Keep external anchor data configurable or mocked if live SEP endpoints are unavailable.

Build a remittance operations dashboard that helps a sender or small remittance desk compare corridor options and choose a backup route if one anchor or endpoint is unavailable. The MVP should list configured corridor providers, health status, quoted fee, estimated delivery time, and supported asset. The user selects a route, then the app executes a real Stellar testnet payment to prove the selected route's settlement rail. Include a clear distinction between mocked corridor metadata and real onchain payment execution.

The core Stellar value is standardized, low-cost settlement plus route transparency. Include endpoint config, route health checks, payment preview, signing, submission, finality polling, and tx links.
```

## 3. Remittance Memo Compliance Assistant

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Remittance Memo Compliance Assistant
Track: Track 1 - Remittance & Cross-Border Payments
Product type: Payment app for safer remittance metadata
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use `rpc`, not `SorobanRpc`.
- Use `Networks.TESTNET`.
- Dynamically import Freighter APIs.
- Build, sign, submit, and poll all transactions.
- Use Horizon for balances and transaction history.

Build an app that helps OFWs create remittance payments with correct, privacy-conscious memos. The user enters recipient, amount, asset, and purpose. The app suggests a short memo reference that avoids sensitive personal data, validates memo length/type, previews the transaction, and sends a real Stellar testnet payment. After confirmation, it stores a local remittance record mapping the memo reference to the private purpose note.

The app should teach that memos are public and should not contain sensitive data. Include validation for memo text/hash/id choices, transaction preview, finality polling, and a history table.
```

## 4. Family Allowance Calendar

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Family Allowance Calendar
Track: Track 1 - Remittance & Cross-Border Payments
Product type: Scheduled family remittance planner
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use native Stellar claimable balances where possible.
- Use `rpc`, not `SorobanRpc`.
- Use `Networks.TESTNET`.
- Dynamically import Freighter APIs.
- Poll finality after submission.

Build an app where an OFW creates monthly family allowance releases using multiple claimable balances with future time predicates. The sender chooses recipient, monthly amount, asset, and number of releases. The app builds claimable balance transactions for each scheduled release. The recipient view shows upcoming and claimable allowances and lets the recipient claim when eligible.

This is not an inheritance app and not a generic savings vault. The core demo is scheduled remittance release using claimable balances. Include clear states: scheduled, claimable, claimed, expired or failed.
```

## 5. FX Shock Guard

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: FX Shock Guard
Track: Track 1 - Remittance & Cross-Border Payments
Product type: Remittance quote and guardrail app
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use `rpc`, not `SorobanRpc`.
- Use Reflector or a clean oracle abstraction if live testnet oracle data is unavailable.
- Use Horizon for balances.
- Dynamically import Freighter APIs.
- Poll finality after payment submission.

Build an app that helps remittance senders avoid bad timing when exchange estimates move sharply. The user enters amount, source asset, destination estimate, and recipient. The app reads or mocks an oracle rate, computes a PHP estimate, warns if the rate is outside a configured threshold, then lets the user either wait or send a real testnet payment.

The core Stellar value is combining Stellar settlement with oracle-informed user protection. Include rate module, payment preview, warning states, signing, finality polling, and tx link.
```

## 6. Market Change Credit

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Market Change Credit
Track: Track 2 - Financial Inclusion & Everyday Payments
Product type: Merchant change-credit app, not a POS clone
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use `rpc`, not `SorobanRpc`.
- Use Stellar testnet and Horizon testnet.
- Dynamically import Freighter APIs.
- Poll transaction finality.

Build an app for public market vendors who run out of coins and need to give customers digital change. The merchant enters the cash paid and purchase total. The app calculates change due and sends a tiny XLM/USDC payment or creates a claimable balance for the customer's Stellar address. The customer view shows received change credits and claim status.

This must not be a generic payment terminal. The main flow is returning small change digitally. Include transaction preview, customer address validation, dust amount warnings, finality polling, and change history.
```

## 7. Cooperative Dividend Engine

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Cooperative Dividend Engine
Track: Track 2 - Financial Inclusion & Everyday Payments
Product type: Cooperative payout app
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Stellar multi-operation payments.
- Use Horizon for balances and payout history.
- Dynamically import Freighter APIs.
- Poll transaction finality.

Build an app for a small cooperative that distributes weekly dividends to members based on shares or contribution points. Admin enters member addresses and share units. The app calculates each payout, builds one transaction with multiple payment operations, signs through Freighter, submits, polls finality, and displays a transparent payout ledger.

Avoid generic aid distribution or sports dues. The unique angle is cooperative dividend calculation and transparent payout proof. Include CSV/manual member input, validation, preview totals, and tx links.
```

## 8. Utility Overpayment Refund Router

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Utility Overpayment Refund Router
Track: Track 2 - Financial Inclusion & Everyday Payments
Product type: Refund workflow app
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use `rpc`, not `SorobanRpc`.
- Use Horizon testnet for payment lookup.
- Dynamically import Freighter APIs.
- Poll finality after refund payment.

Build an app for small water, internet, or electric cooperatives that need to refund customer overpayments transparently. Admin records an account reference, billed amount, paid amount, and customer Stellar address. The app calculates refund due, builds a Stellar payment, signs it, submits it, polls finality, and marks the refund completed.

This is not a bills payment app. It focuses only on transparent overpayment refunds. Include refund queue, payment preview, completed tx hash, and Horizon-backed refund history.
```

## 9. Sponsored Reserve Onboarding Booth

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Sponsored Reserve Onboarding Booth
Track: Track 2 - Financial Inclusion & Everyday Payments
Product type: Financial inclusion onboarding tool
Wallet pattern: Freighter or generated testnet account for demo
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use sponsored reserves as the main Stellar primitive.
- Use `rpc`, not `SorobanRpc`.
- Use Horizon for account and balance checks.
- Poll finality after every transaction.

Build an app that demonstrates how an NGO, cooperative, or merchant can sponsor reserve requirements so a new user can receive a trustline-backed asset without needing to understand minimum balances. The demo should create or use a testnet account, show the reserve problem, sponsor a trustline or account reserve, and confirm the result onchain.

The MVP should clearly explain sponsored reserves, show before/after account state, and include transaction finality. Keep it educational and practical.
```

## 10. Cash Collection Reconciliation Board

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Cash Collection Reconciliation Board
Track: Track 2 - Financial Inclusion & Everyday Payments
Product type: Cash-to-onchain reconciliation tool
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Stellar memos and Horizon history.
- Use `rpc`, not `SorobanRpc`.
- Dynamically import Freighter APIs.
- Poll finality after settlement payments.

Build an app for cooperatives that collect cash during the day and settle a matching amount on Stellar at closing time. The collector records cash collections locally, then sends one Stellar settlement payment with a batch memo reference. The app reconciles local cash entries with the onchain settlement transaction.

This is not a POS. The core flow is batch reconciliation: cash log, settlement payment, memo reference, and verified transaction record.
```

## 11. Supplier Invoice Factoring Lite

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Supplier Invoice Factoring Lite
Track: Track 3 - DeFi, Stablecoins & Real-World Assets
Product type: Real-world asset financing prototype
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Soroban only for the invoice state machine.
- Simulate, assemble, sign, submit, and poll Soroban transactions.
- Use Horizon for balances.

Build a prototype where a verified supplier tokenizes a receivable invoice and receives early USDC financing from a buyer. The Soroban contract tracks invoice amount, debtor, funder, discount rate, financed status, and repayment status. MVP actions: create invoice, fund invoice, mark repaid, withdraw repayment.

Avoid generic lending and inventory financing. The specific angle is invoice factoring for supplier receivables. Include contract methods, UI states, and README limitations.
```

## 12. Stablecoin Proof-of-Reserve Board

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Stablecoin Proof-of-Reserve Board
Track: Track 3 - DeFi, Stablecoins & Real-World Assets
Product type: Transparency dashboard
Wallet pattern: No signing required for read-only MVP, optional Freighter for watchlist save
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Horizon to inspect issuer accounts, trustlines, balances, and asset metadata.
- Use `rpc`, not `SorobanRpc`.
- Use testnet assets by default.

Build a read-focused dashboard that lets users enter an asset code and issuer address, then inspect issuer account details, trustline distribution, authorization flags if available, and top holder concentration from Horizon. Include a risk summary that explains what can and cannot be proven from onchain data.

The core Stellar value is transparency around classic assets and issuers. Do not make a generic explorer. Focus on proof-of-reserve style checks for one asset at a time.
```

## 13. Cooperative Equipment Share Registry

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Cooperative Equipment Share Registry
Track: Track 3 - DeFi, Stablecoins & Real-World Assets
Product type: Tokenized real-world asset registry
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Stellar classic assets and trustlines.
- Use Horizon for balances and transfer history.
- Dynamically import Freighter APIs.
- Poll finality after asset transfers.

Build an app where a cooperative represents shares in a shared machine such as a rice mill, freezer, delivery tricycle, or generator as a Stellar classic asset. The issuer mints a fixed number of equipment share tokens. Members create trustlines and receive shares. The app shows ownership distribution and transfer history.

Avoid land titles, vehicle titles, and rice inventory. The specific use case is shared productive equipment. Include issuer setup assumptions, trustline creation, transfers, and clear asset-risk notes.
```

## 14. Community Bond Coupon Distributor

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Community Bond Coupon Distributor
Track: Track 3 - DeFi, Stablecoins & Real-World Assets
Product type: Tokenized community finance prototype
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Stellar classic assets for bond tokens.
- Use multi-operation payments for coupon distributions.
- Use Horizon for holder balances and history.
- Poll finality after transactions.

Build a prototype where a cooperative issues a small testnet community bond token and distributes periodic coupon payments to token holders. MVP flow: issuer configures bond asset, holders create trustlines, issuer sends bond tokens, app reads holder balances, admin calculates coupon amounts, and sends one multi-operation coupon payout.

Keep this as a demo and include legal/compliance limitations in README. The Stellar primitives are custom assets, trustlines, holder discovery, and batch payouts.
```

## 15. AMM Pool Share Risk Explainer

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: AMM Pool Share Risk Explainer
Track: Track 3 - DeFi, Stablecoins & Real-World Assets
Product type: DeFi education and analysis app
Wallet pattern: Read-only MVP, optional Freighter for user balance
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Horizon and Stellar asset data where possible.
- Use Soroswap or Aquarius testnet references only if stable.
- Use `rpc`, not `SorobanRpc`.

Build a tool that explains what a user's AMM pool share means. The user enters or selects a pool and amount of LP shares. The app estimates underlying assets, pool exposure, price movement scenarios, and impermanent loss in plain language. If live pool data is unavailable, create a clean mock data adapter with sample testnet pools.

This is not a swap app. The core value is making Stellar DeFi pool shares understandable. Include formulas, assumptions, and risk disclosures.
```

## 16. AI Remittance Route Explainer

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: AI Remittance Route Explainer
Track: Track 4 - AI-Powered Stellar Apps
Product type: AI-assisted remittance education tool
Wallet pattern: Freighter for optional sample payment
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- AI must explain and validate, not auto-send.
- Use Stellar testnet for any payment demo.
- Dynamically import Freighter APIs.
- Poll finality after submission.

Build an app where a user enters sender country, recipient country, asset, amount, urgency, and whether they prefer cheapest or fastest. The app explains possible Stellar-based remittance route types: direct payment, path payment, anchor-based route, or stablecoin transfer. It then offers one simple testnet payment demo.

AI should produce concise explanations and warnings. The Stellar part must include a real payment preview and optional testnet transaction. No hidden signing or autonomous transfer.
```

## 17. AI Public Memo Privacy Scanner

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: AI Public Memo Privacy Scanner
Track: Track 4 - AI-Powered Stellar Apps
Product type: Payment safety assistant
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- AI must never send transactions automatically.
- Use Stellar memo validation before AI commentary.
- Dynamically import Freighter APIs.
- Poll finality after the user-approved transaction.

Build an app that scans payment memos before sending and warns users if they are about to put sensitive data on a public ledger. The user enters recipient, amount, asset, and memo. The app checks length/type rules, then AI flags possible sensitive content such as phone numbers, full names, medical details, addresses, or account numbers. The user can replace the memo with a safe reference and send the payment.

The core value is AI plus Stellar public-ledger safety. Include deterministic validation, AI warning, transaction preview, manual confirmation, and finality polling.
```

## 18. AI Trustline Safety Coach

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: AI Trustline Safety Coach
Track: Track 4 - AI-Powered Stellar Apps
Product type: AI-assisted asset safety tool
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Stellar classic assets and trustlines.
- Use Horizon to inspect issuer account and asset details.
- Dynamically import Freighter APIs.
- Poll finality after changeTrust.

Build an app that helps a user decide whether to add a trustline to a Stellar asset. The user enters asset code and issuer. The app fetches issuer/account details, checks whether the asset appears configured, explains risks, and uses AI to summarize the asset in plain language. If the user confirms, the app builds a changeTrust transaction and polls finality.

The AI must assist risk understanding, not guarantee safety. Include warnings, issuer display, trustline preview, and README limitations.
```

## 19. AI Soroban Error Translator

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: AI Soroban Error Translator
Track: Track 4 - AI-Powered Stellar Apps
Product type: Developer tool
Wallet pattern: No wallet required for MVP
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use `rpc`, not `SorobanRpc`.
- Include examples for simulation, assembleTransaction, sendTransaction, and polling.
- Do not require mainnet.

Build a developer tool where users paste Soroban or Stellar SDK errors, simulation responses, or transaction statuses. The app classifies the error, explains likely cause, and suggests next debugging steps. Include built-in examples for wrong network passphrase, skipped simulation, expired storage TTL, missing trustline, Freighter SSR import failure, and PENDING not being final success.

The AI does real work by translating Stellar-specific errors into actionable fixes. Include a copyable corrected code pattern for each known gotcha.
```

## 20. AI Anchor Support Desk

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: AI Anchor Support Desk
Track: Track 4 - AI-Powered Stellar Apps
Product type: Support tool for Stellar payment operators
Wallet pattern: No signing required for MVP
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Keep external anchor checks configurable.
- Use Stellar testnet payment examples where needed.
- Use Horizon to inspect transaction hashes.

Build a support dashboard where a user pastes a Stellar transaction hash, account, or failed remittance reference. The app fetches Horizon transaction details, identifies whether the transaction succeeded, failed, or is not found, and AI explains the likely support response in plain language.

The core flow is support diagnosis for Stellar transactions. Include transaction lookup, status explanation, memo display, account links, and a generated support response that avoids exposing sensitive information.
```

## 21. Parametric Disaster Relief Trigger

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Parametric Disaster Relief Trigger
Track: Track 5 - Social Impact
Product type: Disaster relief payout prototype
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Soroban for trigger and payout state.
- Simulate, assemble, sign, submit, and poll contract transactions.
- Use Horizon for balances and payout history.

Build a disaster relief prototype where beneficiaries enroll before a typhoon or flood event. A mock oracle posts a disaster severity level. If the threshold is met, eligible beneficiaries can claim a fixed relief payout. Contract methods: enroll, setDisasterSignal, claimRelief, getStatus.

Avoid generic aid distribution. The unique angle is parametric trigger-based release. Include mock oracle UI, eligibility state, claim state, and finality polling.
```

## 22. Medical Supply Cold-Chain Breach Log

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Medical Supply Cold-Chain Breach Log
Track: Track 5 - Social Impact
Product type: Health supply transparency app
Wallet pattern: Freighter for authorized reporter signing
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Soroban for signed event records or compact hash storage.
- Simulate and poll all contract transactions.
- Do not store private patient data onchain.

Build an app for clinics tracking vaccine or medicine cold-chain breaches. An authorized reporter records shipment ID hash, location code, temperature breach flag, and timestamp. The contract stores a compact immutable breach record. Viewers can verify whether a shipment hash has any breach reports.

The core value is tamper-evident health logistics. Include reporter authorization, hash-only storage, breach creation, record lookup, and privacy notes.
```

## 23. School Club Budget Ledger

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: School Club Budget Ledger
Track: Track 5 - Social Impact
Product type: Transparent student organization finance app
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Stellar payments, memos, and Horizon history.
- Dynamically import Freighter APIs.
- Poll finality after payments.

Build an app for student organizations to track club funds transparently. Officers receive contributions to a club wallet and make payouts with purpose memos. Members can view inflows, outflows, running balance, purpose tags, and tx links from Horizon.

Avoid scholarship disbursement and school fee fund duplicates. The focus is student club operating budgets. Include member read-only view, officer payout flow, memo references, and README guidance.
```

## 24. Harvest Forward Contract

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Harvest Forward Contract
Track: Track 5 - Social Impact
Product type: Agriculture forward-sale prototype
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Soroban for forward contract state.
- Simulate, assemble, sign, submit, and poll all Soroban transactions.
- Use Horizon for balances.

Build an app where a buyer prepays for a future harvest quantity at an agreed price, and a farmer claims payment when delivery is verified. Contract state includes farmer, buyer, crop, quantity, price, delivery deadline, verifier, funded status, delivered status, and released status.

Avoid tokenized rice inventory or generic farm payroll. The specific angle is forward purchase agreements. Include create contract, fund, verify delivery, release payment, and refund after missed deadline.
```

## 25. Verified Volunteer Hours Credential

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Verified Volunteer Hours Credential
Track: Track 5 - Social Impact
Product type: Social impact credential and stipend app
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Soroban for credential hash and hour records.
- Use Stellar payments for optional stipend payout.
- Simulate and poll contract transactions.

Build an app for NGOs or schools to record verified volunteer hours. An organizer signs a credential record containing volunteer address, hours, project code, and metadata hash. Volunteers can view their verified hours. If a stipend is configured, organizer sends a Stellar payment after hours are verified.

The core Stellar value is verifiable credentials plus low-cost stipend payment. Do not build a generic donation platform. Include organizer and volunteer views, credential lookup, and privacy notes.
```

## 26. Soroban TTL Monitor

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Soroban TTL Monitor
Track: Track 6 - Open Innovation
Product type: Developer infrastructure
Wallet pattern: No wallet required for read-only MVP, optional Freighter for TTL extension demo
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Soroban RPC via `rpc`.
- Do not use `SorobanRpc`.
- Clearly separate read-only inspection from transaction actions.

Build a developer tool that checks Soroban contract storage TTL risk. User enters contract ID and storage keys or a configured sample. The app queries available RPC data, reports TTL status where possible, and explains whether entries may need extension. Optional action: build an extendFootprintTtl transaction for a sample key and poll finality.

The core value is helping builders avoid storage expiration gotchas. Include examples, limitations, and copyable guidance.
```

## 27. Claimable Balance Explorer

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Claimable Balance Explorer
Track: Track 6 - Open Innovation
Product type: Developer and user tooling
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Horizon claimable balance endpoints.
- Use Freighter only for claim actions.
- Dynamically import Freighter APIs.
- Poll finality after claim transaction.

Build a tool where users enter or connect a Stellar address and see all claimable balances involving that address. Display asset, amount, sponsor if available, claimants, predicate summary, and whether the connected user can claim now. If claimable, build and submit a claimClaimableBalance transaction.

This is not an inheritance app or emergency payout app. It is a general explorer for an underused Stellar primitive.
```

## 28. SEP-31 Sandbox Tester

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: SEP-31 Sandbox Tester
Track: Track 6 - Open Innovation
Product type: Developer conformance helper
Wallet pattern: No wallet required for MVP
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Keep live external calls configurable.
- Use testnet sample data.
- Include Stellar standards context in README.

Build a developer tool that helps teams understand and test SEP-31 cross-border receive flows. The user configures an anchor endpoint or selects mock mode. The app walks through expected request fields, validation, quote assumptions, receiver info, and simulated transaction status changes.

Do not build a real anchor. Build a clear sandbox tester for learning, validation, and debugging. Include request/response panels, validation messages, mock responses, and documentation links.
```

## 29. Ledger-Close Randomness Raffle

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Ledger-Close Randomness Raffle
Track: Track 6 - Open Innovation
Product type: Transparent raffle app
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Soroban for raffle state.
- Simulate, assemble, sign, submit, and poll all contract transactions.
- Explain randomness limitations honestly.

Build a transparent community raffle using ledger-close data as a simple demo randomness source. Users buy or receive entries on testnet. After the close ledger, the contract selects a winner using deterministic logic based on ledger data. The app shows entries, close condition, winner, and payout transaction.

This is not an esports prize pool or generic donation raffle. The technical focus is ledger-based deterministic selection and transparent result verification.
```

## 30. Muxed Account Payment Router

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Muxed Account Payment Router
Track: Track 6 - Open Innovation
Product type: Developer payment-routing tool
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Stellar multiplexed accounts where supported.
- Use Horizon for payment lookup and reconciliation.
- Dynamically import Freighter APIs.
- Poll finality after payment submission.

Build a tool that demonstrates how a marketplace or platform can route many customer payments to one Stellar account while preserving customer or invoice identity with muxed accounts or memo fallback. User creates a route with base address, muxed ID or memo reference, amount, and asset. The app sends a testnet payment and reconciles it back to the route record.

The core Stellar primitive is multiplexed-account style payment attribution. Include fallback behavior if wallet support is limited, payment preview, finality polling, and reconciliation table.
```

## 31. SEP-10 Login Starter

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: SEP-10 Login Starter
Track: Track 6 - Open Innovation
Product type: Developer authentication starter
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Stellar accounts for wallet-based login.
- Use `Networks.TESTNET`.
- Dynamically import Freighter APIs.
- Keep authentication challenge signing separate from payment signing.

Build a starter app that demonstrates Stellar wallet login using a SEP-10-style challenge flow. The app creates a server challenge transaction, asks the user to sign it with Freighter, verifies the signature, and creates a local authenticated session. Include a protected page showing the user's public key, login time, and network.

This is not a wallet or payment app. The core value is reusable Stellar authentication for future hackathon projects. Include clear code organization, validation, replay protection notes, and README setup.
```

## 32. Stellar Address Book with Risk Labels

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Stellar Address Book with Risk Labels
Track: Track 6 - Open Innovation
Product type: Wallet safety utility
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Horizon to inspect account existence and recent activity.
- Use real Stellar payments only after manual confirmation.
- Dynamically import Freighter APIs.
- Poll finality after any payment.

Build an address book where users save trusted Stellar addresses with labels, purpose, and risk notes. Before sending a payment, the app checks whether the destination account exists, whether it recently received payments, and whether the user has previously paid it. The app shows a clear risk label before signing.

The unique focus is user-side address hygiene, not sanctions screening or generic wallet health. Include local storage, payment preview, and transaction confirmation.
```

## 33. Expiring Payment Request Inbox

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Expiring Payment Request Inbox
Track: Track 2 - Financial Inclusion & Everyday Payments
Product type: Payment request management app
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Stellar payments and memos.
- Use Horizon to detect whether a request was paid.
- Dynamically import Freighter APIs.
- Poll finality after sending.

Build an app where small organizations create payment requests that expire after a date. Each request has a reference, payer label, amount, asset, memo, due date, and recipient address. The payer opens an inbox view, pays a request, and the app marks it paid only after Horizon confirms the matching transaction.

This is not a QR generator or POS terminal. The core flow is request lifecycle management: open, due soon, expired, paid, and reconciled.
```

## 34. Memo-less Deposit Resolver

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Memo-less Deposit Resolver
Track: Track 6 - Open Innovation
Product type: Operations support tool
Wallet pattern: No signing required for MVP
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Horizon transaction and payment history.
- Do not require mainnet.
- Use testnet sample accounts by default.

Build a support tool for teams using one shared Stellar receiving account. The user pastes an account address and the app lists incoming payments without memos or with invalid memos. An operator can locally tag a likely customer, add notes, and export a reconciliation CSV.

The core problem is operational reconciliation when users forget memos. Include filters for asset, date, amount, sender, memo status, and transaction link.
```

## 35. Trustline Cleanup Assistant

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Trustline Cleanup Assistant
Track: Track 6 - Open Innovation
Product type: Wallet maintenance utility
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Stellar trustlines and changeTrust operations.
- Use Horizon to list balances and liabilities.
- Dynamically import Freighter APIs.
- Poll finality after trustline changes.

Build an app that helps users identify unused trustlines and remove them safely. The app connects wallet, lists non-native balances, shows balance, limit, buying/selling liabilities, issuer, and whether the trustline can be removed. If safe, the app builds a changeTrust transaction with limit 0.

The project is not a trustline onboarding helper. It focuses on cleanup, reserve recovery education, and safe guardrails.
```

## 36. Asset Clawback Admin Console

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Asset Clawback Admin Console
Track: Track 3 - DeFi, Stablecoins & Real-World Assets
Product type: Regulated asset operations prototype
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Stellar classic asset flags and clawback-related operations where supported.
- Use Horizon for issuer and holder inspection.
- Dynamically import Freighter APIs.
- Poll finality after admin transactions.

Build a testnet console for an issuer of a regulated asset. The issuer can inspect asset holders, authorization flags, and simulate an admin action such as revoking authorization or clawing back test tokens from a holder account when the asset configuration supports it.

The README must clearly state this is a regulated-asset admin demo, not a consumer wallet. Include safety warnings and testnet-only setup instructions.
```

## 37. Multi-Sig Expense Approval Desk

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Multi-Sig Expense Approval Desk
Track: Track 2 - Financial Inclusion & Everyday Payments
Product type: Small organization expense approval tool
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Stellar multi-signature account thresholds.
- Build transactions that can be signed by multiple parties.
- Poll finality after fully signed submission.
- Use Horizon for account signer configuration.

Build an app for a small club or cooperative treasury where expenses require two approvals. The app shows current signers, thresholds, proposed payment details, collected signatures, and submission status. The demo may use test accounts to show one proposed payment moving from draft to signed to submitted.

Avoid voting or sports-dues scope. The core Stellar primitive is multi-signature payment authorization.
```

## 38. Fee-Bump Relayer Demo

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Fee-Bump Relayer Demo
Track: Track 6 - Open Innovation
Product type: Developer infrastructure demo
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Stellar fee-bump transactions.
- Keep user signing and relayer wrapping clearly separated.
- Use testnet only.
- Poll finality after submission.

Build a demo showing how a service can sponsor transaction fees using a fee-bump transaction. The user creates and signs an inner transaction. A relayer account wraps it with a fee bump and submits it. The app displays inner tx XDR, fee-bump tx XDR, sponsor account, fee paid, and final status.

The core value is teaching fee sponsorship for better onboarding. Include security notes and testnet relayer setup.
```

## 39. Account Merge Safety Tool

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Account Merge Safety Tool
Track: Track 6 - Open Innovation
Product type: Wallet maintenance and education tool
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Horizon to inspect balances, subentries, signers, and liabilities.
- Only build accountMerge after explicit confirmation.
- Dynamically import Freighter APIs.
- Poll finality after submission.

Build an app that helps users understand whether a Stellar account can be safely merged into another account. The app checks native balance, trustlines, offers, data entries, signers, and destination account. It blocks merge if unsafe conditions exist and explains what to fix.

The core value is preventing accidental account loss. Include a testnet-only demo merge path and strong confirmation UI.
```

## 40. Sponsored Trustline Operations Dashboard

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Sponsored Trustline Operations Dashboard
Track: Track 3 - DeFi, Stablecoins & Real-World Assets
Product type: Asset issuer operations dashboard
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use sponsored reserves and trustline operations.
- Use Horizon to inspect sponsorships where available.
- Dynamically import Freighter APIs.
- Poll finality after every operation.

Build an issuer-side dashboard for sponsoring user trustlines to a community asset. Admin enters user address and asset details, previews reserve impact, sponsors the trustline setup, and later reviews sponsored entries. Include a revoke/end sponsorship flow if feasible on testnet.

This differs from onboarding booth by focusing on issuer operations and sponsorship inventory management.
```

## 41. Soroban Contract Registry

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Soroban Contract Registry
Track: Track 6 - Open Innovation
Product type: Developer registry
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Soroban for registry records.
- Simulate, assemble, sign, submit, and poll contract calls.
- Store compact metadata hashes or URLs, not large files.

Build a registry where hackathon teams can publish contract ID, project name, version, network, repository URL, and metadata hash. Users can search registered contracts and verify who submitted them. Contract methods: registerContract, updateContract, getContract, listContracts.

The core value is discoverability and reproducibility for Soroban deployments. Include README guidance for registering a contract after deployment.
```

## 42. Contract Event Indexer Lite

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Contract Event Indexer Lite
Track: Track 6 - Open Innovation
Product type: Developer analytics tool
Wallet pattern: No signing required for MVP
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Soroban RPC via `rpc`.
- Do not use `SorobanRpc`.
- Keep polling and pagination robust.

Build a lightweight event viewer for a configured Soroban contract. The user enters contract ID and optional topic filters. The app queries recent events, displays decoded topic/value fields where possible, and lets the user export JSON.

The core value is helping builders debug contracts without a full indexer. Include sample contract config, error states, and documentation on RPC limits.
```

## 43. Onchain Warranty Card

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Onchain Warranty Card
Track: Track 3 - DeFi, Stablecoins & Real-World Assets
Product type: Product ownership and warranty record
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Stellar classic assets or Soroban records for warranty ownership.
- Use Horizon or RPC for ownership lookup.
- Dynamically import Freighter APIs.
- Poll finality after issuance or transfer.

Build an app where a small electronics shop issues a warranty card to a buyer's Stellar address. The warranty record includes product code, serial hash, purchase date, expiry date, and shop issuer. The buyer can view warranty status and transfer it if the product is resold.

Avoid vehicle title and NFT marketplace scope. The core value is verifiable after-sale warranty records for ordinary products.
```

## 44. Repair Shop Escrow Release

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Repair Shop Escrow Release
Track: Track 2 - Financial Inclusion & Everyday Payments
Product type: Service payment escrow
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Soroban for escrow state.
- Simulate, assemble, sign, submit, and poll all contract calls.
- Use Horizon for balances.

Build an app for phone or appliance repair jobs. A customer deposits the quoted repair fee into escrow. The technician marks job complete. The customer approves release or opens a simple dispute flag. Contract methods: createJob, fundJob, markComplete, approveRelease, refund.

This is not freelance or rental escrow. The specific use case is local repair services with small-ticket escrow.
```

## 45. Delivery Milestone Payment Escrow

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Delivery Milestone Payment Escrow
Track: Track 2 - Financial Inclusion & Everyday Payments
Product type: Logistics payment escrow
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Soroban for milestone state.
- Simulate and poll contract transactions.
- Use Horizon for account balances.

Build an app where a small business locks payment for a courier and releases it when delivery milestones are verified: picked up, in transit, delivered. A verifier or customer confirms delivery before release. Contract methods: createDelivery, fund, updateMilestone, release, refund.

The core value is milestone-based courier payment, not generic payroll or POS.
```

## 46. Clinic Queue Deposit

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Clinic Queue Deposit
Track: Track 5 - Social Impact
Product type: Healthcare appointment deposit tool
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Stellar payments or claimable balances for appointment deposits.
- Use Horizon for payment confirmation.
- Dynamically import Freighter APIs.
- Poll finality after deposit or refund.

Build an app where a clinic asks patients for a small refundable appointment deposit to reduce no-shows. Patient pays the deposit. Clinic marks attended, then refunds or applies the deposit. Do not store medical details onchain; use only appointment reference memos.

This is not a general clinic payment desk. The core flow is refundable queue deposit and no-show handling.
```

## 47. Public Procurement Bid Bond

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Public Procurement Bid Bond
Track: Track 5 - Social Impact
Product type: Civic procurement transparency prototype
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Soroban escrow for bid bonds.
- Simulate, assemble, sign, submit, and poll contract calls.
- Store bid document hashes only.

Build an app where vendors submit a bid hash and lock a small bid bond. After procurement status is finalized, losing bidders receive refunds and the winning bidder's bond remains locked until contract signing. Contract methods: submitBid, closeBidding, markWinner, refundLoser, releaseWinnerBond.

Avoid voting and municipal audit duplicates. The unique angle is bid-bond escrow and transparent procurement milestones.
```

## 48. Barangay Permit Hash Proof

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Barangay Permit Hash Proof
Track: Track 5 - Social Impact
Product type: Civic document verification tool
Wallet pattern: Freighter for authorized issuer signing
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Soroban for issuer-signed permit hash records.
- Simulate and poll all contract calls.
- Store hashes only, not private document data.

Build an app where a barangay office records hashes of issued permits or certificates. Residents can later verify that a document hash was issued by the authorized account and has not been revoked. Contract methods: issueProof, revokeProof, verifyProof.

This is not a government payment receipt app. The core value is document authenticity verification with privacy.
```

## 49. Training Certificate Hash Registry

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Training Certificate Hash Registry
Track: Track 5 - Social Impact
Product type: Education credential verification app
Wallet pattern: Freighter for issuer and learner actions
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Soroban for credential hash records.
- Simulate and poll all contract calls.
- Do not store personal documents onchain.

Build an app where a training center issues verifiable certificate hashes to learners. Employers can verify a certificate by entering the learner address and certificate hash. Issuers can revoke mistaken records. Contract methods: issueCertificate, revokeCertificate, verifyCertificate, listByLearner.

This avoids scholarship payout scope and focuses on credential verification.
```

## 50. Internship Milestone Stipend

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Internship Milestone Stipend
Track: Track 5 - Social Impact
Product type: Milestone stipend release tool
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Soroban for milestone eligibility.
- Use Stellar payments for stipend release.
- Simulate and poll all contract calls.

Build an app for organizations that release intern stipends only after verified milestones such as orientation, week 1 report, final output, and supervisor approval. Contract stores intern address, milestone status, and stipend release state.

This is not a scholarship vault or payroll system. The unique angle is milestone-based internship support for youth employment programs.
```

## 51. Co-op Member Exit Settlement

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Co-op Member Exit Settlement
Track: Track 2 - Financial Inclusion & Everyday Payments
Product type: Cooperative settlement workflow
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Stellar payments and transparent settlement history.
- Use Horizon for balance and history lookup.
- Dynamically import Freighter APIs.
- Poll finality after settlement.

Build an app that calculates and pays a cooperative member's exit settlement when they leave. Admin enters member share balance, deductions, penalties, and payout address. The app previews the calculation, sends the final settlement payment, and stores a local settlement receipt linked to the tx hash.

Avoid group savings and dividend payout scope. This handles the member exit lifecycle.
```

## 52. Music Royalty Micro-Splitter

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Music Royalty Micro-Splitter
Track: Track 6 - Open Innovation
Product type: Creator royalty payout tool
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use multi-operation Stellar payments.
- Use Horizon for payout history.
- Dynamically import Freighter APIs.
- Poll finality after payout.

Build an app where an independent musician splits a royalty payout among vocalist, producer, songwriter, and mixer based on percentages. The app validates that allocations equal 100%, builds one multi-operation payout transaction, and displays a public royalty receipt.

This is not an art marketplace or livestream tipping app. The core value is transparent micro-royalty distribution.
```

## 53. API Usage Credit Ledger

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: API Usage Credit Ledger
Track: Track 6 - Open Innovation
Product type: Developer monetization prototype
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Stellar payments or custom asset credits.
- Use Horizon to detect top-ups.
- Poll finality after payment.

Build a prototype where developers buy small API credits using Stellar testnet payments. The app maps a payment memo to an API key, credits the account after Horizon confirms payment, and decrements credits when a mock API endpoint is called.

This is not a journalism paywall or subscription app. The focus is API credit metering with Stellar settlement.
```

## 54. Airdrop Eligibility Checker

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Airdrop Eligibility Checker
Track: Track 6 - Open Innovation
Product type: Community distribution tooling
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Horizon to inspect balances, trustlines, and transaction history.
- Use multi-operation payments for a test airdrop if feasible.
- Dynamically import Freighter APIs.
- Poll finality after distribution.

Build a tool where a community asset issuer defines eligibility rules such as has trustline, minimum XLM balance, or previous payment memo. The app checks addresses, marks eligible/ineligible, and optionally sends a test asset airdrop to eligible accounts.

This is not aid distribution. It is community asset distribution tooling and rule transparency.
```

## 55. Treasury Drift Alert

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Treasury Drift Alert
Track: Track 6 - Open Innovation
Product type: Treasury monitoring dashboard
Wallet pattern: No signing required for MVP
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Horizon account balances and transaction history.
- Do not require mainnet.
- Keep alert logic deterministic and visible.

Build a dashboard where an organization watches one or more Stellar treasury accounts and defines balance thresholds, asset concentration limits, and unusual outflow rules. The app flags drift from policy and links to the transactions that caused it.

This is not a municipal audit or barangay fund manager. It is a policy-based treasury alert system for any Stellar organization.
```

## 56. Recurring Payment Cancellation Proof

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Recurring Payment Cancellation Proof
Track: Track 2 - Financial Inclusion & Everyday Payments
Product type: Consumer protection record app
Wallet pattern: Freighter external wallet connection
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Soroban for cancellation request records.
- Use Stellar payments only for optional test charge simulation.
- Simulate and poll contract transactions.

Build an app where a user records a signed cancellation request for a recurring service. The record includes merchant address, user address, subscription reference hash, timestamp, and status. Merchant can acknowledge cancellation. User can later prove cancellation was requested before a disputed charge.

This is not a subscription payment processor. It focuses on cancellation proof and consumer protection.
```

## 57. Tax Lot Exporter for Stellar Payments

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Tax Lot Exporter for Stellar Payments
Track: Track 6 - Open Innovation
Product type: Reporting and export tool
Wallet pattern: No signing required for MVP
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Horizon transaction and operation history.
- Support XLM and classic asset payments.
- Keep formulas transparent in exported CSV.

Build a tool where a user enters a Stellar address and date range, then exports incoming and outgoing payments as a tax-lot style CSV with date, asset, amount, counterparty, memo, tx hash, and optional fiat estimate column. Include filters and a clear disclaimer that it is not tax advice.

This differs from receipt aggregation by focusing on user-level tax lot export rather than business cash receipt journals.
```

## 58. Smart Contract Deployment Checklist Generator

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Smart Contract Deployment Checklist Generator
Track: Track 6 - Open Innovation
Product type: Soroban developer assistant
Wallet pattern: No signing required for MVP
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Include Soroban testnet deployment concepts.
- Use `rpc`, not `SorobanRpc`, in generated code examples.
- Include simulation and finality polling guidance.

Build a tool that generates a project-specific deployment checklist for Soroban apps. User selects contract features such as storage, token transfers, admin role, oracle dependency, or frontend invocation. The app outputs required env vars, deploy steps, test steps, README sections, and common gotchas.

The core value is preventing incomplete hackathon submissions. Include copyable checklist output and README template.
```

## 59. Asset Issuer Rotation Planner

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Asset Issuer Rotation Planner
Track: Track 3 - DeFi, Stablecoins & Real-World Assets
Product type: Asset operations planning tool
Wallet pattern: No signing required for planning MVP, optional Freighter for test transaction
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Use Stellar classic asset issuer concepts.
- Use Horizon to inspect issuer distribution.
- Keep any transfer or trustline action testnet-only.

Build a planning tool for teams that need to migrate from one testnet asset issuer to another. The app accepts old asset code/issuer and new asset code/issuer, lists affected holders from sample or Horizon data, and generates a migration checklist: create new trustlines, distribute replacement asset, freeze or retire old asset if applicable, and communicate tx links.

The unique angle is issuer migration operations, not asset creation or marketplace trading.
```

## 60. Stellar Demo Readiness Auditor

```text
Use plan mode first. I am building a StellarX Philippines project on Stellar testnet. Build the smallest strong demo-ready version first.

Project: Stellar Demo Readiness Auditor
Track: Track 6 - Open Innovation
Product type: Hackathon submission QA tool
Wallet pattern: No signing required for MVP
Stack: Next.js, TypeScript, Tailwind CSS, @stellar/stellar-sdk v14

Core Stellar rules:
- Check for correct `rpc` namespace usage guidance.
- Check for testnet network passphrase, Horizon URL, Soroban RPC URL, Freighter dynamic import, simulation, and finality polling.
- Do not require mainnet.

Build a QA checklist app for StellarX teams before submission. The user inputs repo URL, contract IDs, asset issuers, and app notes. The app produces a readiness score covering README, setup, Stellar primitives, testnet proof, finality polling, issue submission, PR link, pitch deck, and demo flow.

The core value is helping builders submit complete projects that follow the workshop repo guidance. Include copyable issue-template text and a final pre-submit checklist.
```
