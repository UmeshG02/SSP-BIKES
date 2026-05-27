import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { Plus, Edit2, Trash2, Eye, LayoutGrid, Award, CheckSquare, X, ShieldCheck } from 'lucide-react';

const AdminDashboard = () => {
  const { admin, API_URL } = useAuth();
  const [activeTab, setActiveTab] = useState('bikes'); // bikes, brands
  const [bikes, setBikes] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form toggles
  const [showBikeForm, setShowBikeForm] = useState(false);
  const [editingBikeId, setEditingBikeId] = useState(null);
  const [showBrandForm, setShowBrandForm] = useState(false);

  // Bike Form fields state
  const [bikeName, setBikeName] = useState('');
  const [bikeBrand, setBikeBrand] = useState('');
  const [bikePrice, setBikePrice] = useState('');
  const [bikeYear, setBikeYear] = useState('');
  const [bikeCC, setBikeCC] = useState('');
  const [bikeHP, setBikeHP] = useState('');
  const [bikeSpeed, setBikeSpeed] = useState('');
  const [bikeTorque, setBikeTorque] = useState('');
  const [bikeWeight, setBikeWeight] = useState('');
  const [bikeSeat, setBikeSeat] = useState('');
  const [bikeFuel, setBikeFuel] = useState('');
  const [bikeDesc, setBikeDesc] = useState('');
  const [bikeImageUrl, setBikeImageUrl] = useState('');
  const [bikeFeatured, setBikeFeatured] = useState(false);

  // Brand Form fields state
  const [brandName, setBrandName] = useState('');
  const [brandLogo, setBrandLogo] = useState('');
  const [brandDesc, setBrandDesc] = useState('');

  // Notifications
  const [message, setMessage] = useState(null);
  const [errMessage, setErrMessage] = useState(null);

  const fetchBikes = async () => {
    try {
      const res = await fetch(`${API_URL}/api/bikes`);
      if (res.ok) {
        const data = await res.json();
        setBikes(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const fetchBrands = async () => {
    try {
      const res = await fetch(`${API_URL}/api/brands`);
      if (res.ok) {
        const data = await res.json();
        setBrands(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await Promise.all([fetchBikes(), fetchBrands()]);
      setLoading(false);
    };
    loadData();
  }, [API_URL]);

  const clearBikeForm = () => {
    setEditingBikeId(null);
    setBikeName('');
    setBikeBrand('');
    setBikePrice('');
    setBikeYear(new Date().getFullYear());
    setBikeCC('');
    setBikeHP('');
    setBikeSpeed('');
    setBikeTorque('');
    setBikeWeight('');
    setBikeSeat('');
    setBikeFuel('');
    setBikeDesc('');
    setBikeImageUrl('');
    setBikeFeatured(false);
  };

  const clearBrandForm = () => {
    setBrandName('');
    setBrandLogo('');
    setBrandDesc('');
  };

  const triggerAlert = (type, text) => {
    if (type === 'success') {
      setMessage(text);
      setTimeout(() => setMessage(null), 4000);
    } else {
      setErrMessage(text);
      setTimeout(() => setErrMessage(null), 4000);
    }
  };

  // Create or Update Bike
  const handleBikeSubmit = async (e) => {
    e.preventDefault();
    if (!bikeName || !bikeBrand || !bikePrice) {
      triggerAlert('error', 'Required fields missing: Name, Brand, Price');
      return;
    }

    const payload = {
      name: bikeName,
      brand: bikeBrand,
      price: Number(bikePrice),
      releaseYear: Number(bikeYear || new Date().getFullYear()),
      engineCC: Number(bikeCC || 0),
      horsepower: Number(bikeHP || 0),
      topSpeed: Number(bikeSpeed || 0),
      torque: Number(bikeTorque || 0),
      weight: Number(bikeWeight || 0),
      seatHeight: Number(bikeSeat || 0),
      fuelCapacity: Number(bikeFuel || 0),
      description: bikeDesc,
      images: bikeImageUrl ? [bikeImageUrl] : [],
      isFeatured: bikeFeatured
    };

    const isEditing = editingBikeId !== null;
    const url = isEditing 
      ? `${API_URL}/api/bikes/${editingBikeId}`
      : `${API_URL}/api/bikes`;
    
    const method = isEditing ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${admin.token}`
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Action failed');

      triggerAlert('success', isEditing ? 'Motorcycle specs updated!' : 'New motorcycle registered!');
      setShowBikeForm(false);
      clearBikeForm();
      fetchBikes();
    } catch (err) {
      triggerAlert('error', err.message);
    }
  };

  // Open Bike Form for editing
  const handleEditBike = (bike) => {
    setEditingBikeId(bike._id);
    setBikeName(bike.name);
    setBikeBrand(bike.brand);
    setBikePrice(bike.price);
    setBikeYear(bike.releaseYear);
    setBikeCC(bike.engineCC);
    setBikeHP(bike.horsepower);
    setBikeSpeed(bike.topSpeed);
    setBikeTorque(bike.torque);
    setBikeWeight(bike.weight);
    setBikeSeat(bike.seatHeight);
    setBikeFuel(bike.fuelCapacity);
    setBikeDesc(bike.description);
    setBikeImageUrl(bike.images && bike.images.length > 0 ? bike.images[0] : '');
    setBikeFeatured(bike.isFeatured);
    setShowBikeForm(true);
  };

  // Delete Bike
  const handleDeleteBike = async (id) => {
    if (!window.confirm('Are you absolutely sure you want to retire this motorcycle specs from database?')) return;
    try {
      const res = await fetch(`${API_URL}/api/bikes/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${admin.token}`
        }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Deletion failed');
      
      triggerAlert('success', 'Motorcycle retired successfully.');
      fetchBikes();
    } catch (err) {
      triggerAlert('error', err.message);
    }
  };

  // Add Brand
  const handleBrandSubmit = async (e) => {
    e.preventDefault();
    if (!brandName) {
      triggerAlert('error', 'Brand name is required');
      return;
    }

    try {
      const res = await fetch(`${API_URL}/api/brands`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${admin.token}`
        },
        body: JSON.stringify({
          name: brandName,
          logo: brandLogo,
          description: brandDesc
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Brand creation failed');

      triggerAlert('success', 'Brand registered successfully!');
      setShowBrandForm(false);
      clearBrandForm();
      fetchBrands();
    } catch (err) {
      triggerAlert('error', err.message);
    }
  };

  // Delete Brand
  const handleDeleteBrand = async (id) => {
    if (!window.confirm('Remove this manufacturer brand? This will not delete their bikes but removes the logo profile.')) return;
    try {
      const res = await fetch(`${API_URL}/api/brands/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${admin.token}`
        }
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Deletion failed');

      triggerAlert('success', 'Brand registered logo retired.');
      fetchBrands();
    } catch (err) {
      triggerAlert('error', err.message);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative">
      
      {/* HUD Welcome Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10 pb-6 border-b border-white/5 select-none">
        <div>
          <div className="inline-flex items-center gap-1 bg-green-500/10 border border-green-500/30 py-0.5 px-2 rounded-sm text-green-400 text-[10px] font-heading font-black tracking-wider mb-2">
            <ShieldCheck className="w-3.5 h-3.5" /> AUTHORIZED TERMINAL
          </div>
          <h1 className="text-3xl font-heading font-black uppercase text-white tracking-wider">
            SSP Control Center
          </h1>
          <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider mt-1">
            Logged in as Admin: <span className="text-gray-300 font-mono font-bold lowercase">{admin.email}</span>
          </p>
        </div>

        {/* Dashboard Tabs Toggle */}
        <div className="flex bg-white/5 border border-white/10 p-1 rounded-sm font-heading text-xs font-bold uppercase tracking-wider">
          <button
            onClick={() => setActiveTab('bikes')}
            className={`px-5 py-2.5 rounded-sm transition-all duration-300 flex items-center gap-1.5 ${
              activeTab === 'bikes' ? 'bg-velocity-red text-white shadow-neon' : 'text-gray-400 hover:text-white'
            }`}
          >
            <LayoutGrid className="w-4 h-4" /> Manage Bikes ({bikes.length})
          </button>
          <button
            onClick={() => setActiveTab('brands')}
            className={`px-5 py-2.5 rounded-sm transition-all duration-300 flex items-center gap-1.5 ${
              activeTab === 'brands' ? 'bg-velocity-red text-white shadow-neon' : 'text-gray-400 hover:text-white'
            }`}
          >
            <Award className="w-4 h-4" /> Manufacturers ({brands.length})
          </button>
        </div>
      </div>

      {/* Floating Notifications alerts */}
      <div className="fixed top-24 right-6 z-50 space-y-3 font-semibold text-xs tracking-wider">
        {message && (
          <div className="bg-green-950 border border-green-500 text-green-400 px-5 py-3 rounded-sm shadow-[0_0_20px_rgba(34,197,94,0.25)] flex items-center gap-2">
            <CheckSquare className="w-4 h-4" /> {message}
          </div>
        )}
        {errMessage && (
          <div className="bg-red-950 border border-red-500 text-red-400 px-5 py-3 rounded-sm shadow-[0_0_20px_rgba(239,68,68,0.25)] flex items-center gap-2">
            <X className="w-4 h-4" /> {errMessage}
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* 1. MANAGE BIKES TAB PANEL */}
      {/* ========================================================================= */}
      {activeTab === 'bikes' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center select-none">
            <h2 className="text-xl font-heading font-black uppercase text-white tracking-widest">
              Motorcycle Specifications Database
            </h2>
            <button
              onClick={() => { clearBikeForm(); setShowBikeForm(true); }}
              className="btn-primary flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Register Bike
            </button>
          </div>

          {/* Form Modal/Collapsible Panel */}
          {showBikeForm && (
            <div className="glass-panel border-velocity-red/20 p-6 md:p-8 rounded-sm relative">
              <button
                onClick={() => { setShowBikeForm(false); clearBikeForm(); }}
                className="absolute top-4 right-4 text-gray-500 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
              <h3 className="font-heading text-sm font-black uppercase tracking-wider text-velocity-red mb-6 border-b border-white/5 pb-2">
                {editingBikeId ? 'Update Specifications Panel' : 'Register New Showroom Model'}
              </h3>

              <form onSubmit={handleBikeSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Name */}
                  <div>
                    <label className="block text-[10px] text-gray-400 font-heading font-bold uppercase tracking-wider mb-1.5">Model Name *</label>
                    <input
                      type="text"
                      value={bikeName}
                      onChange={(e) => setBikeName(e.target.value)}
                      required
                      placeholder="e.g. Panigale V4 R"
                      className="w-full bg-white/5 border border-white/10 focus:border-velocity-red/40 px-3 py-2 text-xs rounded-sm text-white"
                    />
                  </div>

                  {/* Brand select */}
                  <div>
                    <label className="block text-[10px] text-gray-400 font-heading font-bold uppercase tracking-wider mb-1.5">Manufacturer Brand *</label>
                    <select
                      value={bikeBrand}
                      onChange={(e) => setBikeBrand(e.target.value)}
                      required
                      className="w-full bg-velocity-black border border-white/10 focus:border-velocity-red/40 px-3 py-2 text-xs rounded-sm text-gray-300 font-bold"
                    >
                      <option value="">SELECT MANUFACTURER</option>
                      {brands.map(b => (
                        <option key={b._id} value={b.name}>{b.name.toUpperCase()}</option>
                      ))}
                    </select>
                  </div>

                  {/* Price */}
                  <div>
                    <label className="block text-[10px] text-gray-400 font-heading font-bold uppercase tracking-wider mb-1.5">Price (MSRP USD) *</label>
                    <input
                      type="number"
                      value={bikePrice}
                      onChange={(e) => setBikePrice(e.target.value)}
                      required
                      placeholder="e.g. 44995"
                      className="w-full bg-white/5 border border-white/10 focus:border-velocity-red/40 px-3 py-2 text-xs rounded-sm text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                  {/* Year */}
                  <div>
                    <label className="block text-[9px] text-gray-400 font-heading font-bold uppercase mb-1">Release Year</label>
                    <input
                      type="number"
                      value={bikeYear}
                      onChange={(e) => setBikeYear(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 px-2 py-1.5 text-xs rounded-sm text-white"
                    />
                  </div>
                  {/* Engine CC */}
                  <div>
                    <label className="block text-[9px] text-gray-400 font-heading font-bold uppercase mb-1">Engine Size (cc)</label>
                    <input
                      type="number"
                      value={bikeCC}
                      onChange={(e) => setBikeCC(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 px-2 py-1.5 text-xs rounded-sm text-white"
                    />
                  </div>
                  {/* Horsepower */}
                  <div>
                    <label className="block text-[9px] text-gray-400 font-heading font-bold uppercase mb-1">Horsepower (hp)</label>
                    <input
                      type="number"
                      value={bikeHP}
                      onChange={(e) => setBikeHP(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 px-2 py-1.5 text-xs rounded-sm text-white"
                    />
                  </div>
                  {/* Top Speed */}
                  <div>
                    <label className="block text-[9px] text-gray-400 font-heading font-bold uppercase mb-1">Top Speed (km/h)</label>
                    <input
                      type="number"
                      value={bikeSpeed}
                      onChange={(e) => setBikeSpeed(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 px-2 py-1.5 text-xs rounded-sm text-white"
                    />
                  </div>
                  {/* Torque */}
                  <div>
                    <label className="block text-[9px] text-gray-400 font-heading font-bold uppercase mb-1">Torque (Nm)</label>
                    <input
                      type="number"
                      value={bikeTorque}
                      onChange={(e) => setBikeTorque(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 px-2 py-1.5 text-xs rounded-sm text-white"
                    />
                  </div>
                  {/* Weight */}
                  <div>
                    <label className="block text-[9px] text-gray-400 font-heading font-bold uppercase mb-1">Weight (kg)</label>
                    <input
                      type="number"
                      value={bikeWeight}
                      onChange={(e) => setBikeWeight(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 px-2 py-1.5 text-xs rounded-sm text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Seat Height */}
                  <div>
                    <label className="block text-[10px] text-gray-400 font-heading font-bold uppercase tracking-wider mb-1.5">Seat Height (mm)</label>
                    <input
                      type="number"
                      value={bikeSeat}
                      onChange={(e) => setBikeSeat(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 px-3 py-2 text-xs rounded-sm text-white"
                    />
                  </div>
                  {/* Fuel Capacity */}
                  <div>
                    <label className="block text-[10px] text-gray-400 font-heading font-bold uppercase tracking-wider mb-1.5">Fuel Capacity (liters)</label>
                    <input
                      type="number"
                      value={bikeFuel}
                      onChange={(e) => setBikeFuel(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 px-3 py-2 text-xs rounded-sm text-white"
                    />
                  </div>
                  {/* Image URL */}
                  <div>
                    <label className="block text-[10px] text-gray-400 font-heading font-bold uppercase tracking-wider mb-1.5">Showcase Photo URL</label>
                    <input
                      type="text"
                      value={bikeImageUrl}
                      onChange={(e) => setBikeImageUrl(e.target.value)}
                      placeholder="e.g. /images/ducati_panigale.jpg"
                      className="w-full bg-white/5 border border-white/10 px-3 py-2 text-xs rounded-sm text-white"
                    />
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-[10px] text-gray-400 font-heading font-bold uppercase tracking-wider mb-1.5">Model Description</label>
                  <textarea
                    value={bikeDesc}
                    onChange={(e) => setBikeDesc(e.target.value)}
                    rows="3"
                    className="w-full bg-white/5 border border-white/10 px-3 py-2 text-xs rounded-sm text-white focus:border-velocity-red/40 focus:outline-none"
                  ></textarea>
                </div>

                {/* Checkboxes */}
                <div className="flex items-center gap-2 select-none font-semibold text-xs">
                  <input
                    type="checkbox"
                    id="isFeatured"
                    checked={bikeFeatured}
                    onChange={(e) => setBikeFeatured(e.target.checked)}
                    className="w-4 h-4 rounded bg-white/5 border-white/10 text-velocity-red focus:ring-0 focus:ring-offset-0 cursor-pointer"
                  />
                  <label htmlFor="isFeatured" className="text-gray-300 cursor-pointer">
                    Promote to Homepage Featured Carousel
                  </label>
                </div>

                <div className="pt-4 border-t border-white/5 flex gap-4">
                  <button type="submit" className="btn-primary py-2 px-6">
                    {editingBikeId ? 'Save Edits' : 'Register Model'}
                  </button>
                  <button
                    type="button"
                    onClick={() => { setShowBikeForm(false); clearBikeForm(); }}
                    className="btn-secondary py-2 px-6"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Bikes table */}
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-10 h-10 border-4 border-velocity-red/15 border-t-velocity-red rounded-full animate-spin"></div>
            </div>
          ) : (
            <div className="glass-panel border-white/5 rounded-sm overflow-hidden overflow-x-auto select-none">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white/5 text-[10px] font-heading font-black text-gray-400 uppercase tracking-wider border-b border-white/10">
                    <th className="p-4">Model Thumbnail</th>
                    <th className="p-4">Brand</th>
                    <th className="p-4">Model Name</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Power Rating</th>
                    <th className="p-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="text-xs font-semibold text-gray-300">
                  {bikes.map((bike) => (
                    <tr key={bike._id} className="border-b border-white/5 hover:bg-white/[0.01] transition-all">
                      <td className="p-4">
                        <img
                          src={bike.images && bike.images.length > 0 ? bike.images[0] : ''}
                          alt={bike.name}
                          className="h-10 w-16 object-cover border border-white/10 bg-black/40 rounded-sm"
                          onError={(e) => {
                            e.target.src = 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=150&auto=format&fit=crop';
                          }}
                        />
                      </td>
                      <td className="p-4 text-velocity-red uppercase">{bike.brand}</td>
                      <td className="p-4 font-bold text-white uppercase">{bike.name} ({bike.releaseYear})</td>
                      <td className="p-4 font-mono font-bold text-white">
                        {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(bike.price)}
                      </td>
                      <td className="p-4 text-gray-400">{bike.horsepower} HP / {bike.topSpeed} km/h</td>
                      <td className="p-4">
                        <div className="flex gap-2 justify-center">
                          <Link
                            to={`/bikes/${bike._id}`}
                            className="p-1.5 bg-white/5 hover:bg-velocity-red hover:text-white rounded-sm text-gray-400 transition-colors"
                            title="View Detail"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </Link>
                          <button
                            onClick={() => handleEditBike(bike)}
                            className="p-1.5 bg-white/5 hover:bg-velocity-red hover:text-white rounded-sm text-gray-400 transition-colors"
                            title="Edit specs"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteBike(bike._id)}
                            className="p-1.5 bg-white/5 hover:bg-red-600 hover:text-white rounded-sm text-gray-400 transition-colors"
                            title="Delete spec sheet"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {bikes.length === 0 && (
                    <tr>
                      <td colSpan="6" className="p-8 text-center text-gray-500 font-heading">
                        Showroom database is empty. Seed initial models.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. MANAGE BRANDS TAB PANEL */}
      {/* ========================================================================= */}
      {activeTab === 'brands' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center select-none">
            <h2 className="text-xl font-heading font-black uppercase text-white tracking-widest">
              Manufacturer Brands & Profiles
            </h2>
            <button
              onClick={() => { clearBrandForm(); setShowBrandForm(true); }}
              className="btn-primary flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" /> Add Manufacturer
            </button>
          </div>

          {/* Form Modal/Collapsible Panel */}
          {showBrandForm && (
            <div className="glass-panel border-velocity-red/20 p-6 md:p-8 rounded-sm relative">
              <button
                onClick={() => { setShowBrandForm(false); clearBrandForm(); }}
                className="absolute top-4 right-4 text-gray-500 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
              <h3 className="font-heading text-sm font-black uppercase tracking-wider text-velocity-red mb-6 border-b border-white/5 pb-2">
                Register New Manufacturer Brand
              </h3>

              <form onSubmit={handleBrandSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Brand Name */}
                  <div>
                    <label className="block text-[10px] text-gray-400 font-heading font-bold uppercase tracking-wider mb-1.5">Brand Name *</label>
                    <input
                      type="text"
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      required
                      placeholder="e.g. MV Agusta"
                      className="w-full bg-white/5 border border-white/10 focus:border-velocity-red/40 px-3 py-2 text-xs rounded-sm text-white"
                    />
                  </div>

                  {/* Brand Logo */}
                  <div>
                    <label className="block text-[10px] text-gray-400 font-heading font-bold uppercase tracking-wider mb-1.5">Brand Logo SVG/PNG URL</label>
                    <input
                      type="text"
                      value={brandLogo}
                      onChange={(e) => setBrandLogo(e.target.value)}
                      placeholder="e.g. https://domain.com/logo.png"
                      className="w-full bg-white/5 border border-white/10 px-3 py-2 text-xs rounded-sm text-white"
                    />
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-[10px] text-gray-400 font-heading font-bold uppercase tracking-wider mb-1.5">Manufacturer Description</label>
                  <textarea
                    value={brandDesc}
                    onChange={(e) => setBrandDesc(e.target.value)}
                    rows="3"
                    className="w-full bg-white/5 border border-white/10 px-3 py-2 text-xs rounded-sm text-white focus:border-velocity-red/40 focus:outline-none"
                  ></textarea>
                </div>

                <div className="pt-4 border-t border-white/5 flex gap-4">
                  <button type="submit" className="btn-primary py-2 px-6">
                    Add Brand
                  </button>
                  <button
                    type="button"
                    onClick={() => { setShowBrandForm(false); clearBrandForm(); }}
                    className="btn-secondary py-2 px-6"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Brands list */}
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-10 h-10 border-4 border-velocity-red/15 border-t-velocity-red rounded-full animate-spin"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 select-none">
              {brands.map((brand) => (
                <div
                  key={brand._id}
                  className="glass-panel border-white/5 p-6 rounded-sm flex items-start gap-4 relative group"
                >
                  <button
                    onClick={() => handleDeleteBrand(brand._id)}
                    className="absolute top-4 right-4 p-1.5 bg-white/5 hover:bg-red-600 hover:text-white rounded-sm text-gray-400 transition-colors opacity-0 group-hover:opacity-100"
                    title="Remove Brand Profile"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                  <div className="h-16 w-16 bg-white/5 border border-white/10 p-2 rounded-sm flex items-center justify-center shrink-0">
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      className="h-full w-full object-contain filter invert brightness-200"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                  </div>
                  <div>
                    <h3 className="font-heading text-sm font-black uppercase text-white tracking-widest">{brand.name}</h3>
                    <p className="text-gray-400 text-xs mt-1 leading-relaxed">{brand.description || 'No manufacturer description set.'}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
      
    </div>
  );
};

export default AdminDashboard;
