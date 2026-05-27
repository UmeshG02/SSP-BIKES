import React, { createContext, useState, useContext } from 'react';

const CompareContext = createContext(null);

export const CompareProvider = ({ children }) => {
  const [compareList, setCompareList] = useState([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const addToCompare = (bike) => {
    setCompareList((prev) => {
      // Check if already in list
      if (prev.some((b) => b._id === bike._id)) {
        return prev;
      }
      // Limit to 3 bikes for optimal comparison layout
      if (prev.length >= 3) {
        alert('You can compare a maximum of 3 bikes at a time. Please remove one first!');
        return prev;
      }
      return [...prev, bike];
    });
  };

  const removeFromCompare = (bikeId) => {
    setCompareList((prev) => prev.filter((b) => b._id !== bikeId));
  };

  const clearCompare = () => {
    setCompareList([]);
  };

  const isInCompare = (bikeId) => {
    return compareList.some((b) => b._id === bikeId);
  };

  return (
    <CompareContext.Provider
      value={{
        compareList,
        compareOpen,
        setCompareOpen,
        addToCompare,
        removeFromCompare,
        clearCompare,
        isInCompare,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
};

export const useCompare = () => useContext(CompareContext);
