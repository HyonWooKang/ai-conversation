import { VertexAI } from '@google-cloud/vertexai';

// Vertex AI 클라이언트 싱글톤
let vertexAI: VertexAI | null = null;

/**
 * Vertex AI 초기화 및 반환
 */
function getVertexAI(): VertexAI {
  if (!vertexAI) {
    const project = process.env.GOOGLE_CLOUD_PROJECT;
    const location = process.env.GOOGLE_CLOUD_LOCATION || 'asia-northeast3';

    if (!project) {
      throw new Error('GOOGLE_CLOUD_PROJECT 환경 변수가 설정되지 않았습니다.');
    }

    // Google Cloud 인증은 GOOGLE_APPLICATION_CREDENTIALS 환경 변수를 통해 자동으로 처리됨
    vertexAI = new VertexAI({ project, location });
  }

  return vertexAI;
}

/**
 * Gemini 모델을 사용하여 텍스트 생성
 * @param prompt - 사용자 메시지
 * @param modelName - 사용할 모델 (기본값: gemini-1.5-flash)
 * @returns 생성된 텍스트
 */
export async function generateText(
  prompt: string,
  modelName: string = 'gemini-1.5-flash'
): Promise<string> {
  const vertexai = getVertexAI();
  
  const model = vertexai.getGenerativeModel({
    model: modelName,
  });

  const result = await model.generateContent(prompt);
  const response = result.response;
  const text = response.candidates?.[0]?.content?.parts?.[0]?.text || '';
  
  return text;
}

/**
 * Gemini 모델을 사용하여 스트리밍 방식으로 텍스트 생성
 * @param prompt - 사용자 메시지
 * @param modelName - 사용할 모델 (기본값: gemini-1.5-flash)
 * @returns AsyncGenerator로 텍스트 청크를 반환
 */
export async function* generateTextStream(
  prompt: string,
  modelName: string = 'gemini-1.5-flash'
): AsyncGenerator<string, void, unknown> {
  const vertexai = getVertexAI();
  
  const model = vertexai.getGenerativeModel({
    model: modelName,
  });

  const result = await model.generateContentStream(prompt);

  for await (const chunk of result.stream) {
    const text = chunk.candidates?.[0]?.content?.parts?.[0]?.text || '';
    if (text) {
      yield text;
    }
  }
}
