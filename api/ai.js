import { getAiAnswer } from '../lib/ai-handler.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { code, question } = req.body ?? {};
    const result = await getAiAnswer({ code, question });
    return res.status(200).json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'AI request failed';
    const status = message === 'Missing code or question' ? 400 : 500;
    return res.status(status).json({ error: message });
  }
}
