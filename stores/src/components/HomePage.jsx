import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Star, Truck, Shield, Headphones, RotateCcw, ShoppingCart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useTranslation } from 'react-i18next'
import ExclusiveOffers from './ExclusiveOffers'
import ContactForm from './ContactForm'
import CategoryNavigationBar from './CategoryNavigationBar'

const HomePage = () => {
  const { t } = useTranslation()
  const [activeFilter, setActiveFilter] = useState('featured')
  const [displayProducts, setDisplayProducts] = useState([])
  const [trendingProducts, setTrendingProducts] = useState([])

  useEffect(() => {
    fetchTrendingProducts()
  }, [])

  useEffect(() => {
    updateDisplayProducts()
  }, [activeFilter, trendingProducts])

  const fetchTrendingProducts = async () => {
    try {
      const [mostRequested, mostSearched, mostViewed] = await Promise.all([
        fetch('http://localhost:5001/products/trending?sort_by=request_count&limit=8').then(res => res.json()),
        fetch('http://localhost:5001/products/trending?sort_by=search_count&limit=8').then(res => res.json()),
        fetch('http://localhost:5001/products/trending?sort_by=view_count&limit=8').then(res => res.json())
      ])
      
      setTrendingProducts({
        most_requested: mostRequested,
        most_searched: mostSearched,
        trending: mostViewed
      })
    } catch (error) {
      console.error('Error fetching trending products:', error)
    }
  }

  const updateDisplayProducts = () => {
    switch (activeFilter) {
      case 'most_requested':
        setDisplayProducts(trendingProducts.most_requested || [])
        break
      case 'most_searched':
        setDisplayProducts(trendingProducts.most_searched || [])
        break
      case 'trending':
        setDisplayProducts(trendingProducts.trending || [])
        break
      default:
        setDisplayProducts(featuredProducts)
    }
  }
  const featuredProducts = [
    {
      id: 1,
      name: 'Premium Wireless Headphones',
      price: 299.99,
      originalPrice: 399.99,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
      rating: 4.8,
      reviews: 124,
      badge: 'Best Seller'
    },
    {
      id: 2,
      name: 'Smart Fitness Watch',
      price: 199.99,
      originalPrice: 249.99,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
      rating: 4.6,
      reviews: 89,
      badge: 'New'
    },
    {
      id: 3,
      name: 'Minimalist Backpack',
      price: 89.99,
      originalPrice: 119.99,
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
      rating: 4.7,
      reviews: 156,
      badge: 'Sale'
    },
    {
      id: 4,
      name: 'Wireless Charging Pad',
      price: 49.99,
      originalPrice: 69.99,
      image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=400&fit=crop',
      rating: 4.5,
      reviews: 67,
      badge: 'Popular'
    }
  ]

  const categories = [
    {
      name: t('electronics'),
      image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=300&h=200&fit=crop',
      count: '500+ products'
    },
    {
      name: t('fashion'),
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&h=200&fit=crop',
      count: '800+ products'
    },
    {
      name: t('electricalTools'),
      image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=300&h=200&fit=crop',
      count: '4+ products'
    },
    {
      name: t('kitchenTools'),
      image: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=300&h=200&fit=crop',
      count: '5+ products'
    },
    {
      name: 'Home & Garden',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop',
      count: '300+ products'
    },
    {
      name: 'Sports',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop',
      count: '200+ products'
    }
  ]

  const features = [
    {
      icon: Truck,
      title: t('freeShipping'),
      description: t('freeShippingDesc')
    },
    {
      icon: Shield,
      title: t('securePayment'),
      description: t('securePaymentDesc')
    },
    {
      icon: Headphones,
      title: t('support247'),
      description: t('support247Desc')
    },
    {
      icon: RotateCcw,
      title: t('easyReturns'),
      description: t('easyReturnsDesc')
    }
  ]

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary/10 to-primary/5 py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge variant="secondary" className="w-fit">
                {t('newCollection')}
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                {t('discoverStyle')}
              </h1>
              <p className="text-lg text-muted-foreground max-w-md">
                {t('exploreCollection')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild>
                  <Link to="/products">
                    {t('shopNow')}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg">
                  {t('viewLookbook')}
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=600&fit=crop"
                alt="Hero Product"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-background p-4 rounded-xl shadow-lg border">
                <div className="flex items-center space-x-2">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-sm font-medium">4.9/5 (2.1k reviews)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold text-lg">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Exclusive Offers Section */}
      <ExclusiveOffers />

      {/* Category Navigation Bar */}
      <CategoryNavigationBar />

      {/* Featured Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('featuredProducts')}</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t('featuredProductsDesc')}
            </p>
          </div>

          {/* Product Filter Tabs */}
          <div className="flex justify-center mb-8">
            <div className="flex space-x-2 bg-muted p-1 rounded-lg">
              <Button
                variant={activeFilter === 'featured' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setActiveFilter('featured')}
              >
                {t('featured')}
              </Button>
              <Button
                variant={activeFilter === 'most_requested' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setActiveFilter('most_requested')}
              >
                {t('mostRequested')}
              </Button>
              <Button
                variant={activeFilter === 'most_searched' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setActiveFilter('most_searched')}
              >
                {t('mostSearched')}
              </Button>
              <Button
                variant={activeFilter === 'trending' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setActiveFilter('trending')}
              >
                {t('trending')}
              </Button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayProducts.map((product) => (
              <Card key={product.id} className="group hover:shadow-lg transition-shadow h-full flex flex-col">
                <CardContent className="p-0 h-full flex flex-col">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <Badge 
                      variant={product.badge === 'Sale' ? 'destructive' : 'secondary'}
                      className="absolute top-3 left-3"
                    >
                      {product.badge}
                    </Badge>
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                    <div className="flex-1 flex flex-col">
                      <h3 className="font-semibold text-lg leading-tight mb-2 line-clamp-2 h-14 flex items-start">{product.name}</h3>
                      <div className="flex items-center space-x-2 mb-4">
                        <div className="flex text-yellow-400">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'fill-current' : ''}`} 
                            />
                          ))}
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {product.rating} ({product.reviews})
                        </span>
                      </div>
                      <div className="flex items-center justify-between mb-4 mt-auto">
                        <div className="space-x-2">
                          <span className="text-xl font-bold">${product.price}</span>
                          {product.originalPrice && (
                            <span className="text-sm text-muted-foreground line-through">
                              ${product.originalPrice}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="mt-auto pt-2 space-y-2">
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="flex-1 h-10" asChild>
                          <Link to={`/product/${product.id}`}>{t('viewProduct')}</Link>
                        </Button>
                        <Button size="sm" className="flex-1 h-10">
                          <ShoppingCart className="h-4 w-4 mr-1" />
                          {t('addToCart')}
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button size="lg" variant="outline" asChild>
              <Link to="/products">
                View All Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('shopByCategory')}</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t('shopByCategoryDesc')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <Link key={index} to={`/products?category=${category.name.toLowerCase()}`}>
                <Card className="group hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="p-0">
                    <div className="relative overflow-hidden rounded-t-lg">
                      <img
                        src={category.image}
                        alt={category.name}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
                      <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                        <h3 className="text-xl font-bold mb-1">{category.name}</h3>
                        <p className="text-sm opacity-90">{category.count}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <ContactForm />
    </div>
  )
}

export default HomePage

