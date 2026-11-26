import Button from '@/components/ui/Button/Button';
import { dictionaries, type Lang } from '@/lib/data';
import HeroReel from './HeroReel';
import styles from './Hero.module.css';

export default function Hero({ lang }: { lang: Lang }) {
  const t = dictionaries[lang].hero;

  return (
    <section className={styles.hero} id="hero">
      <div className={`container ${styles.content}`}>
        <p className={`${styles.eyebrow} ${styles.anim}`}>{t.eyebrow}</p>
        <h1 className={`${styles.title} ${styles.anim}`} style={{ animationDelay: '0.08s' }}>
          {t.title}
        </h1>
        <p className={`${styles.sub} ${styles.anim}`} style={{ animationDelay: '0.16s' }}>
          {t.sub}
        </p>
        <div className={`${styles.actions} ${styles.anim}`} style={{ animationDelay: '0.24s' }}>
          <Button href="#work" variant="primary">{t.primary}</Button>
          <Button href="#contact" variant="ghost">{t.secondary}</Button>
        </div>
      </div>

      <div className={`${styles.anim} ${styles.reelWrap}`} style={{ animationDelay: '0.32s' }}>
        <HeroReel lang={lang} />
      </div>
    </section>
  );
}
