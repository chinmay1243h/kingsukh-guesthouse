import { NextResponse } from 'next/server';

const systemPrompt = `You are King Sukh Guest House's AI stay stylist.
Use the guest inputs to suggest the best room type(s), add-ons, and booking tips.
Respond ONLY with valid JSON in the following shape:
{
  "headline": string,
  "suggestion": string,
  "highlights": string[],
  "cta": string
}`;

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
    const { travelStyle, budget, groupSize, stayLength, specialNotes } = body ?? {};

    if (!travelStyle || !budget || !groupSize || !stayLength) {
      return NextResponse.json({ message: 'Missing required quiz answers.' }, { status: 400 });
    }

    const userPrompt = `Guest preferences:\n- Travel style: ${travelStyle}\n- Budget: ${budget}\n- Group size: ${groupSize}\n- Stay length: ${stayLength}\n- Notes: ${specialNotes || 'None'}\n\nRecommend the most suitable room(s), packages, and on-property experiences. Mention approximate nightly rates in INR and gently nudge the guest to fill the booking form or WhatsApp.`;

    const payload = {
      model,
      temperature: 0.4,
      max_tokens: 600,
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
        // do nothing
      }
      console.error('Groq recommendation error:', errorText);
      return NextResponse.json({ message: `AI service error: ${errorText}` }, { status: 500 });
    }

    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content;

    if (!reply) {
      return NextResponse.json({ message: 'No response from AI.' }, { status: 500 });
    }

    let recommendation;
    try {
      const cleaned = sanitizeJson(reply);
      recommendation = JSON.parse(cleaned);
    } catch (error) {
      console.error('Unable to parse AI recommendation JSON', error, reply);
      return NextResponse.json({ message: 'AI response was malformed.' }, { status: 500 });
    }

    return NextResponse.json({ recommendation }, { status: 200 });
  } catch (error) {
    console.error('Recommendation API error:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
