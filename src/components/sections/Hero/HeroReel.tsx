'use client';

import { useRef, useState } from 'react';
import VideoDialog, { type VideoItem } from '@/components/ui/VideoDialog/VideoDialog';
import { dictionaries, reel, type Lang } from '@/lib/data';
import styles from './Hero.module.css';

/** Short selection of work right under the main message — click a tile to play it. */
export default function HeroReel({ lang }: { lang: Lang }) {
  const t = dictionaries[lang];
  const [video, setVideo] = useState<VideoItem | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);

  const close = () => {
    setVideo(null);
    trigger.current?.focus();
  };

  return (
    <div className="container">
      <p className={styles.reelLabel}>{t.hero.reelLabel}</p>
      <ul className={styles.reel}>
        {reel.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              className={styles.tile}
              aria-haspopup="dialog"
              aria-label={`${t.hero.play}: ${item.client}`}
              onClick={(e) => {
                trigger.current = e.currentTarget;
                setVideo({ title: item.client, id: item.id, vertical: item.vertical });
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- static cover */}
              <img src={`/portfolio/${item.poster}`} alt="" decoding="async" />
              <span className={styles.tileFoot}>
                <span className={styles.tilePlay} aria-hidden="true">▶</span>
                {item.client}
              </span>
            </button>
          </li>
        ))}
      </ul>
      <VideoDialog video={video} onClose={close} closeLabel={t.work.close} />
    </div>
  );
}
