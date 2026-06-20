import React from "react";

export default function AlbumArt({ imageUrl }) {
  return (
    <div className="px-5 pt-2 pb-4">
      <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-blue-400/30 aspect-square">
        <img
          src={imageUrl}
          alt="Album art"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}