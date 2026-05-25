export function getApiKey() {
  return process.env.OPENROUTER_API_KEY || process.env.OPENAI_API_KEY;
}

function isOpenRouterKey(apiKey) {
  return apiKey?.startsWith('sk-or-');
}

function getReferer() {
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return 'http://localhost:5173';
}

export function buildFallbackAnswer({ code, question }) {
  return [
    'You asked:',
    `> ${question}`,
    '',
    'Your code is in the editor. Run it with the Run button and check the output panel.',
    '',
    'AI is not configured on the server. Add OPENROUTER_API_KEY in your host environment variables.',
    '',
    '---',
    'Your code:',
    '```js',
    code.slice(0, 500) + (code.length > 500 ? '\n// ...' : ''),
    '```',
  ].join('\n');
}

export async function callAi({ code, question }) {
  const apiKey = getApiKey();
  if (!apiKey) return null;

  const useOpenRouter = isOpenRouterKey(apiKey) || Boolean(process.env.OPENROUTER_API_KEY);
  const url = useOpenRouter
    ? 'https://openrouter.ai/api/v1/chat/completions'
    : 'https://api.openai.com/v1/chat/completions';

  const model = process.env.AI_MODEL || process.env.OPENAI_MODEL || 'openai/gpt-4o-mini';

  const headers = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${apiKey}`,
  };

  if (useOpenRouter) {
    headers['HTTP-Referer'] = getReferer();
    headers['X-Title'] = 'JavaScript Learning Editor';
  }

  const response = await fetch(url, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      model: useOpenRouter ? model : model.replace(/^openai\//, ''),
      messages: [
        {
          role: 'system',
          content:
            'You are a friendly JavaScript tutor. Answer clearly with short examples. Use simple language.',
        },
        {
          role: 'user',
          content: `Student code:\n\`\`\`js\n${code}\n\`\`\`\n\nStudent question: ${question}\n\nAnswer using the code as context.`,
        },
      ],
      temperature: 0.4,
    }),
  });

  if (!response.ok) {
    let message = 'AI request failed';
    try {
      const errorData = await response.json();
      message = errorData.error?.message || errorData.error || message;
    } catch {
      message = await response.text();
    }
    throw new Error(message);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content?.trim() || 'No response from AI.';
}

export async function getAiAnswer({ code, question }) {
  if (!code || !question?.trim()) {
    throw new Error('Missing code or question');
  }

  const trimmedQuestion = question.trim();
  let answer = await callAi({ code, question: trimmedQuestion });

  if (!answer) {
    answer = buildFallbackAnswer({ code, question: trimmedQuestion });
  }

  return {
    answer,
    source: getApiKey() ? 'ai' : 'local',
  };
}
