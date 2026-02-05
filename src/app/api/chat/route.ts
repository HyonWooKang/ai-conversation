import { NextRequest, NextResponse } from 'next/server';
import { generateText } from '@/lib/vertexai';
import { prisma } from '@/lib/prisma';

export async function POST(request: NextRequest) {
  try {
    const { message, conversationId, userId } = await request.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: '메시지가 필요합니다.' },
        { status: 400 }
      );
    }

    // 대화 ID가 없으면 새로 생성
    let convId = conversationId;
    if (!convId && userId) {
      const conversation = await prisma.conversation.create({
        data: {
          userId,
          title: message.slice(0, 50), // 첫 메시지로 제목 설정
        },
      });
      convId = conversation.id;
    }

    // 사용자 메시지 저장
    if (convId) {
      await prisma.message.create({
        data: {
          conversationId: convId,
          role: 'user',
          content: message,
        },
      });
    }

    // AI 응답 생성
    const response = await generateText(message);

    // AI 응답 저장
    if (convId) {
      await prisma.message.create({
        data: {
          conversationId: convId,
          role: 'assistant',
          content: response,
        },
      });

      // 대화 업데이트 시간 갱신
      await prisma.conversation.update({
        where: { id: convId },
        data: { updatedAt: new Date() },
      });
    }

    return NextResponse.json({ response, conversationId: convId });
  } catch (error) {
    console.error('Chat API 에러:', error);
    return NextResponse.json(
      { error: 'AI 응답 생성 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
