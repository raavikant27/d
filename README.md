# CreatorHub - Content Creator Discovery Platform

> 🚀 A modern, professional platform to discover world-class content creators across programming, design, business, and more.

[![React](https://img.shields.io/badge/React-18.2.0-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0.0-blue.svg)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38B2AC.svg)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-5.0.0-646CFF.svg)](https://vitejs.dev/)

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [Usage](#-usage)
- [Customization](#-customization)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🌟 Overview

**CreatorHub** is a curated platform that helps corporate employees and college graduates discover the best content creators for any topic. Instead of searching across multiple platforms like Google, YouTube, or Medium, users can find verified, high-quality educators in one place.

### Key Highlights:
- ✅ **Curated Content**: Hand-picked, verified creators
- ✅ **Smart Discovery**: Filter by topic, country, experience level
- ✅ **Professional Design**: Modern, responsive UI
- ✅ **Animated Experience**: Smooth scrolling creator cards
- ✅ **Frontend-Only**: No backend required, easy to deploy

---

## ✨ Features

### 🎯 Core Features
- **Dynamic Homepage**: Hero section with animated creator cards on both sides
- **Advanced Filtering**: Filter creators by topic, location, experience level, and content type
- **Live Search**: Real-time search with instant results
- **Creator Profiles**: Detailed profiles with social links and statistics
- **Bookmark System**: Save favorite creators (persists in localStorage)
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop

### 🎨 UI/UX Features
- **Infinite Scroll Animation**: Creator cards continuously scroll up (left) and down (right)
- **Interactive Cards**: Clickable cards with hover effects and smooth transitions
- **Professional Color Scheme**: Corporate-grade black and slate design
- **Accessible**: Keyboard navigation and screen reader friendly

### 📊 Creator Features
- 7 verified creators included (Striver, NeetCode, Gaurav Sen, Traversy Media, Fireship, Ashish Pratap Singh, Chandan Agrawal)
- Topics: DSA, System Design, Web Development, JavaScript, React, Firebase, LeetCode
- Rich metadata: Ratings, followers, views, verification status

---

## 🛠 Tech Stack

### Frontend
- **React 18.2** - UI library
- **TypeScript 5.0** - Type safety
- **Vite 5.0** - Build tool & dev server
- **React Router 6** - Routing

### Styling
- **Tailwind CSS 4.0** - Utility-first CSS
- **PostCSS** - CSS processing
- **Custom Animations** - Smooth infinite scrolling

### State Management
- **Zustand** - Lightweight state management
- **LocalStorage** - Persist bookmarks

### Icons & Assets
- **Lucide React** - Beautiful icons
- **Custom SVG** - Map-style layout with arrows and circles

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** 16.x or higher
- **npm** 8.x or higher

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd creatorhub-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:5173
   ```

### Build for Production

```bash
npm run build
```

The optimized files will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

---

## 📁 Project Structure

```
creatorhub-app/
├── public/
│   ├── data/
│   │   └── creators.json           # Creator data (7 creators)
│   └── images/
│       └── creators/               # Creator profile images
├── src/
│   ├── components/
│   │   ├── common/                 # Reusable components
│   │   ├── creator/
│   │   │   └── CreatorCard.tsx     # Creator card component
│   │   ├── layout/
│   │   │   ├── Header.tsx          # App header
│   │   │   ├── Footer.tsx          # App footer
│   │   │   └── Layout.tsx          # Main layout wrapper
│   │   └── search/
│   │       ├── AdvancedFilterDrawer.tsx  # Filter drawer
│   │       ├── ChipFilter.tsx            # Chip filters
│   │       └── FilterPanel.tsx           # Sidebar filters
│   ├── pages/
│   │   ├── HomePage.tsx            # Landing page with hero
│   │   ├── SearchPage.tsx          # Search & browse creators
│   │   ├── CreatorProfilePage.tsx  # Individual creator page
│   │   └── BookmarksPage.tsx       # Bookmarked creators
│   ├── stores/
│   │   └── useCreatorStore.ts      # Zustand store
│   ├── types/
│   │   └── creator.ts              # TypeScript interfaces
│   ├── App.tsx                     # Main app with routing
│   ├── main.tsx                    # Entry point
│   └── style.css                   # Global styles & animations
├── .gitignore
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## 💡 Usage

### Adding New Creators

1. **Add creator image**
   - Place image in `public/images/creators/`
   - Recommended: 400x400px, PNG format
   - Naming: `creator-name.png` (lowercase, hyphens)

2. **Update creators.json**
   ```json
   {
     "id": "creator_008",
     "name": "New Creator",
     "slug": "new-creator",
     "profileImage": "/images/creators/new-creator.png",
     "headline": "Expert in XYZ",
     "bio": "Description...",
     "country": "Country",
     "language": ["English"],
     "topics": [
       { "id": "topic-id", "name": "Topic Name", "proficiencyLevel": "expert" }
     ],
     "platforms": {
       "youtube": { "url": "https://...", "subscribers": 100000 },
       "linkedin": "https://...",
       "website": "https://..."
     },
     "stats": {
       "totalViews": 1000000,
       "totalBookmarks": 5000,
       "averageRating": 4.8,
       "reviewCount": 800
     },
     "verification": {
       "isVerified": true,
       "verifiedBy": "CreatorHub Team",
       "verifiedDate": "2025-12-26"
     },
     "contentTypes": ["video", "article"],
     "experienceLevel": ["beginner", "intermediate"],
     "tags": ["tag1", "tag2"],
     "isPremium": false,
     "isFeatured": true
   }
   ```

3. **Update metadata**
   ```json
   "metadata": {
     "totalCreators": 8,
     "version": "1.0.0",
     "lastUpdated": "2025-12-26T12:00:00Z"
   }
   ```

### Customizing Filters

Edit available filters in component files:

**Topics** (`AdvancedFilterDrawer.tsx`):
```tsx
const TOPICS = [
  { id: 'new-topic', name: 'New Topic', color: 'from-blue-500 to-cyan-500' },
  // Add more topics
];
```

**Countries** (`AdvancedFilterDrawer.tsx`):
```tsx
const COUNTRIES = [
  { id: 'country-code', name: 'Country Name' },
  // Add more countries
];
```

---

## 🎨 Customization

### Color Scheme

Edit `tailwind.config.js`:

```js
colors: {
  primary: {
    50: '#eff6ff',
    500: '#3b82f6',
    600: '#2563eb',
  },
}
```

### Animation Speed

Edit `src/style.css`:

```css
.animate-scroll-up {
  animation: scrollUp 30s linear infinite; /* Change 30s to desired speed */
}
```

### Layout & Spacing

Edit `HomePage.tsx`:

```tsx
// Adjust padding for side cards
<div className="w-full px-6 lg:px-96 py-20">
  {/* Change px-96 to adjust center content width */}
</div>
```

---

## 🌐 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your repository
   - Vercel auto-detects Vite
   - Click "Deploy"

### Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy**
   - Drag `dist/` folder to [netlify.com/drop](https://app.netlify.com/drop)
   - Or connect GitHub repository

### GitHub Pages

1. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   ```json
   "homepage": "https://yourusername.github.io/creatorhub-app",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

3. **Deploy**
   ```bash
   npm run deploy
   ```

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 📧 Contact

For questions or support, please open an issue or contact the maintainers.

---

## 🙏 Acknowledgments

- **Striver** - DSA content
- **NeetCode** - LeetCode solutions
- **Gaurav Sen** - System Design
- **Traversy Media** - Web Development
- **Fireship** - Modern web tech
- **Ashish Pratap Singh** - AlgoMaster.io
- **Chandan Agrawal** - AlgoTracker.in

---

**Built with ❤️ by the CreatorHub Team**

🚀 **Happy Discovering!**
