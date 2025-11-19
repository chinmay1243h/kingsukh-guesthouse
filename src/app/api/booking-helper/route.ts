import { NextResponse } from 'next/server';

const systemPrompt = `You are an AI concierge assisting King Sukh Guest House staff.
Summarize the booking request in warm hotel language and craft a WhatsApp follow-up message.
Reply ONLY with valid JSON in this shape:
{
  "summary": string, // 2 short sentences with dates, guests, room preference, and any notes
  "whatsappDraft": string // conversational message with greeting + CTA to confirm via booking form or +91 9007062180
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
    const { name, guests, checkIn, checkOut, roomType, specialRequests, phone } = body ?? {};

    if (!checkIn || !checkOut || !roomType) {
      return NextResponse.json({ message: 'Essential booking details are missing.' }, { status: 400 });
    }

    const safeName = name?.trim() || 'Guest';
    const safeGuests = guests || '1';
    const safeRoom = roomType || 'room';
    const safeNotes = specialRequests?.trim() || 'No extra notes';
    const safePhone = phone?.trim() || 'not provided';

    const userPrompt = `Booking inquiry details:\n- Name: ${safeName}\n- Phone: ${safePhone}\n- Guests: ${safeGuests}\n- Room type: ${safeRoom}\n- Check-in: ${checkIn}\n- Check-out: ${checkOut}\n- Notes: ${safeNotes}\n\nCreate a friendly summary and WhatsApp follow-up encouraging confirmation via booking form or +91 9007062180.`;

    const payload = {
      model,
      temperature: 0.3,
      max_tokens: 400,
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
      console.error('Groq booking-helper error:', errorText);
      return NextResponse.json({ message: `AI service error: ${errorText}` }, { status: 500 });
    }

    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content;

    if (!reply) {
      return NextResponse.json({ message: 'No response from AI.' }, { status: 500 });
    }

    let parsed;
    try {
      parsed = JSON.parse(sanitizeJson(reply));
    } catch (error) {
      console.error('Unable to parse booking helper JSON', error, reply);
      return NextResponse.json({ message: 'AI response was malformed.' }, { status: 500 });
    }

    return NextResponse.json({ summary: parsed.summary, whatsappDraft: parsed.whatsappDraft }, { status: 200 });
  } catch (error) {
    console.error('Booking helper API error:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
