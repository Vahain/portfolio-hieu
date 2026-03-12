# 🚀 Quick Setup Guide

## Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

## Installation Steps

### 1. Navigate to the project directory
```bash
cd portfolio-hieu
```

### 2. Install all dependencies
```bash
npm install
```

**IMPORTANT**: After npm install, also install the TailwindCSS animate plugin:
```bash
npm install tailwindcss-animate
```

### 3. Run the development server
```bash
npm run dev
```

### 4. Open in browser
Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Expected Result

You should see:
- ✅ A full-screen loading animation with particles
- ✅ Animated 3D galaxy background with floating particles
- ✅ Custom animated cursor that follows your mouse
- ✅ Glassmorphism navigation bar
- ✅ Hero section with typing animation
- ✅ Multiple sections with smooth scroll animations
- ✅ Interactive terminal with commands
- ✅ Floating AI chat assistant (bottom right)
- ✅ Contact form and social links

## 🛠️ Troubleshooting

### Issue: "Module not found" errors
**Solution**: Make sure you installed tailwindcss-animate:
```bash
npm install tailwindcss-animate
```

### Issue: Three.js warnings in console
**Solution**: These are normal and don't affect functionality

### Issue: Animations not smooth
**Solution**: 
- Close other heavy applications
- Try Chrome/Edge for best performance
- Reduce particle count in GalaxyBackground.tsx (line 24)

## 📝 Customization

### Update Personal Info
1. **Name**: `app/sections/HeroSection.tsx` (line 17)
2. **Bio**: `app/sections/AboutSection.tsx` (lines 30-40)
3. **Skills**: `app/sections/SkillsSection.tsx` (lines 8-40)
4. **Projects**: `app/sections/ProjectsSection.tsx` (lines 8-40)
5. **Contact**: `app/sections/ContactSection.tsx`

### Change Colors
Edit `tailwind.config.js` - cosmic color palette (lines 17-24)

### Adjust 3D Effects
Edit `app/components/GalaxyBackground.tsx`:
- Line 24: Change particle count (default: 5000)
- Lines 42-60: Modify particle colors
- Lines 103-105: Adjust rotation speed

## 🌐 Deployment

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Upload the .next folder to Netlify
```

## 📊 Performance Tips

1. **Optimize particle count** - Reduce from 5000 to 3000 for slower devices
2. **Lazy load heavy components** - Already implemented
3. **Image optimization** - Use Next.js Image component
4. **Code splitting** - Automatic with Next.js

## 🎯 Features Overview

- ✨ 3D Galaxy Background (Three.js)
- 🎨 Glassmorphism UI Design
- 🎬 Smooth Scroll Animations (Framer Motion)
- 🖱️ Custom Animated Cursor
- 💬 AI Chat Assistant
- ⌨️ Interactive Terminal
- 📱 Fully Responsive
- ⚡ Performance Optimized

## 📞 Need Help?

If you encounter issues:
1. Check Node.js version: `node --version` (should be 18+)
2. Clear node_modules: `rm -rf node_modules && npm install`
3. Clear Next.js cache: `rm -rf .next && npm run dev`

---

Built with Next.js 14, React 18, Three.js, and Framer Motion ❤️
