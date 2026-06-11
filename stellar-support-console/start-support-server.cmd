@echo off
set PORT=8083
cargo run --manifest-path server\Cargo.toml > logs\server.8083.out.log 2> logs\server.8083.err.log
