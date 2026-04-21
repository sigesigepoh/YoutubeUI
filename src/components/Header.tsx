import type { FC } from 'react';
import styles from './Header.module.css';

interface HeaderProps {
  onSearchChange: (query: string) => void;
  onAddClick: () => void;
}

export const Header: FC<HeaderProps> = ({ onSearchChange, onAddClick }) => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <span className={styles.icon}>🎵</span>
          <span className={styles.title}>SongTube</span>
        </div>

        <div className={styles.searchBar}>
          <input
            type="text"
            placeholder="Search songs, artists, albums..."
            onChange={(e) => onSearchChange(e.target.value)}
            className={styles.searchInput}
          />
          <span className={styles.searchIcon}>🔍</span>
        </div>

        <button className={styles.addButton} onClick={onAddClick}>
          + Add Song
        </button>
      </div>
    </header>
  );
};
