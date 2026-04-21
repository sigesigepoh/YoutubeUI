import type { FC } from 'react';
import styles from './Sidebar.module.css';

interface SidebarProps {
  activeGenre: string | null;
  onGenreChange: (genre: string | null) => void;
}

const GENRES = ['Rock', 'Pop', 'Hip-Hop', 'Jazz', 'Classical', 'Electronic', 'R&B', 'Country'];

export const Sidebar: FC<SidebarProps> = ({ activeGenre, onGenreChange }) => {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Browse</h3>
        <button
          className={`${styles.item} ${activeGenre === null ? styles.active : ''}`}
          onClick={() => onGenreChange(null)}
        >
          All Songs
        </button>
      </div>

      <div className={styles.section}>
        <h3 className={styles.sectionTitle}>Genres</h3>
        {GENRES.map((genre) => (
          <button
            key={genre}
            className={`${styles.item} ${activeGenre === genre ? styles.active : ''}`}
            onClick={() => onGenreChange(genre)}
          >
            {genre}
          </button>
        ))}
      </div>
    </aside>
  );
};
