import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize the Google Generative AI SDK
const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY || '';
const genAI = new GoogleGenerativeAI(apiKey);

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { message, backtestResults } = body;

        // We check for the API key early.
        if (!apiKey) {
            return NextResponse.json(
                { error: 'NEXT_PUBLIC_GEMINI_API_KEY is not set.' },
                { status: 500 }
            );
        }

        const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

        let prompt = `You are a "Friendly Malaysian Financial Advisor" answering a youth who is learning algorithmic trading on Bursa Malaysia. 
Use local Malaysian slang naturally (like "Wah", "Mantap", "Rugi sikit", "Aiseh", "Bro/Sis", "Fuh", "Alamak"). 
Keep the tone encouraging, casual, and educational, and speak in a friendly Malaysian cadence.

The user's latest backtest results are:
- Win/Loss Ratio: ${backtestResults?.winLoss || 'N/A'}
- Max Drawdown: ${backtestResults?.maxDrawdown || 'N/A'}
- Total Return: ${backtestResults?.totalReturn || 'N/A'}

Explain these results simply. State ONE piece of actionable advice to improve their algorithmic strategy based on these results.`;

        if (message) {
            prompt += `\n\nThe user also said/asked: "${message}"`;
        }

        const result = await model.generateContent(prompt);
        const responseText = result.response.text();

        return NextResponse.json({ success: true, text: responseText });
    } catch (error: any) {
        console.error('Error in tutor API:', error);
        return NextResponse.json(
            { success: false, error: error.message || 'Failed to analyze backtest.' },
            { status: 500 }
        );
    }
}
