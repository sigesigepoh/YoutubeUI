import type { FC } from 'react';
import type { Song } from '../types';
import { SongCard } from './SongCard';
import styles from './SongGrid.module.css';

interface SongGridProps {
  songs: Song[];
  onPlay: (song: Song) => void;
  onEdit: (song: Song) => void;
  onDelete: (id: number) => void;
  isLoading: boolean;
}

export const SongGrid: FC<SongGridProps> = ({
  songs,
  onPlay,
  onEdit,
  onDelete,
  isLoading,
}) => {
  if (isLoading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>Loading songs...</div>
      </div>
    );
  }

  if (songs.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.empty}>
          <p>No songs found</p>
          <p className={styles.hint}>Try adding a new song or changing your search</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.grid}>
        {songs.map((song) => (
          <SongCard
            key={song.id}
            song={song}
            onPlay={onPlay}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
};
