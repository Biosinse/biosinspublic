-- Additive passkey migration. Run against existing biosins-accounts D1.
CREATE TABLE IF NOT EXISTS passkey_credentials (
  credential_id TEXT PRIMARY KEY NOT NULL,
  account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  public_key TEXT NOT NULL,
  sign_count INTEGER NOT NULL DEFAULT 0 CHECK(sign_count BETWEEN 0 AND 4294967295),
  transports TEXT NOT NULL DEFAULT '[]',
  device_type TEXT NOT NULL CHECK(device_type IN ('singleDevice','multiDevice')),
  backed_up INTEGER NOT NULL DEFAULT 0 CHECK(backed_up IN (0,1)),
  created_at INTEGER NOT NULL DEFAULT(unixepoch()),
  last_used_at INTEGER
);
CREATE INDEX IF NOT EXISTS idx_passkeys_account ON passkey_credentials(account_id);
CREATE TABLE IF NOT EXISTS passkey_challenges (
  id TEXT PRIMARY KEY NOT NULL,
  challenge TEXT NOT NULL UNIQUE,
  purpose TEXT NOT NULL CHECK(purpose IN ('register','login','add','recover','delete')),
  username TEXT NOT NULL,
  user_handle TEXT NOT NULL,
  account_id TEXT REFERENCES accounts(id) ON DELETE CASCADE,
  origin TEXT NOT NULL CHECK(origin IN ('https://www.biosins.com','https://biosins.com')),
  authorization_hash TEXT,
  created_at INTEGER NOT NULL DEFAULT(unixepoch()),
  expires_at INTEGER NOT NULL CHECK(expires_at > created_at)
);
CREATE INDEX IF NOT EXISTS idx_passkey_challenges_expiry ON passkey_challenges(expires_at);
CREATE INDEX IF NOT EXISTS idx_passkey_challenges_account ON passkey_challenges(account_id);
