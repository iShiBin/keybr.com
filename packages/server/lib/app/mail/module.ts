import { type Binder, type Module } from "@fastr/invert";
import { Env } from "@keybr/config";
import { ConsoleMailer } from "./console.ts";
import { MailgunMailer } from "./mailgun.ts";
import { Mailer } from "./types.ts";

export class MailModule implements Module {
  configure({ bind }: Binder) {
    if (Env.getString("MAIL_KEY", "") === "") {
      bind(Mailer).to(ConsoleMailer);
    } else {
      bind(Mailer).to(MailgunMailer);
    }
  }
}
