use axum::{
    extract::State,
    http::StatusCode,
    response::{IntoResponse, Response},
    routing::{get, post},
    Json, Router,
};
use reqwest::Client;
use serde::{Deserialize, Serialize};
use serde_json::{json, Value};
use std::{env, net::SocketAddr, time::Duration};
use tower_http::{
    cors::{Any, CorsLayer},
    services::{ServeDir, ServeFile},
    trace::TraceLayer,
};
use tracing_subscriber::{layer::SubscriberExt, util::SubscriberInitExt};

#[derive(Clone)]
struct AppState {
    client: Client,
}

#[derive(Debug)]
struct ApiError {
    status: StatusCode,
    message: String,
}

impl ApiError {
    fn bad_request(message: impl Into<String>) -> Self {
        Self {
            status: StatusCode::BAD_REQUEST,
            message: message.into(),
        }
    }

    fn upstream(message: impl Into<String>) -> Self {
        Self {
            status: StatusCode::BAD_GATEWAY,
            message: message.into(),
        }
    }
}

impl IntoResponse for ApiError {
    fn into_response(self) -> Response {
        (self.status, Json(json!({ "error": self.message }))).into_response()
    }
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
struct LookupRequest {
    network: String,
    query: String,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
struct EvidenceItem {
    label: String,
    value: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    tone: Option<String>,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
struct OperationSummary {
    id: String,
    #[serde(rename = "type")]
    operation_type: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    from: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    to: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    asset: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    amount: Option<String>,
    detail: String,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
struct SupportAction {
    label: String,
    detail: String,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
struct LookupResponse {
    network: String,
    query: String,
    lookup_kind: String,
    status: String,
    headline: String,
    support_response: String,
    ai_provider: String,
    checked_at: String,
    horizon_url: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    transaction_hash: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    account_id: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    reference: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    ledger: Option<i64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    created_at: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    memo: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    fee_charged: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    result_code: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    source_account: Option<String>,
    #[serde(skip_serializing_if = "Option::is_none")]
    successful: Option<bool>,
    evidence: Vec<EvidenceItem>,
    operations: Vec<OperationSummary>,
    actions: Vec<SupportAction>,
}

#[tokio::main]
async fn main() -> anyhow::Result<()> {
    tracing_subscriber::registry()
        .with(
            tracing_subscriber::EnvFilter::try_from_default_env()
                .unwrap_or_else(|_| "stellar_support_console_server=info,tower_http=info".into()),
        )
        .with(tracing_subscriber::fmt::layer())
        .init();

    let client = Client::builder().timeout(Duration::from_secs(14)).build()?;
    let state = AppState { client };

    let cors = CorsLayer::new()
        .allow_origin(Any)
        .allow_methods(Any)
        .allow_headers(Any);

    let app = Router::new()
        .route("/api/health", get(|| async { Json(json!({ "ok": true })) }))
        .route("/api/support/lookup", post(lookup_support_case))
        .fallback_service(
            ServeDir::new("client/dist")
                .not_found_service(ServeFile::new("client/dist/index.html")),
        )
        .layer(cors)
        .layer(TraceLayer::new_for_http())
        .with_state(state);

    let port = env::var("PORT")
        .ok()
        .and_then(|value| value.parse::<u16>().ok())
        .unwrap_or(8083);
    let addr = SocketAddr::from(([127, 0, 0, 1], port));
    tracing::info!("server listening on http://{addr}");
    let listener = tokio::net::TcpListener::bind(addr).await?;
    axum::serve(listener, app).await?;
    Ok(())
}

async fn lookup_support_case(
    State(state): State<AppState>,
    Json(request): Json<LookupRequest>,
) -> Result<Json<LookupResponse>, ApiError> {
    let horizon = horizon_url(&request.network)?;
    let query = request.query.trim();
    if query.len() < 6 {
        return Err(ApiError::bad_request("query must be at least 6 characters."));
    }

    let kind = classify_lookup(query);
    let response = match kind {
        "transaction" => lookup_transaction(&state.client, horizon, &request.network, query).await?,
        "account" => lookup_account(&state.client, horizon, &request.network, query).await?,
        _ => lookup_reference(&state.client, horizon, &request.network, query).await?,
    };

    Ok(Json(response))
}

async fn lookup_transaction(
    client: &Client,
    horizon: &str,
    network: &str,
    hash: &str,
) -> Result<LookupResponse, ApiError> {
    let url = format!("{horizon}/transactions/{hash}");
    let Some(transaction) = get_optional_json(client, &url).await? else {
        return not_found_response(client, network, horizon, hash, "transaction", None).await;
    };

    transaction_response(client, horizon, network, hash, "transaction", transaction, None).await
}

async fn lookup_account(
    client: &Client,
    horizon: &str,
    network: &str,
    account_id: &str,
) -> Result<LookupResponse, ApiError> {
    let url = format!("{horizon}/accounts/{account_id}");
    let Some(account) = get_optional_json(client, &url).await? else {
        return not_found_response(client, network, horizon, account_id, "account", None).await;
    };

    let tx_url = format!("{horizon}/accounts/{account_id}/transactions?order=desc&limit=5");
    let recent_transactions = get_optional_json(client, &tx_url).await?.unwrap_or(Value::Null);
    let recent_count = recent_transactions
        .pointer("/_embedded/records")
        .and_then(Value::as_array)
        .map(|items| items.len())
        .unwrap_or(0);
    let sequence = string_at(&account, "sequence").unwrap_or_else(|| "unknown".to_string());
    let balance = account
        .get("balances")
        .and_then(Value::as_array)
        .and_then(|balances| {
            balances.iter().find_map(|balance| {
                if string_at(balance, "asset_type").as_deref() == Some("native") {
                    string_at(balance, "balance")
                } else {
                    None
                }
            })
        })
        .unwrap_or_else(|| "unknown".to_string());

    let mut response = LookupResponse {
        network: network.to_string(),
        query: account_id.to_string(),
        lookup_kind: "account".to_string(),
        status: "account_found".to_string(),
        headline: "Account exists on the selected Stellar network".to_string(),
        support_response: String::new(),
        ai_provider: "local-rule-summary".to_string(),
        checked_at: chrono_like_now(),
        horizon_url: horizon.to_string(),
        transaction_hash: None,
        account_id: Some(account_id.to_string()),
        reference: None,
        ledger: None,
        created_at: None,
        memo: None,
        fee_charged: None,
        result_code: None,
        source_account: None,
        successful: None,
        evidence: vec![
            evidence("Account", "Found", Some("warn")),
            evidence("Native balance", &format!("{balance} XLM"), None),
            evidence("Sequence", &sequence, None),
            evidence("Recent tx", &recent_count.to_string(), None),
        ],
        operations: recent_transaction_summaries(&recent_transactions),
        actions: actions_for_status("account_found"),
    };

    let fallback = fallback_support_response(&response);
    let (summary, provider) = summarize_with_ai(client, &fallback, &response, &account)
        .await
        .unwrap_or((fallback, "local-rule-summary".to_string()));
    response.support_response = summary;
    response.ai_provider = provider;
    Ok(response)
}

async fn lookup_reference(
    client: &Client,
    horizon: &str,
    network: &str,
    reference: &str,
) -> Result<LookupResponse, ApiError> {
    let normalized = reference.trim().to_ascii_lowercase();
    let url = format!("{horizon}/transactions?order=desc&limit=200");
    let recent = get_json(client, &url).await?;
    let records = recent
        .pointer("/_embedded/records")
        .and_then(Value::as_array)
        .cloned()
        .unwrap_or_default();

    if let Some(transaction) = records.into_iter().find(|record| {
        string_at(record, "memo")
            .map(|memo| memo.trim().to_ascii_lowercase() == normalized)
            .unwrap_or(false)
    }) {
        return transaction_response(
            client,
            horizon,
            network,
            reference,
            "reference",
            transaction,
            Some(reference.to_string()),
        )
        .await;
    }

    not_found_response(
        client,
        network,
        horizon,
        reference,
        "reference",
        Some("No recent transaction memo matched this remittance reference.".to_string()),
    )
    .await
}

async fn transaction_response(
    client: &Client,
    horizon: &str,
    network: &str,
    query: &str,
    lookup_kind: &str,
    transaction: Value,
    reference: Option<String>,
) -> Result<LookupResponse, ApiError> {
    let hash = string_at(&transaction, "hash").unwrap_or_else(|| query.to_string());
    let operations = fetch_operations(client, horizon, &hash).await.unwrap_or_default();
    let successful = transaction.get("successful").and_then(Value::as_bool);
    let result_code = string_at(&transaction, "result_code").or_else(|| {
        successful.map(|value| {
            if value {
                "tx_success".to_string()
            } else {
                "tx_failed".to_string()
            }
        })
    });
    let status = if successful == Some(false) {
        "failed"
    } else if successful == Some(true) {
        "succeeded"
    } else {
        "not_found"
    };
    let headline = match status {
        "succeeded" => "Transaction was found and succeeded",
        "failed" => "Transaction was found but failed",
        _ => "Transaction status could not be confirmed",
    };

    let mut response = LookupResponse {
        network: network.to_string(),
        query: query.to_string(),
        lookup_kind: lookup_kind.to_string(),
        status: status.to_string(),
        headline: headline.to_string(),
        support_response: String::new(),
        ai_provider: "local-rule-summary".to_string(),
        checked_at: chrono_like_now(),
        horizon_url: horizon.to_string(),
        transaction_hash: Some(hash.clone()),
        account_id: None,
        reference,
        ledger: transaction.get("ledger").and_then(Value::as_i64),
        created_at: string_at(&transaction, "created_at"),
        memo: string_at(&transaction, "memo"),
        fee_charged: string_at(&transaction, "fee_charged"),
        result_code,
        source_account: string_at(&transaction, "source_account"),
        successful,
        evidence: Vec::new(),
        operations,
        actions: actions_for_status(status),
    };

    response.evidence = vec![
        evidence(
            "Status",
            if status == "succeeded" {
                "Succeeded"
            } else {
                "Failed"
            },
            Some(if status == "succeeded" { "good" } else { "bad" }),
        ),
        evidence(
            "Ledger",
            &response
                .ledger
                .map(|ledger| ledger.to_string())
                .unwrap_or_else(|| "Unknown".to_string()),
            None,
        ),
        evidence(
            "Result",
            response.result_code.as_deref().unwrap_or("Unknown"),
            Some(if status == "succeeded" { "good" } else { "bad" }),
        ),
        evidence(
            "Operations",
            &response.operations.len().to_string(),
            None,
        ),
    ];

    let fallback = fallback_support_response(&response);
    let (summary, provider) = summarize_with_ai(client, &fallback, &response, &transaction)
        .await
        .unwrap_or((fallback, "local-rule-summary".to_string()));
    response.support_response = summary;
    response.ai_provider = provider;

    Ok(response)
}

async fn not_found_response(
    client: &Client,
    network: &str,
    horizon: &str,
    query: &str,
    lookup_kind: &str,
    note: Option<String>,
) -> Result<LookupResponse, ApiError> {
    let mut response = LookupResponse {
        network: network.to_string(),
        query: query.to_string(),
        lookup_kind: lookup_kind.to_string(),
        status: "not_found".to_string(),
        headline: "No matching Stellar record was found".to_string(),
        support_response: String::new(),
        ai_provider: "local-rule-summary".to_string(),
        checked_at: chrono_like_now(),
        horizon_url: horizon.to_string(),
        transaction_hash: (lookup_kind == "transaction").then(|| query.to_string()),
        account_id: (lookup_kind == "account").then(|| query.to_string()),
        reference: (lookup_kind == "reference").then(|| query.to_string()),
        ledger: None,
        created_at: None,
        memo: None,
        fee_charged: None,
        result_code: None,
        source_account: None,
        successful: None,
        evidence: vec![
            evidence("Status", "Not found", Some("bad")),
            evidence("Network", network, Some("warn")),
            evidence("Lookup type", lookup_kind, None),
            evidence("Reason", note.as_deref().unwrap_or("Horizon returned 404 or no recent memo match."), Some("warn")),
        ],
        operations: Vec::new(),
        actions: actions_for_status("not_found"),
    };

    let fallback = fallback_support_response(&response);
    let (summary, provider) = summarize_with_ai(client, &fallback, &response, &json!({}))
        .await
        .unwrap_or((fallback, "local-rule-summary".to_string()));
    response.support_response = summary;
    response.ai_provider = provider;
    Ok(response)
}

async fn fetch_operations(
    client: &Client,
    horizon: &str,
    hash: &str,
) -> Result<Vec<OperationSummary>, ApiError> {
    let url = format!("{horizon}/transactions/{hash}/operations?order=asc&limit=20");
    let body = get_json(client, &url).await?;
    let records = body
        .pointer("/_embedded/records")
        .and_then(Value::as_array)
        .cloned()
        .unwrap_or_default();

    Ok(records.iter().map(operation_summary).collect())
}

fn operation_summary(value: &Value) -> OperationSummary {
    let operation_type = string_at(value, "type").unwrap_or_else(|| "operation".to_string());
    let from = string_at(value, "from").or_else(|| string_at(value, "source_account"));
    let to = string_at(value, "to");
    let amount = string_at(value, "amount").or_else(|| string_at(value, "starting_balance"));
    let asset = asset_label(value);
    let detail = match operation_type.as_str() {
        "payment" => format!(
            "Payment operation {}.",
            amount
                .as_deref()
                .map(|value| format!("for {value} {}", asset.as_deref().unwrap_or("XLM")))
                .unwrap_or_else(|| "was included".to_string())
        ),
        "path_payment_strict_send" | "path_payment_strict_receive" => {
            "Path payment routed through one or more assets.".to_string()
        }
        "create_account" => "New Stellar account creation operation.".to_string(),
        "change_trust" => "Trustline configuration changed.".to_string(),
        "manage_sell_offer" | "manage_buy_offer" => "DEX offer management operation.".to_string(),
        "invoke_host_function" => "Soroban smart contract invocation.".to_string(),
        other => format!("Horizon returned a {other} operation."),
    };

    OperationSummary {
        id: string_at(value, "id").unwrap_or_else(|| operation_type.clone()),
        operation_type,
        from,
        to,
        asset,
        amount,
        detail,
    }
}

fn recent_transaction_summaries(value: &Value) -> Vec<OperationSummary> {
    value
        .pointer("/_embedded/records")
        .and_then(Value::as_array)
        .map(|records| {
            records
                .iter()
                .map(|record| {
                    let hash = string_at(record, "hash").unwrap_or_else(|| "unknown".to_string());
                    let successful = record.get("successful").and_then(Value::as_bool).unwrap_or(false);
                    OperationSummary {
                        id: hash.clone(),
                        operation_type: "recent_transaction".to_string(),
                        from: string_at(record, "source_account"),
                        to: None,
                        asset: None,
                        amount: None,
                        detail: format!(
                            "{} at ledger {}",
                            if successful { "Succeeded" } else { "Failed" },
                            record
                                .get("ledger")
                                .and_then(Value::as_i64)
                                .map(|value| value.to_string())
                                .unwrap_or_else(|| "unknown".to_string())
                        ),
                    }
                })
                .collect()
        })
        .unwrap_or_default()
}

fn actions_for_status(status: &str) -> Vec<SupportAction> {
    match status {
        "succeeded" => vec![
            action("Confirm completion", "Tell the user the transaction is on-ledger and provide the hash and ledger."),
            action("Check recipient workflow", "If funds are missing in an app, verify destination account, memo, asset trustline, and anchor crediting rules."),
            action("Escalate with evidence", "Attach Horizon hash, ledger, source, destination, memo, and operation list."),
        ],
        "failed" => vec![
            action("Do not promise settlement", "Explain that the transaction reached the network but did not succeed."),
            action("Inspect result code", "Use the result code and operation type to decide whether to rebuild, refund, or ask for a trustline fix."),
            action("Ask for signed XDR if needed", "For wallet or remittance partner issues, request the submission payload and timestamp."),
        ],
        "account_found" => vec![
            action("Request exact hash", "The account exists, but an account alone does not prove a specific remittance settled."),
            action("Review recent activity", "Compare recent transaction timestamps, memos, and source account with the customer's claim."),
            action("Verify network", "Confirm whether the customer used public network or testnet."),
        ],
        _ => vec![
            action("Verify network and value", "Ask the user to confirm mainnet versus testnet and check for copied characters."),
            action("Ask provider for hash", "For remittance references, request the actual Stellar transaction hash from the sending provider."),
            action("Set expectation", "Explain that no on-chain record is visible yet, so settlement cannot be confirmed from Horizon."),
        ],
    }
}

fn fallback_support_response(response: &LookupResponse) -> String {
    match response.status.as_str() {
        "succeeded" => format!(
            "This transaction is visible on {} and succeeded{}{}. The likely support response is to confirm on-chain completion, share the hash and ledger, and investigate only app-side crediting if the recipient still cannot see the funds.",
            response.network,
            response
                .ledger
                .map(|ledger| format!(" in ledger {ledger}"))
                .unwrap_or_default(),
            response
                .memo
                .as_deref()
                .map(|memo| format!(" with memo {memo}"))
                .unwrap_or_default()
        ),
        "failed" => format!(
            "Horizon found the transaction, but it did not succeed. Tell the user it was not settled on-chain, then use the result code {} and operation details to decide whether the sender needs to retry, fix a trustline or memo, or contact the remittance provider.",
            response.result_code.as_deref().unwrap_or("unknown")
        ),
        "account_found" => {
            "The account exists, but that alone does not prove the remittance completed. Ask for the exact transaction hash or memo reference, verify the network, and compare recent account activity with the customer's timestamp.".to_string()
        }
        _ => format!(
            "No matching {} was found on {}. Ask the user or provider to confirm the network and provide the actual Stellar transaction hash; until a Horizon record is visible, support should not confirm settlement.",
            response.lookup_kind, response.network
        ),
    }
}

async fn summarize_with_ai(
    client: &Client,
    fallback: &str,
    response: &LookupResponse,
    raw: &Value,
) -> Option<(String, String)> {
    let api_key = env::var("OPENAI_API_KEY").ok()?;
    let model = env::var("OPENAI_MODEL").unwrap_or_else(|_| "gpt-4.1-mini".to_string());
    let prompt = format!(
        "You are helping a Stellar remittance support agent. Explain the likely support response in 2-3 plain-language sentences. Avoid financial advice. Be specific about whether the transaction succeeded, failed, or was not found.\nFallback: {fallback}\nStructured case: {}\nRaw Horizon excerpt: {}",
        serde_json::to_string(response).ok()?,
        serde_json::to_string(raw).ok()?
    );
    let payload = json!({
        "model": model,
        "input": prompt,
        "max_output_tokens": 180
    });

    let api_response = client
        .post("https://api.openai.com/v1/responses")
        .bearer_auth(api_key)
        .json(&payload)
        .send()
        .await
        .ok()?;

    if !api_response.status().is_success() {
        return None;
    }

    let body: Value = api_response.json().await.ok()?;
    let summary = body
        .get("output_text")
        .and_then(Value::as_str)
        .map(ToOwned::to_owned)
        .or_else(|| {
            body.get("output")
                .and_then(Value::as_array)
                .and_then(|items| {
                    items.iter().find_map(|item| {
                        item.get("content")
                            .and_then(Value::as_array)
                            .and_then(|content| {
                                content.iter().find_map(|part| {
                                    part.get("text").and_then(Value::as_str).map(ToOwned::to_owned)
                                })
                            })
                    })
                })
        })?;

    Some((summary, format!("openai:{model}")))
}

async fn get_optional_json(client: &Client, url: &str) -> Result<Option<Value>, ApiError> {
    let response = client
        .get(url)
        .send()
        .await
        .map_err(|error| ApiError::upstream(format!("Unable to query Horizon: {error}")))?;

    if response.status() == StatusCode::NOT_FOUND {
        return Ok(None);
    }

    if !response.status().is_success() {
        return Err(ApiError::upstream(format!(
            "Horizon request failed with HTTP {}",
            response.status()
        )));
    }

    response
        .json()
        .await
        .map(Some)
        .map_err(|error| ApiError::upstream(format!("Invalid Horizon response: {error}")))
}

async fn get_json(client: &Client, url: &str) -> Result<Value, ApiError> {
    get_optional_json(client, url)
        .await?
        .ok_or_else(|| ApiError::upstream("Horizon returned no JSON record."))
}

fn horizon_url(network: &str) -> Result<&'static str, ApiError> {
    match network {
        "testnet" => Ok("https://horizon-testnet.stellar.org"),
        "mainnet" => Ok("https://horizon.stellar.org"),
        _ => Err(ApiError::bad_request("network must be testnet or mainnet.")),
    }
}

fn classify_lookup(query: &str) -> &'static str {
    let trimmed = query.trim();
    if trimmed.len() == 64 && trimmed.chars().all(|c| c.is_ascii_hexdigit()) {
        "transaction"
    } else if trimmed.len() == 56
        && trimmed.starts_with('G')
        && trimmed
            .chars()
            .all(|c| matches!(c, 'A'..='Z' | '2'..='7'))
    {
        "account"
    } else {
        "reference"
    }
}

fn evidence(label: &str, value: &str, tone: Option<&str>) -> EvidenceItem {
    EvidenceItem {
        label: label.to_string(),
        value: value.to_string(),
        tone: tone.map(ToOwned::to_owned),
    }
}

fn action(label: &str, detail: &str) -> SupportAction {
    SupportAction {
        label: label.to_string(),
        detail: detail.to_string(),
    }
}

fn asset_label(value: &Value) -> Option<String> {
    match string_at(value, "asset_type").as_deref() {
        Some("native") => Some("XLM".to_string()),
        Some(_) => string_at(value, "asset_code").or_else(|| string_at(value, "asset_type")),
        None => None,
    }
}

fn string_at(value: &Value, key: &str) -> Option<String> {
    value.get(key).and_then(Value::as_str).map(ToOwned::to_owned)
}

fn chrono_like_now() -> String {
    chrono::Utc::now().to_rfc3339()
}
