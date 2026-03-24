-- Bank-Easy Database Schema

CREATE TABLE IF NOT EXISTS bank_user (
  cid          CHAR(36) PRIMARY KEY,
  cname        VARCHAR(100) NOT NULL,
  email        VARCHAR(150) NOT NULL UNIQUE,
  phone        VARCHAR(20)  NOT NULL,
  cpwd_hash    VARCHAR(255) NOT NULL,
  balance      DECIMAL(15,2) NOT NULL DEFAULT 10000.00,
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS bank_user_jwt (
  tokenid      INT AUTO_INCREMENT PRIMARY KEY,
  cid          CHAR(36) NOT NULL,
  token_hash   VARCHAR(255) NOT NULL,
  exp          DATETIME NOT NULL,
  revoked      BOOLEAN DEFAULT FALSE,
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (cid) REFERENCES bank_user(cid)
);

CREATE TABLE IF NOT EXISTS bank_transactions (
  txn_id       INT AUTO_INCREMENT PRIMARY KEY,
  sender_cid   CHAR(36) NOT NULL,
  receiver_cid CHAR(36) NOT NULL,
  amount       DECIMAL(15,2) NOT NULL,
  description  VARCHAR(255) DEFAULT '',
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (sender_cid)   REFERENCES bank_user(cid),
  FOREIGN KEY (receiver_cid) REFERENCES bank_user(cid)
);
