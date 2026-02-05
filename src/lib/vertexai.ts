import { GoogleGenerativeAI } from '@google/generative-ai';

// Gemini API 클라이언트 싱글톤
let genAI: GoogleGenerativeAI | null = null;

/**
 * Google Generative AI 초기화 및 반환
 */
function getGenAI(): GoogleGenerativeAI {
  if (!genAI) {
    const apiKey = process.env.GEMINI_API_KEY;
    
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY 환경 변수가 설정되지 않았습니다.');
    }
    
    genAI = new GoogleGenerativeAI(apiKey);
  }

  return genAI;
}

/**
 * Gemini 모델을 사용하여 텍스트 생성
 * @param prompt - 사용자 메시지
 * @param modelName - 사용할 모델 (기본값: gemini-2.5-flash)
 * @returns 생성된 텍스트
 */
export async function generateText(
  prompt: string,
  modelName: string = 'gemini-2.5-flash'
): Promise<string> {
  try {
    const genAI = getGenAI();
    const model = genAI.getGenerativeModel({ model: modelName });

    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();
    
    console.log(`✅ ${modelName} 모델 사용 성공`);
    return text;
  } catch (error: any) {
    console.error(`Gemini API 에러 (${modelName}):`, error.message);
    throw new Error(`AI 응답 생성 실패: ${error.message}`);
  }
}

/**
 * Gemini 모델을 사용하여 스트리밍 방식으로 텍스트 생성
 * @param prompt - 사용자 메시지
 * @param modelName - 사용할 모델 (기본값: gemini-2.0-flash)
 * @returns AsyncGenerator로 텍스트 청크를 반환
 */
export async function* generateTextStream(
  prompt: string,
  modelName: string = 'gemini-2.0-flash'
): AsyncGenerator<string, void, unknown> {
  const genAI = getGenAI();
  
  const model = genAI.getGenerativeModel({
    model: modelName,
  });

  const result = await model.generateContentStream(prompt);

  for await (const chunk of result.stream) {
    const chunkText = chunk.text();
    if (chunkText) {
      yield chunkText;
    }
  }
}
