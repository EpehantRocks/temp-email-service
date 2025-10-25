import cron from "node-cron";
import { deleteOldEmails, deleteExpiredAddresses } from "./db.js";

export function startCleanup({ emailTtlMs }) {
  // run every 5 minutes
  cron.schedule("*/5 * * * *", () => {
    const threshold = Date.now() - emailTtlMs;
    const infoEmails = deleteOldEmails.run(threshold);
    const infoAddr = deleteExpiredAddresses.run(Date.now());
    console.log(`[CLEANUP] emails<${threshold}: ${infoEmails.changes}, expired addresses: ${infoAddr.changes}`);
  });
}
