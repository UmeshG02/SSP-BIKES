import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, Search, RefreshCw, X, HelpCircle, Heart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useFavorites } from '../context/FavoritesContext';
import BikeCard from '../components/BikeCard';

const Listing = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [bikes, setBikes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const { API_URL } = useAuth();
  const { favorites } = useFavorites();

  // Local filter states synchronizing with URL search params
  const brandParam = searchParams.get('brand') || '';
  const searchParam = searchParams.get('search') || '';
  const sortParam = searchParams.get('sort') || '';
  const minPriceParam = searchParams.get('minPrice') || '';
  const maxPriceParam = searchParams.get('maxPrice') || '';
  const ccParam = searchParams.get('cc') || ''; // CC range preset: all, entry, mid, hyper
  const viewParam = searchParams.get('view') || 'all'; // all, favorites

  // Fetch brands for filtering list
  const [brands, setBrands] = useState([]);
  useEffect(() => {
    fetch(`${API_URL}/api/brands`)
      .then(res => res.json())
      .then(data => setBrands(data))
      .catch(err => console.error('Error fetching brands for filter:', err));
  }, [API_URL]);

  // Fetch bikes from API whenever search params change
  useEffect(() => {
    // If viewing favorites, we filter local storage favorites instead of hitting API (supports offline favorites)
    if (viewParam === 'favorites') {
      let filteredFavs = [...favorites];
      
      if (searchParam) {
        filteredFavs = filteredFavs.filter(b => b.name.toLowerCase().includes(searchParam.toLowerCase()));
      }
      if (brandParam) {
        filteredFavs = filteredFavs.filter(b => b.brand.toLowerCase() === brandParam.toLowerCase());
      }
      if (minPriceParam) {
        filteredFavs = filteredFavs.filter(b => b.price >= Number(minPriceParam));
      }
      if (maxPriceParam) {
        filteredFavs = filteredFavs.filter(b => b.price <= Number(maxPriceParam));
      }
      // CC ranges
      if (ccParam === 'entry') {
        filteredFavs = filteredFavs.filter(b => b.engineCC < 600);
      } else if (ccParam === 'mid') {
        filteredFavs = filteredFavs.filter(b => b.engineCC >= 600 && b.engineCC <= 1000);
      } else if (ccParam === 'hyper') {
        filteredFavs = filteredFavs.filter(b => b.engineCC > 1000);
      }

      // Sort
      if (sortParam === 'price_asc') filteredFavs.sort((a, b) => a.price - b.price);
      else if (sortParam === 'price_desc') filteredFavs.sort((a, b) => b.price - a.price);
      else if (sortParam === 'speed_desc') filteredFavs.sort((a, b) => b.topSpeed - a.topSpeed);
      else if (sortParam === 'year_desc') filteredFavs.sort((a, b) => b.releaseYear - a.releaseYear);

      setBikes(filteredFavs);
      setLoading(false);
      return;
    }

    // Standard API Query
    setLoading(true);
    let queryParams = [];
    if (brandParam) queryParams.push(`brand=${brandParam}`);
    if (searchParam) queryParams.push(`search=${searchParam}`);
    if (sortParam) queryParams.push(`sort=${sortParam}`);
    if (minPriceParam) queryParams.push(`minPrice=${minPriceParam}`);
    if (maxPriceParam) queryParams.push(`maxPrice=${maxPriceParam}`);
    
    // Map CC range filters to API bounds
    if (ccParam === 'entry') {
      queryParams.push('maxCC=599');
    } else if (ccParam === 'mid') {
      queryParams.push('minCC=600');
      queryParams.push('maxCC=1000');
    } else if (ccParam === 'hyper') {
      queryParams.push('minCC=1001');
    }

    const queryString = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';

    fetch(`${API_URL}/api/bikes${queryString}`)
      .then((res) => {
        if (!res.ok) throw new Error('API failure');
        return res.json();
      })
      .then((data) => {
        setBikes(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load bikes list:', err);
        setLoading(false);
      });
  }, [searchParams, viewParam, favorites, API_URL]);

  // Update specific URL search parameters
  const updateQueryParam = (key, value) => {
    const nextParams = new URLSearchParams(searchParams);
    if (value === '' || value === null || value === undefined) {
      nextParams.delete(key);
    } else {
      nextParams.set(key, value);
    }
    setSearchParams(nextParams);
  };

  const resetFilters = () => {
    setSearchParams(viewParam === 'favorites' ? { view: 'favorites' } : {});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Page Title & View Tabs */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 pb-4 border-b border-white/5">
        <div>
          <h1 className="text-3xl font-heading font-black uppercase text-white tracking-wider">
            {viewParam === 'favorites' ? (
              <span className="flex items-center gap-2 text-velocity-red">
                <Heart className="w-8 h-8 fill-current" /> My Garage Bookmarks
              </span>
            ) : (
              'Sports Bike Showroom'
            )}
          </h1>
          <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider mt-1.5">
            {viewParam === 'favorites' ? 'Your saved collection' : 'Browse and filter high-speed superbikes'}
          </p>
        </div>

        {/* View Selection Tabs */}
        <div className="flex bg-white/5 border border-white/10 p-1 rounded-sm font-heading text-xs font-bold uppercase tracking-wider">
          <button
            onClick={() => updateQueryParam('view', 'all')}
            className={`px-5 py-2.5 rounded-sm transition-all duration-300 ${
              viewParam !== 'favorites'
                ? 'bg-velocity-red text-white shadow-neon'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            All Bikes
          </button>
          <button
            onClick={() => updateQueryParam('view', 'favorites')}
            className={`px-5 py-2.5 rounded-sm transition-all duration-300 flex items-center gap-1.5 ${
              viewParam === 'favorites'
                ? 'bg-velocity-red text-white shadow-neon'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Favorites ({favorites.length})
          </button>
        </div>
      </div>

      {/* Control Bar (Search, Sort, Mobile Filter Button) */}
      <div className="flex flex-col md:flex-row items-center gap-4 mb-8">
        {/* Search */}
        <div className="w-full md:flex-1 relative">
          <input
            type="text"
            placeholder="SEARCH BIKE BY NAME..."
            value={searchParam}
            onChange={(e) => updateQueryParam('search', e.target.value)}
            className="w-full bg-white/5 border border-velocity-border focus:border-velocity-red/60 focus:outline-none pl-11 pr-4 py-3 text-xs tracking-wider font-heading font-bold rounded-sm text-white placeholder-gray-500"
          />
          <Search className="w-4 h-4 text-gray-500 absolute left-4 top-1/2 -translate-y-1/2" />
          {searchParam && (
            <button
              onClick={() => updateQueryParam('search', '')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Sort */}
        <div className="w-full md:w-64 flex items-center bg-white/5 border border-velocity-border px-3 rounded-sm">
          <span className="text-[10px] text-gray-500 font-heading font-bold uppercase tracking-wider whitespace-nowrap mr-2">Sort By:</span>
          <select
            value={sortParam}
            onChange={(e) => updateQueryParam('sort', e.target.value)}
            className="w-full bg-transparent focus:outline-none py-3 text-xs tracking-wider font-heading font-bold text-white cursor-pointer"
          >
            <option value="" className="bg-velocity-black text-white">DEFAULT RECENT</option>
            <option value="price_asc" className="bg-velocity-black text-white">LOWEST PRICE</option>
            <option value="price_desc" className="bg-velocity-black text-white">HIGHEST PRICE</option>
            <option value="speed_desc" className="bg-velocity-black text-white">HIGHEST SPEED</option>
            <option value="year_desc" className="bg-velocity-black text-white">NEWEST RELEASE</option>
          </select>
        </div>

        {/* Mobile Filters Toggle Button */}
        <button
          onClick={() => setShowMobileFilters(true)}
          className="w-full md:hidden flex items-center justify-center gap-2 bg-white/5 border border-white/10 hover:border-velocity-red py-3 text-xs font-heading font-bold uppercase tracking-widest text-white transition-all rounded-sm"
        >
          <SlidersHorizontal className="w-4 h-4 text-velocity-red" /> Filters Panel
        </button>
      </div>

      {/* Main Layout Grid */}
      <div className="flex gap-8 items-start">
        
        {/* === FILTER SIDEBAR (DESKTOP) === */}
        <aside className="hidden md:block w-64 shrink-0 glass-panel border-white/5 p-6 rounded-sm space-y-8 select-none">
          <div className="flex justify-between items-center pb-3 border-b border-white/5">
            <h3 className="font-heading text-xs font-black uppercase tracking-widest text-white flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-velocity-red" /> FILTER ENGINE
            </h3>
            {(brandParam || minPriceParam || maxPriceParam || ccParam) && (
              <button
                onClick={resetFilters}
                className="text-[10px] font-heading font-bold uppercase text-velocity-red hover:underline flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" /> Clear
              </button>
            )}
          </div>

          {/* Brand Filter */}
          <div className="space-y-2.5">
            <label className="block text-[10px] text-gray-500 uppercase tracking-widest font-heading font-extrabold">Brand</label>
            <div className="flex flex-col gap-1.5 font-heading text-xs font-bold uppercase">
              <button
                onClick={() => updateQueryParam('brand', '')}
                className={`text-left px-3 py-2 rounded-sm transition-all ${
                  !brandParam
                    ? 'bg-velocity-red/10 text-velocity-red border-l-2 border-velocity-red font-black'
                    : 'text-gray-400 hover:text-white hover:bg-white/[0.02]'
                }`}
              >
                All Brands
              </button>
              {brands.map((b) => (
                <button
                  key={b._id}
                  onClick={() => updateQueryParam('brand', b.name)}
                  className={`text-left px-3 py-2 rounded-sm transition-all ${
                    brandParam.toLowerCase() === b.name.toLowerCase()
                      ? 'bg-velocity-red/10 text-velocity-red border-l-2 border-velocity-red font-black'
                      : 'text-gray-400 hover:text-white hover:bg-white/[0.02]'
                  }`}
                >
                  {b.name}
                </button>
              ))}
            </div>
          </div>

          {/* CC Engine Displacement Filter */}
          <div className="space-y-2.5">
            <label className="block text-[10px] text-gray-500 uppercase tracking-widest font-heading font-extrabold">Engine Displacement</label>
            <div className="flex flex-col gap-1.5 font-heading text-xs font-bold uppercase">
              <button
                onClick={() => updateQueryParam('cc', '')}
                className={`text-left px-3 py-2 rounded-sm transition-all ${
                  !ccParam
                    ? 'bg-velocity-red/10 text-velocity-red border-l-2 border-velocity-red font-black'
                    : 'text-gray-400 hover:text-white hover:bg-white/[0.02]'
                }`}
              >
                All Capacities
              </button>
              <button
                onClick={() => updateQueryParam('cc', 'entry')}
                className={`text-left px-3 py-2 rounded-sm transition-all ${
                  ccParam === 'entry'
                    ? 'bg-velocity-red/10 text-velocity-red border-l-2 border-velocity-red font-black'
                    : 'text-gray-400 hover:text-white hover:bg-white/[0.02]'
                }`}
              >
                Lightweight (&lt; 600cc)
              </button>
              <button
                onClick={() => updateQueryParam('cc', 'mid')}
                className={`text-left px-3 py-2 rounded-sm transition-all ${
                  ccParam === 'mid'
                    ? 'bg-velocity-red/10 text-velocity-red border-l-2 border-velocity-red font-black'
                    : 'text-gray-400 hover:text-white hover:bg-white/[0.02]'
                  }`}
              >
                Supersport (600 - 1000cc)
              </button>
              <button
                onClick={() => updateQueryParam('cc', 'hyper')}
                className={`text-left px-3 py-2 rounded-sm transition-all ${
                  ccParam === 'hyper'
                    ? 'bg-velocity-red/10 text-velocity-red border-l-2 border-velocity-red font-black'
                    : 'text-gray-400 hover:text-white hover:bg-white/[0.02]'
                  }`}
              >
                Hypersport (&gt; 1000cc)
              </button>
            </div>
          </div>

          {/* Pricing Budget Bounds */}
          <div className="space-y-3">
            <label className="block text-[10px] text-gray-500 uppercase tracking-widest font-heading font-extrabold">Price Bounds</label>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="text-[9px] text-gray-600 block mb-1 font-bold">MIN USD</span>
                <input
                  type="number"
                  placeholder="0"
                  value={minPriceParam}
                  onChange={(e) => updateQueryParam('minPrice', e.target.value)}
                  className="w-full bg-white/5 border border-white/10 focus:border-velocity-red/40 px-2 py-1.5 text-xs rounded-sm text-white font-bold"
                />
              </div>
              <div>
                <span className="text-[9px] text-gray-600 block mb-1 font-bold">MAX USD</span>
                <input
                  type="number"
                  placeholder="60k+"
                  value={maxPriceParam}
                  onChange={(e) => updateQueryParam('maxPrice', e.target.value)}
                  className="w-full bg-white/5 border border-white/10 focus:border-velocity-red/40 px-2 py-1.5 text-xs rounded-sm text-white font-bold"
                />
              </div>
            </div>
          </div>
        </aside>

        {/* === MOTORCYCLE CARDS GRID === */}
        <div className="flex-1">
          {loading ? (
            <div className="flex justify-center items-center py-40">
              <div className="relative w-16 h-16">
                <div className="absolute inset-0 rounded-full border-4 border-velocity-red/10"></div>
                <div className="absolute inset-0 rounded-full border-4 border-t-velocity-red animate-spin"></div>
              </div>
            </div>
          ) : bikes.length === 0 ? (
            <div className="glass-panel border-white/5 py-24 px-6 text-center rounded-sm">
              <HelpCircle className="w-12 h-12 text-velocity-red mx-auto mb-4 animate-bounce" />
              <h3 className="font-heading font-extrabold text-lg uppercase text-white tracking-wider">No Speed Demons Found</h3>
              <p className="text-gray-400 text-xs mt-2 max-w-sm mx-auto leading-relaxed">
                We couldn't find any bikes matching your exact search parameters. Try expanding your filters or clearing search criteria.
              </p>
              <button
                onClick={resetFilters}
                className="btn-primary mt-6 text-[10px]"
              >
                Reset Filter Settings
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {bikes.map((bike) => (
                <BikeCard key={bike._id} bike={bike} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* === MOBILE SLIDE OUT FILTERS DRAWER === */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
          {/* Overlay backdrop */}
          <div
            onClick={() => setShowMobileFilters(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
          ></div>

          {/* Drawer container */}
          <div className="relative w-full max-w-xs bg-velocity-dark border-l border-white/10 h-full flex flex-col justify-between p-6 shadow-2xl">
            <div className="space-y-8 overflow-y-auto pr-1">
              <div className="flex justify-between items-center pb-3 border-b border-white/5">
                <h3 className="font-heading text-xs font-black uppercase tracking-widest text-white flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-velocity-red" /> FILTER ENGINE
                </h3>
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="p-1 text-gray-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Brand Filter */}
              <div className="space-y-2.5">
                <label className="block text-[10px] text-gray-500 uppercase tracking-widest font-heading font-extrabold">Brand</label>
                <div className="flex flex-col gap-1.5 font-heading text-xs font-bold uppercase">
                  <button
                    onClick={() => { updateQueryParam('brand', ''); setShowMobileFilters(false); }}
                    className={`text-left px-3 py-2 rounded-sm transition-all ${
                      !brandParam ? 'bg-velocity-red/15 text-velocity-red border-l-2 border-velocity-red font-black' : 'text-gray-400'
                    }`}
                  >
                    All Brands
                  </button>
                  {brands.map((b) => (
                    <button
                      key={b._id}
                      onClick={() => { updateQueryParam('brand', b.name); setShowMobileFilters(false); }}
                      className={`text-left px-3 py-2 rounded-sm transition-all ${
                        brandParam.toLowerCase() === b.name.toLowerCase() ? 'bg-velocity-red/15 text-velocity-red border-l-2 border-velocity-red font-black' : 'text-gray-400'
                      }`}
                    >
                      {b.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* CC Filter */}
              <div className="space-y-2.5">
                <label className="block text-[10px] text-gray-500 uppercase tracking-widest font-heading font-extrabold">Engine Displacement</label>
                <div className="flex flex-col gap-1.5 font-heading text-xs font-bold uppercase">
                  <button
                    onClick={() => { updateQueryParam('cc', ''); setShowMobileFilters(false); }}
                    className={`text-left px-3 py-2 rounded-sm transition-all ${
                      !ccParam ? 'bg-velocity-red/15 text-velocity-red border-l-2 border-velocity-red font-black' : 'text-gray-400'
                    }`}
                  >
                    All Capacities
                  </button>
                  <button
                    onClick={() => { updateQueryParam('cc', 'entry'); setShowMobileFilters(false); }}
                    className={`text-left px-3 py-2 rounded-sm transition-all ${
                      ccParam === 'entry' ? 'bg-velocity-red/15 text-velocity-red border-l-2 border-velocity-red font-black' : 'text-gray-400'
                    }`}
                  >
                    Lightweight (&lt; 600cc)
                  </button>
                  <button
                    onClick={() => { updateQueryParam('cc', 'mid'); setShowMobileFilters(false); }}
                    className={`text-left px-3 py-2 rounded-sm transition-all ${
                      ccParam === 'mid' ? 'bg-velocity-red/15 text-velocity-red border-l-2 border-velocity-red font-black' : 'text-gray-400'
                    }`}
                  >
                    Supersport (600 - 1000cc)
                  </button>
                  <button
                    onClick={() => { updateQueryParam('cc', 'hyper'); setShowMobileFilters(false); }}
                    className={`text-left px-3 py-2 rounded-sm transition-all ${
                      ccParam === 'hyper' ? 'bg-velocity-red/15 text-velocity-red border-l-2 border-velocity-red font-black' : 'text-gray-400'
                    }`}
                  >
                    Hypersport (&gt; 1000cc)
                  </button>
                </div>
              </div>

              {/* Price Bounds */}
              <div className="space-y-3">
                <label className="block text-[10px] text-gray-500 uppercase tracking-widest font-heading font-extrabold">Price Bounds</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    placeholder="MIN PRICE"
                    value={minPriceParam}
                    onChange={(e) => updateQueryParam('minPrice', e.target.value)}
                    className="w-full bg-white/5 border border-white/10 px-2 py-1.5 text-xs text-white font-bold"
                  />
                  <input
                    type="number"
                    placeholder="MAX PRICE"
                    value={maxPriceParam}
                    onChange={(e) => updateQueryParam('maxPrice', e.target.value)}
                    className="w-full bg-white/5 border border-white/10 px-2 py-1.5 text-xs text-white font-bold"
                  />
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/5 flex gap-3">
              <button
                onClick={() => { resetFilters(); setShowMobileFilters(false); }}
                className="flex-1 btn-secondary text-center py-2"
              >
                Clear All
              </button>
              <button
                onClick={() => setShowMobileFilters(false)}
                className="flex-1 btn-primary text-center py-2"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
      
    </div>
  );
};

export default Listing;
