import React, { useState } from 'react';
import { Upload } from 'lucide-react';
import { analyzeText } from '../utils/textAnalysis';
import { findSimilarContent, type SimilarityMatch } from '../utils/similarityChecker';
import { generateRewrite } from '../utils/rewriteGenerator';
import FileUpload from './FileUpload';
import SimilarityDetails from './SimilarityDetails';
import RewriteSuggestion from './RewriteSuggestion';

export default function ReportSubmission() {
  const [text, setText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<null | {
    similarityScore: number;
    aiScore: number;
    suggestions: string[];
  }>(null);
  const [similarityMatches, setSimilarityMatches] = useState<SimilarityMatch[]>([]);
  const [rewriteState, setRewriteState] = useState<{
    originalText: string;
    suggestion: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAnalyzing(true);
    const [analysis, matches] = await Promise.all([
      analyzeText(text),
      findSimilarContent(text)
    ]);
    setResult(analysis);
    setSimilarityMatches(matches);
    setIsAnalyzing(false);
  };

  const handleRewriteRequest = async (textToRewrite: string) => {
    const suggestion = await generateRewrite(textToRewrite);
    setRewriteState({
      originalText: textToRewrite,
      suggestion
    });
  };

  const handleRewriteAccept = (newText: string) => {
    setText(text.replace(rewriteState!.originalText, newText));
    setRewriteState(null);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">Submit Your Report</h2>
      
      <FileUpload onFileSelect={setText} />
      
      <form onSubmit={handleSubmit} className="space-y-4 mt-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Report Content
          </label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full h-64 p-4 border rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="Paste your report content here or upload a file..."
          />
        </div>
        
        <button
          type="submit"
          disabled={isAnalyzing || !text.trim()}
          className="flex items-center justify-center w-full py-3 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
        >
          {isAnalyzing ? (
            <span>Analyzing...</span>
          ) : (
            <>
              <Upload className="w-5 h-5 mr-2" />
              Analyze Report
            </>
          )}
        </button>
      </form>

      {result && <AnalysisResult result={result} />}
      
      {similarityMatches.length > 0 && (
        <SimilarityDetails
          matches={similarityMatches}
          onRequestRewrite={handleRewriteRequest}
        />
      )}
      
      {rewriteState && (
        <RewriteSuggestion
          originalText={rewriteState.originalText}
          suggestion={rewriteState.suggestion}
          onAccept={handleRewriteAccept}
          onReject={() => setRewriteState(null)}
        />
      )}
    </div>
  );
}

// ... rest of the file remains the same ...