import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, GitCompare, ArrowLeft, Fuel, Weight, HelpCircle, ChevronRight, Gauge, ZoomIn, ZoomOut, Maximize2, Flame } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useFavorites } from '../context/FavoritesContext';
import { useCompare } from '../context/CompareContext';
import Interactive360 from '../components/Interactive360';
import BikeCard from '../components/BikeCard';

const Details = () => {
  const { id } = useParams();
  const [bike, setBike] = useState(null);
  const [similarBikes, setSimilarBikes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('specs'); // specs, 360
  
  // Lightbox Zoom & Pan State
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxZoom, setLightboxZoom] = useState(1);
  const [lightboxPan, setLightboxPan] = useState({ x: 0, y: 0 });
  const [isLightboxDragging, setIsLightboxDragging] = useState(false);
  
  const lightboxDragStart = useRef({ x: 0, y: 0 });
  const lightboxStartPan = useRef({ x: 0, y: 0 });

  const { API_URL } = useAuth();
  const { toggleFavorite, isFavorite } = useFavorites();
  const { addToCompare, removeFromCompare, isInCompare } = useCompare();

  useEffect(() => {
    const fetchBikeDetails = async () => {
      setLoading(true);
      try {
        const res = await fetch(`${API_URL}/api/bikes/${id}`);
        if (!res.ok) throw new Error('Bike not found');
        const data = await res.json();
        setBike(data);

        // Fetch similar bikes from same brand (exclude current bike)
        const similarRes = await fetch(`${API_URL}/api/bikes?brand=${data.brand}`);
        if (similarRes.ok) {
          const similarData = await similarRes.json();
          setSimilarBikes(similarData.filter((b) => b._id !== data._id).slice(0, 3));
        }
      } catch (err) {
        console.error('Failed to load bike details:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchBikeDetails();
  }, [id, API_URL]);

  // Escape key loop to close lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsLightboxOpen(false);
        resetLightboxZoom();
      }
    };
    if (isLightboxOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-velocity-black">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-full border-4 border-velocity-red/10"></div>
          <div className="absolute inset-0 rounded-full border-4 border-t-velocity-red animate-spin"></div>
        </div>
      </div>
    );
  }

  if (!bike) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-6">
        <HelpCircle className="w-16 h-16 text-velocity-red mb-4" />
        <h2 className="font-heading text-xl font-bold uppercase text-white">Specimen Missing</h2>
        <p className="text-gray-400 text-sm mt-2">This bike could not be retrieved from the server database.</p>
        <Link to="/bikes" className="btn-primary mt-6">
          Return to Showroom
        </Link>
      </div>
    );
  }

  const favorited = isFavorite(bike._id);
  const compared = isInCompare(bike._id);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(price);
  };

  // Safe image display
  const mainImage = bike.images && bike.images.length > 0 ? bike.images[0] : 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800&auto=format&fit=crop';

  // Lightbox Zoom calculations
  const handleLightboxZoomIn = () => setLightboxZoom(prev => Math.min(prev + 0.25, 3.0));
  const handleLightboxZoomOut = () => {
    setLightboxZoom(prev => {
      const next = Math.max(prev - 0.25, 1.0);
      if (next === 1.0) setLightboxPan({ x: 0, y: 0 });
      return next;
    });
  };
  const resetLightboxZoom = () => {
    setLightboxZoom(1.0);
    setLightboxPan({ x: 0, y: 0 });
  };

  // Lightbox Mouse handlers
  const handleLightboxMouseDown = (e) => {
    if (lightboxZoom === 1.0) return;
    setIsLightboxDragging(true);
    lightboxDragStart.current = { x: e.clientX, y: e.clientY };
    lightboxStartPan.current = lightboxPan;
  };

  const handleLightboxMouseMove = (e) => {
    if (!isLightboxDragging || lightboxZoom === 1.0) return;
    const dx = e.clientX - lightboxDragStart.current.x;
    const dy = e.clientY - lightboxDragStart.current.y;
    setLightboxPan({
      x: lightboxStartPan.current.x + dx,
      y: lightboxStartPan.current.y + dy
    });
  };

  const handleLightboxMouseUp = () => setIsLightboxDragging(false);

  // Lightbox Touch Handlers
  const handleLightboxTouchStart = (e) => {
    if (e.touches.length !== 1 || lightboxZoom === 1.0) return;
    setIsLightboxDragging(true);
    lightboxDragStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    lightboxStartPan.current = lightboxPan;
  };

  const handleLightboxTouchMove = (e) => {
    if (!isLightboxDragging || e.touches.length !== 1 || lightboxZoom === 1.0) return;
    const dx = e.touches[0].clientX - lightboxDragStart.current.x;
    const dy = e.touches[0].clientY - lightboxDragStart.current.y;
    setLightboxPan({
      x: lightboxStartPan.current.x + dx,
      y: lightboxStartPan.current.y + dy
    });
  };

  // Specification relative percentages for meter display (based on maximum thresholds of elite sports bikes)
  const ccPercentage = Math.min((bike.engineCC / 1500) * 100, 100);
  const hpPercentage = Math.min((bike.horsepower / 320) * 100, 100);
  const speedPercentage = Math.min((bike.topSpeed / 400) * 100, 100);
  const torquePercentage = Math.min((bike.torque / 180) * 100, 100);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative">
      
      {/* Back button */}
      <Link
        to="/bikes"
        className="inline-flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-widest text-gray-400 hover:text-velocity-red transition-colors mb-8 select-none"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Showroom
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* === LEFT COLUMN: STUDIO SHOWROOM / GALLERY === */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Tab Selector for View Mode */}
          <div className="flex bg-white/5 border border-white/10 p-0.5 rounded-sm font-heading text-[10px] font-bold uppercase tracking-wider w-fit">
            <button
              onClick={() => setActiveTab('specs')}
              className={`px-4 py-2 rounded-sm transition-all ${
                activeTab === 'specs' ? 'bg-velocity-red text-white shadow-neon' : 'text-gray-400 hover:text-white'
              }`}
            >
              Static Photo
            </button>
            <button
              onClick={() => setActiveTab('360')}
              className={`px-4 py-2 rounded-sm transition-all ${
                activeTab === '360' ? 'bg-velocity-red text-white shadow-neon' : 'text-gray-400 hover:text-white'
              }`}
            >
              Showroom 3D Sim
            </button>
          </div>

          {/* Photo / 360 Display Panel */}
          <AnimatePresence mode="wait">
            {activeTab === 'specs' ? (
              <motion.div
                key="static-photo"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                onClick={() => setIsLightboxOpen(true)}
                className="glass-panel border-white/5 rounded-sm overflow-hidden aspect-video bg-black/40 relative flex items-center justify-center cursor-zoom-in group select-none"
              >
                <img
                  src={mainImage}
                  alt={bike.name}
                  className="max-h-[85%] max-w-[85%] object-contain filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.7)] group-hover:scale-102 transition-transform duration-500 ease-out"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800&auto=format&fit=crop';
                  }}
                />
                
                {/* Click Zoom overlay on hover */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10 pointer-events-none">
                  <div className="bg-black/60 border border-white/10 px-3.5 py-2 rounded-sm flex items-center gap-2 text-xs font-semibold">
                    <Maximize2 className="w-4 h-4 text-velocity-red animate-pulse" /> Click Photo to Zoom & Inspect
                  </div>
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-velocity-black/40 to-transparent"></div>
              </motion.div>
            ) : (
              <motion.div
                key="interactive-360"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
              >
                <Interactive360 bikeName={bike.name} image={mainImage} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Quick Specifications Cards Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="glass-panel border-white/5 p-4 rounded-sm flex items-center gap-3">
              <div className="p-2.5 bg-velocity-red/10 text-velocity-red rounded-sm border border-velocity-red/20">
                <Gauge className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[8px] text-gray-500 font-heading font-black uppercase tracking-wider">Top Speed</span>
                <span className="text-sm font-heading font-black text-white">{bike.topSpeed} km/h</span>
              </div>
            </div>

            <div className="glass-panel border-white/5 p-4 rounded-sm flex items-center gap-3">
              <div className="p-2.5 bg-velocity-red/10 text-velocity-red rounded-sm border border-velocity-red/20">
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[8px] text-gray-500 font-heading font-black uppercase tracking-wider">Horsepower</span>
                <span className="text-sm font-heading font-black text-white">{bike.horsepower} HP</span>
              </div>
            </div>

            <div className="glass-panel border-white/5 p-4 rounded-sm flex items-center gap-3">
              <div className="p-2.5 bg-velocity-red/10 text-velocity-red rounded-sm border border-velocity-red/20">
                <Weight className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[8px] text-gray-500 font-heading font-black uppercase tracking-wider">Dry Weight</span>
                <span className="text-sm font-heading font-black text-white">{bike.weight} kg</span>
              </div>
            </div>

            <div className="glass-panel border-white/5 p-4 rounded-sm flex items-center gap-3">
              <div className="p-2.5 bg-velocity-red/10 text-velocity-red rounded-sm border border-velocity-red/20">
                <Fuel className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[8px] text-gray-500 font-heading font-black uppercase tracking-wider">Fuel Cap</span>
                <span className="text-sm font-heading font-black text-white">{bike.fuelCapacity} L</span>
              </div>
            </div>
          </div>
        </div>

        {/* === RIGHT COLUMN: SPECS DETAILS === */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* Header Info */}
          <div>
            <div className="flex items-center gap-2 text-xs text-velocity-red font-heading font-black uppercase tracking-widest mb-1 select-none">
              <span>{bike.brand}</span>
              <span className="text-gray-600 font-bold">•</span>
              <span className="text-gray-400 font-bold">RELEASE YEAR {bike.releaseYear}</span>
            </div>
            <h1 className="font-heading font-black text-3xl sm:text-4xl text-white uppercase tracking-wider leading-none">
              {bike.name}
            </h1>
            
            {/* Starting price info */}
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-xs text-gray-500 font-heading font-black uppercase tracking-wider">MSRP Starting at</span>
              <span className="text-3xl font-heading font-black text-white neon-text-blue">
                {formatPrice(bike.price)}
              </span>
            </div>
          </div>

          {/* Action Row */}
          <div className="flex gap-4 border-y border-white/5 py-5 select-none">
            <button
              onClick={() => toggleFavorite(bike)}
              className={`flex-1 btn-secondary flex items-center justify-center gap-2 border ${
                favorited ? 'border-velocity-red/30 text-velocity-red bg-velocity-red/5' : 'border-white/10'
              }`}
            >
              <Heart className={`w-4 h-4 ${favorited ? 'fill-current' : ''}`} />
              {favorited ? 'Saved in Garage' : 'Save to Garage'}
            </button>

            <button
              onClick={() => (compared ? removeFromCompare(bike._id) : addToCompare(bike))}
              className={`flex-1 btn-secondary flex items-center justify-center gap-2 border ${
                compared ? 'border-velocity-red/30 text-velocity-red bg-velocity-red/5 shadow-neon' : 'border-white/10'
              }`}
            >
              <GitCompare className="w-4 h-4" />
              {compared ? 'In Comparison' : 'Compare Specs'}
            </button>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h4 className="font-heading text-xs font-black uppercase tracking-widest text-gray-400 select-none">Showroom Profile</h4>
            <p className="text-gray-300 text-sm leading-relaxed font-medium">
              {bike.description}
            </p>
          </div>

          {/* Spec meters */}
          <div className="space-y-4 pt-4 border-t border-white/5 select-none">
            <h4 className="font-heading text-xs font-black uppercase tracking-widest text-gray-400">Spec Duel Benchmarks</h4>
            
            {/* CC displacement bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-gray-400">Engine Displacement</span>
                <span className="text-white font-bold">{bike.engineCC} cc</span>
              </div>
              <div className="h-1.5 bg-white/5 w-full rounded-full overflow-hidden">
                <div className="h-full bg-velocity-red rounded-full" style={{ width: `${ccPercentage}%` }}></div>
              </div>
            </div>

            {/* HP bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-gray-400">Peak Horsepower</span>
                <span className="text-white font-bold">{bike.horsepower} HP</span>
              </div>
              <div className="h-1.5 bg-white/5 w-full rounded-full overflow-hidden">
                <div className="h-full bg-velocity-red rounded-full" style={{ width: `${hpPercentage}%` }}></div>
              </div>
            </div>

            {/* Speed bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-gray-400">Top Speed Rating</span>
                <span className="text-white font-bold">{bike.topSpeed} km/h</span>
              </div>
              <div className="h-1.5 bg-white/5 w-full rounded-full overflow-hidden">
                <div className="h-full bg-velocity-red rounded-full" style={{ width: `${speedPercentage}%` }}></div>
              </div>
            </div>

            {/* Torque bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-gray-400">Torque output</span>
                <span className="text-white font-bold">{bike.torque} Nm</span>
              </div>
              <div className="h-1.5 bg-white/5 w-full rounded-full overflow-hidden">
                <div className="h-full bg-velocity-red rounded-full" style={{ width: `${torquePercentage}%` }}></div>
              </div>
            </div>
          </div>

          {/* Specification key-values grid */}
          <div className="glass-panel border-white/5 p-5 rounded-sm space-y-3 select-none">
            <h4 className="font-heading text-xs font-black uppercase tracking-widest text-white border-b border-white/5 pb-2">
              Full Technical Data Sheet
            </h4>
            <div className="grid grid-cols-2 gap-y-3 gap-x-4 text-xs font-semibold">
              <div className="flex justify-between border-b border-white/5 pb-1">
                <span className="text-gray-500">Seat Height</span>
                <span className="text-white">{bike.seatHeight} mm</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-1">
                <span className="text-gray-500">Fuel Capacity</span>
                <span className="text-white">{bike.fuelCapacity} Liters</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-1">
                <span className="text-gray-500">Peak Torque</span>
                <span className="text-white">{bike.torque} Nm</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-1">
                <span className="text-gray-500">Dry Weight</span>
                <span className="text-white">{bike.weight} kg</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* === SIMILAR BIKES SECTION === */}
      {similarBikes.length > 0 && (
        <section className="mt-24 pt-10 border-t border-white/5">
          <div className="flex items-center justify-between mb-8 select-none">
            <div>
              <span className="text-xs text-velocity-red font-heading font-black tracking-widest uppercase">Matching displacement</span>
              <h2 className="font-heading text-xl font-black uppercase text-white tracking-wider mt-1">
                More from {bike.brand}
              </h2>
            </div>
            <Link
              to={`/bikes?brand=${bike.brand}`}
              className="text-xs font-heading font-bold uppercase tracking-widest text-velocity-red hover:underline flex items-center gap-1"
            >
              See all <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {similarBikes.map((similarBike) => (
              <BikeCard key={similarBike._id} bike={similarBike} />
            ))}
          </div>
        </section>
      )}

      {/* === FULLSCREEN LIGHTBOX LIGHT-ENGINE MODAL === */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex flex-col justify-between p-4 md:p-6 select-none">
          {/* Background Grid Lines */}
          <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none"></div>

          {/* Header */}
          <div className="flex justify-between items-center z-10">
            <div>
              <span className="text-[10px] text-velocity-red font-heading font-black tracking-widest uppercase">HD Showcase Inspector</span>
              <h4 className="font-heading text-sm font-extrabold text-white uppercase">{bike.brand} {bike.name}</h4>
            </div>

            <button
              onClick={() => { setIsLightboxOpen(false); resetLightboxZoom(); }}
              className="btn-secondary py-1.5 px-4 text-xs font-heading font-bold flex items-center gap-1 hover:border-velocity-red"
            >
              Close Inspector (ESC)
            </button>
          </div>

          {/* Interactive Zoom/Pan Canvas */}
          <div
            onMouseDown={handleLightboxMouseDown}
            onMouseMove={handleLightboxMouseMove}
            onMouseUp={handleLightboxMouseUp}
            onMouseLeave={handleLightboxMouseUp}
            onTouchStart={handleLightboxTouchStart}
            onTouchMove={handleLightboxTouchMove}
            onTouchEnd={handleLightboxMouseUp}
            className={`flex-grow flex items-center justify-center overflow-hidden relative ${
              lightboxZoom > 1 ? 'cursor-move' : 'cursor-default'
            }`}
          >
            {lightboxZoom > 1 && (
              <span className="absolute top-4 left-4 text-[9px] bg-velocity-red/10 border border-velocity-red/20 px-2 py-0.5 text-velocity-red font-bold rounded-sm animate-pulse z-15">
                🔍 HD DETAIL PANNING ACTIVE
              </span>
            )}
            <img
              src={mainImage}
              alt={bike.name}
              draggable="false"
              className="max-h-[90%] max-w-[90%] object-contain select-none transition-transform duration-75"
              style={{
                transform: `translate(${lightboxPan.x}px, ${lightboxPan.y}px) scale(${lightboxZoom})`,
                filter: `drop-shadow(0 20px 40px rgba(0,0,0,0.8))`
              }}
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=1200&auto=format&fit=crop';
              }}
            />
          </div>

          {/* Zoom controls tray at bottom */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/5 pt-4 bg-black/20 p-2.5 rounded-sm z-10">
            <span className="text-[9px] text-gray-500 font-heading font-semibold tracking-widest uppercase">
              {lightboxZoom > 1 ? 'Drag image to inspect elements' : 'Scale photo to activate inspection pan drag'}
            </span>

            <div className="flex items-center gap-2 bg-black/45 border border-white/5 py-1 px-2.5 rounded-sm">
              <button
                onClick={handleLightboxZoomOut}
                disabled={lightboxZoom === 1.0}
                className="p-1 text-gray-400 hover:text-velocity-red disabled:opacity-30 disabled:hover:text-gray-400 transition-colors"
                title="Zoom Out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="text-xs font-heading font-black text-white w-12 text-center">
                {lightboxZoom.toFixed(2)}X
              </span>
              <button
                onClick={handleLightboxZoomIn}
                disabled={lightboxZoom === 3.0}
                className="p-1 text-gray-400 hover:text-velocity-red disabled:opacity-30 disabled:hover:text-gray-400 transition-colors"
                title="Zoom In"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              {lightboxZoom > 1.0 && (
                <button
                  onClick={resetLightboxZoom}
                  className="text-[10px] text-velocity-red hover:underline font-heading font-black uppercase ml-2"
                >
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>
      )}
      
    </div>
  );
};

export default Details;
