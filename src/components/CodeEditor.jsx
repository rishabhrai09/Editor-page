import Editor from '@monaco-editor/react';

export default function CodeEditor({
  code,
  onChange,
  theme,
  onRun,
  onReset,
  onToggleTheme,
  onToggleFullscreen,
  isFullscreen,
  fileName,
}) {
  return (
    <section className={`code-editor ${isFullscreen ? 'fullscreen' : ''}`}>
      <div className="editor-tab-bar">
        <span className="file-tab active">{fileName}</span>
      </div>

      <div className="editor-toolbar">
        <div className="toolbar-left">
          <button type="button" className="icon-btn" onClick={onToggleFullscreen} title="Fullscreen">
            ⛶
          </button>
          <button type="button" className="icon-btn" onClick={onToggleTheme} title="Toggle theme">
            {theme === 'vs-dark' ? '☀' : '☾'}
          </button>
          <button type="button" className="ghost-btn" onClick={onReset}>
            Reset
          </button>
        </div>
        <button type="button" className="run-btn" onClick={onRun}>
          ▶ Run
        </button>
      </div>

      <div className="editor-body">
        <Editor
          height="100%"
          defaultLanguage="javascript"
          theme={theme}
          value={code}
          onChange={(value) => onChange(value ?? '')}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            lineNumbers: 'on',
            automaticLayout: true,
            scrollBeyondLastLine: false,
            wordWrap: 'on',
            padding: { top: 12 },
          }}
        />
      </div>
    </section>
  );
}
