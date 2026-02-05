import { NextRequest, NextResponse } from 'next/server';
import { generateText } from '@/lib/vertexai';

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: '메시지가 필요합니다.' },
        { status: 400 }
      );
    }

    const response = await generateText(message);

    return NextResponse.json({ response });
  } catch (error) {
    console.error('Vertex AI 에러:', error);
    return NextResponse.json(
      { error: 'AI 응답 생성 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
