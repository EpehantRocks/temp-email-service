import nodemailer from "nodemailer";

const to = process.argv[2] || "test@tempm.local";

const transport = nodemailer.createTransport({
  host: "127.0.0.1",
  port: 2525,
  secure: false,
  tls: { rejectUnauthorized: false }
});

const run = async () => {
  await transport.sendMail({
    from: '"Tester" <tester@example.com>',
    to,
    subject: "Hello from local test",
    text: "This is a text body",
    html: "<b>This is a HTML body</b>"
  });
  console.log("Sent to", to);
};

run().catch(console.error);
