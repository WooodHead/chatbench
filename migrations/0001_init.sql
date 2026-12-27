-- ChatBench 90 天可撤回只读 WhatsApp 接单简报表及查询索引
CREATE TABLE IF NOT EXISTS chatbench_shares (
  id TEXT PRIMARY KEY,
  owner_hash TEXT NOT NULL,
  token_hash TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  team_label TEXT NOT NULL,
  payload_json TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL,
  revoked_at INTEGER
);

CREATE INDEX IF NOT EXISTS idx_chatbench_shares_owner_created ON chatbench_shares (owner_hash, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_chatbench_shares_id_owner ON chatbench_shares (id, owner_hash);
