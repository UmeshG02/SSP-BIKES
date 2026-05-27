import React, { useState, useRef, useEffect } from 'react';
import { RotateCw, MoveHorizontal, Play, Pause, ZoomIn, ZoomOut, Volume2, VolumeX, Shield, Gauge, Eye, Palette } from 'lucide-react';

// Color Preset Configurations per brand/bike
const colorsMap = {
  ducati: [
    { name: 'Corse Red', hex: '#D51C29', filter: 'none' },
    { name: 'Stealth Black', hex: '#1C1C1E', filter: 'brightness(0.3) contrast(1.3) saturate(0.1)' },
    { name: 'Pearl Yellow', hex: '#F4C430', filter: 'hue-rotate(50deg) saturate(1.8) brightness(1.1)' }
  ],
  kawasaki: [
    { name: 'Lime Green', hex: '#39FF14', filter: 'none' },
    { name: 'Carbon Black', hex: '#1C1C1E', filter: 'brightness(0.3) contrast(1.3) saturate(0.1)' },
    { name: 'Plasma Blue', hex: '#007FFF', filter: 'hue-rotate(120deg) saturate(1.5) brightness(0.9)' }
  ],
  yamaha: [
    { name: 'Icon Blue', hex: '#004B87', filter: 'none' },
    { name: 'Midnight Black', hex: '#1A1A1A', filter: 'brightness(0.3) contrast(1.2) saturate(0.15)' },
    { name: 'Competition White', hex: '#FFFFFF', filter: 'hue-rotate(330deg) saturate(0.8) brightness(1.2)' }
  ],
  bmw: [
    { name: 'Light White M', hex: '#F0F3F4', filter: 'none' },
    { name: 'Black Storm', hex: '#1C1C1E', filter: 'brightness(0.25) contrast(1.25) saturate(0.1)' },
    { name: 'Racing Red', hex: '#FF003C', filter: 'hue-rotate(130deg) saturate(2.0) brightness(0.8)' }
  ],
  honda: [
    { name: 'Grand Prix Red', hex: '#E60012', filter: 'none' },
    { name: 'Matte Black', hex: '#232323', filter: 'brightness(0.35) contrast(1.1) saturate(0.2)' },
    { name: 'Pearl Glare White', hex: '#F5F5F7', filter: 'hue-rotate(220deg) saturate(1.3)' }
  ],
  suzuki: [
    { name: 'Sword Silver', hex: '#B2B4B6', filter: 'none' },
    { name: 'Glass Black', hex: '#121212', filter: 'brightness(0.2) contrast(1.3) saturate(0.05)' },
    { name: 'Metallic Blue', hex: '#0A3C9A', filter: 'hue-rotate(150deg) saturate(1.4)' }
  ],
  aprilia: [
    { name: 'Ultra Dark', hex: '#1A1A1A', filter: 'none' },
    { name: 'Acid Gold', hex: '#DFFF00', filter: 'hue-rotate(60deg) saturate(1.8) brightness(1.1)' },
    { name: 'Apex Blue', hex: '#00A86B', filter: 'hue-rotate(220deg) saturate(1.5)' }
  ],
  generic: [
    { name: 'Factory Color', hex: '#FF003C', filter: 'none' },
    { name: 'Stealth Grey', hex: '#5A5A5A', filter: 'brightness(0.4) contrast(1.2) saturate(0.1)' },
    { name: 'Sonic Blue', hex: '#00F0FF', filter: 'hue-rotate(140deg) saturate(1.5)' }
  ]
};

