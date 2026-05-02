import { useState } from "react";
import "./index.css";

function App() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const runAnalysis = async () => {
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("http://localhost:5000/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ transcript: text })
      });

      const data = await res.json();
      setResult(data);
    } catch (err) {
      setResult({ error: "Backend connection failed." });
    }

    setLoading(false);
  };

  return (
    <div className="page">
      <header className="header">
        <h1>Trinethra Supervisor Feedback Analyzer</h1>
        <p>AI-assisted review tool for supervisor transcripts</p>
      </header>

      <div className="layout">
        <div className="panel">
          <h2>Transcript Input</h2>

          <textarea
            rows="14"
            placeholder="Paste supervisor transcript here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <button onClick={runAnalysis}>
            {loading ? "Analyzing..." : "Run Analysis"}
          </button>
        </div>

        <div className="panel">
          <h2>Analysis Output</h2>

          {!result && <p>Awaiting transcript analysis.</p>}

          {result?.error && <p>{result.error}</p>}

          {result && !result.error && (
            <>
              <div className="scoreBox">
                Suggested Score: {result.score}/10
              </div>

              <section>
                <h3>Justification</h3>
                <p>{result.justification}</p>
              </section>

              <section>
                <h3>Evidence</h3>
                {result.evidence?.map((item, i) => (
                  <div className="evidence" key={i}>
                    <strong>{item.tag}</strong>
                    <p>{item.quote}</p>
                  </div>
                ))}
              </section>

              <section>
                <h3>KPI Mapping</h3>
                <ul>
                  {result.kpis?.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h3>Gap Analysis</h3>
                <ul>
                  {result.gaps?.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h3>Follow-up Questions</h3>
                <ul>
                  {result.questions?.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;