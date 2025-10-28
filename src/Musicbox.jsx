import React, { useState, useRef, useEffect } from "react";

// ✅ Import your assets properly
import hayaanCover from "./assets/music-covers/hayaan.jpg";
import hayaanSong from "./assets/music/Hayaan mo Sila - EXB x OC DAWGS ft. JRoa (Inspired by I'm the One).mp3";
import needYou from "./assets/music/Need You.mp3";
import pauwiNako from "./assets/music/Pauwi Nako.mp3";

// 🎶 Song list
const songs = [
  {
    title: "Hayaan Mo Sila",
    artist: "Ex Battalion",
    src: hayaanSong,
    cover: hayaanCover,
  },
  {
    title: "Need You",
    artist: "Ex Battalion",
    src: needYou,
    cover: hayaanCover,
  },
  {
    title: "Pauwi Nako",
    artist: "Ex Battalion",
    src: pauwiNako,
    cover: hayaanCover,
  },
];

export default function MusicBox() {
  const [currentSong, setCurrentSong] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  // ⏯ Pause when switching songs
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.load();
      if (isPlaying) audioRef.current.play();
    }
  }, [currentSong]);

  const handlePlayPause = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch((err) => console.log("Play blocked:", err));
    }
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    setCurrentSong((prev) => (prev + 1) % songs.length);
  };

  const current = songs[currentSong];

  return (
    <div
      className="flex flex-col items-center justify-center p-8 bg-black text-white rounded-3xl shadow-2xl max-w-sm mx-auto border border-red-500"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      {/* 🎧 Header */}
      <h2 className="text-2xl font-bold text-red-500 mb-6 text-center tracking-wide">
        🎧 Hit Play & Feel the Vibe
      </h2>

      {/* 🖼 Cover Art */}
      <img
        src={current.cover}
        alt={current.title}
        className="w-48 h-48 object-cover rounded-full shadow-lg border-4 border-red-500 animate-spin-slow"
      />

      {/* 🎵 Song Info */}
      <h3 className="mt-5 text-xl font-semibold">{current.title}</h3>
      <p className="text-red-400">{current.artist}</p>

      <audio ref={audioRef} src={current.src} onEnded={handleNext}></audio>

      {/* 🎛 Controls */}
      <div className="flex gap-6 mt-6">
        <button
          onClick={handlePlayPause}
          className="bg-red-500 hover:bg-red-600 px-6 py-2 rounded-full transition duration-200 font-medium"
        >
          {isPlaying ? "Pause" : "Play"}
        </button>
        <button
          onClick={handleNext}
          className="bg-gray-700 hover:bg-gray-600 px-6 py-2 rounded-full transition duration-200 font-medium"
        >
          Next
        </button>
      </div>
    </div>
  );
}
