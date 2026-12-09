import { SendEmailCommand, SESv2Client } from "@aws-sdk/client-sesv2";
import type { PayloadEmailAdapter } from "payload";

type Address = string | { address: string; name?: string };

const toAddresses = (value: unknown): string[] => {
  const list: unknown[] = Array.isArray(value) ? value : value ? [value] : [];
  return list.flatMap((entry: unknown) => {
    if (typeof entry === "string") return entry.split(",").map((address) => address.trim()).filter(Boolean);
    if (entry && typeof entry === "object" && "address" in entry && typeof entry.address === "string") return [entry.address];
    return [];
  });
};

const formatAddress = (from: Address) => (typeof from === "string" ? from : from.name ? `${from.name} <${from.address}>` : from.address);

export const sesAdapter = ({ fromAddress, fromName }: { fromAddress: string; fromName: string }): PayloadEmailAdapter => () => {
  const client = new SESv2Client({});
  return {
    name: "ses",
    defaultFromAddress: fromAddress,
    defaultFromName: fromName,
    sendEmail: async (message) => {
      const html: unknown = message.html;
      const text: unknown = message.text;
      const subject: unknown = message.subject;
      return client.send(new SendEmailCommand({
        FromEmailAddress: formatAddress(message.from ?? { address: fromAddress, name: fromName }),
        Destination: { ToAddresses: toAddresses(message.to), CcAddresses: toAddresses(message.cc), BccAddresses: toAddresses(message.bcc) },
        ReplyToAddresses: toAddresses(message.replyTo),
        Content: {
          Simple: {
            Subject: { Data: typeof subject === "string" ? subject : "" },
            Body: {
              ...(typeof html === "string" ? { Html: { Data: html } } : {}),
              ...(typeof text === "string" ? { Text: { Data: text } } : {}),
            },
          },
        },
      }));
    },
  };
};
