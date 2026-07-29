import { handleSendEmailRequest, isServerlessSendEmailEnabled } from '../src/services/contact-server.js'

export default async function handler(req, res) {
  if (!isServerlessSendEmailEnabled()) {
    res.status(404).json({ message: 'Send email serverless function is disabled.' })
    return
  }

  if (req.method === 'OPTIONS') {
    res.status(204).end()
    return
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS')
    res.status(405).json({ message: 'Method Not Allowed' })
    return
  }

  try {
    await handleSendEmailRequest(req, res)
  } catch (error) {
    res
      .status(500)
      .json({ message: error instanceof Error ? error.message : 'Internal Server Error' })
  }
}
