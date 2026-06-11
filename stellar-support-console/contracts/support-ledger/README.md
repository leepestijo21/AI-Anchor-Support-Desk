# Support Ledger Soroban Contract

This contract is an optional audit anchor for the support dashboard.

It stores:

- `case_id`: a 32-byte hash of the transaction hash, account, or remittance reference.
- `status`: a short status symbol such as `success`, `failed`, or `missing`.
- `note_hash`: a 32-byte hash of the off-chain support note.
- `agent`: the Stellar address that authorized the case record.

The contract deliberately does not store customer messages, remittance references, or support notes in plaintext.

Build with:

```bash
stellar contract build
```

Test with:

```bash
cargo test
```
