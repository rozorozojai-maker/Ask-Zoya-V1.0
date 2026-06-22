import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const AnimatedHeart = ({ delay = 0, left = "50%" }) => (
  <motion.div
    initial={{ opacity: 0, y: 0, scale: 0.5 }}
    animate={{ opacity: [0, 0.8, 0], y: -150, scale: [0.5, 1.2, 1] }}
    transition={{ duration: 2.5, delay, repeat: Infinity, ease: "easeOut" }}
    className="absolute bottom-1/4 text-pink-400 pointer-events-none drop-shadow-[0_0_8px_rgba(236,72,153,0.8)]"
    style={{ left }}
  >
    ❤
  </motion.div>
);

const AnimatedSparkle = ({ delay = 0, left = "50%", top = "50%" }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0, rotate: 0 }}
    animate={{ opacity: [0, 1, 0], scale: [0, 1.5, 0], rotate: 180 }}
    transition={{ duration: 2, delay, repeat: Infinity, ease: "easeInOut" }}
    className="absolute text-yellow-300 pointer-events-none drop-shadow-[0_0_5px_rgba(253,224,71,0.8)] text-xl"
    style={{ left, top }}
  >
    ✨
  </motion.div>
);

const AnimatedWeep = ({ delay = 0, left = "50%" }) => (
  <motion.div
    initial={{ opacity: 0, y: 0, scale: 0.8 }}
    animate={{ opacity: [0, 0.7, 0], y: 100 }}
    transition={{ duration: 2, delay, repeat: Infinity, ease: "easeIn" }}
    className="absolute top-1/3 text-blue-400 pointer-events-none drop-shadow-[0_0_5px_rgba(96,165,250,0.8)] text-sm"
    style={{ left }}
  >
    💧
  </motion.div>
);

interface ZoyaAvatarProps {
  state: "idle" | "listening" | "processing" | "speaking";
  mood: "happy" | "sad" | "angry" | "serious" | "blushing";
}

export default function ZoyaAvatar({ state, mood }: ZoyaAvatarProps) {
  const [renderList, setRenderList] = useState<{ id: number; src: string }[]>([
    { id: 1, src: "/videos/01_listening_mode_202606210953.mp4" }
  ]);
  const [activeId, setActiveId] = useState<number>(1);
  const nextIdRef = useRef(2);
  const currentSrcRef = useRef("/videos/01_listening_mode_202606210953.mp4");

  useEffect(() => {
    let newVideos: string[] = [];
    
    if (state === "speaking") {
      newVideos = [
        "/videos/01_talking_mode_202606210918.mp4",
        "/videos/02_talking_mode_202606210918.mp4"
      ];
    } else if (state === "listening" || state === "processing") {
      newVideos = [
        "/videos/01_listening_mode_202606210953.mp4",
        "/videos/02_listening_mode_202606210915.mp4"
      ];
    } else {
      // idle & moods
      if (mood === "happy") {
        newVideos = ["/videos/01_happy_laughing_mode_202606210934.mp4"];
      } else if (mood === "angry") {
        newVideos = ["/videos/01_angry_mode_202606210939.mp4"];
      } else if (mood === "blushing") {
        newVideos = [
          "/videos/01_shy_mode_202606210932.mp4",
          "/videos/02_shy_mode_202606210931.mp4"
        ];
      } else {
        newVideos = [
          "/videos/01_shy_mode_202606210932.mp4",
          "/videos/02_shy_mode_202606210931.mp4"
        ];
      }
    }

    if (newVideos.includes(currentSrcRef.current)) {
       return;
    }
    const randomIndex = Math.floor(Math.random() * newVideos.length);
    const newSrc = newVideos[randomIndex];
    
    currentSrcRef.current = newSrc;
    const newId = nextIdRef.current++;
    
    setRenderList((prev) => {
      // Keep only the currently active one, plus the new one
      const currentlyActive = prev.find(v => v.id === activeId) || prev[prev.length - 1];
      return [currentlyActive, { id: newId, src: newSrc }];
    });
  }, [state, mood]);

  const handlePlaying = (id: number) => {
    setActiveId(id);
    setTimeout(() => {
      setRenderList((prev) => prev.filter((v) => v.id === id || v.id > id));
    }, 1000);
  };


  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden bg-black">
      <motion.div
        initial={{ opacity: 1, scale: 1 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`absolute inset-0 w-full h-full overflow-hidden transition-colors duration-700 select-none bg-black ${
          mood === "angry"
            ? "shadow-red-500/20 shadow-[inset_0_0_80px_rgba(239,68,68,0.15)]"
            : mood === "blushing"
            ? "shadow-pink-500/30 shadow-[inset_0_0_80px_rgba(236,72,153,0.15)]"
            : mood === "sad"
            ? "shadow-blue-500/20 shadow-[inset_0_0_80px_rgba(59,130,246,0.1)]"
            : mood === "serious"
            ? "shadow-purple-500/20 shadow-[inset_0_0_80px_rgba(168,85,247,0.1)]"
            : "shadow-pink-500/10 shadow-[inset_0_0_80px_rgba(244,143,177,0.05)]"
        }`}
      >
        <AnimatePresence>
          {mood === "angry" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-gradient-to-t from-red-900/60 to-transparent z-10 pointer-events-none"
            />
          )}
          {mood === "sad" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-gradient-to-t from-blue-950/70 to-transparent z-10 pointer-events-none"
            />
          )}
          {mood === "serious" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-gradient-to-t from-purple-950/60 to-transparent z-10 pointer-events-none"
            />
          )}
          {state === "listening" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.2, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 bg-white/10 z-10 pointer-events-none mix-blend-overlay border border-white/20"
            />
          )}
          {state === "speaking" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.15, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute inset-0 bg-pink-500/10 z-10 pointer-events-none mix-blend-overlay"
            />
          )}
        </AnimatePresence>

        <div className="relative w-full h-full flex items-center justify-center bg-[#050505]">
          {renderList.map((videoEntry, idx) => (
            <video
              key={videoEntry.id}
              src={videoEntry.src}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              onPlaying={() => handlePlaying(videoEntry.id)}
              className={`absolute inset-0 w-full h-full object-cover select-none pointer-events-none transition-opacity duration-700 ease-in-out ${
                videoEntry.id === activeId ? "opacity-100 z-20" : "opacity-0 z-10"
              }`}
              style={{ objectPosition: "center 20%" }}
            />
          ))}
        </div>

        {/* AMBIENT EXTRA MOOD PARTICLES OVERLAY */}
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-20">
          {mood === "blushing" && (
            <div className="absolute inset-0">
              <AnimatedHeart delay={0} left="15%" />
              <AnimatedHeart delay={1.5} left="45%" />
              <AnimatedHeart delay={0.7} left="75%" />
              <AnimatedHeart delay={2.2} left="30%" />
            </div>
          )}

          {mood === "happy" && (
            <div className="absolute inset-0">
              <AnimatedSparkle delay={0.2} left="12%" top="25%" />
              <AnimatedSparkle delay={0.9} left="80%" top="35%" />
              <AnimatedSparkle delay={1.7} left="68%" top="15%" />
              <AnimatedSparkle delay={0.4} left="25%" top="55%" />
            </div>
          )}

          {mood === "sad" && (
            <div className="absolute inset-0">
              <AnimatedWeep delay={0.1} left="36%" />
              <AnimatedWeep delay={0.8} left="51%" />
              <AnimatedWeep delay={1.6} left="39%" />
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
