import makePrompt from './prompt.js';

export default async function getEvents(text, OLLAMA_URL) {
  const model = 'gpt-oss:20b';
  const prompt = makePrompt(text);
  const stream = false;

  try {
    const response = await fetch(`${OLLAMA_URL}/api/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model,
        prompt,
        stream
      })
    });

    if (!response.ok) {
      throw new Error(`Ollama API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    let responseText = data.response
    try {
        const parsedResponse = JSON.parse(responseText);
        return parsedResponse;
    } catch (error) {
        // If it's not valid JSON, return the string as-is
        return responseText;
        }
    
  } catch (error) {
    console.error('Failed to get events from Ollama:', error.message);
    throw error; // Re-throw so the caller can handle it
  }
}