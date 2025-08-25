import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, Check, X, ShoppingCart, Eye } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useComparison } from '../context/ComparisonContext';

const ProductComparison = () => {
  const { productIds } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { clearComparison } = useComparison();

  // Parse product IDs from URL
  const ids = productIds.split('-').map(id => parseInt(id));
  const comparedProducts = products.filter(product => ids.includes(product.id));

  if (comparedProducts.length < 2) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Invalid Comparison</h1>
          <p className="text-muted-foreground mb-4">Please select two products to compare.</p>
          <Button onClick={() => navigate('/products')}>
            Browse Products
          </Button>
        </div>
      </div>
    );
  }

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  const handleViewProduct = (productId) => {
    navigate(`/product/${productId}`);
  };

  const handleBackToProducts = () => {
    clearComparison();
    navigate('/products');
  };

  // Comparison features
  const comparisonFeatures = [
    { key: 'price', label: 'Price', type: 'price' },
    { key: 'originalPrice', label: 'Original Price', type: 'price' },
    { key: 'rating', label: 'Rating', type: 'rating' },
    { key: 'reviews', label: 'Reviews', type: 'number' },
    { key: 'category', label: 'Category', type: 'text' },
    { key: 'badge', label: 'Badge', type: 'badge' },
    { key: 'inStock', label: 'In Stock', type: 'boolean' },
    { key: 'quantity', label: 'Available Quantity', type: 'number' },
  ];

  const renderFeatureValue = (product, feature) => {
    const value = product[feature.key];
    
    switch (feature.type) {
      case 'price':
        return value ? `$${value}` : 'N/A';
      case 'rating':
        return (
          <div className="flex items-center space-x-1">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={`h-4 w-4 ${i < Math.floor(value) ? 'fill-current' : ''}`} 
                />
              ))}
            </div>
            <span className="text-sm">{value}</span>
          </div>
        );
      case 'boolean':
        return value ? (
          <Check className="h-5 w-5 text-green-500" />
        ) : (
          <X className="h-5 w-5 text-red-500" />
        );
      case 'badge':
        return value ? (
          <Badge variant={value === 'Sale' ? 'destructive' : 'secondary'}>
            {value}
          </Badge>
        ) : 'None';
      case 'number':
        return value || 'N/A';
      default:
        return value || 'N/A';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <Button 
          variant="outline" 
          onClick={handleBackToProducts}
          className="mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Products
        </Button>
        <h1 className="text-3xl font-bold">Product Comparison</h1>
        <p className="text-muted-foreground mt-2">
          Compare features and specifications side by side
        </p>
      </div>

      {/* Comparison Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {comparedProducts.map((product, index) => (
          <Card key={product.id} className="overflow-hidden">
            <CardHeader className="pb-4">
              <div className="relative">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-64 object-cover rounded-lg"
                />
                {product.badge && (
                  <Badge 
                    variant={product.badge === 'Sale' ? 'destructive' : 'secondary'}
                    className="absolute top-3 left-3"
                  >
                    {product.badge}
                  </Badge>
                )}
              </div>
              <CardTitle className="text-xl mt-4">{product.name}</CardTitle>
              <div className="flex items-center space-x-2">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'fill-current' : ''}`} 
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Price */}
              <div className="text-center py-4 bg-gray-50 rounded-lg">
                <div className="text-3xl font-bold text-primary">${product.price}</div>
                {product.originalPrice && (
                  <div className="text-lg text-muted-foreground line-through">
                    ${product.originalPrice}
                  </div>
                )}
                {product.originalPrice && (
                  <div className="text-sm text-green-600 font-medium">
                    Save ${(product.originalPrice - product.price).toFixed(2)}
                  </div>
                )}
              </div>

              {/* Description */}
              <div>
                <h4 className="font-semibold mb-2">Description</h4>
                <p className="text-sm text-muted-foreground">{product.description}</p>
              </div>

              {/* Features */}
              <div>
                <h4 className="font-semibold mb-2">Key Features</h4>
                <ul className="space-y-1">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-2 text-sm">
                      <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-2 pt-4">
                <Button 
                  variant="outline" 
                  onClick={() => handleViewProduct(product.id)}
                  className="flex-1"
                >
                  <Eye className="h-4 w-4 mr-2" />
                  View Details
                </Button>
                <Button 
                  onClick={() => handleAddToCart(product)}
                  className="flex-1"
                >
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Add to Cart
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Detailed Comparison Table */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Detailed Comparison</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-semibold">Feature</th>
                  {comparedProducts.map((product) => (
                    <th key={product.id} className="text-center py-3 px-4 font-semibold">
                      {product.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((feature, index) => (
                  <tr key={feature.key} className={index % 2 === 0 ? 'bg-gray-50' : ''}>
                    <td className="py-3 px-4 font-medium">{feature.label}</td>
                    {comparedProducts.map((product) => (
                      <td key={product.id} className="py-3 px-4 text-center">
                        {renderFeatureValue(product, feature)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Winner Analysis */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Quick Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <h4 className="font-semibold text-green-800 mb-2">Best Value</h4>
              <p className="text-sm text-green-600">
                {comparedProducts.reduce((best, current) => 
                  current.price < best.price ? current : best
                ).name}
              </p>
              <p className="text-xs text-green-500 mt-1">Lowest price</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-2">Highest Rated</h4>
              <p className="text-sm text-blue-600">
                {comparedProducts.reduce((best, current) => 
                  current.rating > best.rating ? current : best
                ).name}
              </p>
              <p className="text-xs text-blue-500 mt-1">Best customer reviews</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <h4 className="font-semibold text-purple-800 mb-2">Most Popular</h4>
              <p className="text-sm text-purple-600">
                {comparedProducts.reduce((best, current) => 
                  current.reviews > best.reviews ? current : best
                ).name}
              </p>
              <p className="text-xs text-purple-500 mt-1">Most reviews</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProductComparison;

