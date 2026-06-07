"use client";

import { motion, MotionValue, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";

interface OverlayProps {
  progress: MotionValue<number>;
}

export default function Overlay({ progress }: OverlayProps) {
  const introOpacity = useTransform(progress, [0, 0.12, 0.23], [1, 1, 0]);
  const introY = useTransform(progress, [0, 0.23], [0, -90]);
  const buildOpacity = useTransform(
    progress,
    [0.2, 0.31, 0.44, 0.53],
    [0, 1, 1, 0],
  );
  const buildY = useTransform(progress, [0.2, 0.53], [90, -70]);
  const bridgeOpacity = useTransform(
    progress,
    [0.52, 0.63, 0.82, 0.92],
    [0, 1, 1, 0],
  );
  const bridgeY = useTransform(progress, [0.52, 0.92], [80, -80]);
  const indicatorOpacity = useTransform(progress, [0, 0.09], [1, 0]);
  const progressScale = useTransform(progress, [0, 1], [0, 1]);

  return (
    <div className="pointer-events-none absolute inset-0 z-10 select-none">
      <motion.div
        style={{ opacity: introOpacity, y: introY }}
        className="absolute inset-0 flex items-end px-5 pb-24 sm:px-10 md:items-center md:px-16 md:pb-0 lg:px-24"
      >
        <div className="max-w-[720px]">
          <p className="eyebrow mb-5">AI engineer · Creative developer</p>
          <h1 className="display-title text-white">
            Ayush
            <br />
            <span>Dubey.</span>
          </h1>
          <p className="hero-description max-w-md text-sm leading-relaxed text-white/60 md:text-base">
            I design intelligent digital systems where rigorous engineering
            meets human interaction.
          </p>
        </div>
      </motion.div>

      <motion.div
        style={{ opacity: buildOpacity, y: buildY }}
        className="absolute inset-0 flex items-center px-5 sm:px-10 md:px-16 lg:px-24"
      >
        <div className="max-w-xl rounded-3xl border border-white/10 bg-[#07111b]/35 p-6 backdrop-blur-sm md:border-0 md:bg-transparent md:p-0 md:backdrop-blur-none">
          <p className="eyebrow mb-4">01 · Build</p>
          <h2 className="scene-title">
            I build digital
            <br />
            experiences.
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-white/55 md:text-base">
            LLM applications, retrieval systems, and interfaces that make
            complex technology feel immediate.
          </p>
        </div>
      </motion.div>

      <motion.div
        style={{ opacity: bridgeOpacity, y: bridgeY }}
        className="absolute inset-0 flex items-center justify-end px-5 text-right sm:px-10 md:px-16 lg:px-24"
      >
        <div className="max-w-xl rounded-3xl border border-white/10 bg-[#07111b]/35 p-6 backdrop-blur-sm md:border-0 md:bg-transparent md:p-0 md:backdrop-blur-none">
          <p className="eyebrow mb-4 justify-end">02 · Connect</p>
          <h2 className="scene-title ai-scene-title">
            Turning intelligent
            <br />
            models into real-world
            <br />
            systems.
          </h2>
          <p className="ml-auto mt-5 max-w-md text-sm leading-relaxed text-white/55 md:text-base">
            From model architecture to the final interaction, every layer is
            considered as part of one coherent experience.
          </p>
        </div>
      </motion.div>

      <motion.div
        style={{ opacity: indicatorOpacity }}
        className="absolute bottom-7 right-5 flex items-center gap-3 md:bottom-10 md:right-10"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/45">
          Scroll to explore
        </span>
        <ArrowDown className="h-3.5 w-3.5 text-orange-300" />
      </motion.div>

      <div className="absolute bottom-0 left-0 h-px w-full bg-white/10">
        <motion.div
          style={{ scaleX: progressScale, transformOrigin: "left" }}
          className="h-full w-full bg-gradient-to-r from-cyan-300 via-white to-orange-400"
        />
      </div>
    </div>
  );
}
