export function runJavaScript(code) {
  const logs = [];

  const fakeConsole = {
    log: (...args) => {
      logs.push({
        type: 'log',
        text: args.map(formatValue).join(' '),
      });
    },
    error: (...args) => {
      logs.push({
        type: 'error',
        text: args.map(formatValue).join(' '),
      });
    },
    warn: (...args) => {
      logs.push({
        type: 'warn',
        text: args.map(formatValue).join(' '),
      });
    },
    clear: () => {
      logs.length = 0;
    },
  };

  try {
    // eslint-disable-next-line no-new-func
    const run = new Function('console', code);
    run(fakeConsole);
    return logs;
  } catch (error) {
    return [
      {
        type: 'error',
        text: error instanceof Error ? error.message : String(error),
      },
    ];
  }
}

function formatValue(value) {
  if (typeof value === 'string') return value;
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}
