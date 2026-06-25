import { useTranslations } from 'next-intl';
import { Waves, Shield, Leaf } from 'lucide-react';

export default function FeatureSection() {
  const t = useTranslations('home.features');

  const cards = [
    { icon: Waves, title: t('card1.title'), desc: t('card1.desc') },
    { icon: Shield, title: t('card2.title'), desc: t('card2.desc') },
    { icon: Leaf, title: t('card3.title'), desc: t('card3.desc') },
  ];

  return (
    <section className="section-padding bg-cream">
      <div className="container-max">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-forest-950">{t('title')}</h2>
          <p className="mt-3 text-stone-600">{t('subtitle')}</p>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card) => (
            <div
              key={card.title}
              className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow p-8 text-center"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-forest-50 text-forest-700">
                <card.icon size={32} />
              </div>
              <h3 className="mt-6 text-2xl font-semibold text-forest-950">{card.title}</h3>
              <p className="mt-4 text-stone-600 leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
