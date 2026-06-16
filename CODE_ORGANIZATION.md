# Code Organization Guide

This document outlines the improved code organization and structure of the website.

## 📁 Directory Structure

```
├── app/
│   ├── layout.tsx          # Root layout with global components
│   ├── page.tsx            # Main page orchestrating all sections
│   └── globals.css         # Global styles and CSS variables
├── components/
│   ├── sections/           # Page sections (Hero, Projects, etc.)
│   ├── NavItem.tsx         # Reusable navigation item with letter animations
│   ├── Navigation.tsx      # Main navigation menu
│   ├── CustomCursor.tsx    # Interactive cursor
│   ├── EntryOverlay.tsx    # Entry screen
│   ├── MagneticButton.tsx  # Magnetic hover effect wrapper
│   ├── RippleEffect.tsx   # Click ripple effects
│   └── ...
├── lib/
│   └── constants.ts        # Centralized constants (site config, nav items, etc.)
└── public/
    ├── audio/              # Audio files
    └── media/              # Images and videos
```

## 🎯 Key Improvements

### 1. **Centralized Constants** (`lib/constants.ts`)
- Site configuration (name, email, phone, location)
- Navigation items
- Identity words
- Single source of truth for reusable data

### 2. **Reusable Components**
- **NavItem**: Letter-by-letter animation component matching Unseen.co style
- Better separation of concerns

### 3. **Project Filters**
- Added category-based filtering (Healthcare, AI/ML, Education, Research)
- Filter buttons with counts matching Unseen.co style
- Clean, minimal filter UI

### 4. **Improved Navigation**
- Simplified to match Unseen.co: Index, Projects, Contact
- Better letter-by-letter hover animations
- Consistent numbering (01, 02, 03)

### 5. **Code Organization**
- Constants extracted to separate file
- Better component reusability
- Cleaner imports and dependencies

## 📝 Section Organization

### Main Sections (in order):
1. **Hero** - Full-screen introduction
2. **Identity** - Pinned text reveals
3. **Projects** - Filterable project showcase
4. **Research Experience** - Research work details
5. **Research** - Honors & Awards
6. **Experience** - Professional experience
7. **Education** - Educational background
8. **Extracurricular** - Activities and involvement
9. **Skills** - Technical skills
10. **Future Goals** - Future aspirations
11. **Media Gallery** - Image/video gallery
12. **Media Showcase** - Immersive presentations
13. **Contact** - Contact information

## 🔧 Adding New Content

### Adding a New Navigation Item
1. Update `lib/constants.ts`:
```typescript
export const NAVIGATION_ITEMS = [
  // ... existing items
  { id: 'new', label: 'New Section', href: '#new-section' },
] as const;
```

### Adding a New Project
1. Update `components/sections/Projects.tsx`:
```typescript
const projects: Project[] = [
  // ... existing projects
  {
    id: 'new-project',
    title: 'New Project',
    category: 'Healthcare', // or 'AI/ML', 'Education', 'Research'
    // ... other fields
  },
];
```

### Updating Site Information
1. Update `lib/constants.ts`:
```typescript
export const SITE_CONFIG = {
  // ... update fields as needed
} as const;
```

## 🎨 Styling Conventions

- Use CSS variables from `globals.css` for colors
- Follow Tailwind utility classes
- Maintain consistent spacing (py-32 for sections)
- Use Framer Motion for animations
- Keep animations subtle and purposeful

## 🚀 Best Practices

1. **Constants First**: Always check `lib/constants.ts` before hardcoding values
2. **Component Reusability**: Use existing components (NavItem, MagneticButton, etc.)
3. **Consistent Naming**: Follow existing naming conventions
4. **Type Safety**: Use TypeScript types for all data structures
5. **Performance**: Use `viewport={{ once: true }}` for scroll animations

