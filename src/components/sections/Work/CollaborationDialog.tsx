'use client';

import { useEffect, useRef, useState } from 'react';
import { dictionaries, type Client, type Lang } from '@/lib/data';
import { embedSrc, thumbSrc } from '@/lib/youtube';
import styles from './Work.module.css';

/** Client logo, or the client name set as a wordmark until the logo file is added. */
export function Logo({ client, large = false }: { client: Client; large?: boolean }) {
  if (client.logo) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- static logo, any aspect ratio
      <img
        src={`/clients/${client.logo}`}
        alt={client.name}
        className={`${styles.logoImg} ${large ? styles.logoLarge : ''}`}
      />
    );
  }
  return (
    <span className={`${styles.wordmark} ${large ? styles.wordmarkLarge : ''}`}>{client.name}</span>
  );
}

/**
 * Collaboration window: need → what EVIO did → work → results → YouTube link.
 * Native <dialog>: focus trap, Esc and backdrop come from the browser.
 */
export default function CollaborationDialog({
  client,
  lang,
  onClose,
}: {
  client: Client | null;
  lang: Lang;
  onClose: () => void;
}) {
  const dict = dictionaries[lang];
  const t = dict.work;
  const ref = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState<string | null>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (client && !dialog.open) dialog.showModal();
    if (!client && dialog.open) dialog.close();
    document.body.style.overflow = client ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [client]);

  const cs = client?.caseStudy;

  // Stop any playing video when the window closes.
  const close = () => {
    setPlaying(null);
    onClose();
  };

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-label={client?.name}
      onClose={() => client && close()}
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}
    >
      {client && (
        <div className={styles.dialogInner}>
          <div className={styles.dialogHead}>
            <div className={styles.dialogBrand}>
              <Logo client={client} large />
              {client.logo && <h3 className={styles.dialogTitle}>{client.name}</h3>}
            </div>
            <button type="button" className={styles.close} onClick={close}>
              {t.close} ✕
            </button>
          </div>

          <ul className={styles.chips}>
            {client.services.map((k) => (
              <li key={k}>{dict.services.items[k].title}</li>
            ))}
            <li>{client.format[lang]}</li>
          </ul>

          {(client.need || client.did) && (
            <div className={styles.caseGrid}>
              {client.need && (
                <div>
                  <h4 className={styles.caseLabel}>{t.need}</h4>
                  <p className={styles.caseText}>{client.need[lang]}</p>
                </div>
              )}
              {client.did && (
                <div>
                  <h4 className={styles.caseLabel}>{t.did}</h4>
                  <p className={styles.caseText}>{client.did[lang]}</p>
                </div>
              )}
            </div>
          )}

          {cs && (
            <div className={styles.resultBox}>
              <div className={styles.resultHead}>
                <h4 className={styles.caseLabel}>{t.result}</h4>
                <span className={styles.period}>{t.period}: {cs.period[lang]}</span>
              </div>
              <ul className={styles.metrics}>
                {[cs.headline, ...cs.metrics].map((m) => (
                  <li key={m.value + m.label.en}>
                    <span className={styles.metricValue}>{m.value}</span>
                    <span className={styles.metricLabel}>{m.label[lang]}</span>
                  </li>
                ))}
              </ul>
              <p className={styles.note}>{dict.results.note}</p>
            </div>
          )}

          <div>
            <h4 className={styles.caseLabel}>{t.materials}</h4>
            <ul className={styles.materials}>
              {client.materials.map((m, i) => (
                <li key={m.id} className={m.vertical ? styles.matVertical : styles.matHorizontal}>
                  {playing === m.id ? (
                    <iframe
                      src={embedSrc(m.id)}
                      title={`${client.name} – ${i + 1}`}
                      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                    />
                  ) : (
                    <button
                      type="button"
                      className={styles.matButton}
                      onClick={() => setPlaying(m.id)}
                      aria-label={`${t.play}: ${client.name} ${i + 1}`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element -- YouTube thumbnail */}
                      <img src={thumbSrc(m.id, m.vertical)} alt="" loading="lazy" decoding="async" />
                      <span className={styles.matPlay} aria-hidden="true">▶</span>
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {cs && cs.screenshots.length > 0 && (
            <div>
              <h4 className={styles.caseLabel}>{t.screenshots}</h4>
              <ul className={styles.shots}>
                {cs.screenshots.map((s) => (
                  <li key={s.src}>
                    <a href={`/case-studies/${s.src}`} target="_blank" rel="noopener noreferrer">
                      {/* eslint-disable-next-line @next/next/no-img-element -- static screenshot */}
                      <img src={`/case-studies/${s.src}`} alt={s.alt[lang]} loading="lazy" decoding="async" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {client.testimonial && (
            <blockquote className={styles.quote}>
              <p>&ldquo;{client.testimonial.quote[lang]}&rdquo;</p>
              <cite>
                {client.testimonial.name}, {client.testimonial.role[lang]}
              </cite>
            </blockquote>
          )}

          <a href={client.url} target="_blank" rel="noopener noreferrer" className={styles.ytLink}>
            {t.playlistLink} ↗
          </a>
        </div>
      )}
    </dialog>
  );
}
