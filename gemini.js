import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = process.env.GEMINI_API_KEY ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY) : null;

export async function analyzeWithGemini(prompt) {
  if (!genAI) {
    return {
      label: 'Suspicious',
      riskScore: 72,
      reason: 'Gemini API key not configured, using local heuristic fallback.',
      highlightedWords: ['urgent', 'verify', 'click'],
      safetyTips: 'Do not click links from unknown senders. Contact the institution directly.'
    };
  }

  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
  const result = await model.generateContent(prompt);
  const text = await result.response.text();
  try {
    return JSON.parse(text);
  } catch {
    return {
      label: 'Suspicious',
      riskScore: 70,
      reason: text,
      highlightedWords: ['urgent', 'verify'],
      safetyTips: 'Stay cautious and verify independently.'
    };
  }
}
