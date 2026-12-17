export const config = {
  maxDuration: 60,
};

export default async function handler(request: Request) {
  if (request.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 });
  }

  const webhookUrl = process.env.N8N_WEBHOOK_URL;
  if (!webhookUrl) {
    return new Response('Server is not configured — N8N_WEBHOOK_URL is missing', {
      status: 500,
    });
  }

  const body = await request.arrayBuffer();
  const contentType = request.headers.get('content-type');

  let response: Response;
  try {
    response = await fetch(webhookUrl, {
      method: 'POST',
      body,
      headers: contentType ? { 'content-type': contentType } : {},
    });
  } catch {
    return new Response('Failed to reach the processing server', { status: 502 });
  }

  if (!response.ok) {
    const text = await response.text().catch(() => 'Unknown error');
    return new Response(text, { status: response.status });
  }

  const imageBody = await response.arrayBuffer();
  return new Response(imageBody, {
    headers: {
      'content-type': response.headers.get('content-type') || 'application/octet-stream',
    },
  });
}
