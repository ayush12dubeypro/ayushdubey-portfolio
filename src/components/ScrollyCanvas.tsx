"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  MotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Overlay from "@/components/Overlay";

const FRAME_COUNT = 150;
const FRAME_PATH = (index: number) =>
  `/sequence/frame_${String(index).padStart(3, "0")}_delay-0.066s.png`;

function drawCover(
  context: CanvasRenderingContext2D,
  image: HTMLImageElement,
  width: number,
  height: number,
) {
  const imageRatio = image.naturalWidth / image.naturalHeight;
  const canvasRatio = width / height;
  const drawWidth = canvasRatio > imageRatio ? width : height * imageRatio;
  const drawHeight = canvasRatio > imageRatio ? width / imageRatio : height;

  context.clearRect(0, 0, width, height);
  context.drawImage(
    image,
    (width - drawWidth) / 2,
    (height - drawHeight) / 2,
    drawWidth,
    drawHeight,
  );
}

export default function ScrollyCanvas() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const frameRef = useRef(0);
  const rafRef = useRef<number>();
  const [loadedFrames, setLoadedFrames] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    mass: 0.18,
  });
  const frameIndex = useTransform(
    smoothProgress,
    [0, 1],
    [0, FRAME_COUNT - 1],
  );

  const renderFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    const image = framesRef.current[index];
    if (!canvas || !image?.complete || !image.naturalWidth) return;

    const context = canvas.getContext("2d", { alpha: false });
    if (!context) return;
    drawCover(context, image, canvas.width, canvas.height);
  }, []);

  useEffect(() => {
    let active = true;
    const frames = Array.from({ length: FRAME_COUNT }, (_, index) => {
      const image = new Image();
      image.decoding = "async";
      image.onload = () => {
        if (!active) return;
        setLoadedFrames((count) => count + 1);
        if (index === 0) renderFrame(0);
      };
      image.onerror = () => {
        if (active) setLoadedFrames((count) => count + 1);
      };
      image.src = FRAME_PATH(index);
      return image;
    });

    framesRef.current = frames;
    return () => {
      active = false;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [renderFrame]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      renderFrame(frameRef.current);
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    return () => observer.disconnect();
  }, [renderFrame]);

  useMotionValueEvent(frameIndex, "change", (latest) => {
    const nextFrame = Math.min(
      FRAME_COUNT - 1,
      Math.max(0, Math.round(latest)),
    );
    if (nextFrame === frameRef.current) return;

    frameRef.current = nextFrame;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => renderFrame(nextFrame));
  });

  const isReady = loadedFrames === FRAME_COUNT;
  const loadProgress = Math.round((loadedFrames / FRAME_COUNT) * 100);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative h-[500vh] bg-[#07111b]"
      aria-label="Scroll-driven introduction"
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
          aria-label="Portrait animation controlled by page scroll"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,10,18,.72)_0%,transparent_38%,transparent_65%,rgba(4,10,18,.42)_100%)] md:bg-[linear-gradient(90deg,rgba(4,10,18,.62)_0%,transparent_42%,transparent_64%,rgba(4,10,18,.32)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#07111b] to-transparent" />
        <Overlay progress={smoothProgress as MotionValue<number>} />
      </div>

      <div
        className={`fixed inset-0 z-[60] grid place-items-center bg-[#07111b] transition-[opacity,visibility] duration-700 ${
          isReady ? "invisible opacity-0" : "visible opacity-100"
        }`}
        aria-live="polite"
        aria-label={`Loading portfolio, ${loadProgress}%`}
      >
        <div className="w-[min(82vw,360px)]">
          <div className="mb-5 flex items-end justify-between">
            <p className="eyebrow">Preparing the experience</p>
            <span className="font-mono text-xs text-white/55">
              {String(loadProgress).padStart(3, "0")}%
            </span>
          </div>
          <div className="h-px overflow-hidden bg-white/10">
            <div
              className="h-full bg-gradient-to-r from-cyan-300 to-orange-400 transition-[width] duration-200"
              style={{ width: `${loadProgress}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
