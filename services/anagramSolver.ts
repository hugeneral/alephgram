import { getCharFrequency, isSubset, subtractFrequency } from '../utils/hebrewUtils';
import { AnagramResult } from '../types';

interface WordData {
  word: string;
  freq: Record<string, number>;
}

/**
 * Solves the anagram problem.
 * @param pool The string of available letters.
 * @param dictionary A list of valid Hebrew words.
 * @param lengthConstraints An array of 3 optional lengths (e.g. [3, 4, '']).
 */
export const findAnagrams = (
  pool: string,
  dictionary: string[],
  lengthConstraints: (number | '')[]
): AnagramResult[] => {
  const poolFreq = getCharFrequency(pool);
  const totalPoolSize = Object.values(poolFreq).reduce((a, b) => a + b, 0);

  // 1. Filter dictionary and pre-calculate frequencies for valid words only
  // This drastically improves performance inside the recursive loop
  const validWordsData: WordData[] = [];
  
  for (const word of dictionary) {
    if (!word) continue;
    const freq = getCharFrequency(word);
    if (isSubset(freq, poolFreq)) {
      validWordsData.push({ word, freq });
    }
  }

  const results: AnagramResult[] = [];
  const maxWords = 3;

  // Filter out empty length constraints
  const activeConstraints = lengthConstraints.filter((l): l is number => typeof l === 'number' && l > 0);
  const useConstraints = activeConstraints.length > 0;

  // Recursive search function
  const search = (
    currentWords: string[],
    remainingPool: Record<string, number>,
    depth: number
  ) => {
    // Check if we matched constraints (if they exist)
    if (useConstraints) {
      if (currentWords.length > activeConstraints.length) return;
      
      const currentWordIndex = currentWords.length - 1;
      if (currentWordIndex >= 0) {
         const requiredLen = activeConstraints[currentWordIndex];
         // Note: Normalized length (ignoring final forms visual difference) or visual length?
         // Usually visual length.
         if (currentWords[currentWordIndex].length !== requiredLen) {
            return; // Backtrack, this word didn't fit the slot
         }
      }
    }

    // Check if pool is empty (SUCCESS CASE)
    const remainingCount = Object.values(remainingPool).reduce((a, b) => a + b, 0);
    
    const constraintsMet = useConstraints && currentWords.length === activeConstraints.length;
    const poolEmpty = remainingCount === 0;

    if (useConstraints) {
      if (constraintsMet) {
        if (poolEmpty) {
            results.push({ words: [...currentWords], totalLength: totalPoolSize });
        }
        return;
      }
    } else {
      // No constraints, just try to use all letters up to max 3 words
      if (poolEmpty) {
        results.push({ words: [...currentWords], totalLength: totalPoolSize });
        return;
      }
    }

    // Stop if max depth reached
    if (depth >= maxWords) return;

    // Iterate through valid words to build the next step
    for (const { word, freq } of validWordsData) {
      if (isSubset(freq, remainingPool)) {
        search(
          [...currentWords, word],
          subtractFrequency(remainingPool, freq),
          depth + 1
        );
      }
    }
  };

  search([], poolFreq, 0);
  
  // Deduplicate results
  const uniqueResults = new Map<string, AnagramResult>();
  results.forEach(res => {
      // Sort words to avoid "word1 word2" vs "word2 word1" duplication if order doesn't matter?
      // For anagrams, order often implies a different sentence, but if it's just a set of words, maybe sort.
      // However, typical anagram solvers output permutations. We will keep permutations.
      uniqueResults.set(res.words.join(' '), res);
  });

  return Array.from(uniqueResults.values());
};