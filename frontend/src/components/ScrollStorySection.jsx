import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, Flame, ShieldAlert, Cpu } from 'lucide-react';

const TOTAL_FRAMES = 182;

const narrative = [
  {
    startFrame: 10,
    endFrame: 45,
    title: "SSP SUPER BIKES REVEALED",
    subtitle: "THE NEXT EVOLUTION",
    desc: "Experience the peak of carbon-composite engineering and active downforce aerodynamics."
  },
  {
    startFrame: 55,
    endFrame: 90,
    title: "BORN FOR TRACK DOMINATION",
    subtitle: "SUPERCHARGED POWER",
    desc: "Designed to pierce wind drag and deliver instant power with surgical cornering precision."
  },
  {
    startFrame: 100,
    endFrame: 135,
    title: "THE SOUND OF PURE SPEED",
    subtitle: "PROCEDURAL RACING HUD",
    desc: "Track critical telemetry, tire temperatures, lean angle metrics, and exhaust combustion."
  },
  {
    startFrame: 145,
    endFrame: 175,
    title: "UNLEASH THE MACHINE",
    subtitle: "ENTER THE SHOWROOM",
    desc: "Scroll down to explore our elite high-performance lineup and compare specifications."
  }
];

const ScrollStorySection = () => {
  const [loading, setLoading] = useState(true);
  const [loadedCount, setLoadedCount] = useState(0);
  const [activeCardIndex, setActiveCardIndex] = useState(-1);

  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  
  // Refs to store frames and animations to avoid React re-renders
  const imagesRef = useRef([]);
  const targetProgress = useRef(0);
  const currentProgress = useRef(0);
  const currentFrameRef = useRef(1);

  // Preload frames
  useEffect(() => {
    let active = true;
    let loaded = 0;

    const preloadImages = async () => {
      const promises = Array.from({ length: TOTAL_FRAMES }).map((_, idx) => {
        return new Promise((resolve) => {
          const img = new Image();
          const frameNum = String(idx + 1).padStart(4, '0');
          img.src = `/frames/frame_${frameNum}.webp`;
          
          img.onload = () => {
            if (active) {
              loaded += 1;
              setLoadedCount(loaded);
              imagesRef.current[idx + 1] = img;
            }
            resolve();
          };
          img.onerror = () => {
            // Log fallback or handle error silently
            resolve();
          };
        });
      });

      await Promise.all(promises);
      if (active) {
        setLoading(false);
      }
    };

    preloadImages();

    return () => {
      active = false;
    };
  }, []);

  // Handle Resize
  const handleResize = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    // Set display size
    canvas.width = window.innerWidth * window.devicePixelRatio;
    canvas.height = window.innerHeight * window.devicePixelRatio;
    
    // Redraw current frame
    drawFrame(currentFrameRef.current);
  };

  // Draw Frame to Canvas with Object-Fit: Cover sizing math
  const drawFrame = (frameIndex) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const img = imagesRef.current[frameIndex];
    
    if (!img) return;

    // Clear
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Calculate Cover aspect ratio
    const imgWidth = img.width;
    const imgHeight = img.height;
    const imgRatio = imgWidth / imgHeight;
    const canvasRatio = canvas.width / canvas.height;

    let drawWidth, drawHeight, drawX, drawY;

    if (canvasRatio > imgRatio) {
      drawWidth = canvas.width;
      drawHeight = canvas.width / imgRatio;
      drawX = 0;
      drawY = (canvas.height - drawHeight) / 2;
    } else {
      drawWidth = canvas.height * imgRatio;
      drawHeight = canvas.height;
      drawX = (canvas.width - drawWidth) / 2;
      drawY = 0;
    }

    ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
  };

  // Scroll Handler (passive for performance)
  const handleScroll = () => {
    const section = sectionRef.current;
    if (!section) return;

    const rect = section.getBoundingClientRect();
    const totalScrollHeight = rect.height - window.innerHeight;
    const progress = -rect.top / totalScrollHeight;

    // Clamp progress 0 to 1
    targetProgress.current = Math.max(0, Math.min(1, progress));
  };

  // Animation Loop (requestAnimationFrame)
  useEffect(() => {
    if (loading) return;

    // Set initial size
    handleResize();

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll, { passive: true });

    let animId;
    const updateLoop = () => {
      // Linear Interpolation (lerp) for smooth fluid frame transitions
      const diff = targetProgress.current - currentProgress.current;
      currentProgress.current += diff * 0.07; // Smooth inertia factor

      // Avoid tiny calculations near target
      if (Math.abs(diff) < 0.0001) {
        currentProgress.current = targetProgress.current;
      }

      // Map progress to frame index [1, TOTAL_FRAMES]
      const frame = Math.min(
        TOTAL_FRAMES,
        Math.max(1, Math.round(currentProgress.current * (TOTAL_FRAMES - 1) + 1))
      );

      // Redraw if index changed
      if (frame !== currentFrameRef.current) {
        currentFrameRef.current = frame;
        drawFrame(frame);

        // Update active overlay card index (triggers only on border crossings)
        const activeIdx = narrative.findIndex(
          n => frame >= n.startFrame && frame <= n.endFrame
        );
        setActiveCardIndex(activeIdx);
      }

      animId = requestAnimationFrame(updateLoop);
    };

    animId = requestAnimationFrame(updateLoop);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [loading]);

  const loadPercent = Math.min(100, Math.round((loadedCount / TOTAL_FRAMES) * 100));

  return (
    <div 
      ref={sectionRef} 
      className="relative bg-velocity-black w-full"
      style={{ height: '500vh' }} // scroll duration/height wrapper
    >
      
      {/* Sticky Fullscreen Wrapper */}
      <div className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center">
        
        {/* Loading HUD Overlay */}
        <AnimatePresence>
          {loading && (
            <motion.div 
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="absolute inset-0 bg-velocity-black z-50 flex flex-col items-center justify-center select-none"
            >
              <div className="relative w-20 h-20 mb-4">
                {/* Circular neon progress bar */}
                <div className="absolute inset-0 rounded-full border-4 border-velocity-red/10"></div>
                <div 
                  className="absolute inset-0 rounded-full border-4 border-t-velocity-red animate-spin"
                  style={{ animationDuration: '1.5s' }}
                ></div>
              </div>
              <span className="text-[10px] tracking-[0.2em] font-heading font-black text-velocity-red animate-pulse uppercase">
                TUNING TELEMETRY SYSTEMS
              </span>
              <span className="text-white text-xs font-heading font-black mt-2">
                {loadPercent}% LOADED
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* HTML5 Video Frames Canvas */}
        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />

        {/* Cinematic Mood Gradients */}
        <div className="absolute inset-0 bg-black/35 pointer-events-none"></div>
        
        {/* Apple/BMW style high-end vignette edge shade */}
        <div className="absolute inset-0 bg-gradient-to-t from-velocity-black via-transparent to-velocity-black/75 pointer-events-none"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.85)_100%)] pointer-events-none"></div>

        {/* Dynamic Neon Red Accent Ambient Light */}
        <div className="absolute bottom-1/4 left-1/4 w-[35rem] h-[35rem] rounded-full bg-velocity-red/5 blur-[120px] pointer-events-none animate-pulse"></div>

        {/* Active Narrative Text Card Overlays */}
        <div className="absolute inset-0 z-20 flex items-center justify-center p-6 md:p-12 pointer-events-none select-none">
          <AnimatePresence mode="wait">
            {activeCardIndex !== -1 && (
              <motion.div
                key={activeCardIndex}
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -35 }}
                transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
                className="max-w-xl text-center flex flex-col items-center gap-4 bg-black/40 border border-white/5 p-8 rounded-sm backdrop-blur-md shadow-glass"
              >
                {/* HUD Icon tag */}
                <div className="inline-flex items-center gap-1.5 bg-velocity-red/10 border border-velocity-red/30 py-1 px-3.5 rounded-sm text-velocity-red shadow-neon">
                  <Cpu className="w-3.5 h-3.5" />
                  <span className="text-[9px] tracking-widest font-heading font-black uppercase">
                    {narrative[activeCardIndex].subtitle}
                  </span>
                </div>

                <h2 className="font-heading font-black text-2xl md:text-4xl text-white uppercase tracking-wider leading-none">
                  {narrative[activeCardIndex].title}
                </h2>

                <p className="text-gray-300 text-xs md:text-sm leading-relaxed font-semibold">
                  {narrative[activeCardIndex].desc}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Micro Scroll Indicators */}
        <div className="absolute bottom-8 z-30 flex flex-col items-center gap-2 select-none pointer-events-none">
          <span className="text-[9px] tracking-[0.3em] font-heading font-black text-gray-400 uppercase animate-pulse">
            SCROLL TO COMMENCE REVEAL
          </span>
          <ArrowDown className="w-4 h-4 text-velocity-red animate-bounce" />
        </div>

        {/* Telemetry Progress Bar overlay */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2 z-30 pointer-events-none">
          <span className="text-[8px] font-heading font-black text-gray-500 [writing-mode:vertical-lr] uppercase tracking-widest mb-2">
            STORY SYSTEM PROGRESSION
          </span>
          <div className="w-[2px] h-32 bg-white/10 rounded-full overflow-hidden relative">
            <div 
              className="absolute top-0 w-full bg-velocity-red shadow-neon transition-all duration-75"
              style={{ height: `${currentProgress.current * 100}%` }}
            />
          </div>
          <span className="text-[8px] font-heading font-black text-velocity-red">
            {Math.round(currentProgress.current * 100)}%
          </span>
        </div>

      </div>
    </div>
  );
};

export default ScrollStorySection;
