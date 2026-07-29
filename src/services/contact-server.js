import { z } from 'zod'

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(4, 'Subject must be at least 4 characters'),
  message: z.string().min(20, 'Message must be at least 20 characters'),
})

const RESEND_API_KEY = process.env.RESEND_API_KEY
const RESEND_ENDPOINT = process.env.RESEND_ENDPOINT ?? 'https://api.resend.com'
const RESEND_EMAIL_TO = process.env.RESEND_EMAIL_TO
const RESEND_EMAIL_FROM = process.env.RESEND_EMAIL_FROM

export function isServerlessSendEmailEnabled() {
  return process.env.SERVERLESS_SEND_EMAIL === 'true'
}

function assertEnvVars() {
  if (!RESEND_API_KEY || !RESEND_EMAIL_FROM || !RESEND_EMAIL_TO) {
    throw new Error(
      'Missing required environment variables. Please set RESEND_API_KEY, RESEND_EMAIL_FROM, and RESEND_EMAIL_TO.'
    )
  }
}

export async function handleSendEmailRequest(req, res) {
  assertEnvVars()

  const bodyText = await readRequestBody(req)
  const parsed = JSON.parse(bodyText)
  const formData = contactSchema.parse(parsed)

  const emailPayload = {
    from: RESEND_EMAIL_FROM,
    to: RESEND_EMAIL_TO,
    subject: `${formData.subject} — New message from ${formData.name}`,
    html: `
      <div style="font-family:system-ui, sans-serif;line-height:1.5;color:#0f172a;">
        <h2>New contact form message</h2>
        <p><strong>Name:</strong> ${escapeHtml(formData.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(formData.email)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(formData.subject)}</p>
        <hr />
        <p>${escapeHtml(formData.message).replace(/\n/g, '<br/>')}</p>
      </div>
    `,
    reply_to: formData.email,
  }

  const response = await fetch(`${RESEND_ENDPOINT}/emails`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(emailPayload),
  })

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`Resend API error: ${response.status} ${errorText}`)
  }

  res.writeHead(200, { 'Content-Type': 'application/json' })
  res.end(JSON.stringify({ success: true }))
}

function readRequestBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []

    req.on('data', (chunk) => chunks.push(chunk))
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf-8')))
    req.on('error', reject)
  })
}

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}
