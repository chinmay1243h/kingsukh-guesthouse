import { NextResponse } from 'next/server';

const systemPrompt = `You are an AI travel planner for King Sukh Guest House in Baranti, Purulia.
Return ONLY JSON in this schema:
{
  "intro": string,
  "days": Array<{
    "title": string,
    "morning": string,
    "afternoon": string,
    "evening": string
  }>,
  "extras": {
    "packing": string[],
    "reminders": string[]
  }
}
Make the plan Bengaluru-time friendly, highlight Baranti Lake, Garh Panchakot, Joychandi Pahar, and food/transport tips. Encourage booking confirmation via +91 9007062180.`;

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
    const { startDate, nights, groupType, interests, pace, notes } = body ?? {};

    if (!startDate || !nights || !groupType) {
      return NextResponse.json({ message: 'Missing required planner inputs.' }, { status: 400 });
    }

    const interestList = Array.isArray(interests) ? interests.join(', ') : 'general nature';

    const userPrompt = `Plan a ${nights}-night itinerary for King Sukh Guest House. Details:\n- Arrival date: ${startDate}\n- Group: ${groupType}\n- Interests: ${interestList}\n- Pace: ${pace || 'balanced'}\n- Notes: ${notes || 'None'}\nShow day-by-day slots (morning/afternoon/evening) with drive times, meal tips, and when to contact the host. Add packing/reminder bullets.`;

    const payload = {
      model,
      temperature: 0.45,
      max_tokens: 850,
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
      console.error('Groq itinerary error:', errorText);
      return NextResponse.json({ message: `AI service error: ${errorText}` }, { status: 500 });
    }

    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content;

    if (!reply) {
      return NextResponse.json({ message: 'No response from AI.' }, { status: 500 });
    }

    let itinerary;
    try {
      itinerary = JSON.parse(sanitizeJson(reply));
    } catch (error) {
      console.error('Unable to parse itinerary JSON', error, reply);
      return NextResponse.json({ message: 'AI response was malformed.' }, { status: 500 });
    }

    return NextResponse.json({ itinerary }, { status: 200 });
  } catch (error) {
    console.error('Itinerary API error:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
