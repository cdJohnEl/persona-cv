// TTS API Route - ElevenLabs Integration
import { NextRequest, NextResponse } from 'next/server';
import { generateSpeech, cleanTextForTTS } from '@/lib/elevenlabs';
import { config } from '@/config/api';

export async function POST(request: NextRequest) {
  try {
    const { text }: { text: string } = await request.json();

    if (!text) {
      return NextResponse.json(
        { error: 'Text is required' },
        { status: 400 }
      );
    }

    if (!config.elevenlabs.apiKey) {
      return NextResponse.json(
        { error: 'ElevenLabs API key not configured' },
        { status: 500 }
      );
    }

    if (!config.elevenlabs.voiceId) {
      return NextResponse.json(
        { error: 'ElevenLabs voice ID not configured' },
        { status: 500 }
      );
    }

    // Clean the text for TTS (remove markdown formatting)
    const cleanedText = cleanTextForTTS(text);

    // Truncate if too long (ElevenLabs has limits)
    const maxLength = 5000;
    const truncatedText = cleanedText.length > maxLength
      ? cleanedText.substring(0, maxLength) + '...'
      : cleanedText;

    const { audioBuffer, contentType } = await generateSpeech({
      text: truncatedText,
    });

    // Return audio as response
    return new NextResponse(audioBuffer, {
      headers: {
        'Content-Type': contentType,
        'Content-Length': audioBuffer.byteLength.toString(),
        'Cache-Control': 'public, max-age=3600',
      },
    });
  } catch (error) {
    console.error('TTS API error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'TTS request failed' },
      { status: 500 }
    );
  }
}
