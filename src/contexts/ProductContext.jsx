import React, { createContext, useContext, useState, useEffect } from 'react';

const ProductContext = createContext();

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Load products from localStorage or initialize with sample data
    const savedProducts = localStorage.getItem('farmer-marketplace-products');
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      // Initialize with sample data
      const sampleProducts = [
        {
          id: 1,
          name: 'Fresh Organic Tomatoes',
          description: 'Freshly harvested organic tomatoes from our farm',
          price: 1.5,
          unit: 'per kg',
          category: 'Vegetables',
          farmer: 'John Smith',
          location: 'California, USA',
          image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400',
          available: 100,
          rating: 4.5,
          reviews: 23
        },
        {
          id: 2,
          name: 'Premium Wheat',
          description: 'High-quality wheat grain, perfect for baking',
          price: 1.80,
          unit: 'per kg',
          category: 'Grains',
          farmer: 'Sarah Johnson',
          location: 'Kansas, USA',
          image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=400',
          available: 500,
          rating: 4.8,
          reviews: 45
        },
        {
          id: 3,
          name: 'Fresh Apples',
          description: 'Crisp and sweet apples from our orchard',
          price: 1.20,
          unit: 'per kg',
          category: 'Fruits',
          farmer: 'Mike Wilson',
          location: 'Washington, USA',
          image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400',
          available: 200,
          rating: 4.3,
          reviews: 67
        },
        {
          id: 4,
          name: 'Basmati Rice',
          description: 'Premium Pakistani Basmati rice, long grain and aromatic',
          price: 1.5,
          unit: 'per kg',
          category: 'Grains',
          farmer: 'Ahmed Hassan',
          location: 'Punjab, Pakistan',
          image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400',
          available: 300,
          rating: 4.9,
          reviews: 89,
        },
        {
          id: 5,
          name: 'Fresh Mangoes',
          description: 'Sweet and juicy Pakistani mangoes, perfect for summer',
          price: 1.5,
          unit: 'per kg',
          category: 'Fruits',
          farmer: 'Fatima Ali',
          location: 'Sindh, Pakistan',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZXzFpZreTR03d3fIdYzffot4aR2PAX9b5qg&s',
          available: 150,
          rating: 4.7,
          reviews: 56,
        },
        {
          id: 6,
          name: 'Organic Onions',
          description: 'Fresh red onions from Pakistani farms',
          price: 0.5,
          unit: 'per kg',
          category: 'Vegetables',
          farmer: 'Muhammad Usman',
          location: 'Khyber Pakhtunkhwa, Pakistan',
          image: 'https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?w=400',
          available: 400,
          rating: 4.4,
          reviews: 34,
        },
        {
          id: 7,
          name: 'Fresh Potatoes',
          description: 'High-quality potatoes, perfect for cooking',
          price: 0.6,
          unit: 'per kg',
          category: 'Vegetables',
          farmer: 'Aisha Khan',
          location: 'Balochistan, Pakistan',
          image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=400',
          available: 250,
          rating: 4.6,
          reviews: 42,
        },
        {
          id: 8,
          name: 'Green Chilies',
          description: 'Spicy green chilies, perfect for Pakistani cuisine',
          price: 2.0,
          unit: 'per kg',
          category: 'Vegetables',
          farmer: 'Hassan Raza',
          location: 'Punjab, Pakistan',
          image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmPiSHUNRs9DRHPP6jy_iB64iPuVjHAOD_Jig3InZ1vJXmkE3lODsI9OtNPm3yR9KfbTs&usqp=CAU',
          available: 80,
          rating: 4.8,
          reviews: 28,
        },
        {
          id: 9,
          name: 'Fresh Coriander',
          description: 'Aromatic coriander leaves, freshly picked',
          price: 2.0,
          unit: 'per bunch',
          category: 'Herbs',
          farmer: 'Zainab Ahmed',
          location: 'Sindh, Pakistan',
          image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400',
          available: 60,
          rating: 4.5,
          reviews: 19,
        },
        {
          id: 10,
          name: 'Fresh Milk',
          description: 'Pure cow milk, fresh from the farm',
          price: 1.5,
          unit: 'per liter',
          category: 'Dairy',
          farmer: 'Ali Raza',
          location: 'Punjab, Pakistan',
          image: 'https://npr.brightspotcdn.com/dims4/default/448a835/2147483647/strip/true/crop/2121x1414+0+0/resize/880x587!/quality/90/?url=http%3A%2F%2Fnpr-brightspot.s3.amazonaws.com%2F4d%2F35%2Fc75430984b3f8168f7f676b502f4%2Fistock-1297005898.jpg',
          available: 120,
          rating: 4.7,
          reviews: 73,
        },
        {
          id: 11,
          name: 'Fresh Eggs',
          description: 'Farm-fresh chicken eggs, organic and nutritious',
          price: 1.5,
          unit: 'per dozen',
          category: 'Dairy',
          farmer: 'Sadia Khan',
          location: 'Khyber Pakhtunkhwa, Pakistan',
          image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400',
          available: 200,
          rating: 4.6,
          reviews: 51,
        },
        {
          id: 12,
          name: 'Fresh Spinach',
          description: 'Organic spinach leaves, rich in iron',
          price: 1.8,
          unit: 'per kg',
          category: 'Vegetables',
          farmer: 'Nadeem Ahmed',
          location: 'Punjab, Pakistan',
          image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400',
          available: 90,
          rating: 4.4,
          reviews: 37,
        },
        {
          id: 13,
          name: 'Fresh Ginger',
          description: 'Aromatic ginger root, perfect for cooking and tea',
          price: 1.6,
          unit: 'per kg',
          category: 'Herbs',
          farmer: 'Rashida Bibi',
          location: 'Sindh, Pakistan',
          image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400',
          available: 70,
          rating: 4.8,
          reviews: 44,
        },
        {
          id: 14,
          name: 'Fresh Garlic',
          description: 'Strong and aromatic garlic bulbs',
          price: 1.4,
          unit: 'per kg',
          category: 'Vegetables',
          farmer: 'Tariq Hussain',
          location: 'Balochistan, Pakistan',
          image: 'https://www.lauramali.com/wp-content/uploads/2022/03/garlic-925x595.jpg',
          available: 110,
          rating: 4.5,
          reviews: 29,
        },
        {
          id: 15,
          name: 'Fresh Lemons',
          description: 'Juicy Pakistani lemons, perfect for cooking and drinks',
          price: 3.0,
          unit: 'per kg',
          category: 'Fruits',
          farmer: 'Khalid Mahmood',
          location: 'Punjab, Pakistan',
          image: 'https://www.realsimple.com/thmb/o7HvRim5hPPc9d20pI_0quQJqwo=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/healthy-lemons-GettyImages-593303562-f7fffabbe18e44c096ebbaf3869e6c87.jpg',
          available: 180,
          rating: 4.6,
          reviews: 62,
        },
      ];

      setProducts(sampleProducts);
      localStorage.setItem('farmer-marketplace-products', JSON.stringify(sampleProducts));
    }
  }, []);

  const addProduct = (product) => {
    const newProduct = {
      ...product,
      id: Date.now(),
      rating: 0,
      reviews: 0,
    };
    const updatedProducts = [...products, newProduct];
    setProducts(updatedProducts);
    localStorage.setItem('farmer-marketplace-products', JSON.stringify(updatedProducts));
  };

  const updateProduct = (id, updatedProduct) => {
    const updatedProducts = products.map((product) =>
      product.id === id ? { ...product, ...updatedProduct } : product
    );
    setProducts(updatedProducts);
    localStorage.setItem('farmer-marketplace-products', JSON.stringify(updatedProducts));
  };

  const deleteProduct = (id) => {
    const updatedProducts = products.filter((product) => product.id !== id);
    setProducts(updatedProducts);
    localStorage.setItem('farmer-marketplace-products', JSON.stringify(updatedProducts));
  };

  const searchProducts = (query, filters = {}) => {
    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase());

      const matchesCategory = !filters.category || product.category === filters.category;
      const matchesPriceRange = !filters.maxPrice || product.price <= filters.maxPrice;

      return matchesSearch && matchesCategory && matchesPriceRange;
    });
  };

  const value = {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    searchProducts,
    loading,
  };

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
};