# 📰 MyNewsApp - Modern News Portal

A modern, responsive news application built with Next.js 14, TypeScript, and Tailwind CSS. Features include article browsing, favorites management, dark mode, and social sharing.

## ✨ Features

- **📱 Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **🌙 Dark Mode** - Toggle between light and dark themes
- **❤️ Favorites System** - Save articles with localStorage fallback
- **🔍 Category Navigation** - Browse news by categories
- **📄 Dynamic Routes** - Individual article detail pages
- **🔗 Social Sharing** - Share articles on Twitter, LinkedIn, and Facebook
- **⚡ Fast Performance** - Optimized with Next.js App Router
- **🎨 Modern UI** - Clean design with Framer Motion animations

## 🚀 Quick Start

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd news-app-starter
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: SVG Icons
- **Storage**: localStorage (with MockAPI fallback)

## 📁 Project Structure

```
app/
├── components/          # Reusable UI components
│   ├── CategoryNav.tsx  # Category navigation
│   ├── FavoriteButton.tsx # Favorite toggle button
│   ├── Header.tsx       # App header with logo
│   ├── NewsCard.tsx     # Article card component
│   └── ...
├── favorites/           # Favorites page
├── news/
│   ├── [id]/           # Dynamic article routes
│   └── article/        # Static article page
├── utils/
│   └── favorites.ts    # Favorites management
└── ...
```

## 🎯 Key Components

### NewsCard
- Displays article preview with image, title, and description
- Favorite button integration
- "Read More" navigation to article details

### FavoriteButton
- Toggle articles in/out of favorites
- Optimistic UI updates
- localStorage persistence

### Header
- App logo and branding
- Dark mode toggle
- Responsive navigation

### Article Details
- Full article view with large image
- Social sharing buttons
- Back navigation

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file for any API configurations:
```env
# Add your API keys here if needed
NEXT_PUBLIC_NEWS_API_KEY=your_api_key
```

### Tailwind CSS
The app uses a custom Tailwind configuration with:
- Dark mode support
- Custom color palette
- Responsive breakpoints

## 📱 Responsive Design

- **Mobile**: Optimized for phones (320px+)
- **Tablet**: Enhanced layout for tablets (768px+)
- **Desktop**: Full-featured desktop experience (1024px+)

## 🌙 Dark Mode

Automatic dark mode detection with manual toggle:
- Respects system preferences
- Persistent user choice
- Smooth transitions

## ❤️ Favorites System

- **Add/Remove**: Click heart icon on any article
- **Persistence**: Saved in localStorage
- **Fallback**: MockAPI integration available
- **Sync**: Consistent across sessions

## 🔗 Social Sharing

Share articles on:
- **Twitter**: With title and URL
- **LinkedIn**: Professional sharing
- **Facebook**: Social media sharing

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm run build
vercel --prod
```

### Other Platforms
```bash
npm run build
npm start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Tailwind CSS for the utility-first CSS
- Framer Motion for smooth animations

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**