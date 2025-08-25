import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Search, Filter, Grid, List, ChevronDown, Star, ShoppingCart, Eye } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useTranslation } from 'react-i18next'

const Categories = () => {
  const { t } = useTranslation()
  const [searchParams, setSearchParams] = useSearchParams()
  const [categories, setCategories] = useState([])
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '')
  const [sortBy, setSortBy] = useState('name')
  const [viewMode, setViewMode] = useState('grid')
  const [priceRange, setPriceRange] = useState('all')
  const [loading, setLoading] = useState(true)

  // Mock products data as fallback
  const mockProducts = [
    {
      id: 1,
      name: "Premium Wireless Headphones",
      description: "High-quality wireless headphones with noise cancellation",
      price: 299.99,
      category: "Electronics",
      image_url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
      stock_quantity: 50,
      rating: 4.8,
      reviews_count: 124
    },
    {
      id: 2,
      name: "Smart Fitness Watch",
      description: "Advanced fitness tracking with heart rate monitor",
      price: 199.99,
      category: "Electronics",
      image_url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",
      stock_quantity: 30,
      rating: 4.6,
      reviews_count: 89
    },
    {
      id: 3,
      name: "Minimalist Backpack",
      description: "Stylish and functional backpack for everyday use",
      price: 89.99,
      category: "Fashion",
      image_url: "https://images.unsplash.com/photo-1581044777550-4cfa68786b7a?w=400&h=300&fit=crop",
      stock_quantity: 25,
      rating: 4.7,
      reviews_count: 156
    },
    {
      id: 4,
      name: "Wireless Charging Pad",
      description: "Fast wireless charging for compatible devices",
      price: 49.99,
      category: "Electronics",
      image_url: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=300&fit=crop",
      stock_quantity: 100,
      rating: 4.5,
      reviews_count: 67
    },
    {
      id: 5,
      name: "Digital Kitchen Scale",
      description: "Precise digital kitchen scale with tare function",
      price: 39.99,
      category: "Kitchen Tools",
      image_url: "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=300&fit=crop",
      stock_quantity: 50,
      rating: 4.4,
      reviews_count: 92
    },
    {
      id: 6,
      name: "Professional Drill Set",
      description: "High-quality cordless drill with multiple bits",
      price: 149.99,
      category: "Electrical Tools",
      image_url: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&h=300&fit=crop",
      stock_quantity: 25,
      rating: 4.9,
      reviews_count: 203
    }
  ]

  useEffect(() => {
    fetchData()
  }, [selectedCategory, searchTerm, sortBy, priceRange])

  // Remove the old filterProducts useEffect since we're now fetching filtered data from API
  // useEffect(() => {
  //   filterProducts()
  // }, [products, selectedCategory, searchTerm, sortBy, priceRange])

  const fetchData = async () => {
    try {
      setLoading(true)
      
      // Fetch all products with current filters
      const params = new URLSearchParams()
      if (selectedCategory !== 'all') {
        params.append('category', selectedCategory)
      }
      if (searchTerm) {
        params.append('search', searchTerm)
      }
      if (priceRange !== 'all') {
        const [min, max] = priceRange.split('-').map(Number)
        params.append('min_price', min)
        if (max) {
          params.append('max_price', max)
        }
      }
      params.append('sort_by', sortBy === 'price-low' ? 'price' : sortBy === 'price-high' ? 'price' : sortBy === 'newest' ? 'created_at' : 'name')
      params.append('order', sortBy === 'price-low' ? 'asc' : 'desc')

      const [productsRes, categoriesRes] = await Promise.all([
        fetch(`/api/products?${params.toString()}`),
        fetch('/api/categories')
      ])
      
      if (!productsRes.ok || !categoriesRes.ok) {
        throw new Error('Failed to fetch data')
      }
      
      const productsData = await productsRes.json()
      const categoriesData = await categoriesRes.json()
      
      setProducts(productsData)
      setFilteredProducts(productsData)
      setCategories(categoriesData)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching data:', error)
      // Fallback to mock data if API fails
      setProducts(mockProducts)
      setFilteredProducts(mockProducts)
      setCategories(['Electronics', 'Fashion', 'Electrical Tools', 'Kitchen Tools'])
      setLoading(false)
    }
  }

  const getCategoryStats = (categoryName) => {
    const categoryProducts = products.filter(p => 
      p.category && p.category.toLowerCase() === categoryName.toLowerCase()
    )
    return {
      count: categoryProducts.length,
      avgPrice: categoryProducts.length > 0 
        ? (categoryProducts.reduce((sum, p) => sum + p.price, 0) / categoryProducts.length).toFixed(2)
        : 0,
      inStock: categoryProducts.filter(p => (p.stock_quantity || 0) > 0).length
    }
  }

  const categoryCards = [
    {
      name: 'Electronics',
      image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop',
      description: 'Latest gadgets and electronic devices',
      color: 'bg-blue-500'
    },
    {
      name: 'Fashion',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop',
      description: 'Trendy clothing and accessories',
      color: 'bg-pink-500'
    },
    {
      name: 'Electrical Tools',
      image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&h=300&fit=crop',
      description: 'Professional electrical equipment',
      color: 'bg-yellow-500'
    },
    {
      name: 'Kitchen Tools',
      image: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=400&h=300&fit=crop',
      description: 'Essential cooking and kitchen equipment',
      color: 'bg-green-500'
    }
  ]

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p>Loading categories...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary/10 to-primary/5 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Shop by Category</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover our comprehensive collection of products across all categories
            </p>
          </div>
        </div>
      </section>

      {/* Category Overview Cards */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {categoryCards.map((category, index) => {
              const stats = getCategoryStats(category.name)
              return (
                <Card 
                  key={index} 
                  className="group hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2"
                  onClick={() => setSelectedCategory(category.name.toLowerCase())}
                >
                  <CardContent className="p-0">
                    <div className="relative overflow-hidden rounded-t-lg">
                      <img
                        src={category.image}
                        alt={category.name}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className={`absolute inset-0 ${category.color} opacity-20 group-hover:opacity-30 transition-opacity`} />
                      <div className="absolute top-4 right-4">
                        <Badge variant="secondary" className="bg-white/90">
                          {stats.count} items
                        </Badge>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-2">{category.name}</h3>
                      <p className="text-muted-foreground text-sm mb-4">{category.description}</p>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-green-600 font-medium">
                          {stats.inStock} in stock
                        </span>
                        <span className="text-muted-foreground">
                          Avg: ${stats.avgPrice}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="py-8 bg-white border-y">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder={t('searchPlaceholder')}
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value)
                  // Update URL params
                  const newParams = new URLSearchParams(searchParams)
                  if (e.target.value) {
                    newParams.set('search', e.target.value)
                  } else {
                    newParams.delete('search')
                  }
                  setSearchParams(newParams)
                }}
                className="pl-10"
              />
            </div>

            {/* Filters */}
            <div className="flex gap-4 items-center">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map(category => (
                    <SelectItem key={category} value={category.toLowerCase()}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={priceRange} onValueChange={setPriceRange}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Prices</SelectItem>
                  <SelectItem value="0-50">$0 - $50</SelectItem>
                  <SelectItem value="50-100">$50 - $100</SelectItem>
                  <SelectItem value="100-200">$100 - $200</SelectItem>
                  <SelectItem value="200">$200+</SelectItem>
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Name A-Z</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="newest">Newest First</SelectItem>
                </SelectContent>
              </Select>

              <div className="flex border rounded-lg">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Display */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold">
              {selectedCategory === 'all' ? 'All Products' : `${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)} Products`}
            </h2>
            <p className="text-muted-foreground">
              Showing {filteredProducts.length} of {products.length} products
            </p>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold mb-2">No products found</h3>
              <p className="text-muted-foreground">Try adjusting your filters or search terms</p>
            </div>
          ) : (
            <div className={`grid gap-6 ${
              viewMode === 'grid' 
                ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
                : 'grid-cols-1'
            }`}>
              {filteredProducts.map((product) => (
                <Card key={product.id} className={`group hover:shadow-lg transition-shadow h-full flex flex-col ${
                  viewMode === 'list' ? 'flex-row' : ''
                }`}>
                  <CardContent className={`p-0 h-full flex flex-col ${viewMode === 'list' ? 'flex-row w-full' : ''}`}>
                    <div className={`relative overflow-hidden ${
                      viewMode === 'list' ? 'w-48 flex-shrink-0' : 'rounded-t-lg'
                    }`}>
                      <img
                        src={product.image_url || 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=400&fit=crop'}
                        alt={product.name}
                        className={`object-cover group-hover:scale-105 transition-transform duration-300 ${
                          viewMode === 'list' ? 'w-full h-full' : 'w-full h-48'
                        }`}
                      />
                      <div className="absolute top-3 left-3">
                        <Badge variant={(product.stock_quantity || 0) > 0 ? 'default' : 'destructive'}>
                          {(product.stock_quantity || 0) > 0 ? 'In Stock' : 'Out of Stock'}
                        </Badge>
                      </div>
                      <div className="absolute top-3 right-3">
                        <Badge variant="secondary">
                          {product.category || 'Uncategorized'}
                        </Badge>
                      </div>
                    </div>
                    <div className={`p-6 flex flex-col flex-1 ${viewMode === 'list' ? 'justify-between' : ''}`}>
                      <div className="flex-1 flex flex-col">
                        <h3 className="font-semibold text-lg leading-tight mb-2 line-clamp-2 h-14 flex items-start">{product.name}</h3>
                        <p className="text-muted-foreground text-sm line-clamp-3 mb-4 flex-1">
                          {product.description}
                        </p>
                        <div className="flex items-center justify-between mb-4 mt-auto">
                          <div className="space-y-1">
                            <span className="text-2xl font-bold text-primary">
                              ${product.price}
                            </span>
                            <p className="text-xs text-muted-foreground">
                              Stock: {product.stock_quantity || 0}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="mt-auto pt-2">
                        <div className="flex gap-2 w-full">
                          <Button size="sm" variant="outline" className="flex-1 h-10" asChild>
                            <Link to={`/product/${product.id}`}>
                              <Eye className="h-4 w-4 mr-1" />
                              View
                            </Link>
                          </Button>
                          <Button size="sm" className="flex-1 h-10" disabled={(product.stock_quantity || 0) === 0}>
                            <ShoppingCart className="h-4 w-4 mr-1" />
                            Add to Cart
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Categories

