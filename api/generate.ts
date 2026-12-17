import type { VercelRequest, VercelResponse } from '@vercel/node';

export const config = {
  maxDuration: 60,
};

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).send('Method not allowed');
  }

  const webhookUrl = process.env.N8N_WEBHOOK_URL;
  if (!webhookUrl) {
    return res.status(500).send('Server is not configured — N8N_WEBHOOK_URL is missing');
  }

  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  }
  const body = Buffer.concat(chunks);

  let response: Response;
  try {
    response = await fetch(webhookUrl, {
      method: 'POST',
      body,
      headers: {
        'content-type': req.headers['content-type'] || 'application/octet-stream',
      },
    });
  } catch {
    return res.status(502).send('Failed to reach the processing server');
  }

  if (!response.ok) {
    const text = await response.text().catch(() => 'Unknown error');
    return res.status(response.status).send(text);
  }

  const imageBuffer = Buffer.from(await response.arrayBuffer());
  res.setHeader('content-type', response.headers.get('content-type') || 'application/octet-stream');
  return res.status(200).send(imageBuffer);
}
