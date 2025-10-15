import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useProducts } from '../contexts/ProductContext';

const Home = () => {
  const navigate = useNavigate();
  const { products } = useProducts();

  const handleProductClick = (productId) => {
    navigate(`/product/${productId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-green-600 to-green-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Nizamani Farm Marketplace
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-green-100">
              Connect directly with farmers and buyers for transparent, profitable transactions
            </p>
            <p className="text-lg mb-8 text-green-200">
              From Punjab to Sindh, KPK to Balochistan - Fresh produce from across Pakistan
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => navigate('/register')}
                className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition duration-300"
              >
                Join as Farmer/Buyer
              </button>
              <button 
                onClick={() => navigate('/login')}
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-600 transition duration-300"
              >
                Login
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Featured Pakistani Products */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Featured Pakistani Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.filter(p => p.location.includes('Pakistan')).slice(0, 8).map((product) => (
              <div 
                key={product.id}
                onClick={() => handleProductClick(product.id)}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition duration-300 cursor-pointer transform hover:-translate-y-1"
              >
                <div className="aspect-w-16 aspect-h-9">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
                  
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-2xl font-bold text-green-600">
                      PKR {Math.round(product.price * 270)} {product.unit}
                    </span>
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                      {product.category}
                    </span>
                  </div>

                  <div className="flex items-center mb-2">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                        </svg>
                      ))}
                    </div>
                    <span className="text-gray-500 text-sm ml-2">({product.reviews} reviews)</span>
                  </div>

                  <div className="text-sm text-gray-500 mb-2">
                    By {product.farmer} • {product.location}
                  </div>
                  <div className="text-sm text-gray-500">
                    Available: {product.available} {product.unit}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* View All Products Button */}
          <div className="text-center mt-8">
            <button 
              onClick={() => navigate('/products')}
              className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition duration-300"
            >
              View All Products
            </button>
          </div>
        </div>


        {/* Pakistani Regions Section */}
        <div className="mt-16 mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Products from Across Pakistan</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🌾</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Punjab</h3>
              <p className="text-gray-600 text-sm">Wheat, Rice, Vegetables, Dairy</p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🥭</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Sindh</h3>
              <p className="text-gray-600 text-sm">Mangoes, Rice, Herbs, Spices</p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🥔</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">KPK</h3>
              <p className="text-gray-600 text-sm">Potatoes, Onions, Fruits</p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🌶️</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Balochistan</h3>
              <p className="text-gray-600 text-sm">Chilies, Garlic, Potatoes</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Home;
