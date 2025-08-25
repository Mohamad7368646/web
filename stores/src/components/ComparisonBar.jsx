import React from 'react';
import { useComparison } from '../context/ComparisonContext';
import { Button } from './ui/button';
import { X, Scale, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ComparisonBar = () => {
  const { 
    comparisonProducts, 
    removeFromComparison, 
    clearComparison, 
    openComparison,
    canCompare 
  } = useComparison();
  const navigate = useNavigate();

  if (comparisonProducts.length === 0) {
    return null;
  }

  const handleCompare = () => {
    if (canCompare) {
      // Navigate to comparison page with product IDs
      const productIds = comparisonProducts.map(p => p.id).join('-');
      navigate(`/compare/${productIds}`);
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Scale className="h-5 w-5 text-blue-600" />
            <span className="font-medium text-gray-900">
              Compare Products ({comparisonProducts.length}/2)
            </span>
          </div>

          <div className="flex items-center space-x-4">
            {/* Product thumbnails */}
            <div className="flex space-x-2">
              {comparisonProducts.map((product) => (
                <div key={product.id} className="relative">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg overflow-hidden border">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <button
                    onClick={() => removeFromComparison(product.id)}
                    className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-xs hover:bg-red-600"
                  >
                    <X className="h-2 w-2" />
                  </button>
                </div>
              ))}
              
              {/* Empty slots */}
              {Array.from({ length: 2 - comparisonProducts.length }).map((_, index) => (
                <div key={`empty-${index}`} className="w-12 h-12 bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center">
                  <span className="text-gray-400 text-xs">+</span>
                </div>
              ))}
            </div>

            {/* Action buttons */}
            <div className="flex space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={clearComparison}
                className="text-gray-600 hover:text-gray-800"
              >
                Clear All
              </Button>
              <Button
                onClick={handleCompare}
                disabled={!canCompare}
                size="sm"
                className="bg-blue-600 hover:bg-blue-700 text-white disabled:bg-gray-300"
              >
                <Eye className="h-4 w-4 mr-2" />
                Compare
              </Button>
            </div>
          </div>
        </div>

        {!canCompare && (
          <div className="mt-2 text-sm text-gray-500">
            Select {2 - comparisonProducts.length} more product{2 - comparisonProducts.length > 1 ? 's' : ''} to compare
          </div>
        )}
      </div>
    </div>
  );
};

export default ComparisonBar;

