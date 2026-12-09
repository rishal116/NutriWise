export interface IAIService {
  generateContent(prompt: string): Promise<string>;
}