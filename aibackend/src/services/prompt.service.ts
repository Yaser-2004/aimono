export function buildPrompt(data: any) {
    return `
Generate a structured school question paper.

Return ONLY valid JSON.

Format:
{
  "school": "",
  "subject": "",
  "className": "",
  "timeAllowed": "",
  "maxMarks": 0,
  "sections": [],
  "answerKey": []
}

Assignment Details:
Title: ${data.title}
Subject: ${data.subject}
Class: ${data.className}

Question Types:
${JSON.stringify(data.questionTypes)}

Difficulty:
${JSON.stringify(data.difficulty)}

Instructions:
${data.instructions}
`;
}