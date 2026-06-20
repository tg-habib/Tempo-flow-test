import React, { useState } from "react";
import { Shuffle, SkipBack, SkipForward, Repeat, Pause, Play } from "lucide-react";

export default function PlaybackControls() {
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <div className="flex items-center justify-between px-8 py-4">
      <button className="p-2 text-slate-800/70 hover:text-slate-800 transition-colors">
        <Shuffle className="w-5 h-5" />
      </button>
      <button className="p-2 text-slate-800 hover:scale-110 transition-transform">
        <SkipBack className="w-7 h-7 fill-slate-800" />
      </button>
      <button
        onClick={() => setIsPlaying(!isPlaying)}
        className="w-[4.2rem] h-[4.2rem] rounded-full bg-gradient-to-b from-blue-400 to-blue-600 flex items-center justify-center shadow-xl shadow-blue-500/40 hover:shadow-blue-500/50 hover:scale-105 transition-all active:scale-95"
      >
        {isPlaying ? (
          <Pause className="w-7 h-7 text-white fill-white" />
        ) : (
          <Play className="w-7 h-7 text-white fill-white ml-1" />
        )}
      </button>
      <button className="p-2 text-slate-800 hover:scale-110 transition-transform">
        <SkipForward className="w-7 h-7 fill-slate-800" />
      </button>
      <button className="p-2 text-slate-800/70 hover:text-slate-800 transition-colors">
        <Repeat className="w-5 h-5" />
      </button>
    </div>
  );
}