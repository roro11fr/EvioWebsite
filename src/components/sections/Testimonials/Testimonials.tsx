'use client';

import { useRef, useState } from 'react';
import Reveal from '@/components/ui/Reveal/Reveal';
import SectionLabel from '@/components/ui/SectionLabel/SectionLabel';
import CollaborationDialog, { Logo } from '@/components/sections/Work/CollaborationDialog';
import { CASE_STUDY_ORDER, clients, dictionaries, type Client, type Lang } from '@/lib/data';
import styles from './Testimonials.module.css';

/**
 * Results: short case studies (main figure, what we did, period) tied to the
 * collaboration they come from. Hidden while no client has a `caseStudy`.
 */
export default function Testimonials({ lang }: { lang: Lang }) {
  const dict = dictionaries[lang];
  const t = dict.results;
  const items = CASE_STUDY_ORDER
    .map((slug) => clients.find((c) => c.slug === slug))
    .filter((c): c is Client => Boolean(c?.caseStudy));

  const [active, setActive] = useState<Client | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  if (items.length === 0) return null;

  const close = () => {
    setActive(null);
    triggerRef.current?.focus();
  };

  return (
    <section className={`${styles.results} section`} id="results">
      <div className="container">
        <div className={styles.header}>
          <Reveal>
            <SectionLabel>{t.label}</SectionLabel>
            <h2 className="sectionTitle">{t.title}</h2>
          </Reveal>
          <Reveal delay={1}>
            <p className="sectionIntro">{t.intro}</p>
          </Reveal>
        </div>

        <ul className={styles.grid}>
          {items.map((c, i) => {
            const cs = c.caseStudy!;
            return (
              <Reveal key={c.slug} delay={(i % 4) as 0 | 1 | 2 | 3} as="li" className={styles.item}>
                <article className={styles.card}>
                  <div className={styles.brand}>
                    <Logo client={c} />
                  </div>
                  <p className={styles.headline}>{cs.headline.value}</p>
                  <p className={styles.headlineLabel}>{cs.headline.label[lang]}</p>
                  {c.need && <p className={styles.goal}>{c.need[lang]}</p>}
                  <ul className={styles.metrics}>
                    {cs.metrics.map((m) => (
                      <li key={m.value + m.label.en}>
                        <strong>{m.value}</strong> {m.label[lang]}
                      </li>
                    ))}
                  </ul>
                  <p className={styles.period}>{cs.period[lang]}</p>
                  <button
                    type="button"
                    className={styles.button}
                    aria-haspopup="dialog"
                    onClick={(e) => {
                      triggerRef.current = e.currentTarget;
                      setActive(c);
                    }}
                  >
                    {t.cardButton} →
                  </button>
                </article>
              </Reveal>
            );
          })}
        </ul>

        <p className={styles.note}>{t.note}</p>
      </div>

      <CollaborationDialog client={active} lang={lang} onClose={close} />
    </section>
  );
}
