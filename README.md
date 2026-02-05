# AI Conversation Project

Next.js + TypeScript + Prisma + PostgreSQL + Gemini 1.5를 사용한 AI 대화 및 데이터 개선 프로젝트

## 기술 스택

- **Frontend/Backend**: Next.js 15 (App Router)
- **언어**: TypeScript
- **ORM**: Prisma
- **데이터베이스**: PostgreSQL
- **AI**: Google Gemini 1.5 (Vertex AI)
- **스타일링**: Tailwind CSS

## 설정 방법

### 1. 환경 변수 설정

`.env.local` 파일에 다음 정보를 입력하세요:

```env
# PostgreSQL 연결 정보
DATABASE_URL="postgresql://username:password@localhost:5432/ai_conversation?schema=public"

# Google Cloud Vertex AI 설정
GOOGLE_CLOUD_PROJECT="your-project-id"
GOOGLE_APPLICATION_CREDENTIALS="path/to/service-account-key.json"
```

### 2. PostgreSQL 데이터베이스 설정

로컬에 PostgreSQL이 설치되어 있어야 합니다:

```bash
# macOS (Homebrew)
brew install postgresql@15
brew services start postgresql@15

# 데이터베이스 생성
createdb ai_conversation
```

### 3. Prisma 마이그레이션 실행

```bash
# Prisma Client 생성
npx prisma generate

# 데이터베이스 마이그레이션 실행
npx prisma migrate dev --name init
```

### 4. 개발 서버 실행

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 프로젝트 구조

```
ai-conversation/
├── prisma/
│   └── schema.prisma          # 데이터베이스 스키마
├── src/
│   ├── app/                   # Next.js App Router
│   │   ├── api/              # API 라우트
│   │   └── page.tsx          # 메인 페이지
│   └── lib/
│       └── prisma.ts         # Prisma 클라이언트
├── .env                       # Prisma 환경 변수
├── .env.local                # Next.js 환경 변수
└── package.json
```

## 데이터베이스 모델

- **Conversation**: AI 대화 세션
- **Message**: 개별 메시지 (user/assistant)
- **ImprovedData**: AI로 개선된 데이터

## 다음 단계

1. PostgreSQL 데이터베이스 설정
2. Google Cloud Vertex AI 계정 설정 및 API 키 발급
3. Gemini API 연동 코드 작성
4. UI 컴포넌트 개발

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Google Vertex AI Documentation](https://cloud.google.com/vertex-ai/docs)
