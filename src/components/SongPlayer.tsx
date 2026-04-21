import type { FC } from 'react';
import type { Song } from '../types';
import styles from './SongPlayer.module.css';

interface SongPlayerProps {
  song: Song | null;
  isPlaying: boolean;
  onClose: () => void;
}

export const SongPlayer: FC<SongPlayerProps> = ({ song, isPlaying, onClose }) => {
  if (!song) return null;

  return (
    <div className={styles.player}>
      <div className={styles.playerContent}>
        <div className={styles.playerHeader}>
          <h3>Now Playing</h3>
          <button className={styles.closeBtn} onClick={onClose}>
            ✕
          </button>
        </div>

        <div className={styles.playerBody}>
          <div className={styles.albumArt}>♪</div>

          <div className={styles.songInfo}>
            <h2 className={styles.title}>{song.title}</h2>
            <p className={styles.artist}>{song.artist}</p>
            <p className={styles.album}>{song.album}</p>
            <div className={styles.genre}>{song.genre}</div>
          </div>

          <div className={styles.player}>
            <div className={styles.controls}>
              <button className={styles.controlBtn}>⏮</button>
              <button className={`${styles.controlBtn} ${styles.playBtn} ${isPlaying ? styles.playing : ''}`}>
                {isPlaying ? '⏸' : '▶'}
              </button>
              <button className={styles.controlBtn}>⏭</button>
            </div>

            <div className={styles.progress}>
              <div className={styles.progressBar}></div>
              <div className={styles.time}>
                <span>0:00</span>
                <span>3:55</span>
              </div>
            </div>
          </div>

          <a
            href={song.url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.linkBtn}
          >
            Open External Link
          </a>
        </div>
      </div>
    </div>
  );
};
