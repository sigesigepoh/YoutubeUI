# Quick Start Guide - SongTube

## 🚀 Getting Started (5 minutes)

### Step 1: Start Your Backend

First, make sure your SONGAPI backend is running:

```bash
# In your song-api project directory
mvn spring-boot:run
# or if using Docker:
docker run -p 8080:8080 <your-image>
```

The backend should be accessible at: `http://localhost:8080/enriquez/songs`

### Step 2: Start the Frontend

In this project directory:

```bash
npm run dev
```

The application will open at `http://localhost:5173`

### Step 3: Use the App

1. **Browse Songs**: Songs will load automatically from your backend
2. **Search**: Use the search bar to find songs by title, artist, or album
3. **Filter by Genre**: Use the sidebar to filter songs by genre
4. **Add a Song**: Click "+ Add Song" button
5. **Edit a Song**: Click the edit button (✎) on any song card
6. **Delete a Song**: Click the delete button (🗑) on any song card
7. **Play a Song**: Click the play button or song title to open the player

## 📋 Prerequisites

- Node.js v18+
- npm or yarn
- SONGAPI backend running on port 8080

## 🛠️ Configuration

The API URL is configured in `.env`:

```env
VITE_API_URL=http://localhost:8080/enriquez/songs
```

**If your backend is on a different host/port:**
1. Edit the `.env` file
2. Update `VITE_API_URL` to your backend URL
3. Restart the dev server

## 📦 Available Scripts

```bash
# Development server (with hot reload)
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Run linter
npm run lint
```

## 🎨 Features Overview

| Feature | Usage |
|---------|-------|
| **Search** | Type in the search bar to find songs |
| **Genre Filter** | Click genres in the sidebar to filter |
| **Add Song** | Click "+ Add Song" button, fill form, save |
| **Edit Song** | Click ✎ on song card, edit form, save |
| **Delete Song** | Click 🗑 on song card, confirm deletion |
| **Play Song** | Click ▶ on song card or song title |

## 🐛 Troubleshooting

### "Failed to load songs" Error
- ✅ Ensure SONGAPI is running: `http://localhost:8080/enriquez/songs`
- ✅ Check if `VITE_API_URL` in `.env` is correct
- ✅ Check browser console (F12) for CORS errors
- ✅ Check network tab to see API response

### Port 5173 Already in Use
- Vite will automatically use the next available port
- Check terminal output for the actual URL
- Or stop the process using that port and restart

### Styling Looks Broken
- Hard refresh browser: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
- Clear browser cache
- Restart dev server

## 🔗 API Endpoints Reference

```
GET    /enriquez/songs          # Get all songs
POST   /enriquez/songs          # Create a song
PUT    /enriquez/songs/{id}     # Update a song
DELETE /enriquez/songs/{id}     # Delete a song
```

## 💡 Tips

1. **Real-time Updates**: After adding/editing/deleting a song, the UI updates automatically
2. **Search is Live**: Results update as you type
3. **Genre Filter**: Combine with search for more specific results
4. **External Links**: Songs have a link to external URL (if provided)
5. **Responsive Design**: Works great on mobile, tablet, and desktop

## 📝 Example Song Form

When adding or editing a song, fill in:

```
Title:   "Bohemian Rhapsody"
Artist:  "Queen"
Album:   "A Night at the Opera"
Genre:   "Rock"
URL:     "https://example.com/song.mp3"
```

## 🎯 Next Steps

1. Try adding a few test songs
2. Search and filter to explore features
3. Check the browser DevTools (F12) to see API calls
4. Customize styling in component `.module.css` files
5. Extend with more features (playlists, favorites, etc.)

## 📚 Project Structure

```
src/
├── components/     # React components (Header, Sidebar, Cards, etc.)
├── services/       # API service for backend calls
├── types/          # TypeScript type definitions
├── App.tsx         # Main app component
├── App.css         # Global app styles
└── main.tsx        # React entry point
```

## 🆘 Need Help?

1. Check the [Full README.md](./README.md) for detailed documentation
2. Review browser console errors (F12 > Console tab)
3. Check Network tab to inspect API calls
4. Verify backend is running and accessible

---

**Happy exploring! 🎵**
