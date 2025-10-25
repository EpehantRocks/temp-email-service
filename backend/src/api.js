import express from "express";
import cors from "cors";
import {
  getEmailsByAddress,
  getAttachmentsByEmail,
  deleteEmailById,
  deleteEmailsByAddress,
  insertAddress
} from "./db.js";
import { randomLocalPart, pick, now } from "./utils.js";

export function createApi({ port, corsOrigin, domains, addressTtlMs }) {
  const app = express();
  app.use(express.json({ limit: "1mb" }));
  app.use(cors({ origin: corsOrigin === "*" ? true : corsOrigin }));

  // Generate a new random email address
  app.get("/api/generate", (req, res) => {
    const domain = pick(domains);
    const address = `${randomLocalPart()}@${domain}`;
    const createdAt = now();
    insertAddress.run(address, createdAt, createdAt + addressTtlMs);
    res.json({ address, expiresAt: createdAt + addressTtlMs, domain });
  });

  // Get all emails for an address
  app.get("/api/emails/:address", (req, res) => {
    const address = req.params.address.toLowerCase();
    const emails = getEmailsByAddress.all(address).map((e) => ({
      ...e,
      attachments: getAttachmentsByEmail.all(e.id)
    }));
    res.json({ emails });
  });

  // Delete specific email
  app.delete("/api/emails/:id", (req, res) => {
    const { id } = req.params;
    deleteEmailById.run(id);
    res.json({ ok: true });
  });

  // Delete all emails for an address
  app.delete("/api/address/:address", (req, res) => {
    const address = req.params.address.toLowerCase();
    deleteEmailsByAddress.run(address);
    res.json({ ok: true });
  });

  const server = app.listen(port, () => {
    console.log(`[API] listening on ${port}`);
  });

  return { app, server };
}
