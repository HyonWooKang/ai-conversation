import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

/**
 * 사용자 생성 또는 조회
 */
export async function POST(request: NextRequest) {
  try {
    const { email, name } = await request.json();

    if (!email) {
      return NextResponse.json(
        { error: 'email이 필요합니다.' },
        { status: 400 }
      );
    }

    // 기존 사용자 확인
    let user = await prisma.user.findUnique({
      where: { email },
    });

    // 없으면 생성
    if (!user) {
      user = await prisma.user.create({
        data: {
          email,
          name: name || email.split('@')[0],
        },
      });
    }

    return NextResponse.json({ user });
  } catch (error) {
    console.error('사용자 생성/조회 에러:', error);
    return NextResponse.json(
      { error: '사용자 처리 중 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
