import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

type Params = {
  params: Promise<{
    id: string;
  }>;
};

/**
 * 특정 대화의 메시지 조회
 */
export async function GET(request: NextRequest, { params }: Params) {
  try {
    const { id } = await params;

    const conversation = await prisma.conversation.findUnique({
      where: { id },
      include: {
        messages: {
          orderBy: { createdAt: 'asc' },
        },
      },
    });

    if (!conversation) {
      return NextResponse.json(
        { error: '대화를 찾을 수 없습니다.' },
        { status: 404 }
      );
    }

    return NextResponse.json({ conversation });
  } catch (error) {
    console.error('대화 조회 에러:', error);
    return NextResponse.json(
      { error: '대화 조회 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}

/**
 * 대화 삭제
 */
export async function DELETE(request: NextRequest, { params }: Params) {
  try {
    const { id } = await params;

    await prisma.conversation.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('대화 삭제 에러:', error);
    return NextResponse.json(
      { error: '대화 삭제 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
