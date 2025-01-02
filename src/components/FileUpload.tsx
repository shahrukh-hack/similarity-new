import React, { useCallback } from 'react';
import { Upload, File, AlertCircle } from 'lucide-react';

interface FileUploadProps {
  onFileSelect: (text: string) => void;
}

export default function FileUpload({ onFileSelect }: FileUploadProps) {
  const handleFileChange = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    try {
      const file = e.target.files?.[0];
      if (!file) return;

      // For now, only support text files
      if (file.type === 'text/plain') {
        const text = await readFileContent(file);
        onFileSelect(text);
      } else {
        alert('Currently only supporting TXT files. PDF and DOC support coming soon!');
      }
    } catch (error) {
      console.error('Error reading file:', error);
      alert('Error reading file. Please try again.');
    }
  }, [onFileSelect]);

  const readFileContent = async (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result;
        if (typeof content === 'string') {
          resolve(content);
        } else {
          reject(new Error('Failed to read file as text'));
        }
      };
      reader.onerror = () => reject(reader.error);
      reader.readAsText(file);
    });
  };

  return (
    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
      <div className="text-center mb-4">
        <File className="w-12 h-12 text-gray-400 mx-auto mb-2" />
        <h3 className="text-lg font-medium text-gray-900">Upload Your Report</h3>
      </div>

      <div className="space-y-4">
        <input
          type="file"
          id="file-upload"
          className="hidden"
          accept=".txt"
          onChange={handleFileChange}
        />
        <label
          htmlFor="file-upload"
          className="cursor-pointer flex flex-col items-center space-y-2"
        >
          <div className="flex items-center justify-center w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
            <Upload className="w-5 h-5 mr-2" />
            Select File
          </div>
        </label>

        <div className="flex items-center justify-center text-sm text-gray-500">
          <AlertCircle className="w-4 h-4 mr-1" />
          Currently supporting TXT files only
        </div>
      </div>
    </div>
  );
}