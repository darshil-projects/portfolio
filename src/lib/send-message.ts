'use server';

import { SeverityNumber } from '@opentelemetry/api-logs';
import nodemailer from 'nodemailer';
import { SITE } from '@/data/site';
import { flushPostHogLogs, posthogLogger } from '@/instrumentation';
import { escapeHtml } from '@/lib/format';

// Server action behind the /contact form. Validates, then mails the message
// to CONTACT_TO through Gmail SMTP with Reply-To set to the sender, so a
// reply from the inbox goes straight back to them. Credentials live in
// .env.local (see .env.example).

export type MessageField = 'name' | 'email' | 'message';
export type MessageValues = Record<MessageField, string>;

export type MessageState = {
  status: 'idle' | 'invalid' | 'failed' | 'sent';
  values: MessageValues;
  errors: Partial<Record<MessageField, string>>;
  // Changes on every submit, so the form can tell one result from the next.
  id: number;
};

const LIMITS = { name: 100, email: 254, message: 5000 } as const;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function read(formData: FormData, field: MessageField) {
  const value = formData.get(field);
  return typeof value === 'string' ? value.trim().slice(0, LIMITS[field]) : '';
}

function validate({ name, email, message }: MessageValues) {
  const errors: MessageState['errors'] = {};
  if (name.length < 2) errors.name = 'Enter your name.';
  if (!EMAIL_PATTERN.test(email)) errors.email = 'Enter an email like name@example.com.';
  if (message.length < 10) errors.message = 'Write a little more, at least 10 characters.';
  return errors;
}

export async function sendMessage(_prev: MessageState, formData: FormData): Promise<MessageState> {
  const values: MessageValues = {
    name: read(formData, 'name'),
    email: read(formData, 'email'),
    message: read(formData, 'message'),
  };
  const id = Date.now();

  // Honeypot: people never see this field, bots fill it. Pretend it worked.
  if (formData.get('company')) return { status: 'sent', values, errors: {}, id };

  const errors = validate(values);
  if (Object.keys(errors).length > 0) return { status: 'invalid', values, errors, id };

  const { SMTP_USER, SMTP_PASS, CONTACT_TO } = process.env;
  if (!SMTP_USER || !SMTP_PASS) {
    console.error('[send-message] SMTP_USER or SMTP_PASS is not set');
    posthogLogger?.emit({
      body: 'Contact message delivery unavailable',
      severityNumber: SeverityNumber.WARN,
      attributes: {
        event: 'contact_message_delivery_completed',
        status: 'failed',
        failure_reason: 'smtp_not_configured',
      },
    });
    await flushPostHogLogs();
    return { status: 'failed', values, errors: {}, id };
  }

  // Everything the sender typed goes into HTML, so escape it first.
  const name = escapeHtml(values.name);
  const email = escapeHtml(values.email);
  const message = escapeHtml(values.message);

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });

    await transporter.sendMail({
      from: { name: `${SITE.name} · Portfolio`, address: SMTP_USER },
      to: CONTACT_TO || SMTP_USER,
      replyTo: { name: values.name, address: values.email },
      subject: `New message from ${values.name}`,
      text: `${values.name} <${values.email}>\n\n${values.message}`,
      html: `
        <div style="font-family:system-ui,sans-serif;max-width:560px;margin:0 auto;padding:32px 24px;color:#18181b;">
          <p style="margin:0 0 4px;font-size:15px;font-weight:600;">${name}</p>
          <p style="margin:0 0 24px;font-size:14px;"><a href="mailto:${email}" style="color:#71717a;">${email}</a></p>
          <p style="margin:0;font-size:15px;line-height:1.65;white-space:pre-wrap;">${message}</p>
          <hr style="margin:32px 0 16px;border:none;border-top:1px solid #e4e4e7;" />
          <p style="margin:0;font-size:12px;color:#a1a1aa;">Sent from the contact form on your portfolio. Reply to answer ${name} directly.</p>
        </div>
      `,
    });

    posthogLogger?.emit({
      body: 'Contact message delivered',
      severityNumber: SeverityNumber.INFO,
      attributes: {
        event: 'contact_message_delivery_completed',
        status: 'sent',
      },
    });
    await flushPostHogLogs();
    return { status: 'sent', values, errors: {}, id };
  } catch (error) {
    console.error('[send-message]', error);
    posthogLogger?.emit({
      body: 'Contact message delivery failed',
      severityNumber: SeverityNumber.ERROR,
      attributes: {
        event: 'contact_message_delivery_completed',
        status: 'failed',
        failure_reason: 'mail_transport_error',
      },
    });
    await flushPostHogLogs();
    return { status: 'failed', values, errors: {}, id };
  }
}
