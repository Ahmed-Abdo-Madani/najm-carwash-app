# Quickstart Guide: Najm Car Wash Mobile Web App

**Date**: November 9, 2025  
**Feature**: 001-najm-carwash-app  
**Target Audience**: Developers setting up the project for the first time

---

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: v18.0.0 or higher ([Download](https://nodejs.org/))
- **npm**: v9.0.0 or higher (comes with Node.js)
- **Git**: For version control ([Download](https://git-scm.com/))
- **Code Editor**: VS Code recommended ([Download](https://code.visualstudio.com/))

**Optional**:
- **iOS Device or Simulator**: For testing iOS-style UI
- **Android Device**: For testing mobile responsiveness

---

## Project Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd najm-car-spec
git checkout 001-najm-carwash-app
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- React 18.2+
- Vite 5.0+
- React Router 6+
- i18next & react-i18next
- Zustand
- date-fns
- React Hook Form
- Tailwind CSS 3+

### 3. Copy Logo Asset

Copy the Najm logo to the public directory:

```bash
# Windows (PowerShell)
Copy-Item "C:\Users\Design_Bench_12\Desktop\khayal\SVG\najm-logo.svg" -Destination ".\public\najm-logo.svg"

# macOS/Linux
cp ~/Desktop/khayal/SVG/najm-logo.svg ./public/najm-logo.svg
```

### 4. Environment Configuration

Create a `.env` file in the root directory (optional for demo):

```bash
# .env
VITE_APP_NAME=Najm Car Wash
VITE_APP_VERSION=1.0.0
VITE_DEFAULT_LANGUAGE=ar
```

---

## Development

### Start Development Server

```bash
npm run dev
```

The app will be available at: **http://localhost:5173**

The development server features:
- ⚡ Hot Module Replacement (HMR)
- 🔄 Automatic browser refresh
- 📱 Mobile viewport testing tools
- 🐛 Source maps for debugging

### Build for Production

```bash
npm run build
```

Production build will be generated in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

Preview the production build locally at: **http://localhost:4173**

---

## Project Structure

```
najm-car-spec/
├── public/               # Static assets
│   └── najm-logo.svg    # Najm logo
│
├── src/
│   ├── main.jsx         # App entry point
│   ├── App.jsx          # Root component
│   │
│   ├── components/      # Reusable UI components
│   │   ├── common/      # Generic components (Button, Input, etc.)
│   │   ├── booking/     # Booking-specific components
│   │   └── subscription/ # Subscription components
│   │
│   ├── pages/           # Page-level components (routes)
│   │   ├── Home.jsx
│   │   ├── Booking.jsx
│   │   ├── Subscriptions.jsx
│   │   ├── Profile.jsx
│   │   └── MyBookings.jsx
│   │
│   ├── store/           # Zustand state management
│   │   ├── bookingStore.js
│   │   ├── subscriptionStore.js
│   │   ├── userStore.js
│   │   └── uiStore.js
│   │
│   ├── services/        # Business logic & mock data
│   │   ├── mockData.js
│   │   ├── bookingService.js
│   │   ├── subscriptionService.js
│   │   ├── validationService.js
│   │   └── storageService.js
│   │
│   ├── i18n/            # Internationalization
│   │   ├── index.js
│   │   └── locales/
│   │       ├── ar.json  # Arabic translations
│   │       └── en.json  # English translations
│   │
│   ├── hooks/           # Custom React hooks
│   ├── styles/          # Global styles & theme
│   └── utils/           # Utility functions
│
├── tests/               # Test files
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind configuration
├── package.json
└── README.md
```

---

## Key Technologies

### React 18

**What**: JavaScript library for building user interfaces  
**Why**: Component-based, efficient rendering, large ecosystem  
**Docs**: https://react.dev/

**Key Concepts**:
- Functional components with hooks
- Props and state management
- Component lifecycle

### Vite

**What**: Next-generation frontend build tool  
**Why**: Lightning-fast dev server, optimized builds  
**Docs**: https://vitejs.dev/

**Features**:
- Instant server start
- Hot Module Replacement (HMR)
- Optimized production builds

### Tailwind CSS

**What**: Utility-first CSS framework  
**Why**: Rapid styling, mobile-first, customizable  
**Docs**: https://tailwindcss.com/

**Custom Configuration**:
```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#192341',    // Najm dark blue
        background: '#FFFFFF'  // White
      }
    }
  }
}
```

### i18next

**What**: Internationalization framework  
**Why**: Arabic/English support, RTL handling  
**Docs**: https://www.i18next.com/

**Usage**:
```javascript
import { useTranslation } from 'react-i18next';

function Component() {
  const { t, i18n } = useTranslation();
  
  return <h1>{t('welcome')}</h1>;
}
```

### Zustand

**What**: Lightweight state management  
**Why**: Simple API, no boilerplate, performant  
**Docs**: https://zustand-demo.pmnd.rs/

**Usage**:
```javascript
import { useBookingStore } from './store/bookingStore';

function Component() {
  const { bookings, addBooking } = useBookingStore();
  // Use state...
}
```

---

## Common Development Tasks

### Adding a New Page

1. Create page component in `src/pages/`:
   ```jsx
   // src/pages/NewPage.jsx
   export default function NewPage() {
     return <div>New Page</div>;
   }
   ```

2. Add route in `src/App.jsx`:
   ```jsx
   <Route path="/new-page" element={<NewPage />} />
   ```

3. Add navigation in `BottomNav.jsx` if needed

### Adding Translations

1. Edit `src/i18n/locales/ar.json`:
   ```json
   {
     "newFeature": {
       "title": "العنوان الجديد"
     }
   }
   ```

2. Edit `src/i18n/locales/en.json`:
   ```json
   {
     "newFeature": {
       "title": "New Title"
     }
   }
   ```

3. Use in component:
   ```jsx
   const { t } = useTranslation();
   <h1>{t('newFeature.title')}</h1>
   ```

### Creating a New Component

1. Create component file:
   ```jsx
   // src/components/common/MyComponent.jsx
   export default function MyComponent({ children }) {
     return (
       <div className="p-4 bg-white rounded-lg">
         {children}
       </div>
     );
   }
   ```

2. Import and use:
   ```jsx
   import MyComponent from './components/common/MyComponent';
   
   <MyComponent>Content</MyComponent>
   ```

### Adding Mock Data

Edit `src/services/mockData.js`:

```javascript
export const MOCK_PROVIDERS = [
  {
    id: 'sp_001',
    nameArabic: 'أحمد العتيبي',
    nameEnglish: 'Ahmed Alotaibi',
    rating: 4.8
  }
  // Add more...
];
```

---

## Testing

### Run Unit Tests

```bash
npm run test
```

### Run Tests in Watch Mode

```bash
npm run test:watch
```

### Generate Coverage Report

```bash
npm run test:coverage
```

---

## Mobile Testing

### Test on Physical Device

1. **Find your local IP**:
   ```bash
   # Windows
   ipconfig
   
   # macOS/Linux
   ifconfig
   ```

2. **Start dev server**:
   ```bash
   npm run dev -- --host
   ```

3. **Access from mobile**:
   Open browser on your phone: `http://[YOUR_IP]:5173`

### Test Different Screen Sizes

Use browser DevTools:
- Chrome: F12 → Toggle Device Toolbar (Ctrl+Shift+M)
- Test sizes: iPhone SE (375px), iPhone 14 Pro (393px), iPhone 14 Pro Max (430px)

### Test RTL Layout

1. Switch language to Arabic in the app
2. Verify layout flips correctly
3. Check text alignment and icons

---

## Deployment to Render.com

### 1. Prepare for Deployment

Ensure `package.json` has build script:

```json
{
  "scripts": {
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

### 2. Create Render Account

- Sign up at https://render.com
- Connect your GitHub account

### 3. Create New Static Site

1. Click **"New +"** → **"Static Site"**
2. Connect your repository
3. Configure:
   - **Name**: `najm-car-wash`
   - **Branch**: `001-najm-carwash-app`
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`

### 4. Deploy

- Click **"Create Static Site"**
- Render will automatically build and deploy
- Your app will be live at: `https://najm-car-wash.onrender.com`

### 5. Auto-Deploy Setup

Render automatically deploys on every push to the branch.

---

## Troubleshooting

### Issue: Port 5173 already in use

**Solution**:
```bash
# Kill process on port 5173
# Windows
netstat -ano | findstr :5173
taskkill /PID [PID_NUMBER] /F

# macOS/Linux
lsof -ti:5173 | xargs kill -9
```

### Issue: Module not found errors

**Solution**:
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

### Issue: Tailwind styles not applying

**Solution**:
1. Check `src/styles/index.css` has Tailwind imports:
   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```
2. Restart dev server

### Issue: Arabic text not displaying correctly

**Solution**:
1. Ensure proper font support in `index.html`
2. Check `dir="rtl"` attribute on root element
3. Verify Arabic translations are valid UTF-8

### Issue: localStorage quota exceeded

**Solution**:
- Clear localStorage: `localStorage.clear()`
- Implement data pruning in `storageService.js`

---

## Development Tips

### 1. Use ESLint for Code Quality

Install ESLint extension in VS Code:
```bash
npm install -D eslint eslint-plugin-react
```

### 2. Format Code with Prettier

Install Prettier extension in VS Code:
```bash
npm install -D prettier
```

### 3. Use React DevTools

Install browser extension:
- [Chrome](https://chrome.google.com/webstore/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi)
- [Firefox](https://addons.mozilla.org/en-US/firefox/addon/react-devtools/)

### 4. Test Both Languages

Always test features in both Arabic and English:
- Toggle language using UI switch
- Verify layout, text direction, and formatting

### 5. Use Console Logs Sparingly

Remove or comment out console.logs before committing:
```javascript
// Debug only
// console.log('Debug info:', data);
```

---

## Performance Optimization

### Lazy Load Routes

```javascript
import { lazy, Suspense } from 'react';

const Booking = lazy(() => import('./pages/Booking'));

<Suspense fallback={<Loading />}>
  <Route path="/booking" element={<Booking />} />
</Suspense>
```

### Optimize Images

- Use SVG for icons and logo
- Use WebP format for photos
- Implement lazy loading for images

### Monitor Bundle Size

```bash
npm run build -- --mode analyze
```

---

## Environment-Specific Configuration

### Development

```javascript
// .env.development
VITE_API_URL=http://localhost:3000
VITE_DEBUG=true
```

### Production

```javascript
// .env.production
VITE_API_URL=https://api.najm.com
VITE_DEBUG=false
```

Access in code:
```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

---

## Additional Resources

### Documentation

- **React**: https://react.dev/learn
- **Vite**: https://vitejs.dev/guide/
- **Tailwind**: https://tailwindcss.com/docs
- **i18next**: https://react.i18next.com/
- **Zustand**: https://docs.pmnd.rs/zustand

### Design Resources

- **iOS Design Guidelines**: https://developer.apple.com/design/human-interface-guidelines/
- **Saudi Arabia Naming**: Use authentic Arabic names
- **Color Scheme**: Primary #192341, Background #FFFFFF

### Community

- React Discord: https://discord.gg/react
- Stack Overflow: Tag questions with `reactjs`, `vite`, `tailwindcss`

---

## Getting Help

### Common Commands Reference

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run test         # Run tests

# Utilities
npm install [pkg]    # Install new package
npm update           # Update dependencies
npm run lint         # Run linter
npm run format       # Format code
```

### Support Contacts

- **Technical Issues**: Open GitHub issue
- **Feature Requests**: Create feature branch
- **Questions**: Check documentation first

---

## Next Steps

After setup, you can:

1. ✅ **Run development server** and explore the app
2. ✅ **Review the data model** in `specs/001-najm-carwash-app/data-model.md`
3. ✅ **Check service interfaces** in `specs/001-najm-carwash-app/contracts/`
4. ✅ **Start implementing components** following the structure
5. ✅ **Test on mobile devices** early and often
6. ✅ **Deploy to Render** for investor demo

---

**Happy Coding! 🚀**

For detailed implementation guidance, refer to:
- `research.md` - Technology decisions and best practices
- `data-model.md` - Data structures and validation rules
- `contracts/service-interfaces.md` - Service layer interfaces
- `plan.md` - Overall implementation plan
