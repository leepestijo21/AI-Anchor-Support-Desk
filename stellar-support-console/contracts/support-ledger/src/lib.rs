#![no_std]

use soroban_sdk::{
    contract, contractevent, contractimpl, contracttype, Address, BytesN, Env, Symbol,
};

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct CaseRecord {
    pub agent: Address,
    pub status: Symbol,
    pub note_hash: BytesN<32>,
    pub updated_ledger: u32,
}

#[contracttype]
#[derive(Clone)]
pub enum DataKey {
    Admin,
    Case(BytesN<32>),
}

#[contract]
pub struct SupportLedger;

#[contractevent(topics = ["case"])]
pub struct CaseRecorded {
    pub case_id: BytesN<32>,
    pub status: Symbol,
    pub updated_ledger: u32,
}

#[contractimpl]
impl SupportLedger {
    pub fn __constructor(env: Env, admin: Address) {
        env.storage().instance().set(&DataKey::Admin, &admin);
    }

    pub fn record_case(
        env: Env,
        agent: Address,
        case_id: BytesN<32>,
        status: Symbol,
        note_hash: BytesN<32>,
    ) -> CaseRecord {
        agent.require_auth();

        let record = CaseRecord {
            agent,
            status: status.clone(),
            note_hash,
            updated_ledger: env.ledger().sequence(),
        };

        env.storage()
            .persistent()
            .set(&DataKey::Case(case_id.clone()), &record);
        env.storage()
            .persistent()
            .extend_ttl(&DataKey::Case(case_id.clone()), 17_280, 518_400);

        CaseRecorded {
            case_id,
            status,
            updated_ledger: record.updated_ledger,
        }
        .publish(&env);

        record
    }

    pub fn get_case(env: Env, case_id: BytesN<32>) -> Option<CaseRecord> {
        env.storage().persistent().get(&DataKey::Case(case_id))
    }

    pub fn admin(env: Env) -> Address {
        env.storage().instance().get(&DataKey::Admin).unwrap()
    }
}

#[cfg(test)]
mod test {
    use super::*;
    use soroban_sdk::{symbol_short, testutils::Address as _, BytesN, Env};

    #[test]
    fn records_and_reads_case() {
        let env = Env::default();
        env.mock_all_auths();

        let admin = Address::generate(&env);
        let contract_id = env.register(SupportLedger, (&admin,));
        let client = SupportLedgerClient::new(&env, &contract_id);

        let agent = Address::generate(&env);
        let case_id = BytesN::from_array(&env, &[7; 32]);
        let note_hash = BytesN::from_array(&env, &[9; 32]);

        let record = client.record_case(&agent, &case_id, &symbol_short!("success"), &note_hash);
        let stored = client.get_case(&case_id).unwrap();

        assert_eq!(client.admin(), admin);
        assert_eq!(record, stored);
        assert_eq!(stored.agent, agent);
        assert_eq!(stored.status, symbol_short!("success"));
        assert_eq!(stored.note_hash, note_hash);
    }
}
