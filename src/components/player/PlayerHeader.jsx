import React from "react";
import { ChevronDown, MoreHorizontal } from "lucide-react";

export default function PlayerHeader() {
  return (
    <div className="flex items-center justify-between px-5 pt-5 pb-2">
      <button className="p-2 text-white/90 hover:text-white transition-colors">
        <ChevronDown className="w-6 h-6" strokeWidth={2.5} />
      </button>
      <span className="text-xs font-semibold tracking-[0.25em] text-white/90 uppercase">
        Now Playing
      </span>
      <button className="p-2 text-white/90 hover:text-white transition-colors">
        <MoreHorizontal className="w-6 h-6" />
      </button>
    </div>
  );
}