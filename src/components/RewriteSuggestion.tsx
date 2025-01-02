import React from 'react';
import { Check, X } from 'lucide-react';

interface RewriteSuggestionProps {
  originalText: string;
  suggestion: string;
  onAccept: (text: string) => void;
  onReject: () => void;
}

export default function RewriteSuggestion({
  originalText,
  suggestion,
  onAccept,
  onReject
}: RewriteSuggestionProps) {
  return (
    <div className="bg-white rounded-lg shadow p-6 mt-6">
      <h3 className="text-lg font-semibold mb-4">Suggested Rewrite</h3>
      
      <div className="grid grid-cols-2 gap-6">
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-2">Original Text</h4>
          <div className="bg-gray-50 rounded p-3 text-sm">
            <p className="text-gray-700">{originalText}</p>
          </div>
        </div>
        
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-2">Suggested Rewrite</h4>
          <div className="bg-blue-50 rounded p-3 text-sm">
            <p className="text-gray-700">{suggestion}</p>
          </div>
        </div>
      </div>

      <div className="flex justify-end space-x-4 mt-4">
        <button
          onClick={onReject}
          className="flex items-center px-4 py-2 text-sm text-gray-600 hover:text-gray-700"
        >
          <X className="w-4 h-4 mr-1" />
          Reject
        </button>
        <button
          onClick={() => onAccept(suggestion)}
          className="flex items-center px-4 py-2 text-sm text-white bg-blue-600 rounded hover:bg-blue-700"
        >
          <Check className="w-4 h-4 mr-1" />
          Accept Rewrite
        </button>
      </div>
    </div>
  );
}