import { SMTPServer } from "smtp-server";
import { simpleParser } from "mailparser";
import fs from "node:fs";
import path from "node:path";
import { v4 as uuidv4 } from "uuid";
import {
  insertEmail,
  insertAttachment,
  insertAddress
} from "./db.js";
import { now } from "./utils.js";

export function createSmtp({ port, domains, attachDir, autoCreateAddresses, addressTtlMs }) {
  const server = new SMTPServer({
    banner: "TempMail SMTP (receive-only)",
    disabledCommands: ["AUTH", "STARTTLS"],
    logger: false,
    onMailFrom(address, session, cb) { cb(); },
    onRcptTo(address, session, cb) {
      const [local, domain] = String(address.address || "").split("@");
      if (!local || !domain || !domains.includes(domain.toLowerCase())) {
        return cb(new Error("Unknown domain"));
      }
      if (autoCreateAddresses) {
        const createdAt = now();
        const addr = address.address.toLowerCase();
        insertAddress.run(addr, createdAt, createdAt + addressTtlMs);
      }
      cb();
    },
    async onData(stream, session, cb) {
      try {
        const parsed = await simpleParser(stream);
        const toAddr = (parsed.to?.value?.[0]?.address || "").toLowerCase();
        const emailId = uuidv4();
        const record = {
          id: emailId,
          address: toAddr,
          fromName: parsed.from?.value?.[0]?.name || "",
          fromEmail: parsed.from?.value?.[0]?.address || "",
          subject: parsed.subject || "",
          text: parsed.text || "",
          html: parsed.html ? String(parsed.html) : "",
          timestamp: now()
        };
        insertEmail.run(record);

        if (parsed.attachments?.length) {
          for (const att of parsed.attachments) {
            const attId = uuidv4();
            const filePath = path.resolve(attachDir, `${emailId}-${attId}-${att.filename || "file"}`);
            fs.writeFileSync(filePath, att.content);
            insertAttachment.run({
              id: attId,
              emailId,
              filename: att.filename || "",
              contentType: att.contentType || "",
              size: att.size || 0,
              path: filePath
            });
          }
        }
        cb();
      } catch (e) {
        cb(e);
      }
    }
  });

  server.listen(port, () => {
    console.log(`[SMTP] listening on ${port}`);
  });
  return server;
}
