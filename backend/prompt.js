export function buildPrompt(transcript, rubric) {
return `
Analyze supervisor transcript.

Use rubric:
${JSON.stringify(rubric)}

Return ONLY JSON:

{
 "evidence": [],
 "score": 1,
 "justification": "",
 "kpis": [],
 "gaps": [],
 "questions": []
}

Transcript:
${transcript}
`;
}