import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const solveWithAI = async (
  letters: string,
  lengths: (number | '')[]
): Promise<string> => {
  const validLengths = lengths.filter(l => typeof l === 'number' && l > 0);
  
  let prompt = `I have a set of Hebrew letters: "${letters}". 
  I need to find valid Hebrew phrases or word combinations that can be made using THESE letters. 
  It is an anagram puzzle.
  
  Rules:
  1. You must use the letters provided. 
  2. Ignore final forms (e.g., Mem Sofit 'ם' can be used as 'מ').
  3. Try to use ALL letters if possible.
  `;

  if (validLengths.length > 0) {
    prompt += `\nConstraint: The solution must consist of ${validLengths.length} words with lengths: ${validLengths.join(', ')}.`;
  } else {
    prompt += `\nConstraint: Find solutions with up to 3 words.`;
  }

  prompt += `\nPlease list the best 5 options found. if you can't find exact matches using all letters, show the closest valid phrases.
  Check your results with a search tool to ensure they are real idioms or phrases if possible.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }], // Use Grounding to verify phrases
        systemInstruction: "You are an expert Hebrew linguist and puzzle solver. You help users solve anagrams and crossword puzzles."
      }
    });

    let text = response.text || "No response generated.";
    
    // Append grounding verification if available
    const grounding = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    if (grounding && grounding.length > 0) {
       text += "\n\n(Sources verified via Google Search)";
    }

    return text;
  } catch (error) {
    console.error("AI Error:", error);
    return "שגיאה בתקשורת עם ה-AI. אנא נסה שנית מאוחר יותר.";
  }
};
