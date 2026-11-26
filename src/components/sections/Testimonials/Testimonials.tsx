'use client';

import { useRef, useState, type KeyboardEvent } from 'react';
import Reveal from '@/components/ui/Reveal/Reveal';
import SectionLabel from '@/components/ui/SectionLabel/SectionLabel';
import CollaborationDialog from '@/components/sections/Work/CollaborationDialog';
import { CASE_STUDY_ORDER, clients, dictionaries, type Client, type Lang } from '@/lib/data';
import styles from './Testimonials.module.css';

/**
 * Results: one case study at a time (tabs). Each block = client, goal, what we
 * did and the figures, followed by the account screenshots as proof.
 * Hidden while no client has a `caseStudy`.
 */
export default function Testimonials({ lang }: { lang: Lang }) {
  const dict = dictionaries[lang];
  const t = dict.results;
  const items = CASE_STUDY_ORDER
    .map((slug) => clients.find((c) => c.slug === slug))
    .filter((c): c is Client => Boolean(c?.caseStudy));

  const [index, setIndex] = useState(0);
  const [dialog, setDialog] = useState<Client | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  if (items.length === 0) return null;

  const current = items[index];
  const cs = current.caseStudy!;

  // Arrow keys move between tabs (WAI-ARIA tabs pattern).
  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const move = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!move) return;
    e.preventDefault();
    const next = (index + move + items.length) % items.length;
    setIndex(next);
    tabRefs.current[next]?.focus();
  };

  const close = () => {
    setDialog(null);
    triggerRef.current?.focus();
  };

  return (
    <section className={`${styles.results} section`} id="results">
      <div className="container">
        <div className={styles.header}>
          <Reveal>
            <SectionLabel>{t.label}</SectionLabel>
            <h2 className="sectionTitle">{t.titleLine}<br /><em>{t.titleItalic}</em></h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="sectionIntro">{t.intro}</p>
          </Reveal>
        </div>

        <Reveal>
          <div className={styles.tabs} role="tablist" aria-label={t.label}>
            {items.map((c, i) => (
              <button
                key={c.slug}
                ref={(el) => { tabRefs.current[i] = el; }}
                type="button"
                role="tab"
                id={`case-tab-${c.slug}`}
                aria-controls={`case-panel-${c.slug}`}
                aria-selected={i === index}
                tabIndex={i === index ? 0 : -1}
                className={`${styles.tab} ${i === index ? styles.tabActive : ''}`}
                onClick={() => setIndex(i)}
                onKeyDown={onTabKey}
              >
                <span className={styles.tabName}>{c.name}</span>
                <span className={styles.tabFigure}>{c.caseStudy!.headline.value}</span>
              </button>
            ))}
          </div>

          <article
            key={current.slug}
            role="tabpanel"
            id={`case-panel-${current.slug}`}
            aria-labelledby={`case-tab-${current.slug}`}
            className={styles.panel}
          >
            {/* ── Text block: client, details, results ── */}
            <div className={styles.story}>
              <div className={styles.storyText}>
                <h3 className={styles.client}>{current.name}</h3>
                <ul className={styles.chips}>
                  {current.services.map((k) => (
                    <li key={k}>{dict.services.items[k].title}</li>
                  ))}
                </ul>
                {current.need && (
                  <>
                    <h4 className={styles.label}>{dict.work.need}</h4>
                    <p className={styles.text}>{current.need[lang]}</p>
                  </>
                )}
                {current.did && (
                  <>
                    <h4 className={styles.label}>{dict.work.did}</h4>
                    <p className={styles.text}>{current.did[lang]}</p>
                  </>
                )}
                <button
                  type="button"
                  className={styles.more}
                  aria-haspopup="dialog"
                  onClick={(e) => {
                    triggerRef.current = e.currentTarget;
                    setDialog(current);
                  }}
                >
                  {t.cardButton} →
                </button>
              </div>

              <div className={styles.figures}>
                <div className={styles.headline}>
                  <span className={styles.headlineValue}>{cs.headline.value}</span>
                  <span className={styles.headlineLabel}>{cs.headline.label[lang]}</span>
                </div>
                <ul className={styles.metrics}>
                  {cs.metrics.map((m) => (
                    <li key={m.value + m.label.en}>
                      <span className={styles.metricValue}>{m.value}</span>
                      <span className={styles.metricLabel}>{m.label[lang]}</span>
                    </li>
                  ))}
                </ul>
                <p className={styles.period}>
                  {dict.work.period}: {cs.period[lang]}
                </p>
              </div>
            </div>

            {/* ── Proof: account screenshots ── */}
            {cs.screenshots.length > 0 && (
              <div className={styles.proof}>
                <h4 className={styles.label}>{t.proof}</h4>
                <ul className={`${styles.shots} ${cs.screenshots.length === 1 ? styles.shotsSingle : ''}`}>
                  {cs.screenshots.map((s) => (
                    <li key={s.src}>
                      <a href={`/case-studies/${s.src}`} target="_blank" rel="noopener noreferrer">
                        {/* eslint-disable-next-line @next/next/no-img-element -- static screenshot */}
                        <img src={`/case-studies/${s.src}`} alt={s.alt[lang]} loading="lazy" decoding="async" />
                      </a>
                      <span className={styles.caption}>{s.alt[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>
        </Reveal>

        <p className={styles.note}>{t.note}</p>
      </div>

      <CollaborationDialog client={dialog} lang={lang} onClose={close} />
    </section>
  );
}
