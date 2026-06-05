import {
  BadGatewayException,
  Inject,
  Injectable,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GenerativeModel, GoogleGenerativeAI } from '@google/generative-ai';
import { GeminiGenerationOptions } from '../interfaces/gemini-generation-options.interface';
import { GeminiProvider } from '../interfaces/gemini-provider.interface';

@Injectable()
export class GeminiService implements GeminiProvider {
  private readonly model: GenerativeModel;
  private readonly modelName: string;

  constructor(@Inject(ConfigService) private readonly configService: ConfigService) {
    const apiKey = this.configService.get<string>('GEMINI_API_KEY');

    if (!apiKey) {
      throw new ServiceUnavailableException('GEMINI_API_KEY is not configured.');
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    this.modelName =
      this.configService.get<string>('GEMINI_MODEL') ?? 'gemini-3.5-flash';
    this.model = genAI.getGenerativeModel({
      model: this.modelName,
    });
  }

  async generateJson<TResponse>(
    prompt: string,
    options?: GeminiGenerationOptions,
  ): Promise<TResponse> {
    try {
      const result = await this.model.generateContent({
        contents: [
          {
            role: 'user',
            parts: [{ text: prompt }],
          },
        ],
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: options?.temperature ?? 0.7,
          maxOutputTokens:
            options?.maxOutputTokens ??
            Number(
              this.configService.get<string>('GEMINI_MAX_OUTPUT_TOKENS') ?? 8192,
            ),
        },
      });

      const text = result.response.text();

      return this.parseJsonResponse<TResponse>(text);
    } catch (error) {
      const upstreamMessage =
        error instanceof Error ? error.message : 'Unknown Gemini API error.';

      throw new BadGatewayException(
        `Gemini API failed for model "${this.modelName}": ${upstreamMessage}`,
      );
    }
  }

  private parseJsonResponse<TResponse>(text: string): TResponse {
    const normalizedText = this.stripMarkdownFence(text.trim());

    try {
      return JSON.parse(normalizedText) as TResponse;
    } catch {
      const jsonStart = normalizedText.indexOf('{');
      const jsonEnd = normalizedText.lastIndexOf('}');

      if (jsonStart === -1 || jsonEnd === -1 || jsonEnd <= jsonStart) {
        if (jsonStart !== -1 && jsonEnd === -1) {
          throw new Error(
            `Gemini response appears to be truncated before closing JSON. Increase GEMINI_MAX_OUTPUT_TOKENS or request fewer materials. Raw response: ${this.truncate(normalizedText)}`,
          );
        }

        throw new Error(
          `Gemini returned a non-JSON response: ${this.truncate(normalizedText)}`,
        );
      }

      const jsonCandidate = normalizedText.slice(jsonStart, jsonEnd + 1);

      try {
        return JSON.parse(jsonCandidate) as TResponse;
      } catch (error) {
        const parseMessage =
          error instanceof Error ? error.message : 'Invalid JSON.';

        throw new Error(
          `Gemini returned invalid JSON: ${parseMessage}. Raw response: ${this.truncate(normalizedText)}`,
        );
      }
    }
  }

  private stripMarkdownFence(text: string): string {
    return text
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();
  }

  private truncate(text: string): string {
    return text.length > 800 ? `${text.slice(0, 800)}...` : text;
  }
}
