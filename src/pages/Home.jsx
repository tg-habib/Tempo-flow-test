import React from "react";
import PlayerHeader from "@/components/player/PlayerHeader";
import AlbumArt from "@/components/player/AlbumArt";
import SongInfo from "@/components/player/SongInfo";
import ProgressBar from "@/components/player/ProgressBar";
import PlaybackControls from "@/components/player/PlaybackControls";
import BottomNav from "@/components/player/BottomNav";

const ALBUM_ART = "https://media.base44.com/images/public/user_69dff77a2d5d38c53b1ea651/c07a57687_file_000000000888720683895699e0f68c85.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-400 via-blue-300 to-blue-100 flex items-center justify-center p-4">
      <div className="w-full max-w-[420px] min-h-[700px] bg-gradient-to-b from-blue-400 via-blue-200/80 to-white rounded-[2rem] shadow-2xl shadow-blue-900/20 flex flex-col overflow-hidden">
        {/* Blue gradient top section */}
        <div className="flex-shrink-0">
          <PlayerHeader />
          <AlbumArt imageUrl={ALBUM_ART} />
        </div>

        {/* White bottom section */}
        <div className="flex-1 bg-white/90 backdrop-blur-sm rounded-t-[0rem] flex flex-col px-0 pt-5 pb-2">
          <SongInfo title="Good Day" artist="Skyline" />
          <ProgressBar currentTime={84} totalTime={225} />
          <PlaybackControls />
          <div className="mt-auto">
            <BottomNav />
          </div>
        </div>
      </div>
    </div>
  );
}