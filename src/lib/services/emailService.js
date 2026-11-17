import { Resend } from 'resend';
import {
  quoteRequestCompanyTemplate,
  quoteConfirmationCustomerTemplate,
  welcomeEmailTemplate,
  passwordResetTemplate,
  quoteAcceptedTemplate,
  quoteRejectedTemplate, assemblyQuoteTemplate,
} from '@/lib/templates/emailTemplates.js';

/**
 * Resend transactional email service.
 *
 * Replaces the previous nodemailer + Hostinger SMTP setup which timed out
 * unreliably on Vercel serverless. Resend is built for this use case:
 *   - Single HTTPS API call — no SMTP handshake
 *   - Works instantly on cold starts
 *   - Automatic retry + delivery tracking in the dashboard
 *
 * Function signatures are unchanged from the SMTP version, so the rest of the
 * codebase (otpService, register route, quotes route) needs no edits.
 */

// Lazy-instantiate the client — supports hot reload in dev
let resend = globalThis.resendClient;

const getResend = () => {
  if (resend) return resend;
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error('RESEND_API_KEY is not set — email cannot be sent');
  }
  resend = new Resend(apiKey);
  globalThis.resendClient = resend;
  return resend;
};

/**
 * From-address builder.
 * Uses EMAIL_FROM_NAME + EMAIL_USER so existing env vars still work.
 * Example: "London Express Removals <info@londonexpressremovals.co.uk>"
 */
const buildFrom = () => {
  const name = process.env.EMAIL_FROM_NAME || 'London Express Removals';
  const address = process.env.EMAIL_USER || 'info@londonexpressremovals.co.uk';
  return `${name} <${address}>`;
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const isRateLimited = (error) =>
  error?.statusCode === 429 ||
  error?.name === 'rate_limit_exceeded' ||
  /too many requests|rate limit/i.test(error?.message || '');

/**
 * Core send function — used by every other helper.
 * Returns the Resend response on success, null on failure. It never throws, so a
 * failed email can never fail a booking. A 429 (Resend allows about 2 requests
 * per second) is retried once after a short delay. `ref` (booking/quote ID) is
 * added to every log line so a failure can be traced.
 */
export const sendEmail = async ({ to, subject, html, text, ref }) => {
  const tag = ref ? ` [ref ${ref}]` : '';
  if (!to || (Array.isArray(to) && to.length === 0)) {
    console.error(`❌ Email not sent${tag}: no recipient address for "${subject}"`);
    return null;
  }
  try {
    const client = getResend();
    const payload = {
      from: buildFrom(),
      to: Array.isArray(to) ? to : [to],
      subject,
      html,
      text: text || subject,
    };

    let { data, error } = await client.emails.send(payload);

    if (error && isRateLimited(error)) {
      console.warn(`⚠️ Resend rate limit${tag} — retrying once in 1.2s`);
      await sleep(1200);
      ({ data, error } = await client.emails.send(payload));
    }

    if (error) {
      console.error(`❌ Resend error${tag} (to ${to}):`, error.message || JSON.stringify(error));
      return null;
    }

    console.log(`✅ Email sent to ${to}${tag} — id: ${data?.id}`);
    return data;
  } catch (err) {
    console.error(`❌ Email error${tag}:`, err.message);
    return null;
  }
};

/**
 * Notify the owner and confirm to the customer when a new quote/booking comes in.
 * Sent one after the other (owner first) with a short gap, so the two requests
 * never hit Resend's rate limit at the same moment.
 */
export const sendQuoteEmails = async (quote) => {
  const ref = String(quote._id);
  const owner = await sendEmail({
    to: process.env.COMPANY_EMAIL,
    subject: `🚚 ${quote.kind === 'booking' ? 'New Booking' : 'New Quote Request'}${quote.flatPack?.required ? ' [Flat-Pack Assembly – Custom Quote Required]' : ''} — ${quote.customer.name}`,
    html: quoteRequestCompanyTemplate(quote),
    ref,
  });
  await sleep(600);
  const customer = await sendEmail({
    to: quote.customer.email,
    subject: 'We received your request — London Express Removals',
    html: quoteConfirmationCustomerTemplate(quote),
    ref,
  });
  return { owner: !!owner, customer: !!customer };
};

export const sendWelcomeEmail = async (user) =>
  sendEmail({
    to: user.email,
    subject: 'Welcome to London Express Removals',
    html: welcomeEmailTemplate(user),
  });

export const sendPasswordResetEmail = async (user, resetUrl) =>
  sendEmail({
    to: user.email,
    subject: 'Reset your password — London Express Removals',
    html: passwordResetTemplate(user, resetUrl),
  });

export const sendQuoteAcceptedEmail = async (quote, message, price) =>
  sendEmail({
    to: quote.customer.email,
    subject: '✅ Your move is confirmed — London Express Removals',
    html: quoteAcceptedTemplate(quote, message, price),
    ref: String(quote._id),
  });

export const sendQuoteRejectedEmail = async (quote, message) =>
  sendEmail({
    to: quote.customer.email,
    subject: 'About your quote request — London Express Removals',
    html: quoteRejectedTemplate(quote, message),
    ref: String(quote._id),
  });
export const sendAssemblyQuoteEmail = async (quote) =>
  sendEmail({
    to: quote.customer.email,
    subject: 'Your flat-pack assembly quotation — London Express Removals',
    html: assemblyQuoteTemplate(quote),
    ref: String(quote._id),
  });
