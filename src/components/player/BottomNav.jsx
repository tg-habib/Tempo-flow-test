import React from "react";
import { Music, Disc, BarChart3, User } from "lucide-react";

const navItems = [
  { icon: Music, label: "Now Playing", active: true },
  { icon: Disc, label: "Songs", active: false },
  { icon: BarChart3, label: "Albums", active: false },
  { icon: User, label: "Profile", active: false },
];

export default function BottomNav() {
  const [activeIdx, setActiveIdx] = React.useState(0);

  return (
    <div className="flex items-center justify-around pt-3 pb-2 border-t border-slate-200/60">
      {navItems.map((item, idx) => {
        const Icon = item.icon;
        const isActive = idx === activeIdx;
        return (
          <button
            key={item.label}
            onClick={() => setActiveIdx(idx)}
            className="flex flex-col items-center gap-1 py-1 px-3 transition-colors"
          >
            <Icon
              className={`w-5 h-5 ${
                isActive ? "text-blue-500" : "text-slate-400"
              }`}
              strokeWidth={isActive ? 2.5 : 2}
            />
            <span
              className={`text-[0.65rem] font-semibold ${
                isActive ? "text-blue-500" : "text-slate-400"
              }`}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}