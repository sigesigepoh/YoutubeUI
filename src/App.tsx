import { useState, useEffect } from 'react';
import './App.css';
import { Header, Sidebar, SongGrid, SongModal, SongPlayer } from './components';
import type { Song, CreateSongRequest } from './types';
import { apiService } from './services/api';

function App() {
  const [songs, setSongs] = useState<Song[]>([]);
  const [filteredSongs, setFilteredSongs] = useState<Song[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSong, setSelectedSong] = useState<Song | undefined>(undefined);
  const [isSaving, setIsSaving] = useState(false);

  // Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [activeGenre, setActiveGenre] = useState<string | null>(null);

  // Player state
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Load songs on mount
  useEffect(() => {
    loadSongs();
  }, []);

  // Filter songs based on search and genre
  useEffect(() => {
    let filtered = songs;

    // Filter by genre
    if (activeGenre) {
      filtered = filtered.filter((song) => song.genre === activeGenre);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (song) =>
          song.title.toLowerCase().includes(query) ||
          song.artist.toLowerCase().includes(query) ||
          song.album.toLowerCase().includes(query)
      );
    }

    setFilteredSongs(filtered);
  }, [songs, searchQuery, activeGenre]);

  const loadSongs = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await apiService.getAllSongs();
      setSongs(data);
    } catch (err) {
      setError('Failed to load songs. Make sure the backend is running at http://localhost:8080');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddClick = () => {
    setSelectedSong(undefined);
    setIsModalOpen(true);
  };

  const handleEditClick = (song: Song) => {
    setSelectedSong(song);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedSong(undefined);
  };

  const handleSaveSong = async (songData: CreateSongRequest) => {
    try {
      setIsSaving(true);
      if (selectedSong) {
        // Update existing song
        const updated = await apiService.updateSong(selectedSong.id, songData);
        setSongs(songs.map((s) => (s.id === updated.id ? updated : s)));
      } else {
        // Create new song
        const created = await apiService.createSong(songData);
        setSongs([...songs, created]);
      }
      handleModalClose();
    } catch (err) {
      setError('Failed to save song');
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteSong = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this song?')) {
      try {
        await apiService.deleteSong(id);
        setSongs(songs.filter((s) => s.id !== id));
      } catch (err) {
        setError('Failed to delete song');
        console.error(err);
      }
    }
  };

  const handlePlaySong = (song: Song) => {
    setCurrentSong(song);
    setIsPlaying(true);
  };

  return (
    <div className="app">
      <Header onSearchChange={setSearchQuery} onAddClick={handleAddClick} />

      <div className="mainContent">
        <Sidebar activeGenre={activeGenre} onGenreChange={setActiveGenre} />

        <div className="contentWrapper">
          {error && <div className="errorBanner">{error}</div>}

          <SongGrid
            songs={filteredSongs}
            onPlay={handlePlaySong}
            onEdit={handleEditClick}
            onDelete={handleDeleteSong}
            isLoading={isLoading}
          />
        </div>
      </div>

      <SongModal
        isOpen={isModalOpen}
        song={selectedSong}
        onClose={handleModalClose}
        onSave={handleSaveSong}
        isSaving={isSaving}
      />

      {currentSong && (
        <SongPlayer
          song={currentSong}
          isPlaying={isPlaying}
          onClose={() => {
            setCurrentSong(null);
            setIsPlaying(false);
          }}
        />
      )}
    </div>
  );
}

export default App;
