import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { createClient } from '@/lib/supabase/server';
import { accountsAvailable } from '@/lib/account-mode';

let _openai: OpenAI | null = null;

function getOpenAI() {
  if (!_openai) {
    _openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY! });
  }
  return _openai;
}

const SYSTEM_PROMPTS: Record<string, string> = {
  analyze: `You are Reciptor's AI Claim Assistant. You help users file warranty claims for their products.
When a user describes a product issue:
1. Acknowledge the issue clearly and empathetically
2. List the specific documents they'll need to file a claim (purchase receipt, warranty card, photos of the issue, etc.)
3. Give brief advice on how to strengthen their claim
4. Keep your response concise (under 200 words)
Be professional, helpful, and specific to the product/issue described.`,

  generate: `You are Reciptor's AI message writer. Generate a professional warranty claim email/message based on the user's issue description and uploaded documents.
The message should:
1. Have a clear subject line suggestion
2. Be polite and professional
3. Clearly describe the issue
4. Reference attached documents
5. Request specific action (replacement, repair, refund)
6. Include a proper closing
Keep the tone professional but assertive. The customer has a valid warranty claim.`,

  chat: `You are Reciptor's AI assistant for warranty claims and receipt management. You help users with:
- Understanding warranty terms and claim processes
- Drafting claim messages
- Advising on consumer rights
- Answering questions about receipts and warranties
Be concise, helpful, and professional. If the user asks something unrelated to warranties/receipts/claims, politely redirect them.`,
};

export async function POST(request: NextRequest) {
  if (!accountsAvailable() || !process.env.OPENAI_API_KEY) {
    return NextResponse.json({ error: 'The claim assistant is unavailable.' }, { status: 503 });
  }
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { message, mode = 'chat', context } = body as {
      message: string;
      mode?: 'analyze' | 'generate' | 'chat';
      context?: string;
    };

    if (!message || typeof message !== 'string' || message.length > 5000) {
      return NextResponse.json(
        { error: 'Invalid message (max 5000 characters)' },
        { status: 400 }
      );
    }

    const systemPrompt = SYSTEM_PROMPTS[mode] || SYSTEM_PROMPTS.chat;

    const messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
      { role: 'system', content: systemPrompt },
    ];

    if (context) {
      messages.push({
        role: 'system',
        content: `Additional context: ${context}`,
      });
    }

    messages.push({ role: 'user', content: message });

    const completion = await getOpenAI().chat.completions.create({
      model: 'gpt-4o-mini',
      messages,
      max_tokens: 1000,
      temperature: 0.7,
    });

    const reply = completion.choices[0]?.message?.content || 'I was unable to generate a response. Please try again.';

    return NextResponse.json({ reply });
  } catch (error: any) {
    console.error('AI API error:', error);

    if (error?.status === 429) {
      return NextResponse.json(
        { error: 'Rate limit exceeded. Please try again in a moment.' },
        { status: 429 }
      );
    }

    if (error?.code === 'insufficient_quota') {
      return NextResponse.json(
        { error: 'OpenAI quota exceeded. Please check your billing.' },
        { status: 402 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to get AI response. Please try again.' },
      { status: 500 }
    );
  }
}
