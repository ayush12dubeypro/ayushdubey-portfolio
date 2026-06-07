"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [isMobile, setIsMobile] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Mouse coordinate motion values
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth springs for the outer cursor ring
  const springConfig = { damping: 30, stiffness: 200, mass: 0.6 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  // Springs for the inner cursor dot
  const innerDotX = useSpring(mouseX, { damping: 40, stiffness: 400 });
  const innerDotY = useSpring(mouseY, { damping: 40, stiffness: 400 });

  useEffect(() => {
    // Check if the device supports touch or is a mobile screen size
    const checkDevice = () => {
      const mobile = 
        window.matchMedia("(max-width: 768px)").matches ||
        ("ontouchstart" in window) ||
        (navigator.maxTouchPoints > 0);
      setIsMobile(mobile);
    };

    checkDevice();
    window.addEventListener("resize", checkDevice);

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - 16); // offset half of circle size (32px width / 2 = 16px)
      mouseY.set(e.clientY - 16);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    // Detect if hovering over clickable elements
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const isClickable =
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        window.getComputedStyle(target).cursor === "pointer";

      setIsHovered(!!isClickable);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("resize", checkDevice);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [mouseX, mouseY, isVisible]);

  // If on mobile or touch device, do not render custom cursor
  if (isMobile) return null;

  return (
    <>
      {/* Outer Spring Ring */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          opacity: isVisible ? 1 : 0,
        }}
        animate={{
          scale: isHovered ? 1.6 : 1,
          backgroundColor: isHovered ? "rgba(167, 139, 250, 0.1)" : "rgba(255, 255, 255, 0)",
          borderColor: isHovered ? "rgba(167, 139, 250, 0.5)" : "rgba(255, 255, 255, 0.3)",
        }}
        transition={{ type: "tween", ease: "backOut", duration: 0.3 }}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-white/30 pointer-events-none z-50 mix-blend-difference hidden md:block"
      />
      {/* Inner Dot */}
      <motion.div
        style={{
          x: innerDotX,
          y: innerDotY,
          opacity: isVisible ? 1 : 0,
          translateX: 14, // offset inner dot relative to 32px cursor (16px - 2px)
          translateY: 14,
        }}
        animate={{
          scale: isHovered ? 0.5 : 1,
          backgroundColor: isHovered ? "#a78bfa" : "#ffffff",
        }}
        className="fixed top-0 left-0 w-1 h-1 rounded-full pointer-events-none z-50 mix-blend-difference hidden md:block"
      />
    </>
  );
}
