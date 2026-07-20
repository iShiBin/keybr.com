import { injectable } from "@fastr/invert";
import { Logger } from "@keybr/logger";
import { Mailer } from "./types.ts";

@injectable()
export class ConsoleMailer extends Mailer {
  async sendMail({
    from,
    to,
    subject,
    text,
    html,
  }: Mailer.Message): Promise<void> {
    Logger.info(
      "MAIL_KEY is not configured, printing e-mail message instead of sending it:\n" +
        `From: ${from ?? "(default)"}\n` +
        `To: ${to}\n` +
        `Subject: ${subject}\n` +
        (text ? `\n${text}\n` : "") +
        (html ? `\n${html}\n` : ""),
    );
  }
}
