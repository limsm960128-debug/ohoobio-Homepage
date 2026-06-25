import { useTranslations } from 'next-intl';
import ContactForm from '@/components/ui/ContactForm';

export default function CTASection() {
  const t = useTranslations('home.cta');

  return (
    <section id="contact" className="section-padding bg-forest-950 scroll-mt-20">
      <div className="container-max">
        <div className="text-center max-w-2xl mx-auto text-white">
          <h2 className="text-3xl md:text-4xl font-bold">{t('title')}</h2>
          <p className="mt-3 text-forest-100/80">{t('subtitle')}</p>
        </div>
        <div className="mt-12">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
