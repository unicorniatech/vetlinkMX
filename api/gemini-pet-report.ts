import { GEMINI_VET_DISCLAIMER } from "../services/aiPromptTemplates";

export const config = {
  runtime: "nodejs"
};

function extractJson(text: string) {
  const cleaned = text.replace(/```json|```/g, "").trim();
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start === -1 || end === -1) throw new Error("Gemini no devolvió JSON.");
  return JSON.parse(cleaned.slice(start, end + 1));
}

export default async function handler(request: Request) {
  if (request.method !== "POST") {
    return Response.json({ error: "Método no permitido." }, { status: 405 });
  }
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return Response.json({ error: "GEMINI_API_KEY no está configurada en el servidor." }, { status: 503 });
  }

  const body = await request.json();
  const parts: Array<Record<string, unknown>> = [{ text: body.prompt }];
  if (body.imageBase64 && body.imageMimeType) {
    parts.push({
      inlineData: {
        mimeType: body.imageMimeType,
        data: body.imageBase64
      }
    });
  }

  const geminiResponse = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey
    },
    body: JSON.stringify({
      contents: [{ role: "user", parts }],
      generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.2
      }
    })
  });

  if (!geminiResponse.ok) {
    return Response.json({ error: await geminiResponse.text() }, { status: geminiResponse.status });
  }

  const result = await geminiResponse.json();
  const text = result.candidates?.[0]?.content?.parts?.[0]?.text ?? "{}";
  const report = extractJson(text);
  return Response.json({
    report: {
      ...report,
      disclaimer: report.disclaimer ?? GEMINI_VET_DISCLAIMER
    }
  });
}
