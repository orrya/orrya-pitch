"use client";

import { motion } from "framer-motion";

interface Props {
  tint?: "violet" | "blue" | "gold" | "teal";
  className?: string;
}

export default function EchoOrb({ tint = "violet", className = "" }: Props) {
  const glowMap = {
    violet: {
      halo: "from-[#8b5cf6]/40 to-transparent",
      core: "bg-[#a78bfa]/25",
      shine: "bg-[#e9d5ff]/20",
      ring: "border-[#c4b5fd]/20",
    },
    blue: {
      halo: "from-[#60a5fa]/40 to-transparent",
      core: "bg-[#93c5fd]/25",
      shine: "bg-[#dbeafe]/20",
      ring: "border-[#bfdbfe]/20",
    },
    gold: {
      halo: "from-[#facc15]/40 to-transparent",
      core: "bg-[#fde047]/20",
      shine: "bg-[#fef08a]/20",
      ring: "border-[#fef9c3]/20",
    },
    teal: {
      halo: "from-[#5eead4]/40 to-transparent",
      core: "bg-[#99f6e4]/25",
      shine: "bg-[#ccfbf1]/20",
      ring: "border-[#a7f3d0]/20",
    },
  }[tint];

  return (
    <motion.div
      className={`relative pointer-events-none select-none ${className}`}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.4, ease: "easeOut" }}
    >
      {/* Outer halo */}
      <div
        className={`absolute inset-0 blur-[140px] bg-gradient-radial rounded-full opacity-50 ${glowMap.halo}`}
      />

      {/* Soft outer ring */}
      <div
        className={`absolute inset-0 rounded-full border-[4px] blur-[6px] opacity-40 ${glowMap.ring}`}
      />

      {/* Core */}
      <div
        className={`relative w-full h-full rounded-full backdrop-blur-[6px] ${glowMap.core}`}
      >
        {/* Inner bloom */}
        <div
          className={`absolute inset-[18%] rounded-full blur-[45px] opacity-70 ${glowMap.shine}`}
        />

        {/* Strong shine */}
        <div
          className="absolute top-[22%] left-[26%] w-[28%] h-[28%] rounded-full blur-[18px] opacity-80 mix-blend-screen bg-white/35"
        />

        {/* Secondary shine */}
        <div
          className="absolute bottom-[22%] right-[26%] w-[20%] h-[20%] rounded-full blur-[30px] opacity-40 bg-white/20"
        />
      </div>
    </motion.div>
  );
}
