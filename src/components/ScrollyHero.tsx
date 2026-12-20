"use client";

import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { MotionValue, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

const FRAME_COUNT = 76;
const frameUrl = (index: number) => `/scroll-frames/frame_${String(index).padStart(3, "0")}.webp`;

function drawCover(context: CanvasRenderingContext2D, image: HTMLImageElement, width: number, height: number) {
  const ratio = Math.max(width / image.naturalWidth, height / image.naturalHeight);
  const drawWidth = image.naturalWidth * ratio;
  const drawHeight = image.naturalHeight * ratio;
  context.clearRect(0, 0, width, height);
  context.drawImage(image, (width - drawWidth) / 2, (height - drawHeight) / 2, drawWidth, drawHeight);
}

export default function ScrollyHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const renderRequestRef = useRef<number | null>(null);
  const imageRefs = useRef<(HTMLImageElement | undefined)[]>(Array(FRAME_COUNT));
  const loadingRefs = useRef<boolean[]>(Array(FRAME_COUNT).fill(false));
  const frameIndexRef = useRef(0);
  const [canvasReady, setCanvasReady] = useState(false);
  const [activeStory, setActiveStory] = useState(0);
  const [introFinished, setIntroFinished] = useState(false);
  const [introPlaying, setIntroPlaying] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });

  const renderFrame = useCallback((requestedIndex: number) => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: false });
    if (!canvas || !context) return;
    let image = imageRefs.current[requestedIndex];
    if (!image) {
      for (let distance = 1; distance < FRAME_COUNT && !image; distance += 1) {
        image = imageRefs.current[requestedIndex - distance] ?? imageRefs.current[requestedIndex + distance];
      }
    }
    if (image?.complete && image.naturalWidth) drawCover(context, image, canvas.width, canvas.height);
  }, []);

  const loadFrame = useCallback((index: number) => {
    if (index < 0 || index >= FRAME_COUNT || imageRefs.current[index] || loadingRefs.current[index]) return;
    loadingRefs.current[index] = true;
    const image = new window.Image();
    image.decoding = "async";
    image.onload = () => {
      imageRefs.current[index] = image;
      loadingRefs.current[index] = false;
      if (index === frameIndexRef.current) {
        renderFrame(index);
        if (index === 0) setCanvasReady(true);
      }
    };
    image.onerror = () => { loadingRefs.current[index] = false; };
    image.src = frameUrl(index);
  }, [renderFrame]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      videoRef.current?.pause();
      setIntroFinished(true);
    }
  }, []);

  useEffect(() => () => {
    if (renderRequestRef.current !== null) window.cancelAnimationFrame(renderRequestRef.current);
  }, []);

  const finishIntro = useCallback(() => {
    videoRef.current?.pause();
    setIntroPlaying(false);
    setIntroFinished(true);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(bounds.width * dpr);
      canvas.height = Math.round(bounds.height * dpr);
      renderFrame(frameIndexRef.current);
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    resize();

    loadFrame(0);
    let next = 1;
    let idleHandle = 0;
    let timeoutHandle = 0;
    const scheduleBatch = () => {
      const batch = () => {
        const last = Math.min(next + 7, FRAME_COUNT);
        while (next < last) loadFrame(next++);
        if (next < FRAME_COUNT) timeoutHandle = window.setTimeout(scheduleBatch, 180);
      };
      const idleWindow = window as Window & { requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number };
      if (idleWindow.requestIdleCallback) idleHandle = idleWindow.requestIdleCallback(batch, { timeout: 800 });
      else timeoutHandle = window.setTimeout(batch, 250);
    };
    timeoutHandle = window.setTimeout(scheduleBatch, 350);

    return () => {
      resizeObserver.disconnect();
      window.clearTimeout(timeoutHandle);
      const idleWindow = window as Window & { cancelIdleCallback?: (id: number) => void };
      if (idleHandle) idleWindow.cancelIdleCallback?.(idleHandle);
    };
  }, [loadFrame, renderFrame]);

  useMotionValueEvent(scrollYProgress as MotionValue<number>, "change", (progress) => {
    const story = progress < 0.34 ? 0 : progress < 0.68 ? 1 : 2;
    setActiveStory((current) => current === story ? current : story);
    const step = Math.min(3, Math.floor(progress * 4));
    setActiveStep((current) => current === step ? current : step);
    const next = Math.min(FRAME_COUNT - 1, Math.max(0, Math.round(progress * (FRAME_COUNT - 1))));
    frameIndexRef.current = next;
    loadFrame(next);
    loadFrame(next - 1);
    loadFrame(next + 1);
    if (renderRequestRef.current === null) {
      renderRequestRef.current = window.requestAnimationFrame(() => {
        renderRequestRef.current = null;
        renderFrame(frameIndexRef.current);
      });
    }
  });

  return <section ref={sectionRef} id="home" className={`scroll-hero${introFinished ? " intro-finished" : ""}${introPlaying ? " intro-playing" : ""}`} aria-label="Scroll-controlled portfolio introduction">
    <div className="scroll-hero-sticky">
      <Image className={`scroll-poster${canvasReady ? " scroll-poster-hidden" : ""}`} src={frameUrl(0)} alt="" fill priority sizes="100vw" quality={68} />
      <canvas ref={canvasRef} className={`scroll-canvas${canvasReady ? " scroll-canvas-ready" : ""}`} aria-hidden="true" />
      <video ref={videoRef} className="intro-video" src="/hero-intro.mp4" poster="/images/hero-video-poster.webp" autoPlay muted playsInline controls={false} preload="auto" aria-hidden="true" onPlay={() => setIntroPlaying(true)} onEnded={finishIntro} onError={finishIntro} />
      <div className="scroll-shade" />
      {!introFinished && <button className="intro-skip" onClick={finishIntro}>Skip intro <ArrowRight size={14}/></button>}
      <div className="scroll-hero-content section-inner">
        <div className="scroll-identity"><Image className="scroll-avatar" src="/images/ayush-dubey-profile.jpeg" alt="" width={651} height={752} priority sizes="40px"/><p className="eyebrow">AI engineering · Research · Mumbai, India</p></div>
        <h1>Ayush<br /><span>Dubey<i>.</i></span></h1>
        <p className="scroll-role">AI Engineer · Building Intelligent Systems · Research Enthusiast</p>
        <p className="scroll-intro">Final-year AI &amp; Data Science student who loves turning ideas into useful AI systems with machine learning, LLMs, retrieval and agentic workflows.</p>
        <div className="scroll-passion" aria-live="polite">{["I love building with AI.", "From an idea to a working system.", "Curiosity in. Useful intelligence out."][activeStory]}</div>
        <div className="scroll-actions"><a className="button button-primary" href="#work">Explore selected work <ArrowDown size={16}/></a><a className="button button-secondary" href="/Ayush_Dubey_Resume.pdf" download>Download resume <Download size={16}/></a></div>
        <div className="scroll-socials"><a href="https://github.com/ayush12dubeypro" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13}/></a><a href="https://www.linkedin.com/in/ayush-dubey-4360ab289" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13}/></a><a href="mailto:ayushaids@gmail.com">Email <ArrowRight size={13}/></a></div>
      </div>
      <aside className="scroll-architecture" aria-label="AI workflow: Query, Plan, Retrieve, Respond"><div className="architecture-head"><span><i/> AI SYSTEMS / 01</span><span>SCROLL TO TRACE</span></div><h2>From question to<br/>grounded response.</h2><div className="architecture-flow">{["QUERY", "PLAN", "RETRIEVE", "RESPOND"].map((label, index) => <div key={label}><span className={`architecture-node${index <= activeStep ? " architecture-node-active" : ""}`}>{String(index + 1).padStart(2, "0")}</span><small>{label}</small>{index < 3 && <i className={index < activeStep ? "flow-complete" : ""}/>}</div>)}</div><div className="architecture-foot"><span>Agent Orchestration · RAG · Evaluation · Safety</span></div></aside>
      <div className="scroll-indicator"><span>SCROLL TO EXPLORE</span><span className="scroll-indicator-line"/></div>
      <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress, transformOrigin: "left" }} />
    </div>
  </section>;
}
