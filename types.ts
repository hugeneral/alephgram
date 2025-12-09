export interface AnagramResult {
  words: string[];
  totalLength: number;
}

export interface AnagramSettings {
  letterPool: string;
  lengths: [number | '', number | '', number | ''];
}

export interface DictionaryStatus {
  loaded: boolean;
  wordCount: number;
  fileName?: string;
}
