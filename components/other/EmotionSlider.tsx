// components/EmotionSlider.tsx
"use client";

import React from "react";

interface Props {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
  colorHex?: string; // مثال: "rgba(16,185,129,0.8)" أو "#22c55e"
  isRtl?: boolean;
}

const EmotionSlider: React.FC<Props> = ({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  colorHex = "rgba(16,185,129,0.8)",
  isRtl = false,
}) => {
  const pct = Math.round(((value - min) / (max - min)) * 100);

  const gradient = isRtl
    ? `linear-gradient(to left, ${colorHex} ${pct}%, #e5e7eb ${pct}%)`
    : `linear-gradient(to right, ${colorHex} ${pct}%, #e5e7eb ${pct}%)`;

  return (
    <div className="w-full">
      <input
        aria-label="emotion-slider"
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="appearance-none w-full h-2 rounded-full cursor-pointer focus:outline-none"
        style={{
          background: gradient,
        }}
      />

      {/* Minimal CSS for thumbs (unavoidable) */}
      <style jsx>{`
        input[type="range"] {
          --progress-color: ${colorHex};
        }

        /* Chrome / Edge / Safari */
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 9999px;
          background: #fff;
          border: 4px solid var(--progress-color);
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.12);
          margin-top: -9px; /* centers the thumb on the track */
        }
        input[type="range"]::-webkit-slider-runnable-track {
          height: 2px;
          background: transparent;
        }

        /* Firefox */
        input[type="range"]::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 9999px;
          background: #fff;
          border: 4px solid var(--progress-color);
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.12);
        }
        input[type="range"]::-moz-range-track {
          height: 2px;
          background: transparent;
        }

        /* prevent text selection while dragging */
        input[type="range"] {
          user-select: none;
          -webkit-user-select: none;
          -ms-user-select: none;
        }
      `}</style>
    </div>
  );
};

export default EmotionSlider;
