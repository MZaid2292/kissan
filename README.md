# FarmDirect - Farmer to Buyer Marketplace

A modern web platform that connects farmers directly with buyers, enabling transparent and profitable transactions without middlemen.

## Features

### 🚀 Core Functionality
- **User Authentication**: Separate registration for farmers and buyers
- **Product Management**: Farmers can list, update, and manage their products
- **Advanced Search**: Filter products by category, price range, and keywords
- **Real-time Chat**: Direct communication between farmers and buyers
- **Shopping Cart**: Add products to cart for easy purchasing
- **Dashboard**: Comprehensive dashboard for managing products and interactions

### 🎨 Modern UI/UX
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Material-UI Components**: Beautiful, accessible interface
- **Intuitive Navigation**: Easy-to-use navigation with sidebar
- **Product Cards**: Attractive product display with images and ratings

### 💾 Data Persistence
- **Local Storage**: All data is stored in browser's local storage
- **Sample Data**: Pre-loaded with sample products for demonstration
- **User Management**: Secure user registration and authentication

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd farmer-marketplace
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   └── Layout.jsx          # Main layout with navigation
├── contexts/
│   ├── AuthContext.jsx     # Authentication state management
│   └── ProductContext.jsx  # Product data management
├── pages/
│   ├── Home.jsx           # Landing page with featured products
│   ├── Login.jsx          # User login page
│   ├── Register.jsx     # User registration page
│   ├── Products.jsx      # Product listing with search/filter
│   ├── ProductDetail.jsx # Individual product view
│   ├── Dashboard.jsx     # User dashboard
│   ├── Chat.jsx          # Messaging system
│   └── Profile.jsx       # User profile management
└── App.jsx               # Main application component
```

## Key Features Explained

### 🔐 Authentication System
- **User Types**: Farmers, Buyers, or Both
- **Registration**: Complete profile setup with location and contact info
- **Login/Logout**: Secure session management
- **Profile Management**: Update user information

### 🛍️ Product Management
- **Product Listing**: View all available products with images
- **Search & Filter**: Find products by name, category, or price
- **Product Details**: Comprehensive product information
- **Add Products**: Farmers can list new products
- **Product Categories**: Vegetables, Fruits, Grains, Dairy, Meat, Herbs

### 💬 Communication
- **Direct Messaging**: Chat between farmers and buyers
- **Conversation Management**: Organized chat interface
- **Message History**: Persistent message storage

### 📊 Dashboard
- **My Products**: Manage listed products (for farmers)
- **Shopping Cart**: Track selected items (for buyers)
- **Messages**: View all conversations
- **Profile**: Update account information

## Technology Stack

- **Frontend**: React 19 with Vite
- **UI Framework**: Material-UI (MUI)
- **Routing**: React Router DOM
- **State Management**: React Context API
- **Styling**: Emotion (CSS-in-JS)
- **Icons**: Material-UI Icons

## Sample Data

The application comes with pre-loaded sample data:
- **3 Sample Products**: Tomatoes, Wheat, and Apples
- **Product Images**: High-quality images from Unsplash
- **Realistic Pricing**: Market-appropriate pricing
- **Farmer Information**: Sample farmer profiles

## Browser Storage

All data is stored in the browser's local storage:
- **Users**: `farmer-marketplace-users`
- **Products**: `farmer-marketplace-products`
- **Messages**: `farmer-marketplace-messages`
- **Cart**: `farmer-marketplace-cart`

## Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Adding New Features
1. Create new components in `src/components/`
2. Add new pages in `src/pages/`
3. Update routing in `src/App.jsx`
4. Add new context providers if needed

## Future Enhancements

- **Backend Integration**: Connect to a real database
- **Payment Processing**: Integrate payment gateways
- **Image Upload**: Allow farmers to upload product images
- **Notifications**: Real-time notifications for messages
- **Reviews & Ratings**: Product review system
- **Order Management**: Complete order processing workflow
- **Mobile App**: React Native mobile application

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please open an issue in the repository.

---

**FarmDirect** - Connecting farmers and buyers for a better tomorrow! 🌱



<img width="959" height="409" alt="image" src="https://github.com/user-attachments/assets/7da9d59b-0454-4329-b5b1-756454baf4fa" />
<img width="959" height="407" alt="image" src="https://github.com/user-attachments/assets/44d91265-776e-4f4d-8ba9-eac5371401ff" />
<img width="959" height="416" alt="image" src="https://github.com/user-attachments/assets/f427bd99-3601-460b-a1a2-9ba72537dd59" />
<img width="958" height="422" alt="image" src="https://github.com/user-attachments/assets/f82ff307-dea0-49e9-8abd-b2aaa5c40768" />
<img width="959" height="410" alt="image" src="https://github.com/user-attachments/assets/d40b51c4-8e4e-4a7e-a9be-a4481d459356" />






