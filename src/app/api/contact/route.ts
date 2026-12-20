import { contactConfig } from '../../contact/config.server';
import { z } from 'zod';
import { inbox, topics, applicationFields } from '../../contact/settings';

const detail = z
  .string()
  .trim()
  .min(1)
  .max(180)
  .regex(/^[^\r\n]+$/);
const schema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1)
      .max(100)
      .regex(/^[^\r\n]+$/),
    email: z.email().max(254),

    message: z.string().trim().min(10).max(3000),
    token: z.string().min(1).max(2048)
  })
  .and(
    z.union([
      z.object({
        kind: z.literal('contact').optional(),
        topic: z.enum(topics)
      }),
      z.object({
        kind: z.enum(['creator', 'collaborations']),
        details: z.tuple([
          detail,
          z.url({ protocol: /^https?$/ }).max(180),
          detail,
          detail
        ])
      })
    ])
  );

export async function POST(request: Request) {
  const error = (status: number) => Response.json({ ok: false }, { status });
  if (!request.headers.get('content-type')?.startsWith('application/json'))
    return error(415);
  if (Number(request.headers.get('content-length')) > 32000) return error(413);
  const result = schema.safeParse(await request.json().catch(() => null));
  if (!result.success) return error(400);
  const { name, email, message, token } = result.data;
  const submission = result.data;
  const topic =
    'details' in submission
      ? applicationFields[submission.kind].title
      : submission.topic;
  const details =
    'details' in submission
      ? applicationFields[submission.kind].labels.map(
          (label, i) => label + ': ' + submission.details[i]
        )
      : [];
  const { secret, key } = contactConfig();
  const from = process.env.CONTACT_FROM;
  if (!secret || !key) return error(503);
  try {
    const check = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        body: new URLSearchParams({ secret, response: token }),
        signal: AbortSignal.timeout(10000)
      }
    );
    if (!check.ok) return error(503);
    const verification = await check.json();
    if (
      verification.success !== true ||
      verification.action !== (submission.kind ?? 'contact')
    )
      return error(403);
    const sent = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + key,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: from?.trim() || 'onboarding@resend.dev',
        to: [inbox],
        reply_to: email,
        subject: 'Metanews contact — ' + topic,
        text: [name, email, ...details, '', message].join('\n')
      }),
      signal: AbortSignal.timeout(12000)
    });
    if (!sent.ok || !(await sent.json()).id) return error(502);
    return Response.json({ ok: true });
  } catch {
    return error(503);
  }
}
