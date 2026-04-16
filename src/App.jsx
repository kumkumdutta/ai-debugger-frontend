import { useState } from "react";
import ErrorForm from "./components/ErrorForm";
import ResultCard from "./components/ResultCard";
import "./styles.css";

function App() {
  const [result, setResult] = useState(null);

  return (
    <div className="container">
      <h1>AI Debug Assistant 🚀</h1>

      <ErrorForm setResult={setResult} />
      <ResultCard result={result} />
    </div>
  );
}

export default App;``