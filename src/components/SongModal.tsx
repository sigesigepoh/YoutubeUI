import { useState, useEffect } from 'react';
import type { FC } from 'react';
import type { Song, CreateSongRequest } from '../types';
import styles from './SongModal.module.css';

interface SongModalProps {
  isOpen: boolean;
  song?: Song;
  onClose: () => void;
  onSave: (song: CreateSongRequest) => void;
  isSaving: boolean;
}

export const SongModal: FC<SongModalProps> = ({
  isOpen,
  song,
  onClose,
  onSave,
  isSaving,
}) => {
  const [formData, setFormData] = useState<CreateSongRequest>({
    title: '',
    artist: '',
    album: '',
    genre: '',
    url: '',
  });

  useEffect(() => {
    if (song) {
      setFormData({
        title: song.title,
        artist: song.artist,
        album: song.album,
        genre: song.genre,
        url: song.url,
      });
    } else {
      setFormData({
        title: '',
        artist: '',
        album: '',
        genre: '',
        url: '',
      });
    }
  }, [song, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.title && formData.artist && formData.album && formData.genre && formData.url) {
      onSave(formData);
    }
  };

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2>{song ? 'Edit Song' : 'Add New Song'}</h2>
          <button className={styles.closeBtn} onClick={onClose}>
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label htmlFor="title">Song Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., Bohemian Rhapsody"
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="artist">Artist *</label>
            <input
              type="text"
              id="artist"
              name="artist"
              value={formData.artist}
              onChange={handleChange}
              placeholder="e.g., Queen"
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="album">Album *</label>
            <input
              type="text"
              id="album"
              name="album"
              value={formData.album}
              onChange={handleChange}
              placeholder="e.g., A Night at the Opera"
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="genre">Genre *</label>
            <input
              type="text"
              id="genre"
              name="genre"
              value={formData.genre}
              onChange={handleChange}
              placeholder="e.g., Rock"
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="url">Song URL *</label>
            <input
              type="url"
              id="url"
              name="url"
              value={formData.url}
              onChange={handleChange}
              placeholder="https://example.com/song"
              required
            />
          </div>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.cancelBtn}
              onClick={onClose}
              disabled={isSaving}
            >
              Cancel
            </button>
            <button
              type="submit"
              className={styles.saveBtn}
              disabled={isSaving}
            >
              {isSaving ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
