# SongTube - YouTube-like Music Interface

A modern YouTube-like interface built with Vite and React that connects to your SONGAPI backend. Browse, search, add, edit, and manage songs with a beautiful, responsive UI.

## Features

✨ **Modern UI**
- YouTube-inspired interface with header, sidebar, and grid layout
- Responsive design that works on desktop and mobile devices
- Smooth animations and transitions

🎵 **Song Management**
- View all songs in a beautiful grid
- Search songs by title, artist, or album
- Filter songs by genre
- Add new songs with a form modal
- Edit existing songs
- Delete songs with confirmation

🎧 **Song Player**
- Play songs with a built-in player widget
- Display current song information
- Open external song URLs
- Responsive player layout

🔄 **Integration**
- Fully integrated with SONGAPI backend
- RESTful API calls for CRUD operations
- Error handling and loading states
- Environment configuration for API URL

## Project Structure

```
src/
├── components/              # React components
│   ├── Header.tsx          # Top navigation and search
│   ├── Sidebar.tsx         # Genre filter sidebar
│   ├── SongCard.tsx        # Individual song card
│   ├── SongGrid.tsx        # Grid layout for songs
│   ├── SongModal.tsx       # Add/Edit song form
│   ├── SongPlayer.tsx      # Song player widget
│   └── index.ts            # Component exports
├── services/
│   └── api.ts              # API service for backend calls
├── types/
│   └── index.ts            # TypeScript interfaces
├── App.tsx                 # Main application component
├── App.css                 # Application styles
├── index.css               # Global styles
└── main.tsx                # React entry point
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- SONGAPI backend running on `http://localhost:8080`

### Installation

1. Install dependencies:

```bash
npm install
```

2. Configure the API URL in `.env`:

```env
VITE_API_URL=http://localhost:8080/enriquez/songs
```

If you're running the backend on a different host/port, update the `VITE_API_URL` accordingly.

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` by default.

### Building

Build the application for production:

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview

Preview the production build locally:

```bash
npm run preview
```

## API Integration

The application connects to SONGAPI with the following endpoints:

- `GET /enriquez/songs` - Get all songs
- `POST /enriquez/songs` - Create a new song
- `PUT /enriquez/songs/{id}` - Update a song
- `DELETE /enriquez/songs/{id}` - Delete a song

### Song Object Structure

```typescript
{
  id: number;           // Auto-generated
  title: string;        // Song title
  artist: string;       // Artist name
  album: string;        // Album name
  genre: string;        // Music genre
  url: string;          // Song URL/link
}
```

## Components

### Header
- Search bar for finding songs
- "Add Song" button to create new songs
- Logo and branding

### Sidebar
- Browse all songs button
- Genre filters (Rock, Pop, Hip-Hop, Jazz, etc.)
- Active state indication

### SongCard
- Song thumbnail with music icon
- Title, artist, album, and genre info
- Play button overlay
- Edit and delete action buttons

### SongGrid
- Responsive grid layout
- Loading and empty states
- Dynamic grid sizing based on screen size

### SongModal
- Add/Edit song form
- Form validation
- Cancel and save buttons
- Loading state during save

### SongPlayer
- Song info display
- Play/pause controls
- Progress bar (animated)
- External link button
- Responsive layout

## Styling

The application uses CSS Modules for component-specific styles and maintains a consistent design system:

- **Color Scheme**: Purple gradient theme (#667eea to #764ba2)
- **Responsive Breakpoints**: 1200px, 768px, 480px
- **Animations**: Smooth transitions and hover effects

## Environment Variables

Create a `.env` file in the project root:

```env
VITE_API_URL=http://localhost:8080/enriquez/songs
```

- `VITE_API_URL` - Backend API base URL (defaults to `http://localhost:8080/enriquez/songs`)

## Error Handling

The application includes error handling for:

- Failed API requests
- Backend connection issues
- Invalid form submissions
- Network errors

Errors are displayed in a banner at the top of the content area.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized re-renders using React hooks
- CSS Modules for scoped styling
- Lazy loading and error boundaries ready
- Responsive images and lazy loading ready

## Troubleshooting

### "Failed to load songs" error

This typically means the backend API is not running or not accessible. Ensure:

1. SONGAPI backend is running on the configured URL
2. The `VITE_API_URL` environment variable is correct
3. CORS is properly configured on the backend (if running on different domain)

### Port conflicts

If port 5173 is already in use, Vite will automatically use the next available port. Check the console output for the actual URL.

### Styling issues

Clear your browser cache or do a hard refresh (Ctrl+Shift+R or Cmd+Shift+R) if styling appears broken.

## Future Enhancements

- Playlists support
- Favorites/Bookmarks
- Advanced search with filters
- User authentication
- Social features (likes, comments)
- Real audio streaming
- Dark mode theme
- Mobile app version

## License

This project is open source and available under the MIT License.

## Support

For issues, questions, or suggestions, please check:

1. The application error messages
2. Browser console for JavaScript errors
3. Network tab in browser DevTools to check API calls
4. Backend logs for API errors

## Credits

Created with Vite, React, and TypeScript. Inspired by YouTube's interface design principles.

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
