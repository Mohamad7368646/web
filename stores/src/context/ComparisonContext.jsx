import React, { createContext, useContext, useState } from 'react';

const ComparisonContext = createContext();

export const useComparison = () => {
  const context = useContext(ComparisonContext);
  if (!context) {
    throw new Error('useComparison must be used within a ComparisonProvider');
  }
  return context;
};

export const ComparisonProvider = ({ children }) => {
  const [comparisonProducts, setComparisonProducts] = useState([]);
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);

  const addToComparison = (product) => {
    if (comparisonProducts.length >= 2) {
      // Replace the first product if already comparing 2 products
      setComparisonProducts([comparisonProducts[1], product]);
    } else {
      // Add product if less than 2 products
      setComparisonProducts(prev => [...prev, product]);
    }
  };

  const removeFromComparison = (productId) => {
    setComparisonProducts(prev => prev.filter(p => p.id !== productId));
  };

  const clearComparison = () => {
    setComparisonProducts([]);
    setIsComparisonOpen(false);
  };

  const isProductInComparison = (productId) => {
    return comparisonProducts.some(p => p.id === productId);
  };

  const openComparison = () => {
    if (comparisonProducts.length >= 2) {
      setIsComparisonOpen(true);
    }
  };

  const closeComparison = () => {
    setIsComparisonOpen(false);
  };

  const value = {
    comparisonProducts,
    isComparisonOpen,
    addToComparison,
    removeFromComparison,
    clearComparison,
    isProductInComparison,
    openComparison,
    closeComparison,
    canCompare: comparisonProducts.length >= 2
  };

  return (
    <ComparisonContext.Provider value={value}>
      {children}
    </ComparisonContext.Provider>
  );
};

export default ComparisonContext;

