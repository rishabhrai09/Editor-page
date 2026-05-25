export default function OutputPanel({ lines, onClear }) {
  return (
    <section className="output-panel" aria-label="Output">
      <div className="output-toolbar">
        <h2>Output</h2>
        <button type="button" className="clear-btn" onClick={onClear}>
          Clear
        </button>
      </div>

      <div className="output-body">
        {lines.length === 0 ? (
          <p className="output-empty">Run your code to see output here.</p>
        ) : (
          lines.map((line, index) => (
            <div key={`${index}-${line.text}`} className={`output-line output-${line.type}`}>
              {line.text}
            </div>
          ))
        )}
      </div>
    </section>
  );
}
