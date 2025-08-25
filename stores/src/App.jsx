import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './components/HomePage'
import ProductCatalog from './components/ProductCatalog'
import ProductDetail from './components/ProductDetail'
import ProductComparison from './components/ProductComparison'
import Categories from './components/Categories'
import Login from './components/Login'
import Register from './components/Register'
import UserProfile from './components/UserProfile'
import Cart from './components/Cart'
import Checkout from './components/Checkout'
import ApiTestPage from './components/ApiTestPage'
import { CartProvider } from './context/CartContext'
import { ComparisonProvider } from './context/ComparisonContext'
import { AuthProvider } from './context/AuthContext'
import './App.css'

function App() {
  return (
    <AuthProvider>
      <ComparisonProvider>
        <CartProvider>
          <Router>
            <div className="min-h-screen bg-background flex flex-col">
              <Header />
              
              {/* API Test Navigation */}
              <div className="bg-blue-50 border-b border-blue-200 px-4 py-2">
                <div className="container mx-auto">
                  <Link 
                    to="/api-test" 
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                  >
                    🔗 API Test Page - Test Backend Connection
                  </Link>
                </div>
              </div>
              
              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/products" element={<ProductCatalog />} />
                  <Route path="/categories" element={<Categories />} />
                  <Route path="/product/:id" element={<ProductDetail />} />
                  <Route path="/compare/:productIds" element={<ProductComparison />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/profile" element={<UserProfile />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/checkout" element={<Checkout />} />
                  <Route path="/api-test" element={<ApiTestPage />} />
                </Routes>
              </main>
              <Footer />
            </div>
          </Router>
        </CartProvider>
      </ComparisonProvider>
    </AuthProvider>
  )
}

export default App

