import { checkWithCopyleaks } from './api/copyleaks';
import { checkWithTurnitin } from './api/turnitin';
import { checkWithUnicheck } from './api/unicheck';
import type { SimilarityMatch, AggregatedResult } from './types';

export async function findSimilarContent(text: string): Promise<AggregatedResult> {
  try {
    // Run checks in parallel from multiple services
    const results = await Promise.allSettled([
      checkWithCopyleaks(text),
      checkWithTurnitin(text),
      checkWithUnicheck(text)
    ]);

    // Filter successful results
    const successfulResults = results
      .filter((result): result is PromiseFulfilledResult<any> => 
        result.status === 'fulfilled')
      .map(result => result.value);

    if (successfulResults.length === 0) {
      throw new Error('No plagiarism checking services available');
    }

    // Aggregate results
    const matches = successfulResults.flatMap(result => result.matches);
    const overallScore = calculateOverallScore(successfulResults.map(r => r.score));

    return {
      overallScore,
      results: successfulResults,
      matches: removeDuplicateMatches(matches)
    };
  } catch (error) {
    console.error('Error checking similarity:', error);
    throw new Error('Failed to check similarity. Please try again later.');
  }
}

function calculateOverallScore(scores: number[]): number {
  return Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length);
}

function removeDuplicateMatches(matches: SimilarityMatch[]): SimilarityMatch[] {
  const seen = new Set<string>();
  return matches.filter(match => {
    const key = `${match.text}-${match.source}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}