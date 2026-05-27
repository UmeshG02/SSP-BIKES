import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Flame, GitCompare, ArrowRight, Compass, ShieldAlert } from 'lucide-react';
import BikeCard from '../components/BikeCard';
import { useAuth } from '../context/AuthContext';
import ScrollStorySection from '../components/ScrollStorySection';

const Home = () => {
  const [featuredBikes, setFeaturedBikes] = useState([]);
  const [brands, setBrands] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedPrice, setSelectedPrice] = useState('');
  const [loading, setLoading] = useState(true);
  const { API_URL } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [bikesRes, brandsRes] = await Promise.all([
          fetch(`${API_URL}/api/bikes`),
          fetch(`${API_URL}/api/brands`)
        ]);

        if (bikesRes.ok) {
          const bikes = await bikesRes.json();
          // Filter featured bikes or take first 3-4
          setFeaturedBikes(bikes.filter(b => b.isFeatured).slice(0, 3));
        }
        if (brandsRes.ok) {
          const brandsData = await brandsRes.json();
          setBrands(brandsData);
        }
      } catch (err) {
        console.error('Failed to load home page data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchHomeData();
  }, [API_URL]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    let queryParams = [];
    if (searchQuery) queryParams.push(`search=${encodeURIComponent(searchQuery)}`);
    if (selectedBrand) queryParams.push(`brand=${encodeURIComponent(selectedBrand)}`);
    if (selectedPrice) {
      const maxPrice = selectedPrice;
      queryParams.push(`maxPrice=${maxPrice}`);
    }
    const path = `/bikes${queryParams.length > 0 ? `?${queryParams.join('&')}` : ''}`;
    navigate(path);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
  };

  return (
    <div className="relative">
      <ScrollStorySection />
      
      {/* 1. Fullscreen Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-4 overflow-hidden py-16">
        
        {/* Background Overlay Banners */}
        <div className="absolute inset-0 bg-black">
          <img 
            src="https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=1600&auto=format&fit=crop&q=80" 
            alt="Hero Background"
            className="w-full h-full object-cover opacity-25 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-velocity-black via-velocity-black/50 to-transparent"></div>
        </div>

        {/* Diagonal high-speed accents */}
        <div className="absolute top-1/4 left-0 w-96 h-1 bg-velocity-red/20 rotate-45 transform origin-left blur-md"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-1 bg-velocity-red/20 rotate-45 transform origin-right blur-md"></div>

        <div className="max-w-5xl mx-auto text-center z-10 relative">
          {/* Neon micro-tag */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 bg-velocity-red/10 border border-velocity-red/30 py-1 px-3 mb-6 rounded-sm text-velocity-red shadow-neon"
          >
            <Flame className="w-3.5 h-3.5" />
            <span className="text-[10px] tracking-widest font-heading font-black uppercase">HYPERSPORT ENGINE SEED</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-heading font-black text-4xl sm:text-6xl md:text-7xl text-white uppercase tracking-wider leading-none mb-6"
          >
            THE PEAK OF <br />
            <span className="text-velocity-red neon-text-red">PERFORMANCE</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base mb-10 leading-relaxed font-semibold"
          >
            Discover, filter, and duel the ultimate sports machines on the planet. Side-by-side spec comparisons with real-time performance indicators.
          </motion.p>

          {/* Immersive Quick Search Widget */}
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            onSubmit={handleSearchSubmit}
            className="w-full max-w-4xl mx-auto glass-panel border-white/10 p-2 rounded-sm flex flex-col md:flex-row gap-2 shadow-[0_15px_50px_rgba(0,0,0,0.5)]"
          >
            {/* Search Input */}
            <div className="flex-1 flex items-center bg-white/5 border border-white/5 focus-within:border-velocity-red/40 px-3 rounded-sm">
              <Search className="w-4 h-4 text-gray-500 mr-2" />
              <input
                type="text"
                placeholder="SEARCH MOTORCYCLES..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent focus:outline-none py-3 text-xs tracking-wider font-heading text-white placeholder-gray-500 font-bold"
              />
            </div>

            {/* Brand Filter */}
            <div className="md:w-48 bg-white/5 border border-white/5 px-2 rounded-sm flex items-center">
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full bg-transparent focus:outline-none py-3 text-xs tracking-wider font-heading text-gray-400 font-bold cursor-pointer"
              >
                <option value="" className="bg-velocity-black text-white">ALL BRANDS</option>
                <option value="Ducati" className="bg-velocity-black text-white">DUCATI</option>
                <option value="Kawasaki" className="bg-velocity-black text-white">KAWASAKI</option>
                <option value="Yamaha" className="bg-velocity-black text-white">YAMAHA</option>
                <option value="BMW" className="bg-velocity-black text-white">BMW</option>
                <option value="Honda" className="bg-velocity-black text-white">HONDA</option>
                <option value="Suzuki" className="bg-velocity-black text-white">SUZUKI</option>
              </select>
            </div>

            {/* Price Filter */}
            <div className="md:w-48 bg-white/5 border border-white/5 px-2 rounded-sm flex items-center">
              <select
                value={selectedPrice}
                onChange={(e) => setSelectedPrice(e.target.value)}
                className="w-full bg-transparent focus:outline-none py-3 text-xs tracking-wider font-heading text-gray-400 font-bold cursor-pointer"
              >
                <option value="" className="bg-velocity-black text-white">MAX PRICE (USD)</option>
                <option value="20000" className="bg-velocity-black text-white">UNDER $20,000</option>
                <option value="30000" className="bg-velocity-black text-white">UNDER $30,000</option>
                <option value="45000" className="bg-velocity-black text-white">UNDER $45,000</option>
                <option value="60000" className="bg-velocity-black text-white">UNDER $60,000</option>
              </select>
            </div>

            {/* Submit button */}
            <button type="submit" className="btn-primary py-3 px-8 text-xs font-heading font-black tracking-widest flex items-center justify-center gap-2">
              LAUNCH FINDER <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </motion.form>
        </div>
      </section>

      {/* 2. Trending Manufacturers / Brands Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/5">
        <div className="text-center md:text-left mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs text-velocity-red font-heading font-black tracking-widest uppercase">The Lineup</span>
            <h2 className="text-2xl font-heading font-black uppercase text-white tracking-wider mt-1">Trending Manufacturers</h2>
          </div>
          <Link to="/bikes" className="font-heading text-xs font-bold uppercase tracking-wider text-velocity-red hover:underline flex items-center gap-1.5 self-center md:self-end">
            All brands <Compass className="w-4 h-4" />
          </Link>
        </div>

        {/* Brands Horizontal Scroll */}
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-4">
          {brands.map((brand) => (
            <Link
              key={brand._id}
              to={`/bikes?brand=${brand.name}`}
              className="glass-panel-interactive p-6 flex flex-col items-center justify-center text-center group h-32"
            >
              <img
                src={brand.logo}
                alt={brand.name}
                className="h-10 w-auto object-contain filter invert brightness-200 group-hover:scale-110 transition-transform duration-300 mb-2 max-w-[85px]"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
              <span className="font-heading text-xs font-bold uppercase text-white tracking-widest block group-hover:text-velocity-red transition-colors">
                {brand.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Featured Bikes Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-black/10">
        <div className="text-center mb-12">
          <span className="text-xs text-velocity-red font-heading font-black tracking-widest uppercase">Top Tier</span>
          <h2 className="text-3xl font-heading font-black uppercase text-white tracking-wider mt-1">Featured Speed Demons</h2>
          <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider mt-2">Handpicked pure performance icons</p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-4 border-velocity-red/10 border-t-velocity-red rounded-full animate-spin"></div>
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {featuredBikes.map((bike) => (
              <motion.div key={bike._id} variants={itemVariants}>
                <BikeCard bike={bike} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </section>

      {/* 4. Comparison Duel CTA Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-velocity-red/5 blur-[120px] rounded-full max-w-md mx-auto pointer-events-none"></div>

        <div className="glass-panel border-velocity-red/20 shadow-[0_0_50px_rgba(255,0,60,0.08)] p-8 md:p-12 relative flex flex-col md:flex-row items-center justify-between gap-8 rounded-sm">
          {/* Decorative tag line */}
          <div className="absolute top-0 left-8 h-1 w-24 bg-velocity-red"></div>

          <div className="max-w-xl text-center md:text-left">
            <span className="text-[10px] text-velocity-red font-heading font-black tracking-widest uppercase flex items-center justify-center md:justify-start gap-1">
              <GitCompare className="w-3.5 h-3.5" /> SPEC COMPARATOR
            </span>
            <h3 className="font-heading font-black text-2xl sm:text-3xl text-white uppercase tracking-wider mt-2 leading-tight">
              Compare Horsepower, Torque & Weight Side-By-Side
            </h3>
            <p className="text-gray-400 text-sm mt-3 leading-relaxed font-semibold">
              Add up to three bikes from the catalog. Launch the comparator to view interactive highlight metrics showing the top power-to-weight performers instantly.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto shrink-0 justify-center">
            <Link to="/bikes" className="btn-primary py-3 px-8 text-center flex items-center justify-center gap-2">
              LAUNCH ARENA <GitCompare className="w-4 h-4" />
            </Link>
            <Link to="/login" className="btn-secondary py-3 px-8 text-center flex items-center justify-center gap-2">
              ADMIN CONTROL <ShieldAlert className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
      
    </div>
  );
};

export default Home;
