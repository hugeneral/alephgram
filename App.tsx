import React, { useState, useCallback } from 'react';
import { AnagramResult, AnagramSettings, DictionaryStatus } from './types';
import { findAnagrams } from './services/anagramSolver';
import { solveWithAI } from './services/geminiService';
import { DEFAULT_DICTIONARY_CONTENT } from './dictionary';
import LetterInput from './components/LetterInput';
import LengthConstraints from './components/LengthConstraints';
import FileUploader from './components/FileUploader';
import Logo from './components/Logo';

const App: React.FC = () => {
  // State
  const [letters, setLetters] = useState('');
  const [lengths, setLengths] = useState<AnagramSettings['lengths']>(['', '', '']);
  const [dictionary, setDictionary] = useState<string[]>(DEFAULT_DICTIONARY_CONTENT.split('\n'));
  const [dictStatus, setDictStatus] = useState<DictionaryStatus>({
    loaded: false,
    wordCount: DEFAULT_DICTIONARY_CONTENT.split('\n').length,
  });
  
  const [localResults, setLocalResults] = useState<AnagramResult[] | null>(null);
  const [isSolving, setIsSolving] = useState(false);
  
  const [aiResult, setAiResult] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Handlers
  const handleDictionaryLoad = useCallback((words: string[], fileName: string) => {
    setDictionary(words);
    setDictStatus({
      loaded: true,
      wordCount: words.length,
      fileName,
    });
    setLocalResults(null); // Reset results when dict changes
  }, []);

  const handleSolve = useCallback(() => {
    if (!letters.trim()) return;
    
    setIsSolving(true);
    setLocalResults(null);
    setAiResult(null);

    // Use setTimeout to allow UI to show loading state before heavy calculation
    setTimeout(() => {
      try {
        const results = findAnagrams(letters, dictionary, lengths);
        setLocalResults(results);
      } catch (e) {
        console.error(e);
      } finally {
        setIsSolving(false);
      }
    }, 100);
  }, [letters, dictionary, lengths]);

  const handleAiSolve = useCallback(async () => {
    setIsAiLoading(true);
    try {
      const result = await solveWithAI(letters, lengths);
      setAiResult(result);
    } catch (e) {
      console.error(e);
    } finally {
      setIsAiLoading(false);
    }
  }, [letters, lengths]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20 pt-[env(safe-area-inset-top,20px)]">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
             <Logo className="w-10 h-10 md:w-12 md:h-12" />
             <div className="flex flex-col">
               <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                 AlephGram
               </h1>
               <span className="text-xs text-slate-500 font-medium tracking-wide">פותר האנגרמות העברי</span>
             </div>
          </div>
          <p className="text-sm text-slate-500 hidden md:block">מערבלים אותיות, מוצאים משמעות</p>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8 space-y-8">
        
        {/* Configuration Section */}
        <section className="space-y-6">
          <FileUploader 
            onLoad={handleDictionaryLoad} 
            currentFile={dictStatus.fileName}
            wordCount={dictStatus.wordCount}
          />

          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 space-y-6">
            <LetterInput value={letters} onChange={setLetters} />
            <LengthConstraints 
              lengths={lengths} 
              onChange={(idx, val) => {
                const newLengths = [...lengths] as AnagramSettings['lengths'];
                newLengths[idx] = val;
                setLengths(newLengths);
              }} 
            />
            
            <button
              onClick={handleSolve}
              disabled={!letters.trim() || isSolving}
              className={`w-full py-4 rounded-lg font-bold text-white text-lg shadow-md transition-all active:scale-[0.98]
                ${!letters.trim() || isSolving 
                  ? 'bg-slate-300 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 hover:shadow-lg'
                }`}
            >
              {isSolving ? 'מחשב...' : 'מצא אנגרמות'}
            </button>
          </div>
        </section>

        {/* Local Results Section */}
        {localResults !== null && (
          <section className="animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-slate-800">
                תוצאות ({localResults.length})
              </h2>
            </div>
            
            {localResults.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-300">
                <p className="text-lg text-slate-500 mb-2">לא נמצאו תוצאות במילון הנוכחי.</p>
                <p className="text-sm text-slate-400">נסה לשנות את המילון או להשתמש בעוזר החכם.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {localResults.map((res, idx) => (
                  <div key={idx} className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm hover:border-blue-300 transition flex justify-between items-center group">
                    <span className="text-lg font-medium text-slate-800 group-hover:text-blue-700">
                      {res.words.join(' ')}
                    </span>
                    <span className="text-xs text-slate-400 bg-slate-100 px-2 py-1 rounded-full">
                      {res.totalLength} אותיות
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* AI Section (Only show if searched) */}
        {localResults !== null && (
          <section className="pt-8 border-t border-slate-200">
             <div className="bg-gradient-to-br from-indigo-50 to-purple-50 p-6 rounded-xl border border-indigo-100">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-indigo-900">עדיין לא מצאתם?</h3>
                    <p className="text-sm text-indigo-700">היעזרו בבינה מלאכותית (Gemini) למציאת ביטויים יצירתיים</p>
                  </div>
                  <button 
                    onClick={handleAiSolve}
                    disabled={isAiLoading}
                    className="px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium shadow-sm flex items-center gap-2 disabled:opacity-70 whitespace-nowrap w-full md:w-auto justify-center"
                  >
                    {isAiLoading ? (
                      <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 1 0 10 10H12V2z"/><path d="M12 12 2.1 12a10.1 10.1 0 0 0 16.8 3.1"/></svg>
                    )}
                    שאל את Gemini
                  </button>
                </div>

                {aiResult && (
                  <div className="bg-white/80 p-4 rounded-lg border border-indigo-100 mt-4 text-slate-800 leading-relaxed text-sm overflow-hidden">
                     <div className="whitespace-pre-wrap">{aiResult}</div>
                  </div>
                )}
             </div>
          </section>
        )}

      </main>
    </div>
  );
};

export default App;