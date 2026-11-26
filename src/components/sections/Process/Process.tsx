import Reveal from '@/components/ui/Reveal/Reveal';
import SectionLabel from '@/components/ui/SectionLabel/SectionLabel';
import { dictionaries, type Lang } from '@/lib/data';
import styles from './Process.module.css';

export default function Process({ lang }: { lang: Lang }) {
  const t = dictionaries[lang].process;

  return (
    <section className={`${styles.process} section`} id="process">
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

        <ol className={styles.steps}>
          {t.steps.map((step, i) => (
            <Reveal key={step.title} delay={(i % 5) as 0 | 1 | 2 | 3 | 4} as="li" className={styles.step}>
              <span className={styles.num} aria-hidden="true">{i + 1}</span>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepText}>{step.description}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
