import React from 'react';
import { RefreshCw, ExternalLink } from 'lucide-react';
import type { SimilarityMatch } from '../utils/types';

interface SimilarityDetailsProps {
  matches: SimilarityMatch[];
  onRequestRewrite: (text: string) => void;
}

export default function SimilarityDetails({ matches, onRequestRewrite }: SimilarityDetailsProps) {
  return (
    <div className="bg-white rounded-lg shadow p-6 mt-6">
      <h3 className="text-lg font-semibold mb-4">Similar Content Found</h3>
      <div className="space-y-6">
        {matches.map((match, index) => (
          <div key={index} className="border rounded-lg p-4">
            <div className="flex justify-between items-start mb-2">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-700">
                    Source: {match.source}
                  </span>
                  {match.url && (
                    <a
                      href={match.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-700 inline-flex items-center"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
                <span className="ml-4 text-sm text-red-600">
                  {match.similarity}% similar
                </span>
              </div>
              <button
                onClick={() => onRequestRewrite(match.text)}
                className="flex items-center text-sm text-blue-600 hover:text-blue-700"
              >
                <RefreshCw className="w-4 h-4 mr-1" />
                Rewrite
              </button>
            </div>
            <div className="bg-gray-50 rounded p-3 text-sm">
              <p className="text-gray-700">{match.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}