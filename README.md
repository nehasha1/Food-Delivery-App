# Food Delivery Website

A modern, responsive food delivery website built with React.js and React Router. This application features a complete e-commerce experience for ordering food from multiple restaurants.

## 🚀 Features

### Core Functionality
- **Multi-page Navigation**: Seamless routing between different sections
- **Restaurant Browsing**: Browse and search through multiple restaurants with filtering options
- **Menu Display**: View detailed restaurant menus with item descriptions and pricing
- **Shopping Cart**: Add items to cart, modify quantities, and proceed to checkout
- **User Authentication**: Login and signup pages with form validation

### User Experience
- **Responsive Design**: Mobile-first approach with responsive grid layouts
- **Modern UI/UX**: Clean, intuitive interface with hover effects and smooth transitions
- **Search & Filter**: Search restaurants by name or cuisine type with sorting options
- **Interactive Cart**: Real-time cart updates with quantity management

### Technical Features
- **React Context**: Global state management for cart functionality
- **React Router**: Client-side routing for SPA experience
- **Component Architecture**: Modular, reusable components
- **Form Validation**: Input validation with user feedback

## 🛠️ Tech Stack

- **Frontend**: React.js 18
- **Routing**: React Router DOM
- **Build Tool**: Vite
- **Icons**: Lucide React
- **Styling**: CSS3 with modern features (Grid, Flexbox)
- **State Management**: React Context API

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx      # Navigation header
│   └── Footer.jsx      # Page footer
├── pages/              # Main application pages
│   ├── Home.jsx        # Landing page with hero section
│   ├── Restaurants.jsx # Restaurant listing with filters
│   ├── RestaurantMenu.jsx # Individual restaurant menu
│   ├── Cart.jsx        # Shopping cart page
│   ├── Login.jsx       # User login form
│   └── Signup.jsx      # User registration form
├── context/            # React Context providers
│   └── CartContext.jsx # Global cart state management
├── utils/              # Utility functions and data
│   └── mockData.js     # Sample restaurant and menu data
└── App.jsx             # Main application component
```

## 🎯 Key Pages

1. **Homepage** (`/`) - Hero section, featured restaurants, and food categories
2. **Restaurants** (`/restaurants`) - Browse all restaurants with search and filtering
3. **Restaurant Menu** (`/restaurant/:id`) - View specific restaurant menu and add items to cart
4. **Shopping Cart** (`/cart`) - Review order, modify quantities, and checkout
5. **Login** (`/login`) - User authentication with form validation
6. **Signup** (`/signup`) - New user registration

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd food-delivery-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## 🎨 Design Highlights

- **Color Scheme**: Orange (#ff6b35) primary color with professional gradients
- **Typography**: Clean, readable fonts with proper hierarchy
- **Components**: Card-based layouts with subtle shadows and hover effects
- **Responsive**: Mobile-first design that works on all screen sizes

## 📱 Responsive Features

- Flexible grid layouts that adapt to screen size
- Mobile-optimized navigation and forms
- Touch-friendly buttons and interactive elements
- Optimized images and loading states

## 🔮 Future Enhancements

- User authentication backend integration
- Payment processing integration
- Real-time order tracking
- Restaurant admin panel
- User review and rating system
- Map integration for delivery tracking
- Push notifications for order updates

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
