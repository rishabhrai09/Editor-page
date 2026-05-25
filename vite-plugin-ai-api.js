function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (chunk) => {
      data += chunk;
    });
    req.on('end', () => {
      try {
        resolve(data ? JSON.parse(data) : {});
      } catch (error) {
        reject(error);
      }
    });
    req.on('error', reject);
  });
}

function buildFallbackAnswer({ code, question }) {
  return [
    'You asked:',
    `> ${question}`,
    '',
    'Your code is in the editor. Run it with the Run button and check the output panel.',
    '',
    'For AI answers, add OPENAI_API_KEY to a .env file and restart npm run dev.',
    '',
    '---',
    'Your code:',
    '```js',
    code.slice(0, 500) + (code.length > 500 ? '\n// ...' : ''),
    '```',
  ].join('\n');
}

async function callOpenAI({ code, question }) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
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
    const errorText = await response.text();
    throw new Error(errorText || 'OpenAI request failed');
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content?.trim() || 'No response from AI.';
}

export function aiApiPlugin() {
  return {
    name: 'ai-api',
    configureServer(server) {
      server.middlewares.use('/api/ai', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.end('Method not allowed');
          return;
        }

        try {
          const body = await readBody(req);
          const { code, question } = body;

          if (!code || !question?.trim()) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Missing code or question' }));
            return;
          }

          let answer = await callOpenAI({ code, question: question.trim() });

          if (!answer) {
            answer = buildFallbackAnswer({ code, question: question.trim() });
          }

          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ answer, source: process.env.OPENAI_API_KEY ? 'ai' : 'local' }));
        } catch (error) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(
            JSON.stringify({
              error: error instanceof Error ? error.message : 'AI request failed',
            }),
          );
        }
      });
    },
  };
}
