import { useState } from "react";
import axios from "axios";

export default function ErrorForm({ setResult }) {
  const [error, setError] = useState("");
  const [context, setContext] = useState("");
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  const handleSubmit = async () => {
    // 🔒 validation
    if (!error.trim()) {
      setApiError("Please enter an error message");
      return;
    }

    try {
      setLoading(true);
      setApiError("");

      const res = await axios.post(
        "http://localhost:3000/analyze-error",
        {
          error,
          context,
        }
      );

      setResult(res.data);

      // optional: clear input after submit
      // setError("");
      // setContext("");

    } catch (err) {
      console.error(err);
      setApiError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Enter Error</h2>

      {/* Error message */}
      {apiError && (
        <p style={{ color: "red", marginTop: "10px" }}>
          {apiError}
        </p>
      )}

      <textarea
        placeholder="Paste your error here..."
        value={error}
        onChange={(e) => setError(e.target.value)}
        rows={4}
      />

      <input
        placeholder="Context (optional)..."
        value={context}
        onChange={(e) => setContext(e.target.value)}
      />

      <button onClick={handleSubmit} disabled={loading}>
        {loading ? "Analyzing..." : "Analyze"}
      </button>
    </div>
  );
}