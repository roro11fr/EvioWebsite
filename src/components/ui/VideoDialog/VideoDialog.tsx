'use client';

import { useEffect, useRef } from 'react';
import { embedSrc } from '@/lib/youtube';
import styles from './VideoDialog.module.css';

export interface VideoItem {
  title: string;
  id: string;
  vertical: boolean;
}

/** Native <dialog> with a YouTube player: focus trap, Esc and backdrop come from the browser. */
export default function VideoDialog({
  video,
  onClose,
  closeLabel,
}: {
  video: VideoItem | null;
  onClose: () => void;
  closeLabel: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (video && !dialog.open) dialog.showModal();
    if (!video && dialog.open) dialog.close();
    document.body.style.overflow = video ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [video]);

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-label={video?.title}
      onClose={() => video && onClose()}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {video && (
        <div className={styles.inner}>
          <div className={styles.head}>
            <h3 className={styles.title}>{video.title}</h3>
            <button type="button" className={styles.close} onClick={onClose}>
              {closeLabel} ✕
            </button>
          </div>
          <div className={`${styles.player} ${video.vertical ? styles.vertical : ''}`}>
            <iframe
              src={embedSrc(video.id)}
              title={video.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            />
          </div>
        </div>
      )}
    </dialog>
  );
}
