import { Link } from 'react-router-dom'
import { Shirt, Crown, Baby, Tag, Watch, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

const CategoryNavigationBar = () => {
  const categories = [
    {
      name: "Men's Clothing",
      icon: Shirt,
      path: "/products?category=men",
      color: "bg-blue-500 hover:bg-blue-600",
      textColor: "text-blue-600",
      bgColor: "bg-blue-50 hover:bg-blue-100"
    },
    {
      name: "Women's Clothing", 
      icon: Crown,
      path: "/products?category=women",
      color: "bg-pink-500 hover:bg-pink-600",
      textColor: "text-pink-600",
      bgColor: "bg-pink-50 hover:bg-pink-100"
    },
    {
      name: "Children's Clothing",
      icon: Baby,
      path: "/products?category=children",
      color: "bg-green-500 hover:bg-green-600",
      textColor: "text-green-600",
      bgColor: "bg-green-50 hover:bg-green-100"
    },
    {
      name: "Sales",
      icon: Tag,
      path: "/products?sale=true",
      color: "bg-red-500 hover:bg-red-600",
      textColor: "text-red-600",
      bgColor: "bg-red-50 hover:bg-red-100"
    },
    {
      name: "Accessories",
      icon: Watch,
      path: "/products?category=accessories",
      color: "bg-purple-500 hover:bg-purple-600",
      textColor: "text-purple-600",
      bgColor: "bg-purple-50 hover:bg-purple-100"
    },
    {
      name: "Skin Care",
      icon: Sparkles,
      path: "/products?category=skin-care",
      color: "bg-orange-500 hover:bg-orange-600",
      textColor: "text-orange-600",
      bgColor: "bg-orange-50 hover:bg-orange-100"
    }
  ]

  return (
    <section className="py-8 bg-background border-t border-b border-border">
      <div className="container mx-auto px-4">
        <div className="text-center mb-6">
          <h3 className="text-xl font-semibold mb-2">Shop by Category</h3>
          <p className="text-muted-foreground text-sm">
            Discover our curated collections for every style and occasion
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category, index) => (
            <Link
              key={index}
              to={category.path}
              className="group"
            >
              <div className={`${category.bgColor} rounded-xl p-4 text-center transition-all duration-300 hover:shadow-lg hover:scale-105 border border-border/50`}>
                <div className={`w-12 h-12 ${category.color} rounded-full flex items-center justify-center mx-auto mb-3 transition-colors duration-300`}>
                  <category.icon className="h-6 w-6 text-white" />
                </div>
                <h4 className={`font-medium text-sm ${category.textColor} group-hover:font-semibold transition-all duration-300`}>
                  {category.name}
                </h4>
              </div>
            </Link>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          <Button variant="outline" size="sm" asChild>
            <Link to="/products">
              View All Products
            </Link>
          </Button>
          <Button variant="outline" size="sm" asChild>
            <Link to="/products?featured=true">
              Featured Items
            </Link>
          </Button>
          <Button variant="outline" size="sm" asChild>
            <Link to="/products?new=true">
              New Arrivals
            </Link>
          </Button>
          <Button variant="outline" size="sm" asChild>
            <Link to="/products?sale=true">
              Sale Items
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

export default CategoryNavigationBar

