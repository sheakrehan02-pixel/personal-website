# Media Files Setup

## Directory Structure

Place your media files in this directory (`/public/media/`):

```
public/
  media/
    images/
      image1.jpg
      image2.jpg
      ...
    videos/
      video1.mp4
      video2.mp4
      ...
    thumbnails/
      thumb1.jpg
      thumb2.jpg
      ...
```

## Adding Media to the Gallery

### For MediaGallery Component

Update the `mediaItems` array in `/components/sections/MediaGallery.tsx`:

```typescript
const mediaItems: MediaItem[] = [
  {
    id: '1',
    type: 'image',
    src: '/media/images/your-image.jpg',
    thumbnail: '/media/thumbnails/your-thumb.jpg',
    title: 'Your Title',
    description: 'Your description',
    category: 'Projects', // or 'Research', 'Demos', etc.
  },
  // Add more items...
];
```

### For MediaShowcase Component

Update the `showcaseItems` array in `/components/sections/MediaShowcase.tsx`:

```typescript
const showcaseItems: ShowcaseItem[] = [
  {
    id: '1',
    title: 'Your Project Title',
    description: 'Your project description',
    media: {
      type: 'image', // or 'video'
      src: '/media/images/your-image.jpg',
      thumbnail: '/media/thumbnails/your-thumb.jpg',
    },
    link: 'https://your-project-link.com',
    tags: ['Tag1', 'Tag2', 'Tag3'],
  },
  // Add more items...
];
```

## Supported Formats

### Images
- JPG/JPEG
- PNG
- WebP
- GIF

### Videos
- MP4 (recommended)
- WebM
- OGG

## Best Practices

1. **Optimize Images**: Compress images before uploading to reduce load times
2. **Thumbnails**: Create smaller thumbnail versions for faster grid loading
3. **Video Compression**: Use compressed video formats (H.264 for MP4)
4. **Naming**: Use descriptive, lowercase filenames with hyphens (e.g., `blind-aid-prototype.jpg`)

## Image Sizes

- **Gallery Thumbnails**: 400x400px (square)
- **Showcase Images**: 1920x1080px (16:9 aspect ratio)
- **Fullscreen Images**: Original resolution (max 4K recommended)

