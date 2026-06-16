# Audio Setup Instructions

## Background Music

To add the background music from the YouTube video (Prod. Fred Irie):
https://www.youtube.com/watch?v=mSVOyLA5cqw

### Option 1: Download and Convert (Recommended)
1. Use a YouTube to MP3 converter (like yt-dlp, 4K Video Downloader, or online converters)
2. Download the audio from the YouTube link
3. Convert to MP3 format
4. Save the file as `background.mp3` in this directory (`/public/audio/`)
5. The audio player will automatically detect and play it

### Option 2: Use YouTube Embed API
If you prefer to use YouTube's API directly, you'll need to:
1. Get a YouTube Data API key
2. Extract the video ID from the URL: `mSVOyLA5cqw`
3. Update the AudioPlayer component to use YouTube's iframe API

### File Structure
```
public/
  audio/
    background.mp3  ← Place your audio file here
```

### Supported Formats
- MP3 (recommended)
- OGG
- WAV
- M4A

### Credits
Music: Prod. Fred Irie
Source: https://www.youtube.com/watch?v=mSVOyLA5cqw

