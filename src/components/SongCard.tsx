import type { FC } from 'react';
import type { Song } from '../types';
import styles from './SongCard.module.css';

interface SongCardProps {
  song: Song;
  onPlay: (song: Song) => void;
  onEdit: (song: Song) => void;
  onDelete: (id: number) => void;
}

export const SongCard: FC<SongCardProps> = ({ song, onPlay, onEdit, onDelete }) => {
  return (
    <div className={styles.card}>
      <div className={styles.thumbnail}>
        <div className={styles.placeholderImage}>♪</div>
        <button className={styles.playButton} onClick={() => onPlay(song)}>
          ▶
        </button>
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>{song.title}</h3>
        <p className={styles.artist}>{song.artist}</p>
        <p className={styles.album}>{song.album}</p>
        <div className={styles.genre}>{song.genre}</div>
      </div>

      <div className={styles.actions}>
        <button
          className={styles.editBtn}
          onClick={() => onEdit(song)}
          title="Edit"
        >
          ✎
        </button>
        <button
          className={styles.deleteBtn}
          onClick={() => onDelete(song.id)}
          title="Delete"
        >
          🗑
        </button>
      </div>
    </div>
  );
};
