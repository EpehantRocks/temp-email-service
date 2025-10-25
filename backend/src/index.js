import "dotenv/config.js";
import path from "node:path";
import { createApi } from "./api.js";
import { createSmtp } from "./smtp.js";
import { startCleanup } from "./cleanup.js";

const PORT = Number(process.env.PORT || 4000);
const SMTP_PORT = Number(process.env.SMTP_PORT || 2525);
const DOMAINS = (process.env.DOMAINS || "tempm.local,tempmail.test").split(",").map(s => s.trim().toLowerCase());
const EMAIL_TTL_MS = Number(process.env.EMAIL_TTL_MS || 3600000);
const ADDRESS_TTL_MS = Number(process.env.ADDRESS_TTL_MS || 3600000);
const CORS_ORIGIN = process.env.CORS_ORIGIN || "*";
const ATTACH_DIR = path.resolve(process.cwd(), process.env.ATTACH_DIR || "../storage/attachments");
const AUTO_CREATE_ADDRESSES = (process.env.AUTO_CREATE_ADDRESSES || "true") === "true";

console.log({ PORT, SMTP_PORT, DOMAINS, EMAIL_TTL_MS, ADDRESS_TTL_MS, CORS_ORIGIN, ATTACH_DIR, AUTO_CREATE_ADDRESSES });

const { server: apiServer } = createApi({
  port: PORT,
  corsOrigin: CORS_ORIGIN,
  domains: DOMAINS,
  addressTtlMs: ADDRESS_TTL_MS
});

const smtpServer = createSmtp({
  port: SMTP_PORT,
  domains: DOMAINS,
  attachDir: ATTACH_DIR,
  autoCreateAddresses: AUTO_CREATE_ADDRESSES,
  addressTtlMs: ADDRESS_TTL_MS
});

startCleanup({ emailTtlMs: EMAIL_TTL_MS });