// Custom Hotspot information per bike
const hotspotsData = {
  ducati: [
    { id: 'engine', label: 'Desmosedici Stradale V4', desc: '998cc racing engine putting out 218 HP. Built to spin up to 16,500 RPM with MotoGP-derived Desmodromic valves.', centerX: 48, centerY: 58, side: 'both', specs: { Power: '218 hp @ 15,500 RPM', Torque: '112 Nm @ 12,250 RPM', Redline: '16,500 RPM', Config: '90° V4 Desmo' } },
    { id: 'headlight', label: 'Aero Winglets & LED Headlight', desc: 'Sleek projector headlights integrated with biplane carbon fiber wings that generate 37kg downforce at 300km/h.', centerX: 76, centerY: 44, side: 'both', specs: { Type: 'Full LED + DRL', Downforce: '37 kg @ 300 km/h', Material: 'Carbon Fiber' } },
    { id: 'exhaust', label: 'Akrapovič Titanium Exhaust', desc: 'Full titanium racing system designed specifically for Ducati Corse to maximize gas flow and save 5kg in weight.', centerX: 24, centerY: 66, side: 'right', specs: { Weight: '4.8 kg (Saves 5kg)', Material: 'Titanium / Carbon', DB: '105 dB track note' } },
    { id: 'dashboard', label: 'TFT Racing Interface', desc: '5-inch color TFT console with GPS laptimer, throttle response presets, and lean-angle traction control metrics.', centerX: 65, centerY: 34, side: 'both', specs: { Display: '5" Full Color TFT', Features: 'GPS Laptimer, DTC Evo', Modes: 'Race / Sport / Street' } },
    { id: 'brakes', label: 'Brembo Stylema R Calipers', desc: 'Top-tier monobloc radial front brake calipers paired with 330mm semi-floating rotors and cornering ABS.', centerX: 75, centerY: 75, side: 'both', specs: { Rotor: 'Dual 330mm discs', Caliper: 'Brembo Stylema R 4-pot', System: 'Bosch Cornering ABS' } }
  ],
  kawasaki: [
    { id: 'engine', label: 'Supercharged Inline-Four', desc: '998cc engine with a proprietary centrifugal supercharger spinning at 130,000 RPM, producing a staggering 310 HP.', centerX: 48, centerY: 58, side: 'both', specs: { Power: '310 hp @ 14,000 RPM', Boost: '2.4 bar pressure', Impeller: 'CNC Aluminum 130k RPM', Torque: '165 Nm @ 12,500 RPM' } },
    { id: 'headlight', label: 'Aerodynamic Cowl & Wings', desc: 'Closed-course cowl design with dual-plane carbon fiber wings replacing mirrors to keep the front tire planted at 400km/h.', centerX: 76, centerY: 44, side: 'both', specs: { Material: 'Pre-preg Carbon Fiber', Function: 'Downforce Generation', Intake: 'Ram-Air Dual Duct' } },
    { id: 'exhaust', label: 'Titanium Megaphone Exhaust', desc: 'Lightweight titanium straight pipe system designed to handle high boost exhaust flow with a roaring signature whistle.', centerX: 24, centerY: 66, side: 'right', specs: { Configuration: '4-into-1 Straight Pipe', Material: 'Titanium', Sound: 'Centrifugal supercharger whistle' } },
    { id: 'dashboard', label: 'Supercharger Boost Cluster', desc: 'Hybrid analogue-LCD tachometer displaying live supercharger boost pressure, launch control active modes, and track lap telemetry.', centerX: 65, centerY: 34, side: 'both', specs: { Dial: 'Analogue Tachometer + LCD', BoostIndicator: 'Live pressure bar', Modes: 'KLCM / KTRC / KEBC' } },
    { id: 'brakes', label: 'Brembo Stylema Monoblocs', desc: 'High-spec calipers with dedicated cooling ducts to maintain braking force when stopping from extreme hypersport speeds.', centerX: 75, centerY: 75, side: 'both', specs: { Caliper: 'Brembo Stylema radial', Coolers: 'Carbon air ducts', Rotors: 'Dual 330mm Brembo Brembo' } }
  ],
  generic: [
    { id: 'engine', label: 'High-Performance DOHC Motor', desc: 'Liquid-cooled multi-valve engine tuned for surgical throttle response and peak horsepower near the redline.', centerX: 48, centerY: 58, side: 'both', specs: { Displacement: '998 cc', Cooling: 'Liquid cooled', Redline: '14,500 RPM', Fueling: 'Sequential EFI' } },
    { id: 'headlight', label: 'Signature LED Optics', desc: 'Ultra-bright projector LED headlights styled for a low drag coefficient and optimal track illumination.', centerX: 76, centerY: 44, side: 'both', specs: { Type: 'Projector LED', Brightness: '3,800 Lumens', Feature: 'Ambient Light Sensor' } },
    { id: 'exhaust', label: 'Titanium Slip-On Exhaust', desc: 'Lightweight race-spec exhaust pipe that optimizes gas backpressure and generates a raw, rich tone.', centerX: 24, centerY: 66, side: 'right', specs: { Exhaust: 'Single-sided outlet', Material: 'Titanium & Carbon fiber', Weight: '3.6 kg' } },
    { id: 'dashboard', label: 'Digital TFT Cockpit', desc: 'Full-color LCD dashboard presenting riding modes, traction parameters, and wheelie controls.', centerX: 65, centerY: 34, side: 'both', specs: { Size: '5.0-inch LCD', Features: 'Bluetooth Connectivity', Controls: 'Bar-mounted toggle switch' } },
    { id: 'brakes', label: 'Radial Floating Brakes', desc: 'Radial-mount racing calipers providing excellent feedback and absolute stopping power.', centerX: 75, centerY: 75, side: 'both', specs: { Calipers: 'Radial monobloc 4-piston', Discs: '320mm floating discs', ABS: 'Multi-stage sport ABS' } }
  ]
};

