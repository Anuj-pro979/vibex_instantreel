# VibeX Unified Application

A complete booking and profile management system for content creators and event planning services.

## 🚀 Features

### Core Functionality
- **User Authentication** - Login/Register with session management
- **Creator Discovery** - Browse and filter content creators
- **Booking System** - Book creators with date/time selection
- **Shopping Cart** - Add multiple bookings to cart
- **Checkout Process** - Complete payment and order placement
- **Profile Management** - View creator profiles and portfolios

### Key Components
- **Responsive Design** - Works on desktop and mobile
- **Glassmorphism UI** - Modern, elegant interface
- **Real-time Updates** - Live cart updates and session sync
- **Location Services** - Find nearby creators
- **Payment Integration** - Multiple payment methods
- **Order Tracking** - View booking history

## 📁 Project Structure

```
vibex-unified/
├── assets/
│   ├── css/
│   │   └── main.css          # Unified stylesheet
│   ├── js/
│   │   ├── config.js         # App configuration
│   │   ├── auth-session.js   # Session management
│   │   └── app.js            # Main application logic
│   └── images/               # Image assets
├── login.html                # Authentication page
├── index.html                # Main dashboard
├── booking.html              # Creator discovery & booking
├── profile.html              # Creator profile view
├── cart.html                 # Shopping cart
├── checkout.html             # Payment & order completion
└── README.md                 # This file
```

## 🛠️ Setup & Installation

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (for development)

### Quick Start
1. Clone or download the project
2. Serve the files using a local web server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using PHP
   php -S localhost:8000
   ```
3. Open `http://localhost:8000` in your browser
4. Start with `login.html` for authentication

## 🔧 Configuration

### App Configuration (`assets/js/config.js`)
```javascript
window.APP_CONFIG = {
  USE_DUMMY_AUTH: true,  // Set to false for production
  FIREBASE: {
    // Firebase configuration placeholders
  }
};
```

### Authentication
- **Dummy Mode**: Set `USE_DUMMY_AUTH: true` for development
- **Production**: Set `USE_DUMMY_AUTH: false` and configure Firebase

## 📱 User Journey

### 1. Authentication
- **Entry Point**: `login.html`
- **Features**: Email/phone registration, Google OAuth, session management
- **Redirect**: Authenticated users go to `index.html`

### 2. Dashboard (`index.html`)
- **Features**: Hero section, promo banners, discovery cards
- **Navigation**: Quick access to booking, cart, and profile
- **Responsive**: Mobile-friendly navigation

### 3. Creator Discovery (`booking.html`)
- **Features**: Search, filters, location-based discovery
- **Actions**: View profiles, add to cart, quick booking
- **Data**: Mock creator data with availability

### 4. Creator Profile (`profile.html`)
- **Features**: Portfolio, reviews, availability calendar
- **Actions**: Book creator, follow, view media
- **Tabs**: Reels, photos, reviews, availability

### 5. Shopping Cart (`cart.html`)
- **Features**: Review bookings, edit details, remove items
- **Actions**: Continue shopping, proceed to checkout
- **Pricing**: Dynamic pricing with discounts

### 6. Checkout (`checkout.html`)
- **Features**: Payment processing, order confirmation
- **Payment Methods**: Card, UPI, Net Banking, Wallet
- **Security**: SSL encryption, secure form validation

## 🔐 Authentication System

### Session Management
- **Storage**: `localStorage` with key `vibeX_user_session`
- **Legacy Support**: Migrates old `user` key
- **Cross-tab Sync**: Storage events for real-time updates
- **Auto-logout**: Session timeout handling

### User Data Structure
```javascript
{
  uid: "vx-1234567890-abc123",
  name: "John Doe",
  email: "john@example.com",
  phone: "+91 98765 43210",
  address: "123 Main St, City",
  loginMethod: "email",
  loginTime: "2024-01-01T00:00:00.000Z",
  lastActivity: "2024-01-01T00:00:00.000Z"
}
```

## 💾 Data Storage

### LocalStorage Keys
- `vibeX_user_session` - Current user session
- `cart` - Shopping cart items
- `user_bookings` - User's booking history
- `user_orders` - Completed orders
- `booking_draft` - Draft booking form data

### Data Structures

#### Cart Item
```javascript
{
  makerId: "m1",
  makerName: "Creator Name",
  makerAvatar: "avatar.jpg",
  date: "2024-12-25",
  time: "10:00-12:00",
  location: "Event Location",
  duration: 4,
  price: 4500,
  addedAt: "2024-01-01T00:00:00.000Z"
}
```

#### Order
```javascript
{
  orderId: "VX-1234567890",
  items: [...cartItems],
  customer: {...customerInfo},
  payment: {...paymentInfo},
  pricing: {...pricingBreakdown},
  status: "confirmed",
  createdAt: "2024-01-01T00:00:00.000Z"
}
```

## 🎨 Styling & Theming

### CSS Variables
```css
:root {
  --primary-red: #ff3b3b;
  --dark-red: #cc0000;
  --glass-bg: rgba(20, 20, 20, 0.85);
  --glass-border: rgba(255, 255, 255, 0.1);
  --text-primary: #ffffff;
  --text-secondary: rgba(255, 255, 255, 0.7);
  --success-color: #28a745;
}
```

### Responsive Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔌 API Integration

### Mock Data Service
- **Creators**: Sample creator profiles with availability
- **Bookings**: Simulated booking API calls
- **Payments**: Mock payment processing
- **Location**: Geolocation API integration

### Future Integrations
- **Firebase**: Real-time database and authentication
- **Stripe**: Payment processing
- **Maps API**: Location services
- **Cloud Storage**: Media file hosting

## 🚀 Performance Optimizations

### Code Splitting
- Modular JavaScript architecture
- Lazy loading for non-critical components
- Optimized asset loading

### Caching
- LocalStorage for user data
- Session storage for temporary data
- Browser caching for static assets

### Responsive Images
- Optimized image formats
- Lazy loading for portfolio images
- Responsive image sizing

## 🧪 Testing

### Development Testing
- Browser developer tools
- LocalStorage inspection
- Network tab monitoring
- Console error checking

### User Testing Scenarios
1. **New User Registration**
2. **Creator Discovery & Booking**
3. **Cart Management**
4. **Checkout Process**
5. **Profile Viewing**

## 🐛 Troubleshooting

### Common Issues

#### Session Not Persisting
- Check localStorage availability
- Verify AuthSession initialization
- Clear browser cache and localStorage

#### Cart Not Updating
- Check localStorage permissions
- Verify event listeners
- Check console for JavaScript errors

#### Payment Processing Fails
- Verify form validation
- Check payment method selection
- Review network connectivity

### Debug Mode
Enable debug logging by setting:
```javascript
window.DEBUG = true;
```

## 📈 Future Enhancements

### Phase 2 Features
- **Real-time Chat** - Direct messaging with creators
- **Video Calls** - Pre-booking consultations
- **Reviews & Ratings** - User feedback system
- **Loyalty Program** - Points and rewards
- **Analytics Dashboard** - Usage statistics

### Technical Improvements
- **PWA Support** - Offline functionality
- **Push Notifications** - Booking reminders
- **Advanced Search** - AI-powered recommendations
- **Multi-language** - Internationalization
- **Accessibility** - WCAG compliance

## 📄 License

This project is for demonstration purposes. Please ensure proper licensing for production use.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For questions or issues:
- Check the troubleshooting section
- Review browser console for errors
- Ensure all dependencies are loaded
- Verify localStorage permissions

---

**VibeX Unified Application** - Creating unforgettable experiences through seamless booking and professional content creation.

