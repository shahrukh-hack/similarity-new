export interface SimilarityResult {
  score: number;
  matches: SimilarityMatch[];
  provider: string;
}

export interface SimilarityMatch {
  text: string;
  source: string;
  similarity: number;
  url?: string;
  title?: string;
}

export interface AggregatedResult {
  overallScore: number;
  results: SimilarityResult[];
  matches: SimilarityMatch[];
}