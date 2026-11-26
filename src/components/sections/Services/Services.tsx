import Reveal from '@/components/ui/Reveal/Reveal';
import SectionLabel from '@/components/ui/SectionLabel/SectionLabel';
import Button from '@/components/ui/Button/Button';
import { dictionaries, SERVICE_KEYS, type Lang } from '@/lib/data';
import styles from './Services.module.css';

export default function Services({ lang }: { lang: Lang }) {
  const t = dictionaries[lang].services;

  return (
    <section className={`${styles.services} section`} id="services">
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
          {SERVICE_KEYS.map((key, i) => (
            <Reveal key={key} delay={(i % 3) as 0 | 1 | 2} as="li" className={styles.item}>
              <article className={styles.card}>
                <span className={styles.number} aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className={styles.cardTitle}>{t.items[key].title}</h3>
                <p className={styles.cardDesc}>{t.items[key].description}</p>
              </article>
            </Reveal>
          ))}
        </ul>

        <Reveal className={styles.cta}>
          <Button href="#contact" variant="outline">{t.cta}</Button>
        </Reveal>
      </div>
    </section>
  );
}
