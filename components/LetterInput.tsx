import React from 'react';

interface LetterInputProps {
  value: string;
  onChange: (val: string) => void;
}

const LetterInput: React.FC<LetterInputProps> = ({ value, onChange }) => {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-semibold text-slate-700">אותיות לשימוש (מאגר)</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="לדוגמה: אבגדהו"
        className="w-full p-3 text-lg border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition shadow-sm"
        dir="rtl"
      />
      <p className="text-xs text-slate-500">ניתן להזין אותיות רגילות או סופיות. המערכת תנרמל אותן אוטומטית.</p>
    </div>
  );
};

export default LetterInput;
