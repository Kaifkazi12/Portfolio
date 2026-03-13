"use client";

import { motion, MotionValue, useTransform } from "framer-motion";

interface OverlayProps {
  progress: MotionValue<number>;
}

export default function Overlay({ progress }: OverlayProps) {
  // Section 1: 0% to 20%
  const opacity1 = useTransform(progress, [0, 0.1, 0.15, 0.2], [1, 1, 0, 0]);
  const y1 = useTransform(progress, [0, 0.2], [0, -50]);

  // Section 2: 30% to 50%
  const opacity2 = useTransform(progress, [0.25, 0.3, 0.45, 0.5], [0, 1, 1, 0]);
  const y2 = useTransform(progress, [0.25, 0.5], [50, -50]);

  // Section 3: 60% to 80%
  const opacity3 = useTransform(progress, [0.55, 0.6, 0.75, 0.8], [0, 1, 1, 0]);
  const y3 = useTransform(progress, [0.55, 0.8], [50, -50]);

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center p-8 z-10 text-white font-sans">
      
      {/* Section 1 - Center */}
      <motion.div
        style={{ opacity: opacity1, y: y1 }}
        className="absolute inset-0 flex flex-col items-center justify-center text-center"
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
          Mohammed Kaif Kazi
        </h1>
        <p className="text-xl md:text-2xl font-light text-gray-300">
          Data Analyst | MCA Student
        </p>
      </motion.div>

      {/* Section 2 - Left */}
      <motion.div
        style={{ opacity: opacity2, y: y2 }}
        className="absolute inset-0 flex flex-col items-start justify-center text-left pl-[10%] md:pl-[15%]"
      >
        <h2 className="text-3xl md:text-5xl font-semibold tracking-tight leading-loose max-w-3xl">
          Turning <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">raw numbers</span> into <br /> meaningful insights.
        </h2>
      </motion.div>

      {/* Section 3 - Right */}
      <motion.div
        style={{ opacity: opacity3, y: y3 }}
        className="absolute inset-0 flex flex-col items-end justify-center text-right pr-[10%] md:pr-[15%]"
      >
        <h2 className="text-3xl md:text-5xl font-semibold tracking-tight leading-loose max-w-3xl">
          Bridging the gap between <br /> <span className="italic text-gray-400 font-light">Physics & Data.</span>
        </h2>
      </motion.div>

    </div>
  );
}
