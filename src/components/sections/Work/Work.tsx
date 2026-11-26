'use client';

import { useRef, useState } from 'react';
import Reveal from '@/components/ui/Reveal/Reveal';
import SectionLabel from '@/components/ui/SectionLabel/SectionLabel';
import Button from '@/components/ui/Button/Button';
import {
  clients,
  dictionaries,
  FEATURED_COUNT,
  homePath,
  portfolioPath,
  type Client,
  type Lang,
} from '@/lib/data';
import CollaborationDialog, { Logo } from './CollaborationDialog';
import styles from './Work.module.css';

/**
 * `home`: the first FEATURED_COUNT collaborations and a link to the full page.
 * `page`: the dedicated projects page with every collaboration.
 */
export default function Work({ lang, variant = 'home' }: { lang: Lang; variant?: 'home' | 'page' }) {
  const dict = dictionaries[lang];
  const t = dict.work;
  const isPage = variant === 'page';
  const shown = isPage ? clients : clients.slice(0, FEATURED_COUNT);
  const Heading = isPage ? 'h1' : 'h2';

  const [active, setActive] = useState<Client | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const close = () => {
    setActive(null);
    triggerRef.current?.focus();
  };

  const servicesLine = (client: Client) =>
    [...client.services.map((k) => dict.services.items[k].title), client.format[lang]].join(' · ');

  return (
    <section className={`${styles.work} section ${isPage ? styles.page : ''}`} id="work">
      <div className="container">
        <div className={styles.header}>
          <Reveal>
            <SectionLabel>{t.label}</SectionLabel>
            <Heading className="sectionTitle">{t.titleLine}<br /><em>{t.titleItalic}</em></Heading>
          </Reveal>
          <Reveal delay={1}>
            <p className="sectionIntro">{t.intro}</p>
          </Reveal>
        </div>

        <ul className={styles.grid}>
          {shown.map((client, i) => (
            <Reveal key={client.slug} delay={(i % 3) as 0 | 1 | 2} as="li" className={styles.item}>
              <button
                type="button"
                className={styles.card}
                aria-haspopup="dialog"
                onClick={(e) => {
                  triggerRef.current = e.currentTarget;
                  setActive(client);
                }}
              >
                <span className={styles.logoBox}>
                  <Logo client={client} />
                </span>
                <span className={styles.cardBody}>
                  {client.logo && <span className={styles.cardName}>{client.name}</span>}
                  <span className={styles.cardServices}>{servicesLine(client)}</span>
                  {client.caseStudy && (
                    <span className={styles.cardResult}>
                      <strong>{client.caseStudy.headline.value}</strong>{' '}
                      {client.caseStudy.headline.label[lang]}
                    </span>
                  )}
                  <span className={styles.cardLink}>{t.cardButton} →</span>
                </span>
              </button>
            </Reveal>
          ))}
        </ul>

        <Reveal className={styles.footerCta}>
          {isPage ? (
            <Button href={homePath[lang]} variant="outline">← {t.backHome}</Button>
          ) : (
            <Button href={portfolioPath[lang]} variant="outline">{t.viewAll} →</Button>
          )}
        </Reveal>
      </div>

      <CollaborationDialog client={active} lang={lang} onClose={close} />
    </section>
  );
}
