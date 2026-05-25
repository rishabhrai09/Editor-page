import { useEffect, useState } from 'react';
import CodeEditor from './components/CodeEditor';
import DoubtPanel from './components/DoubtPanel';
import OutputPanel from './components/OutputPanel';
import TopHeader from './components/TopHeader';
import { DEFAULT_CODE, STORAGE_KEY } from './constants/defaultCode';
import { requestAi } from './utils/aiClient';
import { runJavaScript } from './utils/runJavaScript';
import './App.css';

export default function App() {
  const [code, setCode] = useState(() => {
    return localStorage.getItem(STORAGE_KEY) ?? DEFAULT_CODE;
  });
  const [output, setOutput] = useState([]);
  const [question, setQuestion] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [aiError, setAiError] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [theme, setTheme] = useState('light');
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, code);
  }, [code]);

  async function handleAsk() {
    setIsAiLoading(true);
    setAiError('');

    try {
      const data = await requestAi({
        code,
        question: question.trim(),
      });
      setAiResponse(data.answer);
    } catch (error) {
      setAiError(error instanceof Error ? error.message : 'Something went wrong');
    } finally {
      setIsAiLoading(false);
    }
  }

  function handleRun() {
    setOutput(runJavaScript(code));
  }

  function handleReset() {
    setCode(DEFAULT_CODE);
    setOutput([]);
    setAiResponse('');
    setAiError('');
    localStorage.removeItem(STORAGE_KEY);
  }

  return (
    <div className={`app ${theme === 'vs-dark' ? 'dark' : 'light'}`}>
      <TopHeader />

      <main className="main-layout">
        <section className={`editor-column ${isFullscreen ? 'fullscreen' : ''}`}>
          <CodeEditor
            code={code}
            onChange={setCode}
            theme={theme}
            onRun={handleRun}
            onReset={handleReset}
            onToggleTheme={() => setTheme((current) => (current === 'light' ? 'vs-dark' : 'light'))}
            onToggleFullscreen={() => setIsFullscreen((value) => !value)}
            isFullscreen={isFullscreen}
            fileName="main.js"
          />

          {!isFullscreen && (
            <OutputPanel lines={output} onClear={() => setOutput([])} />
          )}
        </section>

        <DoubtPanel
          question={question}
          onQuestionChange={setQuestion}
          aiResponse={aiResponse}
          isLoading={isAiLoading}
          error={aiError}
          onAsk={handleAsk}
        />
      </main>
    </div>
  );
}
