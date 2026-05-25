export default function DoubtPanel({
  question,
  onQuestionChange,
  aiResponse,
  isLoading,
  error,
  onAsk,
}) {
  return (
    <aside className="doubt-panel">
      <div className="doubt-panel-header">
        <h2>Ask a doubt</h2>
        <p>Type your question about the code on the left.</p>
      </div>

      <div className="doubt-content">
        <textarea
          value={question}
          onChange={(event) => onQuestionChange(event.target.value)}
          placeholder="Example: What does this function return? Why is my output undefined?"
          rows={8}
        />

        <button
          type="button"
          className="ask-btn"
          onClick={onAsk}
          disabled={isLoading || !question.trim()}
        >
          {isLoading ? 'Thinking...' : 'Ask'}
        </button>

        {error && <p className="doubt-error">{error}</p>}

        <div className="doubt-response">
          <h3>Answer</h3>
          {aiResponse ? (
            <div className="doubt-response-text">{aiResponse}</div>
          ) : (
            <p className="doubt-empty">Your answer will appear here.</p>
          )}
        </div>
      </div>
    </aside>
  );
}
