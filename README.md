# AI Conversation Project

Next.js + TypeScript + Prisma + PostgreSQL + Google Vertex AI Gemini를 사용한 AI 대화 애플리케이션

## 기술 스택

- **Frontend/Backend**: Next.js 16 (App Router)
- **언어**: TypeScript
- **ORM**: Prisma
- **데이터베이스**: PostgreSQL
- **AI**: Google Vertex AI (Gemini)
- **스타일링**: Tailwind CSS

## 설정 방법

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env.local` 파일에 다음 정보를 입력하세요:

```env
# PostgreSQL 연결 정보
DATABASE_URL="postgresql://username:password@localhost:5432/ai_conversation?schema=public"

# Google Cloud Vertex AI 설정
GOOGLE_CLOUD_PROJECT="your-project-id"
GOOGLE_APPLICATION_CREDENTIALS="/path/to/your/service-account-key.json"
GOOGLE_CLOUD_LOCATION="asia-northeast3"
```

### 3. Google Cloud Vertex AI 설정

1. [Google Cloud Console](https://console.cloud.google.com/)에서 프로젝트 생성
2. Vertex AI API 활성화
3. 서비스 계정 키 생성 및 다운로드 (JSON 형식)
4. `.env.local`에 프로젝트 ID와 서비스 계정 키 절대 경로 설정

### 4. PostgreSQL 데이터베이스 설정

로컬에 PostgreSQL이 설치되어 있어야 합니다:

```bash
# macOS (Homebrew)
brew install postgresql@15
brew services start postgresql@15

# 데이터베이스 생성
createdb ai_conversation
```

### 5. Prisma 마이그레이션 실행

```bash
# Prisma Client 생성
npx prisma generate

# 데이터베이스 마이그레이션 실행
npx prisma migrate dev --name init
```

### 6. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

## API 엔드포인트

### POST /api/chat

일반 채팅 API (JSON 응답)

**요청:**
```json
{
  "message": "인공지능에 대해 설명해주세요."
}
```

**응답:**
```json
{
  "response": "AI 응답 내용..."
}
```

### POST /api/chat/stream

스트리밍 채팅 API (실시간 응답)

**요청:**
```json
{
  "message": "인공지능에 대해 설명해주세요."
}
```

**응답:** `text/plain` 스트림 형식으로 실시간 전송

## 프로젝트 구조

```
ai-conversation/
├── prisma/
│   ├── schema.prisma          # 데이터베이스 스키마
│   └── migrations/            # 마이그레이션 파일
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── chat/
│   │   │       ├── route.ts           # 일반 채팅 API
│   │   │       └── stream/
│   │   │           └── route.ts       # 스트리밍 채팅 API
│   │   ├── layout.tsx
│   │   ├── page.tsx          # 메인 페이지
│   │   └── globals.css
│   └── lib/
│       ├── prisma.ts         # Prisma 클라이언트
│       └── vertexai.ts       # Vertex AI 클라이언트
├── .env.local                # 환경 변수
└── package.json
```

## 사용 예시

### JavaScript/TypeScript에서 API 호출

```typescript
// 일반 API 호출
const response = await fetch('/api/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ message: '안녕하세요!' }),
});
const data = await response.json();
console.log(data.response);

// 스트리밍 API 호출
const response = await fetch('/api/chat/stream', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ message: '안녕하세요!' }),
});

const reader = response.body?.getReader();
const decoder = new TextDecoder();

while (true) {
  const { done, value } = await reader.read();
  if (done) break;
  
  const chunk = decoder.decode(value);
  console.log(chunk); // 실시간으로 출력
}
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
