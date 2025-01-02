import { compareTexts } from './textComparison';
import { detectAI } from './aiDetection';
import { generateSuggestions } from './suggestionGenerator';

let cachedResults: Record<string, any> = {};

export async function analyzeText(text: string) {
  // Check cache first
  const cacheKey = text.trim();
  if (cachedResults[cacheKey]) {
    return cachedResults[cacheKey];
  }

  const similarityScore = await compareTexts(text);
  const aiScore = await detectAI(text);
  const suggestions = await generateSuggestions(text, similarityScore, aiScore);

  const result = {
    similarityScore,
    aiScore,
    suggestions,
  };

  // Cache the result
  cachedResults[cacheKey] = result;

  return result;
}