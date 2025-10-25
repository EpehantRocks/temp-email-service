import Database from "better-sqlite3";
import path from "node:path";

const dbPath = path.resolve(process.cwd(), "emails.db");
const db = new Database(dbPath);
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

db.exec(`
CREATE TABLE IF NOT EXISTS addresses (
  address TEXT PRIMARY KEY,
  createdAt INTEGER NOT NULL,
  expiresAt INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS emails (
  id TEXT PRIMARY KEY,
  address TEXT NOT NULL,
  fromName TEXT,
  fromEmail TEXT,
  subject TEXT,
  text TEXT,
  html TEXT,
  timestamp INTEGER NOT NULL,
  FOREIGN KEY(address) REFERENCES addresses(address) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS attachments (
  id TEXT PRIMARY KEY,
  emailId TEXT NOT NULL,
  filename TEXT,
  contentType TEXT,
  size INTEGER,
  path TEXT,
  FOREIGN KEY(emailId) REFERENCES emails(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_emails_addr_time ON emails(address, timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_addresses_exp ON addresses(expiresAt);
`);

export default db;

// helpers
export const insertAddress = db.prepare(`
  INSERT OR REPLACE INTO addresses(address, createdAt, expiresAt) VALUES(?, ?, ?)
`);

export const getEmailsByAddress = db.prepare(`
  SELECT * FROM emails WHERE address = ? ORDER BY timestamp DESC
`);

export const getEmailById = db.prepare(`SELECT * FROM emails WHERE id = ?`);

export const insertEmail = db.prepare(`
  INSERT INTO emails(id, address, fromName, fromEmail, subject, text, html, timestamp)
  VALUES(@id, @address, @fromName, @fromEmail, @subject, @text, @html, @timestamp)
`);

export const insertAttachment = db.prepare(`
  INSERT INTO attachments(id, emailId, filename, contentType, size, path)
  VALUES(@id, @emailId, @filename, @contentType, @size, @path)
`);

export const getAttachmentsByEmail = db.prepare(`
  SELECT * FROM attachments WHERE emailId = ?
`);

export const deleteEmailById = db.prepare(`DELETE FROM emails WHERE id = ?`);

export const deleteEmailsByAddress = db.prepare(`DELETE FROM emails WHERE address = ?`);

export const deleteExpiredAddresses = db.prepare(`DELETE FROM addresses WHERE expiresAt < ?`);

export const deleteOldEmails = db.prepare(`
  DELETE FROM emails WHERE timestamp < ?
`);
