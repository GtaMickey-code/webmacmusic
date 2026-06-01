# GTA Mickey — Official Artist Website

A modern, responsive single-page website built for **GTA Mickey**, a rising artist blending raw street energy with melodic storytelling. The site features a 20-second music preview player that redirects fans to streaming platforms, stage performance showcases, tour dates, and a contact form for bookings.

---

## Live Site

> 🚀 **Host this project on Netlify, Vercel, or GitHub Pages in under 5 minutes.**

---

## Features

| Feature | Description |
|---------|-------------|
| **20-Second Preview Player** | Fans can preview any track; after 20 seconds, a modal pops up with links to stream the full song |
| **Streaming Platform Links** | Direct links to Spotify, Apple Music, SoundCloud, YouTube Music |
| **Stage Performance Videos** | Video gallery section ready for YouTube embeds |
| **Tour / Shows Section** | Upcoming dates with venue info and ticket buttons |
| **Contact & Booking Form** | For press, bookings, and general inquiries |
| **Social Links** | Spotify, SoundCloud, Instagram, YouTube |
| **Fully Responsive** | Works on mobile, tablet, and desktop |
| **Dark Theme** | Modern, music-industry aesthetic with smooth animations |

---

## Tech Stack

- **HTML5** — Semantic structure
- **CSS3** — Custom properties, Grid, Flexbox, animations
- **Vanilla JavaScript** — No frameworks, no dependencies
- **Font Awesome** — Icons
- **Google Fonts (Inter)** — Typography

---

## File Structure

```
gta-mickey-website/
├── index.html              # Main HTML file
├── css/
│   └── style.css           # All styles
├── js/
│   └── main.js             # All JavaScript
├── assets/
│   ├── images/             # Your photos (replace placeholders)
│   └── audio/              # 20-second preview clips
└── README.md
```

---

## How to Customize

### 1. Replace Placeholder Images
Add your actual photos to `assets/images/`:
- `artist-photo.jpg` — About section portrait
- `video-1.jpg`, `video-2.jpg`, `video-3.jpg` — Video thumbnails

### 2. Add Real Audio Previews
The preview player currently simulates playback with a progress message. To add real 20-second clips:

1. Add MP3 files to `assets/audio/`:
   - `thugs-cry-too-preview.mp3`
   - `inner-energy-preview.mp3`
   - `get-the-smoke-preview.mp3`

2. Add `<audio>` elements inside each `.track-item` in `index.html`.

3. Update the `playPreview()` function in `js/main.js` to play the actual audio element.

### 3. Update Streaming Links
All platform links are in the streaming modal (bottom of `index.html`). Update them to point to specific track URLs:

```html
<a href="https://open.spotify.com/track/YOUR_TRACK_ID" class="stream-btn stream-spotify">
```

### 4. Embed Real YouTube Videos
Replace video card placeholders with actual embeds in `index.html`:

```html
<iframe src="https://www.youtube.com/embed/VIDEO_ID" frameborder="0" allowfullscreen></iframe>
```

### 5. Update Show Dates
Edit the show items in the `#shows` section with real tour dates and ticket links.

---

## Artist Info

| | |
|---|---|
| **Artist** | GTA Mickey |
| **Genre** | Hip-Hop / Street / Melodic |
| **Spotify** | [open.spotify.com/artist/0o8uJxfBQc1nwW6t7b9FP1](https://open.spotify.com/artist/0o8uJxfBQc1nwW6t7b9FP1) |
| **SoundCloud** | [soundcloud.com/gtamickey](https://soundcloud.com/gtamickey/sets/d-i-j-i-m-i-live) |
| **Instagram** | [@gta_mickey.mh](https://www.instagram.com/gta_mickey.mh/) |
| **YouTube** | [@GTAMickey](https://www.youtube.com/@GTAMickey/videos) |

### Discography
- **Thugs Cry Too** (feat. Oga BG) — 2026
- **Inner Energy** (feat. 18illest) — 2026
- **Get The Smoke** (2025 Remastered) — 2025
- **Obtuse** — 2025
- **BOUJEE** — 2024

---

## Deployment

### Netlify (Recommended)
1. Go to [netlify.com](https://netlify.com)
2. Drag and drop the entire `gta-mickey-website/` folder
3. Get a live URL instantly

### GitHub Pages
1. Create a new repository
2. Upload all files
3. Go to Settings → Pages → Select main branch
4. Your site is live at `username.github.io/repo-name`

### Vercel
1. Import the GitHub repo on [vercel.com](https://vercel.com)
2. Auto-deploy on every push

---

## License

This website template was created for GTA Mickey. All rights reserved.

---

## Credits

- Design & Development: Custom-built for GTA Mickey
- Icons: [Font Awesome](https://fontawesome.com)
- Fonts: [Google Fonts — Inter](https://fonts.google.com/specimen/Inter)
