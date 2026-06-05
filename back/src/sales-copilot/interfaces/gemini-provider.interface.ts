import { GeminiGenerationOptions } from './gemini-generation-options.interface';

export interface GeminiProvider {
  generateJson<TResponse>(
    prompt: string,
    options?: GeminiGenerationOptions,
  ): Promise<TResponse>;
}
