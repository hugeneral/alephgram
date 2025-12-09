import React, { useRef } from 'react';

interface FileUploaderProps {
  onLoad: (words: string[], fileName: string) => void;
  currentFile?: string;
  wordCount: number;
}

const FileUploader: React.FC<FileUploaderProps> = ({ onLoad, currentFile, wordCount }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      // Split by new lines, trim spaces, remove empty lines
      const words = text.split(/\r?\n/).map(w => w.trim()).filter(w => w.length > 0);
      onLoad(words, file.name);
    };
    reader.readAsText(file);
  };

  return (
    <div className="p-4 bg-white rounded-lg border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="text-sm text-slate-600">
        {currentFile ? (
          <span>
            נטען קובץ: <span className="font-bold text-slate-800">{currentFile}</span> • {wordCount.toLocaleString()} מילים
          </span>
        ) : (
          <span>
            מילון בסיסי: <span className="font-bold text-slate-800">{wordCount.toLocaleString()} מילים</span> (מומלץ להעלות קובץ מילון מלא)
          </span>
        )}
      </div>
      
      <div>
        <input
          type="file"
          accept=".txt"
          ref={inputRef}
          onChange={handleFileChange}
          className="hidden"
        />
        <button
          onClick={() => inputRef.current?.click()}
          className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md text-sm font-medium transition flex items-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
          טען מילון חיצוני
        </button>
      </div>
    </div>
  );
};

export default FileUploader;