import type { Song, CreateSongRequest } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://song-api-iqdk.onrender.com/enriquez/songs';

export const apiService = {
  getAllSongs: async (): Promise<Song[]> => {
    try {
      const response = await fetch(API_BASE_URL);
      if (!response.ok) throw new Error('Failed to fetch songs');
      return await response.json();
    } catch (error) {
      console.error('Error fetching songs:', error);
      throw error;
    }
  },

  getSongById: async (id: number): Promise<Song> => {
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`);
      if (!response.ok) throw new Error('Failed to fetch song');
      return await response.json();
    } catch (error) {
      console.error('Error fetching song:', error);
      throw error;
    }
  },

  createSong: async (song: CreateSongRequest): Promise<Song> => {
    try {
      const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(song),
      });
      if (!response.ok) throw new Error('Failed to create song');
      return await response.json();
    } catch (error) {
      console.error('Error creating song:', error);
      throw error;
    }
  },

  updateSong: async (id: number, song: CreateSongRequest): Promise<Song> => {
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(song),
      });
      if (!response.ok) throw new Error('Failed to update song');
      return await response.json();
    } catch (error) {
      console.error('Error updating song:', error);
      throw error;
    }
  },

  deleteSong: async (id: number): Promise<void> => {
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Failed to delete song');
    } catch (error) {
      console.error('Error deleting song:', error);
      throw error;
    }
  },
};
