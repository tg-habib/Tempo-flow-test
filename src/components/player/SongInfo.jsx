import React, { useState } from "react";
import { Heart } from "lucide-react";

export default function SongInfo({ title, artist }) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="flex items-start justify-between px-7 pb-2">
      <div>
        <h2 className="text-[1.65rem] font-bold text-slate-800 leading-tight tracking-tight">
          {title}
        </h2>
        <p className="text-sm text-slate-400 mt-0.5 font-medium">{artist}</p>
      </div>
      <button
        onClick={() => setLiked(!liked)}
        className="mt-1.5 p-1"
      >
        <Heart
          className={`w-6 h-6 transition-colors ${
            liked
              ? "fill-blue-500 text-blue-500"
              : "text-blue-400 fill-none"
          }`}
        />
      </button>
    </div>
  );
}