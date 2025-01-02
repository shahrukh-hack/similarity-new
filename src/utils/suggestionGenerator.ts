export async function generateSuggestions(
  text: string,
  similarityScore: number,
  aiScore: number
): Promise<string[]> {
  const suggestions: string[] = [];

  if (similarityScore > 30) {
    suggestions.push(
      'High similarity detected. Consider rewriting sections to make them more original.',
      'Review and cite sources properly for similar content.'
    );
  }

  if (aiScore > 50) {
    suggestions.push(
      'AI-generated content detected. Please ensure content is original.',
      'Review and edit AI-generated sections to add your own insights.'
    );
  }

  if (text.length < 1000) {
    suggestions.push('Consider expanding your report with more detailed analysis.');
  }

  return suggestions;
}