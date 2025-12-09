import React from 'react';

interface LengthConstraintsProps {
  lengths: [number | '', number | '', number | ''];
  onChange: (index: number, val: number | '') => void;
}

const LengthConstraints: React.FC<LengthConstraintsProps> = ({ lengths, onChange }) => {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-semibold text-slate-700">אורכי מילים (אופציונלי)</label>
      <div className="flex gap-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex flex-col w-1/3">
            <input
              type="number"
              min="1"
              max="15"
              value={lengths[i as 0 | 1 | 2]}
              onChange={(e) => {
                const val = e.target.value === '' ? '' : parseInt(e.target.value);
                onChange(i, val);
              }}
              placeholder={`מילה ${i + 1}`}
              className="p-2 border border-slate-300 rounded-lg text-center focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default LengthConstraints;
