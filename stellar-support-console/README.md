# Stellar Support Console

Full-stack support dashboard for Stellar remittance troubleshooting.

The app accepts a Stellar transaction hash, account public key, or remittance reference. The Rust API queries Horizon, classifies the case as succeeded, failed, account found, or not found, and returns a support-safe plain-language response. If `OPENAI_API_KEY` is configured, the API can use OpenAI for the response; otherwise it falls back to local rule-based guidance.

## Structure

- `client/` - React + Vite support dashboard.
- `server/` - Rust Axum API for Horizon lookup and support-response generation.
- `contracts/support-ledger/` - optional Soroban contract for recording hashed case status and note hashes on-chain.
- `logs/` - local runtime logs moved out of the workspace root when available.

## Commands

```bash
npm run build
npm run dev:client
npm run dev:server
cargo test --manifest-path contracts/support-ledger/Cargo.toml
```

The Vite dev server runs on `127.0.0.1:5173` and proxies `/api` to the Rust server on `127.0.0.1:8083`.

