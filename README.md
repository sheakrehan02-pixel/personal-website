# Rehan Sheak - Personal Website

A cinematic, highly interactive, narrative-driven personal website inspired by Unseen Studio. Built with Next.js, TypeScript, Framer Motion, and GSAP.

## 🚀 Features

- **Interactive Entry Overlay**: 3D rotating cube with smooth animations
- **Custom Cursor**: Magnetic, interactive cursor with multiple states
- **Smooth Scrolling**: Lenis-powered smooth scroll experience
- **Media Gallery**: Full-featured image and video gallery with filters
- **Media Showcase**: Immersive project presentations
- **Audio Player**: Background music with credits (Prod. Fred Irie)
- **Responsive Design**: Fully adaptive for mobile and desktop
- **Advanced Animations**: GSAP ScrollTrigger and Framer Motion

## 🛠️ Tech Stack

- **Framework**: Next.js 14+
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion, GSAP ScrollTrigger
- **Smooth Scroll**: Lenis
- **3D Graphics**: Three.js (ready for future enhancements)

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🎵 Audio Setup

1. Download the audio from: https://www.youtube.com/watch?v=mSVOyLA5cqw
2. Convert to MP3 format
3. Save as `public/audio/background.mp3`
4. See `public/audio/README.md` for detailed instructions

**Credits**: Music by Prod. Fred Irie

## 🖼️ Media Setup

1. Add your images and videos to `public/media/`
2. Update the media arrays in:
   - `components/sections/MediaGallery.tsx`
   - `components/sections/MediaShowcase.tsx`
3. See `public/media/README.md` for detailed instructions

## 📁 Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with global components
│   ├── page.tsx            # Main page with all sections
│   └── globals.css         # Global styles and CSS variables
├── components/
│   ├── sections/           # Page sections
│   │   ├── Hero.tsx
│   │   ├── Identity.tsx
│   │   ├── Projects.tsx
│   │   ├── MediaGallery.tsx
│   │   ├── MediaShowcase.tsx
│   │   └── ...
│   ├── AudioPlayer.tsx     # Background music player
│   ├── CustomCursor.tsx    # Interactive cursor
│   ├── EntryOverlay.tsx    # Entry screen
│   ├── Navigation.tsx      # Navigation menu
│   ├── RippleEffect.tsx   # Click ripple effects
│   └── ...
└── public/
    ├── audio/              # Audio files
    └── media/              # Images and videos
```

## 🎨 Color Palette

The website uses a serene coastline-inspired color palette:
- **Foreground**: Pale yellow/cream (#F0E0B0)
- **Background**: Deep charcoal (#1A1A1A)
- **Accent**: Dusty rose (#C7A7A7)
- **Muted**: Purple-gray (#8C7F8C)

## 🎯 Key Sections

1. **Hero**: Full-screen introduction with letter-by-letter animation
2. **Identity**: Pinned text with scroll-triggered word reveals
3. **Projects**: Detailed project case studies
4. **Research**: Research experience and achievements
5. **Media Gallery**: Filterable image and video gallery
6. **Media Showcase**: Immersive project presentations
7. **Contact**: Contact information and footer

## 🔧 Customization

### Adding New Sections

1. Create a new component in `components/sections/`
2. Import and add to `app/page.tsx`
3. Add navigation item in `components/Navigation.tsx`

### Modifying Colors

Update CSS variables in `app/globals.css`:

```css
:root {
  --foreground: #F0E0B0;
  --background: #1A1A1A;
  --dusty-rose: #C7A7A7;
  /* ... */
}
```

### Adjusting Animations

- GSAP animations: Modify ScrollTrigger configs in section components
- Framer Motion: Adjust `whileInView`, `initial`, `animate` props

## 🐛 Troubleshooting

### Cursor Error
If you see "closest is not a function", ensure you're using the latest version of `CustomCursor.tsx` which includes proper type checking.

### Audio Not Playing
1. Check that `public/audio/background.mp3` exists
2. Verify file format (MP3 recommended)
3. Check browser console for errors

### Media Not Loading
1. Verify file paths in media arrays
2. Check that files exist in `public/media/`
3. Use browser DevTools Network tab to debug

## 📝 License

This project is private and personal.

## 🙏 Credits

- **Design Inspiration**: Unseen Studio (unseen.co)
- **Music**: Prod. Fred Irie - https://www.youtube.com/watch?v=mSVOyLA5cqw
- **Animations**: GSAP, Framer Motion
- **Fonts**: Inter, IBM Plex Mono

---

Built with ❤️ by Rehan Sheak
