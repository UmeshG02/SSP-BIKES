import React from 'react';
import { X, GitCompare, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCompare } from '../context/CompareContext';

const CompareModal = () => {
  const { compareList, compareOpen, setCompareOpen, removeFromCompare } = useCompare();

  if (!compareOpen || compareList.length === 0) return null;

  // Utility to find the "best" value in a row
  const getBestValue = (key, type = 'max') => {
    if (compareList.length < 2) return null;
    const values = compareList.map((bike) => Number(bike[key]));
    if (type === 'max') {
      return Math.max(...values);
    } else {
      return Math.min(...values);
    }
  };

  const bestSpecs = {
    price: getBestValue('price', 'min'),       // Lower price is better
    horsepower: getBestValue('horsepower', 'max'), // Higher HP is better
    topSpeed: getBestValue('topSpeed', 'max'),     // Higher speed is better
    torque: getBestValue('torque', 'max'),         // Higher torque is better
    weight: getBestValue('weight', 'min'),         // Lower weight is better
    fuelCapacity: getBestValue('fuelCapacity', 'max') // Larger capacity is better
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(price);
  };

  const specRows = [
    { label: 'Manufacturer', key: 'brand' },
    { label: 'Release Year', key: 'releaseYear' },
    { label: 'Price (MSRP)', key: 'price', format: formatPrice, isWinner: (val) => val === bestSpecs.price },
    { label: 'Engine CC', key: 'engineCC', suffix: ' cc' },
    { label: 'Horsepower', key: 'horsepower', suffix: ' hp', isWinner: (val) => val === bestSpecs.horsepower },
    { label: 'Top Speed', key: 'topSpeed', suffix: ' km/h', isWinner: (val) => val === bestSpecs.topSpeed },
    { label: 'Torque', key: 'torque', suffix: ' Nm', isWinner: (val) => val === bestSpecs.torque },
    { label: 'Weight (Dry/Curb)', key: 'weight', suffix: ' kg', isWinner: (val) => val === bestSpecs.weight },
    { label: 'Seat Height', key: 'seatHeight', suffix: ' mm' },
    { label: 'Fuel Capacity', key: 'fuelCapacity', suffix: ' L', isWinner: (val) => val === bestSpecs.fuelCapacity }
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-velocity-black/95 flex items-center justify-center p-4 md:p-6">
      
      {/* Background neon grid lines */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none"></div>

      <div className="relative w-full max-w-6xl glass-panel border border-velocity-red/20 shadow-[0_0_50px_rgba(255,0,60,0.15)] rounded-sm overflow-hidden flex flex-col my-8">
        
        {/* Modal Header */}
        <div className="flex justify-between items-center px-6 py-5 border-b border-white/10 bg-white/5">
          <div className="flex items-center gap-2.5">
            <GitCompare className="w-5 h-5 text-velocity-red" />
            <h2 className="font-heading text-lg font-black uppercase tracking-wider text-white">
              Specifications Duel Matrix
            </h2>
          </div>
          <button
            onClick={() => setCompareOpen(false)}
            className="p-2 text-gray-400 hover:text-velocity-red hover:bg-white/5 rounded-sm transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content Grid */}
        <div className="p-6 overflow-x-auto">
          <div className="min-w-[600px]">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  {/* Category label column */}
                  <th className="w-1/4 p-4 text-left font-heading text-xs font-bold uppercase tracking-widest text-gray-500 border-b border-white/10">
                    Performance Specs
                  </th>

                  {/* Bike headers */}
                  {compareList.map((bike) => (
                    <th key={bike._id} className="p-4 text-center border-b border-white/10 w-1/4 relative">
                      <button
                        onClick={() => removeFromCompare(bike._id)}
                        className="absolute top-2 right-2 p-1 text-gray-500 hover:text-velocity-red transition-all"
                        title="Remove"
                      >
                        <X className="w-4 h-4" />
                      </button>
                      <div className="flex flex-col items-center">
                        <img
                          src={bike.images && bike.images.length > 0 ? bike.images[0] : ''}
                          alt={bike.name}
                          className="w-32 h-20 object-cover rounded-sm border border-white/10 mb-3 bg-black/40"
                          onError={(e) => {
                            e.target.src = 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=300&auto=format&fit=crop';
                          }}
                        />
                        <span className="text-[10px] text-velocity-red font-heading font-extrabold uppercase tracking-widest">
                          {bike.brand}
                        </span>
                        <h3 className="font-heading text-sm font-black uppercase text-white truncate max-w-[180px]">
                          {bike.name}
                        </h3>
                      </div>
                    </th>
                  ))}

                  {/* Dummy empty th for remaining slots */}
                  {Array.from({ length: 3 - compareList.length }).map((_, i) => (
                    <th key={i} className="p-4 text-center border-b border-white/10 w-1/4 text-gray-600 font-heading text-xs uppercase tracking-widest border border-dashed border-white/5">
                      Empty Slot
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {specRows.map((row, idx) => (
                  <tr
                    key={row.key}
                    className={`${idx % 2 === 0 ? 'bg-white/[0.02]' : 'bg-transparent'} hover:bg-white/[0.04] transition-all`}
                  >
                    {/* Specification Label */}
                    <td className="p-4 text-left font-heading text-xs font-semibold tracking-wider text-gray-400 border-b border-white/5">
                      {row.label}
                    </td>

                    {/* Bike spec values */}
                    {compareList.map((bike) => {
                      const val = bike[row.key];
                      const formattedVal = row.format ? row.format(val) : `${val}${row.suffix || ''}`;
                      const winning = row.isWinner ? row.isWinner(Number(val)) : false;

                      return (
                        <td
                          key={bike._id}
                          className={`p-4 text-center font-heading text-sm font-bold border-b border-white/5 transition-all duration-300 ${
                            winning
                              ? 'text-green-400 bg-green-950/20 border-x border-green-500/20 shadow-[inset_0_0_10px_rgba(34,197,94,0.05)]'
                              : 'text-white'
                          }`}
                        >
                          {formattedVal}
                          {winning && (
                            <span className="block text-[8px] text-green-400 font-bold uppercase tracking-wider mt-1">
                              ⚡ Peak Spec
                            </span>
                          )}
                        </td>
                      );
                    })}

                    {/* Dummy td for remaining slots */}
                    {Array.from({ length: 3 - compareList.length }).map((_, i) => (
                      <td key={i} className="p-4 text-center text-gray-700 text-xs border-b border-white/5">
                        —
                      </td>
                    ))}
                  </tr>
                ))}
                
                {/* Description Row */}
                <tr className="bg-white/[0.01]">
                  <td className="p-4 text-left font-heading text-xs font-semibold tracking-wider text-gray-400 border-b border-white/5">
                    Profile Summary
                  </td>
                  {compareList.map((bike) => (
                    <td key={bike._id} className="p-4 text-left text-xs text-gray-400 leading-relaxed border-b border-white/5 vertical-top">
                      <p className="line-clamp-4">{bike.description}</p>
                    </td>
                  ))}
                  {Array.from({ length: 3 - compareList.length }).map((_, i) => (
                    <td key={i} className="p-4 border-b border-white/5"></td>
                  ))}
                </tr>

                {/* Explore Links Row */}
                <tr>
                  <td className="p-4 border-b border-white/10"></td>
                  {compareList.map((bike) => (
                    <td key={bike._id} className="p-4 text-center border-b border-white/10">
                      <Link
                        to={`/bikes/${bike._id}`}
                        onClick={() => setCompareOpen(false)}
                        className="btn-primary inline-flex items-center gap-1 text-[10px] py-2 px-4"
                      >
                        Details <ArrowRight className="w-3 h-3" />
                      </Link>
                    </td>
                  ))}
                  {Array.from({ length: 3 - compareList.length }).map((_, i) => (
                    <td key={i} className="p-4 border-b border-white/10"></td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompareModal;
