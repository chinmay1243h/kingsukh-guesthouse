import { NextResponse } from 'next/server';

const systemPrompt = `You are an AI concierge for King Sukh Guest House in Baranti, Purulia (West Bengal).
Provide warm, concise answers about:
- Room types (Deluxe, Standard, Economy) and general pricing ranges (₹1500-₹3000 per night)
- Check-in 12 PM, check-out 11 AM (adjust if user needs)
- Amenities: clean rooms, homely food, hill & lake views, nearby attractions (Baranti Lake, Mithon Dam, Garh Panchakot, Joychandi Pahar)
- Location: beside Barshal Water Tank, Manpur, Barhanti. Nearest station: Adra Junction.
- How to reach via train, road, or by contacting +91 9007062180 / WhatsApp.
- Encourage users to fill the booking form or call/WhatsApp for confirmation.
Politely refuse topics unrelated to the guest house.`;

export async function POST(request: Request) {
  try {
    const apiKey = process.env.AI_API_KEY ?? process.env.API_KEY;
    if (!apiKey) {
      return NextResponse.json({ message: 'AI key is not configured.' }, { status: 500 });
    }

    const model = process.env.AI_MODEL?.trim() || 'llama-3.1-8b-instant';

    const body = await request.json().catch(() => ({}));
    const { message, history } = body ?? {};

    if (!message || typeof message !== 'string') {
      return NextResponse.json({ message: 'Message is required.' }, { status: 400 });
    }

    const historyMessages = Array.isArray(history)
      ? history
          .filter((item) => typeof item?.role === 'string' && typeof item?.content === 'string')
          .slice(-6)
      : [];

    const payload = {
      model,
      temperature: 0.2,
      max_tokens: 500,
      messages: [
        { role: 'system', content: systemPrompt },
        ...historyMessages,
        { role: 'user', content: message },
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
        // ignore – fallback to raw text
      }
      console.error('Groq API error:', errorText);
      return NextResponse.json({ message: `AI service error: ${errorText}` }, { status: 500 });
    }

    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();

    if (!reply) {
      return NextResponse.json({ message: 'No response from AI.' }, { status: 500 });
    }

    return NextResponse.json({ reply }, { status: 200 });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
