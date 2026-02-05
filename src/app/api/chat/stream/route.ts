import { NextRequest } from 'next/server';
import { generateTextStream } from '@/lib/vertexai';

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json();

    if (!message || typeof message !== 'string') {
      return new Response('메시지가 필요합니다.', { status: 400 });
    }

    // 스트리밍 응답 생성
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of generateTextStream(message)) {
            controller.enqueue(encoder.encode(chunk));
          }
          controller.close();
        } catch (error) {
          console.error('스트리밍 에러:', error);
          controller.error(error);
        }
      },
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Transfer-Encoding': 'chunked',
      },
    });
  } catch (error) {
    console.error('Vertex AI 에러:', error);
    return new Response('AI 응답 생성 중 오류가 발생했습니다.', { status: 500 });
  }
}
