import Hero         from '@/components/sections/Hero/Hero';
import Marquee      from '@/components/sections/Marquee/Marquee';
import Services     from '@/components/sections/Services/Services';
import Work         from '@/components/sections/Work/Work';
import Testimonials from '@/components/sections/Testimonials/Testimonials';
import About        from '@/components/sections/About/About';
import Process      from '@/components/sections/Process/Process';
import Contact      from '@/components/sections/Contact/Contact';
import type { Lang } from '@/lib/data';

// Order: main message + video selection → services → six collaborations →
// results & testimonials → team & process → contact.
export default function HomePage({ lang }: { lang: Lang }) {
  return (
    <>
      <Hero lang={lang} />
      <Marquee lang={lang} />
      <Services lang={lang} />
      <Work lang={lang} />
      <Testimonials lang={lang} />
      <About lang={lang} />
      <Process lang={lang} />
      <Contact lang={lang} />
    </>
  );
}
