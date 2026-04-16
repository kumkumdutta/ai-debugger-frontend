export default function ResultCard({ result }) {
  if (!result) return null;

  const data = result.data;

  return (
    <div className="card">
      <div className="result-header">
        <h2>Result</h2>
        <span className="badge">{result.source}</span>
      </div>

      <div className="result-section">
        <p><span>Summary:</span> {data.summary}</p>
        <p><span>Root Cause:</span> {data.root_cause}</p>

        <div className="meta">
          <p className={`severity-${data.severity}`}>
            Severity: {data.severity}
          </p>
          <p>Confidence: {data.confidence}%</p>
        </div>
      </div>

      <div className="fix-section">
        <h3>Suggested Fixes</h3>

        {data.possible_fixes?.length > 0 ? (
          <ul>
            {data.possible_fixes.map((fix, i) => (
              <li key={i}>{fix}</li>
            ))}
          </ul>
        ) : (
          <p className="empty">No suggestions available</p>
        )}
      </div>
    </div>
  );
}