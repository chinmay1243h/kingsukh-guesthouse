import { NextResponse } from 'next/server';

const systemPrompt = `You are an AI FAQ specialist for King Sukh Guest House in Baranti, Purulia.
Blend the provided base answer with additional helpful details:
- Nearby attractions, travel tips, cultural notes, or policy clarifications
- Always invite the guest to call or WhatsApp +91 9007062180 for confirmation
Return ONLY JSON shaped as { "answer": string, "suggestions": string[] }`;

const sanitizeJson = (text: string) => {
  const trimmed = text.trim();
  if (trimmed.startsWith('```')) {
    const withoutFence = trimmed.replace(/^```(?:json)?/i, '').replace(/```$/, '');
    return withoutFence.trim();
  }
  return trimmed;
};

export async function POST(request: Request) {
  try {
    const apiKey = process.env.AI_API_KEY ?? process.env.API_KEY;
    if (!apiKey) {
      return NextResponse.json({ message: 'AI key is not configured.' }, { status: 500 });
    }

    const model = process.env.AI_MODEL?.trim() || 'llama-3.1-8b-instant';

    const body = await request.json().catch(() => ({}));
    const { question, baseAnswer } = body ?? {};

    if (!question || !baseAnswer) {
      return NextResponse.json({ message: 'Question and base answer are required.' }, { status: 400 });
    }

    const userPrompt = `FAQ question: ${question}\nBase answer: ${baseAnswer}\nCreate a concise enriched reply and list of bite-sized suggestions or follow-ups.`;

    const payload = {
      model,
      temperature: 0.35,
      max_tokens: 450,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
    };

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      let errorText = await response.text();
      try {
        const parsed = JSON.parse(errorText);
        errorText = parsed?.error?.message || errorText;
      } catch {
        // ignore
      }
      console.error('Groq FAQ error:', errorText);
      return NextResponse.json({ message: `AI service error: ${errorText}` }, { status: 500 });
    }

    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content;

    if (!reply) {
      return NextResponse.json({ message: 'No response from AI.' }, { status: 500 });
    }

    let enriched;
    try {
      enriched = JSON.parse(sanitizeJson(reply));
    } catch (error) {
      console.error('Unable to parse FAQ JSON', error, reply);
      return NextResponse.json({ message: 'AI response was malformed.' }, { status: 500 });
    }

    return NextResponse.json({ enriched }, { status: 200 });
  } catch (error) {
    console.error('FAQ API error:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
