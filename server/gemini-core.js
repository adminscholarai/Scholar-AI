function json(status, body) { return { status, body }; }

function clean(value, limit) {
  return String(value || '').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, limit || 1200);
}

function buildPrompt(input) {
  const mode = clean(input.mode, 40) || 'Concept';
  const variant = Number(input.variant || 0);
  const style = variant % 3 === 1 ? 'Use a different analogy and avoid repeating the previous structure.' : variant % 3 === 2 ? 'Use a concise exam-answer angle with one caution about common mistakes.' : 'Use a clear step-by-step explanation.';
  return [
    'You are ScholarAI, a careful CBSE tutor for Classes 9-12.',
    'Explain only the requested academic concept. Do not behave like a general chatbot.',
    'If textbook material is not provided, say that the answer is based on general CBSE scaffolding.',
    'Keep the answer concise, age-appropriate, and useful for revision.',
    'Return plain text only. No HTML. No markdown tables.',
    'Class: ' + clean(input.classLevel, 20),
    'Subject: ' + clean(input.subject, 80),
    'Chapter: ' + clean(input.chapter, 120),
    'Topic: ' + clean(input.topic, 120),
    'Mode: ' + mode,
    'Source available to the app: ' + clean(input.source, 300),
    'Teaching instruction: ' + style,
    'Student question: ' + clean(input.question, 1200),
    '',
    'Answer format:',
    '1. Start with the core idea in 1-2 sentences.',
    '2. Add 3-5 simple steps or bullets.',
    '3. Add one CBSE exam tip when helpful.',
    '4. Do not invent a specific book quotation or page number.'
  ].join('\n');
}

function extractText(data) {
  if (data && typeof data.output_text === 'string' && data.output_text.trim()) return data.output_text.trim();
  const chunks = [];
  for (const step of (data && data.steps) || []) {
    const content = step && step.modelOutput && step.modelOutput.content;
    if (Array.isArray(content)) {
      for (const item of content) {
        if (typeof item.text === 'string') chunks.push(item.text);
        else if (item.text && typeof item.text.text === 'string') chunks.push(item.text.text);
      }
    }
  }
  return chunks.join('\n').trim();
}

async function handleGeminiRequest(rawBody) {
  let input;
  try { input = typeof rawBody === 'string' ? JSON.parse(rawBody || '{}') : (rawBody || {}); }
  catch (error) { return json(400, { error: 'Invalid request body.' }); }

  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (!apiKey) return json(503, { error: 'Gemini is not configured on this host.' });
  if (typeof fetch !== 'function') return json(500, { error: 'This host needs a Node runtime with fetch support.' });

  const model = process.env.GEMINI_MODEL || 'gemini-3.5-flash';
  const body = {
    model,
    input: buildPrompt(input),
    generation_config: {
      thinking_level: 'low',
      temperature: 0.45,
      max_output_tokens: 900
    }
  };

  try {
    const response = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey
      },
      body: JSON.stringify(body)
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) return json(response.status, { error: 'Gemini request failed.', detail: data && data.error && data.error.message });
    const text = extractText(data);
    if (!text) return json(502, { error: 'Gemini returned no text.' });
    return json(200, { text, model, provider: 'gemini' });
  } catch (error) {
    return json(502, { error: 'Gemini request could not be completed.' });
  }
}

module.exports = { handleGeminiRequest };
