/**
 * Normalizes Hebrew text by converting final letters (Sofit) to their regular forms.
 * This ensures that 'ם' matches 'מ' in the anagram logic.
 */
export const normalizeHebrew = (text: string): string => {
  return text
    .replace(/ך/g, 'כ')
    .replace(/ם/g, 'מ')
    .replace(/ן/g, 'נ')
    .replace(/ף/g, 'פ')
    .replace(/ץ/g, 'צ');
};

/**
 * Creates a frequency map of characters in a string.
 */
export const getCharFrequency = (text: string): Record<string, number> => {
  const map: Record<string, number> = {};
  const normalized = normalizeHebrew(text);
  for (const char of normalized) {
    if (char.trim() === '') continue; // Skip spaces
    map[char] = (map[char] || 0) + 1;
  }
  return map;
};

/**
 * Checks if 'subset' can be formed from 'superset' frequency map.
 */
export const isSubset = (
  subsetFreq: Record<string, number>,
  supersetFreq: Record<string, number>
): boolean => {
  for (const char in subsetFreq) {
    if (!supersetFreq[char] || subsetFreq[char] > supersetFreq[char]) {
      return false;
    }
  }
  return true;
};

/**
 * Subtracts subset frequencies from superset.
 */
export const subtractFrequency = (
  superset: Record<string, number>,
  subset: Record<string, number>
): Record<string, number> => {
  const result = { ...superset };
  for (const char in subset) {
    if (result[char]) {
      result[char] -= subset[char];
      if (result[char] <= 0) {
        delete result[char];
      }
    }
  }
  return result;
};
