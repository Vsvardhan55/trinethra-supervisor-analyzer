import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.post("/analyze", async (req, res) => {
  try {
    const transcript = req.body.transcript;

    const prompt = `
You are an industrial psychology intern assistant.

Analyze the supervisor transcript of an employee/fellow.

Return ONLY strict valid JSON.

JSON format:

{
  "score": 1,
  "justification": "",
  "evidence": [
    {
      "quote": "",
      "tag": "positive"
    }
  ],
  "kpis": [],
  "gaps": [],
  "questions": []
}

Rules:
- Score from 1 to 10
- Use evidence from transcript
- KPIs can include productivity, planning, leadership, communication, discipline, ownership, teamwork, execution
- Gaps means missing information
- Questions should help next review call
- No explanation outside JSON

Transcript:
${transcript}
`;

    const response = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama3.2",
        prompt: prompt,
        stream: false
      })
    });

    const data = await response.json();

    try {
      const parsed = JSON.parse(data.response);
      res.json(parsed);
    } catch {
      res.json({
        score: 5,
        justification: "AI returned unstructured response.",
        raw: data.response
      });
    }

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});