// Resolve config by bike name
const getBikeConfig = (name) => {
  const n = name?.toLowerCase() || '';
  if (n.includes('panigale') || n.includes('ducati')) return { colors: colorsMap.ducati, hotspots: hotspotsData.ducati };
  if (n.includes('h2r') || n.includes('kawasaki')) return { colors: colorsMap.kawasaki, hotspots: hotspotsData.kawasaki };
  if (n.includes('r1m') || n.includes('yamaha')) return { colors: colorsMap.yamaha, hotspots: hotspotsData.ducati }; // Fallback to similar styled
  if (n.includes('s 1000') || n.includes('bmw')) return { colors: colorsMap.bmw, hotspots: hotspotsData.ducati };
  if (n.includes('fireblade') || n.includes('honda')) return { colors: colorsMap.honda, hotspots: hotspotsData.ducati };
  if (n.includes('hayabusa') || n.includes('suzuki')) return { colors: colorsMap.suzuki, hotspots: hotspotsData.ducati };
  if (n.includes('rsv4') || n.includes('aprilia')) return { colors: colorsMap.aprilia, hotspots: hotspotsData.ducati };
  return { colors: colorsMap.generic, hotspots: hotspotsData.generic };
};

const Interactive360 = ({ bikeName, image }) => {
  const config = getBikeConfig(bikeName);
  const [rotation, setRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
  const [activeColorIndex, setActiveColorIndex] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState(null);

  // Web Audio Synth Engine State
  const [isSoundEnabled, setIsSoundEnabled] = useState(false);
  const [isRevving, setIsRevving] = useState(false);
  
  // Dashboard Telemetry Simulation
  const [telemetry, setTelemetry] = useState({
    rpm: 1200,
    speed: 0,
    gear: 'N',
    temp: 84.2,
    leanAngle: 0
  });

  const audioCtxRef = useRef(null);
  const osc1Ref = useRef(null);
  const osc2Ref = useRef(null);
  const gainRef = useRef(null);
  const filterRef = useRef(null);

  const dragStartX = useRef(0);
  const dragStartY = useRef(0);
  const startRotation = useRef(0);
  const startPanOffset = useRef({ x: 0, y: 0 });
  const containerRef = useRef(null);

  // Procedural Web Audio Synth Initialization
  const startSoundEngine = () => {
    if (audioCtxRef.current) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gainNode = ctx.createGain();
      const filterNode = ctx.createBiquadFilter();

      osc1.type = 'sawtooth';
      osc2.type = 'triangle';

      // Set base idle frequencies (throaty sports bike hum)
      osc1.frequency.setValueAtTime(55, ctx.currentTime); // A1
      osc2.frequency.setValueAtTime(27.5, ctx.currentTime); // A0

      // Muffle low frequencies slightly like exhaust silencer
      filterNode.type = 'lowpass';
      filterNode.frequency.setValueAtTime(140, ctx.currentTime);

      // Low idle gain
      gainNode.gain.setValueAtTime(0.06, ctx.currentTime);

      osc1.connect(filterNode);
      osc2.connect(filterNode);
      filterNode.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc1.start();
      osc2.start();

      osc1Ref.current = osc1;
      osc2Ref.current = osc2;
      gainRef.current = gainNode;
      filterRef.current = filterNode;
      setIsSoundEnabled(true);
    } catch (e) {
      console.error('Failed to initialize engine sound synthesizer:', e);
    }
  };

  const stopSoundEngine = () => {
    if (!audioCtxRef.current) return;
    try {
      osc1Ref.current?.stop();
      osc2Ref.current?.stop();
      audioCtxRef.current.close();
    } catch (e) {}
    audioCtxRef.current = null;
    osc1Ref.current = null;
    osc2Ref.current = null;
    gainRef.current = null;
    filterRef.current = null;
    setIsSoundEnabled(false);
  };

  const toggleSound = () => {
    if (isSoundEnabled) {
      stopSoundEngine();
    } else {
      startSoundEngine();
    }
  };

  // Rev Throttle logic
  const revThrottle = () => {
    if (!audioCtxRef.current) {
      startSoundEngine();
    }
    const ctx = audioCtxRef.current;
    if (!ctx) return;

    setIsRevving(true);
    const now = ctx.currentTime;

    // Ramp up frequencies rapidly
    osc1Ref.current?.frequency.exponentialRampToValueAtTime(220, now + 0.25);
    osc2Ref.current?.frequency.exponentialRampToValueAtTime(110, now + 0.25);
    filterRef.current?.frequency.exponentialRampToValueAtTime(450, now + 0.25);
    gainRef.current?.gain.linearRampToValueAtTime(0.32, now + 0.18);

    // Let off throttle, return to idle
    osc1Ref.current?.frequency.exponentialRampToValueAtTime(55, now + 0.95);
    osc2Ref.current?.frequency.exponentialRampToValueAtTime(27.5, now + 0.95);
    filterRef.current?.frequency.exponentialRampToValueAtTime(140, now + 0.95);
    gainRef.current?.gain.linearRampToValueAtTime(0.06, now + 0.95);

    setTimeout(() => {
      setIsRevving(false);
    }, 950);
  };

  // Telemetry updates simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetry(prev => {
        let targetRpm = 1180 + Math.random() * 50;
        let targetSpeed = 0;
        let targetGear = 'N';
        let targetTemp = prev.temp;

        if (isRevving) {
          targetRpm = 12400 + Math.random() * 500;
          targetSpeed = 185 + Math.random() * 30;
          targetGear = '4';
          targetTemp = Math.min(prev.temp + 0.15, 102.5);
        } else {
          targetTemp = Math.max(prev.temp - 0.05, 84.2);
        }

        const lean = Math.sin((rotation * Math.PI) / 180) * 12.5;

        return {
          rpm: Math.round(targetRpm),
          speed: Math.round(targetSpeed),
          gear: targetGear,
          temp: parseFloat(targetTemp.toFixed(1)),
          leanAngle: parseFloat(lean.toFixed(1))
        };
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isRevving, rotation]);

  // Clean up sound on unmount
  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        try {
          osc1Ref.current?.stop();
          osc2Ref.current?.stop();
          audioCtxRef.current.close();
        } catch(e) {}
      }
    };
  }, []);

  // Auto-rotation effect
  useEffect(() => {
    let animationFrameId;
    if (isPlaying && !isDragging && zoom === 1) {
      const animate = () => {
        setRotation((prev) => (prev + 0.5) % 360);
        animationFrameId = requestAnimationFrame(animate);
      };
      animationFrameId = requestAnimationFrame(animate);
    }
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPlaying, isDragging, zoom]);

  // Mouse & Touch Drag rotation logic
  const handleMouseDown = (e) => {
    setIsDragging(true);
    isPlaying && setIsPlaying(false);
    dragStartX.current = e.clientX;
    dragStartY.current = e.clientY;
    startRotation.current = rotation;
    startPanOffset.current = panOffset;
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;

    if (zoom > 1) {
      // Pan
      const deltaX = e.clientX - dragStartX.current;
      const deltaY = e.clientY - dragStartY.current;
      setPanOffset({
        x: startPanOffset.current.x + deltaX,
        y: startPanOffset.current.y + deltaY
      });
    } else {
      // Spin
      const deltaX = e.clientX - dragStartX.current;
      const sensitivity = 0.55;
      const newRotation = (startRotation.current - deltaX * sensitivity) % 360;
      setRotation(newRotation < 0 ? newRotation + 360 : newRotation);
    }
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    setIsDragging(true);
    isPlaying && setIsPlaying(false);
    dragStartX.current = e.touches[0].clientX;
    dragStartY.current = e.touches[0].clientY;
    startRotation.current = rotation;
    startPanOffset.current = panOffset;
  };

  const handleTouchMove = (e) => {
    if (!isDragging || e.touches.length !== 1) return;

    if (zoom > 1) {
      const deltaX = e.touches[0].clientX - dragStartX.current;
      const deltaY = e.touches[0].clientY - dragStartY.current;
      setPanOffset({
        x: startPanOffset.current.x + deltaX,
        y: startPanOffset.current.y + deltaY
      });
    } else {
      const deltaX = e.touches[0].clientX - dragStartX.current;
      const sensitivity = 0.55;
      const newRotation = (startRotation.current - deltaX * sensitivity) % 360;
      setRotation(newRotation < 0 ? newRotation + 360 : newRotation);
    }
  };

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.25, 2.5));
  const handleZoomOut = () => {
    setZoom((prev) => {
      const next = Math.max(prev - 0.25, 1);
      if (next === 1) setPanOffset({ x: 0, y: 0 });
      return next;
    });
  };
  const handleResetZoom = () => {
    setZoom(1);
    setPanOffset({ x: 0, y: 0 });
  };

  // Convert rotation to radians
  const rad = (rotation * Math.PI) / 180;

  // Horizontal compression to simulate 3D cylinder rotation
  const scaleXMultiplier = Math.cos(rad);
  const shadowSkew = Math.sin(rad) * 12;
  const shadowOpacity = 0.4 + Math.cos(rad) * 0.25;

  // Active color visual filter
  const activeColorFilter = config.colors[activeColorIndex]?.filter || 'none';

  return (
    <div className="relative w-full aspect-video bg-velocity-dark border border-white/5 shadow-glass rounded-sm overflow-hidden flex flex-col justify-between select-none">
      
      {/* Component Styles for Shake, Exhaust Pulsing, and Ticks */}
      <style>{`
        @keyframes shake {
          0% { transform: translate(1px, 1px) rotate(0deg); }
          10% { transform: translate(-1px, -2px) rotate(-0.5deg); }
          20% { transform: translate(-2px, 0px) rotate(0.5deg); }
          30% { transform: translate(0px, 1px) rotate(0deg); }
          40% { transform: translate(1px, -1px) rotate(0.5deg); }
          50% { transform: translate(-1px, 1px) rotate(-0.5deg); }
          60% { transform: translate(-2px, 0px) rotate(0deg); }
          70% { transform: translate(1px, 1px) rotate(-0.5deg); }
          80% { transform: translate(-1px, -1px) rotate(0.5deg); }
          90% { transform: translate(1px, 1px) rotate(0deg); }
          100% { transform: translate(1px, -1px) rotate(-0.5deg); }
        }
        .engine-vibrating {
          animation: shake 0.08s infinite;
        }
        @keyframes exhaust-pulse {
          0%, 100% { transform: scale(1) translate(0px, 0px); opacity: 0.6; filter: blur(2px); }
          50% { transform: scale(1.3) translate(-3px, 1px); opacity: 0.95; filter: blur(1px); }
        }
        .exhaust-flaming {
          animation: exhaust-pulse 0.06s infinite;
        }
      `}</style>

      {/* Dynamic Ambient Background Lights */}
      <div 
        className="absolute inset-0 transition-all duration-75 pointer-events-none"
        style={{
          background: `radial-gradient(circle at ${50 + Math.sin(rad) * 20}% 35%, rgba(255, 0, 60, 0.12) 0%, transparent 65%)`
        }}
      ></div>

      {/* Grid Pattern Floor (Simulated Perspective) */}
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-velocity-black pointer-events-none overflow-hidden">
        <div 
          className="w-full h-[300px] origin-top border-t border-white/5"
          style={{
            transform: 'perspective(400px) rotateX(75deg)',
            backgroundImage: `
              linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
            `,
            backgroundSize: '36px 36px',
            backgroundPosition: 'center',
            transformOrigin: '50% 0'
          }}
        ></div>
        <div className="absolute top-0 inset-x-0 h-1 blur-xs bg-gradient-to-r from-transparent via-velocity-red/35 to-transparent"></div>
      </div>

      {/* SHOWROOM HUD TELEMETRY PANEL */}
      <div className="p-4 grid grid-cols-3 items-start z-20 pointer-events-none select-none">
        
        {/* Left Side: Brand Indicator & Audio State */}
        <div className="flex flex-col gap-1.5 items-start">
          <span className="text-[10px] text-velocity-red font-heading font-black tracking-widest uppercase">Showroom 3D Sim</span>
          <h4 className="font-heading text-xs font-bold text-white uppercase">{bikeName}</h4>
          
          {/* Audio Engine Enable Control (Interactive) */}
          <button
            onClick={toggleSound}
            className="pointer-events-auto flex items-center gap-1.5 bg-black/45 hover:bg-black/60 border border-white/10 py-1 px-2.5 rounded-sm transition-all text-gray-300 hover:text-white"
            title="Toggle Engine Acoustics"
          >
            {isSoundEnabled ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-velocity-red animate-pulse" />
                <span className="text-[9px] font-heading font-black">ACOUSTICS ON</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5 text-gray-500" />
                <span className="text-[9px] font-heading font-black">SOUND OFF</span>
              </>
            )}
          </button>
        </div>

        {/* Center: Tachometer / Live Telemetry HUD */}
        <div className="flex flex-col items-center justify-center">
          <div className="bg-black/50 border border-white/5 py-1.5 px-3.5 rounded-sm flex items-center gap-4">
            
            {/* RPM Dial */}
            <div className="flex flex-col items-center">
              <span className="text-[7px] text-gray-500 font-heading font-black uppercase tracking-wider">Engine RPM</span>
              <div className="flex items-baseline gap-0.5">
                <span className={`font-heading text-xs font-black transition-colors ${isRevving ? 'text-velocity-red font-bold' : 'text-white'}`}>
                  {telemetry.rpm.toLocaleString()}
                </span>
                <span className="text-[7px] text-gray-500">RPM</span>
              </div>
            </div>

            {/* Simulated Speedometer */}
            <div className="w-[1px] h-6 bg-white/10"></div>
            <div className="flex flex-col items-center">
              <span className="text-[7px] text-gray-500 font-heading font-black uppercase tracking-wider">Test Run Speed</span>
              <div className="flex items-baseline gap-0.5">
                <span className="font-heading text-xs font-black text-white">
                  {telemetry.speed}
                </span>
                <span className="text-[7px] text-gray-500">KM/H</span>
              </div>
            </div>

            {/* Gear Indicator */}
            <div className="w-[1px] h-6 bg-white/10"></div>
            <div className="flex flex-col items-center">
              <span className="text-[7px] text-gray-500 font-heading font-black uppercase tracking-wider">Gear</span>
              <span className={`font-heading text-xs font-black ${telemetry.gear === 'N' ? 'text-green-400' : 'text-velocity-red font-bold'}`}>
                {telemetry.gear}
              </span>
            </div>
            
            {/* Lean Indicator */}
            <div className="w-[1px] h-6 bg-white/10"></div>
            <div className="flex flex-col items-center">
              <span className="text-[7px] text-gray-500 font-heading font-black uppercase tracking-wider">Lean</span>
              <span className="font-heading text-xs font-black text-white">
                {telemetry.leanAngle}°
              </span>
            </div>

          </div>

          {/* RPM LED Bar */}
          <div className="w-48 h-1 bg-black/60 border border-white/5 rounded-full mt-1.5 overflow-hidden flex gap-0.5 p-0.5">
            {Array.from({ length: 15 }).map((_, i) => {
              const active = telemetry.rpm > (1200 + i * 800);
              let color = 'bg-green-500';
              if (i >= 8) color = 'bg-yellow-500';
              if (i >= 12) color = 'bg-red-500';
              return (
                <div 
                  key={i} 
                  className={`flex-grow h-full rounded-xs transition-colors duration-75 ${
                    active ? color : 'bg-white/5'
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Right Side: Pan Alerts & Active Angle Indicators */}
        <div className="flex flex-col items-end gap-1.5">
          {zoom > 1 && (
            <span className="text-[8px] bg-velocity-red/15 border border-velocity-red/30 px-2 py-0.5 text-velocity-red font-black rounded-sm animate-pulse tracking-widest">
              🔍 DETAIL INSPECTOR ACTIVE
            </span>
          )}
          <div className="flex items-center gap-1.5 bg-black/45 border border-white/5 py-1 px-2.5 rounded-sm">
            <RotateCw className="w-3 h-3 text-velocity-red animate-spin-slow" />
            <span className="text-[9px] font-heading font-bold text-gray-300">
              {Math.round(rotation)}° COMPASS
            </span>
          </div>
        </div>

      </div>

      {/* CORE DISPLAY ZONE: ROTATION & PARALLAX HOTSPOTS */}
      <div
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleMouseUpOrLeave}
        className={`flex-grow flex items-center justify-center relative select-none z-10 overflow-hidden ${
          zoom > 1 ? 'cursor-move' : 'cursor-grab active:cursor-grabbing'
        }`}
      >
        {/* Dynamic Studio Under-Bike Shadow */}
        {zoom === 1 && (
          <div 
            className="absolute bottom-6 w-[55%] h-5 bg-black rounded-full blur-md opacity-75 transition-transform duration-75"
            style={{
              transform: `skewX(${shadowSkew}deg) scaleX(${1.02 - Math.abs(Math.sin(rad)) * 0.05})`,
              opacity: shadowOpacity
            }}
          ></div>
        )}

        {/* Outer container for exhaust flame placement */}
        <div 
          className={`relative w-[75%] md:w-[65%] flex items-center justify-center transition-transform duration-75 ${
            isRevving ? 'engine-vibrating' : ''
          }`}
          style={{
            transform: `perspective(800px) translate(${panOffset.x}px, ${panOffset.y}px) scale(${zoom})`
          }}
        >
          {/* Main Motorcycle Image (Perspective Skew & scaleX Mirroring Flip) */}
          <img
            src={image}
            alt={bikeName}
            draggable="false"
            className="w-full object-contain select-none transition-all duration-75 pointer-events-none"
            style={{
              transform: `scaleX(${scaleXMultiplier})`,
              filter: `drop-shadow(0 20px 25px rgba(0, 0, 0, 0.65)) ${activeColorFilter}`
            }}
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600&auto=format&fit=crop';
            }}
          />

          {/* Exhaust Flame Overlay (Visible when revving at high RPMs) */}
          {isRevving && (
            <div 
              className="absolute left-[8%] bottom-[20%] w-10 h-6 exhaust-flaming pointer-events-none z-20 flex items-center justify-start origin-right"
              style={{
                // Flip exhaust flame along with the bike rotation orientation
                transform: `scaleX(${scaleXMultiplier > 0 ? 1 : -1})`,
                left: scaleXMultiplier > 0 ? '6%' : 'auto',
                right: scaleXMultiplier > 0 ? 'auto' : '6%'
              }}
            >
              {/* Blue/Red plasma flame */}
              <div className="w-8 h-3 bg-gradient-to-r from-cyan-400 via-velocity-red to-transparent rounded-full opacity-90 blur-xs"></div>
            </div>
          )}

          {/* Interactive Parallax Hotspot Markers */}
          {zoom === 1 && config.hotspots.map((hotspot) => {
            // Apply parallax sweep math based on horizontal offset from center (50%)
            const dx = hotspot.centerX - 50;
            const posX = 50 + dx * scaleXMultiplier;
            const posY = hotspot.centerY;

            // Determine visibility/opacity based on rotation orientation
            let opacity = 1;
            if (hotspot.side === 'right') {
              opacity = Math.max(0, scaleXMultiplier); // hide on left flip
            } else if (hotspot.side === 'left') {
              opacity = Math.max(0, -scaleXMultiplier); // hide on right profile
            } else {
              // Symmetrical elements fade slightly at edge transition
              opacity = Math.max(0.1, Math.abs(scaleXMultiplier));
            }

            // Click Handler
            const isSelected = activeHotspot?.id === hotspot.id;

            return (
              <button
                key={hotspot.id}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveHotspot(hotspot);
                }}
                className="absolute w-5 h-5 rounded-full border border-white/50 bg-black/60 flex items-center justify-center z-30 transition-all duration-75 hover:scale-125 focus:outline-none select-none hover:border-velocity-red"
                style={{
                  left: `${posX}%`,
                  top: `${posY}%`,
                  opacity: opacity,
                  pointerEvents: opacity < 0.25 ? 'none' : 'auto',
                  transform: 'translate(-50%, -50%)',
                  boxShadow: isSelected ? '0 0 10px #ff003c' : '0 0 4px rgba(255, 255, 255, 0.4)'
                }}
              >
                {/* Pulsing inner dot */}
                <div className={`w-2 h-2 rounded-full transition-all ${
                  isSelected ? 'bg-velocity-red animate-ping' : 'bg-white'
                }`}></div>
              </button>
            );
          })}
        </div>

        {/* Drag Instruction Banner */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 hover:opacity-100 transition-opacity duration-300">
          <div className="bg-black/70 border border-white/10 px-3.5 py-2 rounded-sm flex items-center gap-2 text-xs font-semibold">
            <MoveHorizontal className="w-4 h-4 text-velocity-red" /> 
            {zoom > 1 ? 'Drag image to Inspect Details' : 'Drag bike to Orbit Showroom'}
          </div>
        </div>
      </div>

      {/* COMPONENT SPECIFICATIONS PANEL (DRAWER / OVERLAY) */}
      {activeHotspot && (
        <div className="absolute left-4 top-16 w-72 bg-black/85 border border-white/10 backdrop-blur-md rounded-sm p-4 z-40 text-left select-none animate-fade-in-down">
          <div className="flex justify-between items-start mb-2.5">
            <span className="text-[8px] bg-velocity-red/10 border border-velocity-red/20 px-2 py-0.5 text-velocity-red font-heading font-black tracking-widest uppercase">
              COMPONENT SPEC
            </span>
            <button 
              onClick={() => setActiveHotspot(null)}
              className="text-gray-400 hover:text-white text-[10px] font-heading font-black uppercase"
            >
              CLOSE [X]
            </button>
          </div>
          
          <h5 className="font-heading font-black text-sm text-white uppercase mb-1">
            {activeHotspot.label}
          </h5>
          <p className="text-gray-400 text-xs leading-relaxed mb-3">
            {activeHotspot.desc}
          </p>

          {/* Specs List */}
          <div className="space-y-1.5 border-t border-white/5 pt-2.5">
            {Object.entries(activeHotspot.specs).map(([key, val]) => (
              <div key={key} className="flex justify-between text-[10px]">
                <span className="text-gray-500 font-heading font-bold uppercase">{key}</span>
                <span className="text-white font-semibold">{val}</span>
              </div>
            ))}
          </div>

          {/* Engine Sound Trigger inside Engine Hotspot Panel */}
          {activeHotspot.id === 'engine' && (
            <div className="mt-3.5 border-t border-white/5 pt-3 flex flex-col gap-2">
              <span className="text-[8px] text-gray-500 font-heading font-black uppercase tracking-wider">Acoustic Dyno Test</span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  revThrottle();
                }}
                className="w-full bg-velocity-red hover:bg-velocity-redHover text-white py-1.5 px-3 rounded-sm font-heading font-bold uppercase tracking-wider text-[9px] transition-all flex items-center justify-center gap-1.5 shadow-neon active:scale-95"
              >
                <Gauge className={`w-3.5 h-3.5 ${isRevving ? 'animate-spin' : ''}`} />
                {isRevving ? 'REVVING CYLINDERS...' : 'THROTTLE REV'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* LOWER NAVIGATION & SETTINGS BAR (COLOR SWATCHES & COMPASS) */}
      <div className="p-4 flex flex-col md:flex-row items-center gap-4 justify-between z-20 bg-black/40 border-t border-white/5 backdrop-blur-xs select-none">
        
        {/* Play/Pause Orbit Controls */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            disabled={zoom > 1}
            className={`btn-secondary py-1 px-3 flex items-center gap-1.5 text-[9px] ${
              zoom > 1 ? 'opacity-20 cursor-not-allowed' : ''
            }`}
          >
            {isPlaying && zoom === 1 ? (
              <>
                <Pause className="w-3 h-3 text-velocity-red" /> PAUSE ORBIT
              </>
            ) : (
              <>
                <Play className="w-3 h-3 text-green-400" /> AUTO ORBIT
              </>
            )}
          </button>
          
          {/* Manual step buttons */}
          <button
            onClick={() => { setRotation(prev => (prev - 15 + 360) % 360); isPlaying && setIsPlaying(false); }}
            disabled={zoom > 1}
            className="w-7 h-7 bg-white/5 hover:bg-white/10 border border-white/10 rounded-sm flex items-center justify-center text-[10px] text-gray-300 hover:text-white"
            title="Rotate Left"
          >
            ◀
          </button>
          <button
            onClick={() => { setRotation(prev => (prev + 15) % 360); isPlaying && setIsPlaying(false); }}
            disabled={zoom > 1}
            className="w-7 h-7 bg-white/5 hover:bg-white/10 border border-white/10 rounded-sm flex items-center justify-center text-[10px] text-gray-300 hover:text-white"
            title="Rotate Right"
          >
            ▶
          </button>
        </div>

        {/* TURNTABLE DIAL (SLIDING COMPASS TAPE) */}
        <div 
          className="relative w-52 md:w-80 h-10 bg-black/50 border border-white/5 rounded-sm flex items-center justify-center overflow-hidden cursor-ew-resize group"
          onMouseDown={(e) => {
            setIsDragging(true);
            dragStartX.current = e.clientX;
            startRotation.current = rotation;
          }}
          onTouchStart={(e) => {
            if (e.touches.length !== 1) return;
            setIsDragging(true);
            dragStartX.current = e.touches[0].clientX;
            startRotation.current = rotation;
          }}
        >
          {/* Center Indicator */}
          <div className="absolute top-0 bottom-0 w-[1.5px] bg-velocity-red z-20 shadow-neon"></div>
          <div className="absolute top-0.5 text-[6.5px] text-velocity-red font-heading font-black tracking-widest z-20">TURNTABLE</div>

          <div 
            className="flex items-end h-full pb-1 transition-transform duration-75 ease-out pointer-events-none"
            style={{
              transform: `translateX(calc(50% - ${rotation * 1.5}px))`,
              width: '540px' // 360 * 1.5
            }}
          >
            {Array.from({ length: 37 }).map((_, idx) => {
              const deg = (idx * 10) % 360;
              const isMajor = deg % 30 === 0;
              return (
                <div 
                  key={idx} 
                  className="flex flex-col items-center justify-end shrink-0" 
                  style={{ width: '15px' }} // each 10 degrees is 15px wide
                >
                  {isMajor && (
                    <span className="text-[7px] font-heading font-black text-gray-400 mb-0.5 select-none">
                      {deg}°
                    </span>
                  )}
                  <div className={`w-0.5 bg-white/15 ${isMajor ? 'h-2 bg-white/35' : 'h-1'}`}></div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Color presets customize swatches */}
        <div className="flex items-center gap-2 bg-black/45 border border-white/5 py-1 px-2.5 rounded-sm">
          <Palette className="w-3.5 h-3.5 text-velocity-red" />
          <span className="text-[8px] font-heading font-black text-gray-500 uppercase mr-1">Paint:</span>
          <div className="flex gap-1.5">
            {config.colors.map((col, idx) => (
              <button
                key={col.name}
                onClick={() => setActiveColorIndex(idx)}
                className={`w-4 h-4 rounded-full border transition-all ${
                  activeColorIndex === idx 
                    ? 'border-white scale-110 shadow-neon' 
                    : 'border-white/10 hover:border-white/40'
                }`}
                style={{ backgroundColor: col.hex }}
                title={col.name}
              />
            ))}
          </div>
        </div>

        {/* Zoom scale controls */}
        <div className="flex items-center gap-2 bg-black/45 border border-white/5 py-1 px-2.5 rounded-sm">
          <button
            onClick={handleZoomOut}
            disabled={zoom === 1}
            className="p-0.5 text-gray-400 hover:text-velocity-red disabled:opacity-20 disabled:hover:text-gray-400 transition-colors"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <span className="text-[8.5px] font-heading font-black text-white w-9 text-center">
            {zoom.toFixed(2)}X
          </span>
          <button
            onClick={handleZoomIn}
            disabled={zoom === 2.5}
            className="p-0.5 text-gray-400 hover:text-velocity-red disabled:opacity-20 disabled:hover:text-gray-400 transition-colors"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          {zoom > 1 && (
            <button
              onClick={handleResetZoom}
              className="text-[8.5px] text-velocity-red hover:underline font-heading font-black uppercase ml-1"
            >
              Reset
            </button>
          )}
        </div>

      </div>
      
    </div>
  );
};

export default Interactive360;

