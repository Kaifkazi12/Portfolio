"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import Overlay from "./Overlay";

const FRAME_COUNT = 120;

export default function ScrollyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

  // Preload images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      const paddedIndex = String(i).padStart(3, "0");
      img.src = `/sequence/frame_${paddedIndex}_delay-0.066s.png`;

      img.onload = () => {
        // Draw the first frame immediately when it's loaded to avoid a blank canvas before scrolling
        if (i === 0 && canvasRef.current) {
            drawFrame(0, [img]); 
        }
      };
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  const drawFrame = (index: number, overrideImages: HTMLImageElement[] = images) => {
    if (!canvasRef.current || overrideImages.length === 0) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Fast scrolling might hit an index that isn't cleanly available, handle boundaries
    const safeIndex = Math.max(0, Math.min(index, overrideImages.length - 1));
    const img = overrideImages[safeIndex];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    // object-fit: cover logic
    const canvasRatio = canvas.width / canvas.height;
    const imgRatio = img.width / img.height;

    let drawWidth, drawHeight, x, y;

    if (canvasRatio > imgRatio) {
      drawWidth = canvas.width;
      drawHeight = canvas.width / imgRatio;
      x = 0;
      y = (canvas.height - drawHeight) / 2;
    } else {
      drawWidth = canvas.height * imgRatio;
      drawHeight = canvas.height;
      x = (canvas.width - drawWidth) / 2;
      y = 0;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Use good image smoothing for quality
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, x, y, drawWidth, drawHeight);
  };

  // Resize canvas
  useEffect(() => {
    const handleResize = () => {
      if (!canvasRef.current) return;
      // Set actual resolution equal to the pixel size of the window
      canvasRef.current.width = window.innerWidth;
      canvasRef.current.height = window.innerHeight;
      
      // Redraw current frame
      drawFrame(Math.round(frameIndex.get()));
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [images, frameIndex]);

  useMotionValueEvent(frameIndex, "change", (latest) => {
    if (images.length > 0) {
      // Use requestAnimationFrame for smoother performance during rapid scroll events
      requestAnimationFrame(() => drawFrame(Math.round(latest)));
    }
  });

  return (
    <div ref={containerRef} className="relative h-[500vh] w-full bg-[#121212]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
        />
        <div className="absolute inset-0 bg-black/30 pointer-events-none" /> {/* Subtle darkening overlay for text contrast */}
        <Overlay progress={scrollYProgress} />
      </div>
    </div>
  );
}
