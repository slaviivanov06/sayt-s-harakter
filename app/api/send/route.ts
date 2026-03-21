import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  const { name, phone, email, businessName, serviceType, pkg } = await req.json();

  const { error } = await resend.emails.send({
    from: "By Your Site <info@byyourside.site>",
    to: "byyoursitemail@gmail.com",
    subject: `Нова заявка: ${pkg} — ${businessName}`,
    html: `
      <h2>Нова заявка от сайта</h2>
      <p><strong>Пакет:</strong> ${pkg}</p>
      <hr />
      <p><strong>Две имена:</strong> ${name}</p>
      <p><strong>Телефон:</strong> ${phone}</p>
      <p><strong>Имейл:</strong> ${email}</p>
      <hr />
      <p><strong>Тип услуга:</strong> ${serviceType}</p>
      <p><strong>Бизнес:</strong> ${businessName}</p>
    `,
  });

  if (error) {
    return NextResponse.json({ error }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
