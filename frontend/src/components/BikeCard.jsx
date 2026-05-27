import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, GitCompare, ArrowUpRight } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';
import { useCompare } from '../context/CompareContext';

const BikeCard = ({ bike }) => {
  const { toggleFavorite, isFavorite } = useFavorites();
  const { addToCompare, removeFromCompare, isInCompare } = useCompare();

  const favorited = isFavorite(bike._id);
  const compared = isInCompare(bike._id);

  // Format currency
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(price);
  };

  const handleCompareClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (compared) {
      removeFromCompare(bike._id);
    } else {
      addToCompare(bike);
    }
  };

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(bike);
  };

  // Safe image display
  const bikeImage = bike.images && bike.images.length > 0 ? bike.images[0] : 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600&auto=format&fit=crop';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="glass-panel-interactive flex flex-col h-full group overflow-hidden relative"
    >
      {/* Top action badges */}
      <div className="absolute top-4 right-4 z-10 flex gap-2">
        <button
          onClick={handleCompareClick}
          className={`p-2 rounded-full border transition-all duration-300 ${
            compared
              ? 'bg-velocity-red border-velocity-red text-white shadow-neon'
              : 'bg-velocity-black/60 border-white/10 text-gray-300 hover:text-velocity-red hover:border-velocity-red/40'
          }`}
          title={compared ? "Remove from Compare" : "Add to Compare"}
        >
          <GitCompare className="w-4 h-4" />
        </button>

        <button
          onClick={handleFavoriteClick}
          className={`p-2 rounded-full border transition-all duration-300 ${
            favorited
              ? 'bg-velocity-red border-velocity-red text-white shadow-neon'
              : 'bg-velocity-black/60 border-white/10 text-gray-300 hover:text-velocity-red hover:border-velocity-red/40'
          }`}
          title={favorited ? "Remove from Favorites" : "Save to Favorites"}
        >
          <Heart className={`w-4 h-4 ${favorited ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Image Section */}
      <Link to={`/bikes/${bike._id}`} className="relative block overflow-hidden aspect-video bg-black/40">
        <img
          src={bikeImage}
          alt={bike.name}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600&auto=format&fit=crop';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-velocity-black via-transparent to-transparent opacity-90"></div>
      </Link>

      {/* Details Section */}
      <div className="p-6 flex flex-col flex-grow">
        {/* Brand & Year */}
        <div className="flex justify-between items-center text-xs text-velocity-red font-heading font-bold uppercase tracking-widest mb-1.5">
          <span>{bike.brand}</span>
          <span className="text-gray-500 font-semibold">{bike.releaseYear}</span>
        </div>

        {/* Bike Name */}
        <Link to={`/bikes/${bike._id}`} className="block mb-4 group/title">
          <h3 className="text-lg font-heading font-extrabold uppercase text-white tracking-wide group-hover/title:text-velocity-red transition-colors duration-300 flex items-center justify-between">
            {bike.name}
            <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover/title:opacity-100 group-hover/title:translate-x-0 transition-all duration-300 text-velocity-red" />
          </h3>
        </Link>

        {/* Quick Specs Grid */}
        <div className="grid grid-cols-3 gap-2 text-center mb-6 mt-auto">
          <div className="bg-white/5 border border-white/5 py-2 px-1 rounded-sm">
            <span className="block text-[10px] text-gray-500 font-heading uppercase tracking-wider font-semibold">Engine</span>
            <span className="text-xs font-heading font-extrabold text-white">{bike.engineCC}cc</span>
          </div>
          <div className="bg-white/5 border border-white/5 py-2 px-1 rounded-sm">
            <span className="block text-[10px] text-gray-500 font-heading uppercase tracking-wider font-semibold">Power</span>
            <span className="text-xs font-heading font-extrabold text-white">{bike.horsepower}hp</span>
          </div>
          <div className="bg-white/5 border border-white/5 py-2 px-1 rounded-sm">
            <span className="block text-[10px] text-gray-500 font-heading uppercase tracking-wider font-semibold">Top Speed</span>
            <span className="text-xs font-heading font-extrabold text-white">{bike.topSpeed} km/h</span>
          </div>
        </div>

        {/* Price & View Action */}
        <div className="flex items-center justify-between pt-4 border-t border-white/10 mt-auto">
          <div>
            <span className="block text-[10px] text-gray-500 uppercase tracking-widest font-heading font-bold">MSRP STARTING AT</span>
            <span className="text-xl font-heading font-black text-white">{formatPrice(bike.price)}</span>
          </div>
          <Link to={`/bikes/${bike._id}`} className="btn-primary flex items-center justify-center gap-1">
            Explore
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default BikeCard;
