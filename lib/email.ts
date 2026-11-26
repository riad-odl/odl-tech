import { Resend } from "resend";
import { formatBDT } from "./utils";

interface OrderEmailPayload {
  to: string;
  orderNumber: string;
  customerName: string;
  total: number;
  paymentMethod: string;
  items: { name: string; quantity: number; price: number }[];
}

export async function sendOrderConfirmationEmail(payload: OrderEmailPayload) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || apiKey.startsWith("re_your_")) return;

  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "ODL Tech";
  const from = process.env.EMAIL_FROM || `${siteName} <noreply@odltech.test>`;
  const resend = new Resend(apiKey);

  const rowsHtml = payload.items
    .map(
      (i) =>
        `<tr><td style="padding:6px 0;border-bottom:1px solid #e2e8f0;">${i.name} × ${i.quantity}</td><td style="padding:6px 0;border-bottom:1px solid #e2e8f0;text-align:right;">${formatBDT(i.price * i.quantity)}</td></tr>`
    )
    .join("");

  await resend.emails.send({
    from,
    to: payload.to,
    subject: `${siteName} Order Confirmed — ${payload.orderNumber}`,
    html: `
      <div style="font-family:system-ui,sans-serif;max-width:600px;margin:0 auto;padding:24px;color:#0f172a;">
        <h2 style="color:#0f4c81;margin:0 0 8px;">Thank you, ${payload.customerName}!</h2>
        <p style="margin:0 0 16px;color:#475569;">Your ${siteName} order <strong>${payload.orderNumber}</strong> has been received (${payload.paymentMethod.toUpperCase()}).</p>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          ${rowsHtml}
          <tr>
            <td style="padding:12px 0;font-weight:bold;">Total</td>
            <td style="padding:12px 0;font-weight:bold;text-align:right;color:#0f4c81;">${formatBDT(payload.total)}</td>
          </tr>
        </table>
        <p style="margin-top:20px;font-size:12px;color:#64748b;">Track your order anytime at ${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/track-order</p>
      </div>
    `,
  });
}
