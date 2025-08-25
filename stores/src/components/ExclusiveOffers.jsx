import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Clock, Star, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const ExclusiveOffers = () => {
  const offers = [
    {
      id: 1,
      title: "Flash Sale - 50% Off Electronics",
      description: "Limited time offer on premium headphones, smartwatches, and more!",
      discount: "50% OFF",
      originalPrice: "$299.99",
      salePrice: "$149.99",
      timeLeft: "2h 15m",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
      badge: "Flash Sale",
      badgeColor: "destructive",
      productId: 1, // Links to Premium Wireless Headphones
      category: "electronics"
    },
    {
      id: 2,
      title: "Smart Fitness Watch - Special Deal",
      description: "Get the latest smartwatch with health tracking features at an amazing price",
      discount: "20% OFF",
      originalPrice: "$249.99",
      salePrice: "$199.99",
      timeLeft: "1d 8h",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",
      badge: "Limited Time",
      badgeColor: "secondary",
      productId: 2, // Links to Smart Fitness Watch
      category: "electronics"
    },
    {
      id: 3,
      title: "Summer Backpack Collection - 25% Off",
      description: "Stylish and functional backpacks perfect for travel and daily use",
      discount: "25% OFF",
      originalPrice: "$119.99",
      salePrice: "$89.99",
      timeLeft: "3d 12h",
      image: "https://images.unsplash.com/photo-1581044777550-4cfa68786b7a?w=400&h=300&fit=crop",
      badge: "Summer Sale",
      badgeColor: "default",
      productId: 3, // Links to Minimalist Backpack
      category: "fashion"
    },
    {
      id: 4,
      title: "Wireless Charging Pad - Best Price",
      description: "Fast wireless charging for all your devices with sleek design",
      discount: "30% OFF",
      originalPrice: "$69.99",
      salePrice: "$49.99",
      timeLeft: "5d 6h",
      image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=300&fit=crop",
      badge: "Best Deal",
      badgeColor: "outline",
      productId: 4, // Links to Wireless Charging Pad
      category: "electronics"
    },
    {
      id: 5,
      title: "Free Shipping Weekend",
      description: "Free shipping on all orders, no minimum purchase required",
      discount: "FREE SHIP",
      originalPrice: "$15.99",
      salePrice: "$0.00",
      timeLeft: "2d 4h",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop",
      badge: "Free Shipping",
      badgeColor: "secondary",
      productId: null, // General offer, links to all products
      category: "all"
    }
  ]

  const [currentOfferIndex, setCurrentOfferIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true)
      
      setTimeout(() => {
        setCurrentOfferIndex((prevIndex) => 
          prevIndex === offers.length - 1 ? 0 : prevIndex + 1
        )
        setIsAnimating(false)
      }, 300) // Half of the transition duration
    }, 4000) // Change every 4 seconds

    return () => clearInterval(interval)
  }, [offers.length])

  const currentOffer = offers[currentOfferIndex]

  const handleOfferClick = () => {
    if (currentOffer.productId) {
      // Navigate to specific product page
      return `/product/${currentOffer.productId}`
    } else {
      // Navigate to categories page for general offers
      return '/categories'
    }
  }

  return (
    <section className="py-12 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-2">Exclusive Offers</h2>
          <p className="text-muted-foreground">Limited time deals you don't want to miss</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className={`overflow-hidden transition-all duration-600 hover:shadow-xl cursor-pointer ${isAnimating ? 'opacity-50 scale-95' : 'opacity-100 scale-100'}`}>
            <CardContent className="p-0">
              <Link to={handleOfferClick()} className="block">
                <div className="flex flex-col md:flex-row">
                  {/* Image Section */}
                  <div className="md:w-1/2 relative">
                    <img
                      src={currentOffer.image}
                      alt={currentOffer.title}
                      className="w-full h-64 md:h-80 object-cover transition-transform duration-300 hover:scale-105"
                    />
                    <Badge 
                      variant={currentOffer.badgeColor}
                      className="absolute top-4 left-4 text-sm font-semibold"
                    >
                      {currentOffer.badge}
                    </Badge>
                  </div>

                  {/* Content Section */}
                  <div className="md:w-1/2 p-8 flex flex-col justify-center">
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>Ends in {currentOffer.timeLeft}</span>
                      </div>

                      <h3 className="text-2xl font-bold text-foreground hover:text-primary transition-colors">
                        {currentOffer.title}
                      </h3>

                      <p className="text-muted-foreground">
                        {currentOffer.description}
                      </p>

                      <div className="flex items-center space-x-4">
                        <div className="text-3xl font-bold text-destructive">
                          {currentOffer.discount}
                        </div>
                        <div className="space-y-1">
                          <div className="text-sm text-muted-foreground line-through">
                            {currentOffer.originalPrice}
                          </div>
                          <div className="text-xl font-bold text-foreground">
                            {currentOffer.salePrice}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4 pt-4">
                        <Button size="lg" className="flex-1 md:flex-none" asChild>
                          <Link to={handleOfferClick()}>
                            Shop Now
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Link>
                        </Button>
                        <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span>4.8 (2.1k reviews)</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </CardContent>
          </Card>

          {/* Offer Indicators */}
          <div className="flex justify-center space-x-2 mt-6">
            {offers.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentOfferIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 hover:scale-110 ${
                  index === currentOfferIndex 
                    ? 'bg-primary scale-125' 
                    : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
                aria-label={`Go to offer ${index + 1}`}
              />
            ))}
          </div>

          {/* Progress Bar */}
          <div className="mt-4 max-w-md mx-auto">
            <div className="w-full bg-muted rounded-full h-1">
              <div 
                className="bg-primary h-1 rounded-full transition-all duration-100 ease-linear"
                style={{
                  width: `${((currentOfferIndex + 1) / offers.length) * 100}%`
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ExclusiveOffers

