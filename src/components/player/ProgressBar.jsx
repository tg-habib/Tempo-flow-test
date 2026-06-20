import React, { useState } from "react";

export default function ProgressBar({ currentTime, totalTime }) {
  const [progress, setProgress] = useState(currentTime / totalTime);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const newProgress = Math.max(0, Math.min(1, x / rect.width));
    setProgress(newProgress);
  };

  return (
    <div className="px-7 pt-3 pb-1">
      <div
        className="relative w-full h-1 bg-slate-200/80 rounded-full cursor-pointer group"
        onClick={handleClick}
      >
        <div
          className="absolute left-0 top-0 h-full bg-blue-500 rounded-full transition-all"
          style={{ width: `${progress * 100}%` }}
        />
        <div
          className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-blue-500 rounded-full shadow-md shadow-blue-400/40 transition-all"
          style={{ left: `calc(${progress * 100}% - 7px)` }}
        />
      </div>
      <div className="flex justify-between mt-2.5">
        <span className="text-xs text-blue-400 font-medium">
          {formatTime(currentTime)}
        </span>
        <span className="text-xs text-blue-400 font-medium">
          {formatTime(totalTime)}
        </span>
      </div>
    </div>
  );
}