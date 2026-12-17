import { WEBHOOK_URL } from '../constants';

export async function generateLook(image1: File, image2: File): Promise<string> {
  const formData = new FormData();
  formData.append('image1', image1);
  formData.append('image2', image2);

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 90_000);

  let response: Response;
  try {
    response = await fetch(WEBHOOK_URL, {
      method: 'POST',
      body: formData,
      signal: controller.signal,
    });
  } catch (err) {
    clearTimeout(timeout);
    if (err instanceof DOMException && err.name === 'AbortError') {
      throw new Error('Request timed out after 90 seconds');
    }
    throw err;
  }
  clearTimeout(timeout);

  if (!response.ok) {
    let message = `Server error (${response.status})`;
    try {
      const text = await response.text();
      if (text) message = text.slice(0, 200);
    } catch {
      // use default message
    }
    throw new Error(message);
  }

  const blob = await response.blob();

  if (!blob.size) {
    throw new Error('Empty response received from server');
  }

  if (blob.type && !blob.type.startsWith('image/')) {
    throw new Error(`Unexpected response type: ${blob.type}`);
  }

  return URL.createObjectURL(blob);
}
