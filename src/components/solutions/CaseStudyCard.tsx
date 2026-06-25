import { useLocale, useTranslations } from 'next-intl';
import { MapPin, Sprout, AlertCircle, Package, CheckCircle2 } from 'lucide-react';
import { type Locale } from '@/lib/constants';

interface CaseStudy {
  id: number;
  region: Record<Locale, string>;
  crop: Record<Locale, string>;
  problem: Record<Locale, string>;
  product: string;
  result: Record<Locale, string>;
}

export default function CaseStudyCard({ caseStudy }: { caseStudy: CaseStudy }) {
  const t = useTranslations('solutions.cases');
  const locale = useLocale() as Locale;

  const rows = [
    { icon: MapPin, label: t('region'), value: caseStudy.region[locale] },
    { icon: Sprout, label: t('crop'), value: caseStudy.crop[locale] },
    { icon: AlertCircle, label: t('problem'), value: caseStudy.problem[locale] },
    { icon: Package, label: t('product'), value: caseStudy.product },
  ];

  return (
    <div className="flex flex-col rounded-2xl bg-white p-6 shadow-md hover:shadow-lg transition-shadow">
      <div className="space-y-2.5">
        {rows.map((row) => (
          <div key={row.label} className="flex items-start gap-2 text-sm">
            <row.icon size={16} className="mt-0.5 shrink-0 text-forest-700" />
            <span className="font-medium text-forest-950 w-16 shrink-0">{row.label}</span>
            <span className="text-stone-600">{row.value}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-start gap-2 rounded-xl bg-forest-50 p-4">
        <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-forest-700" />
        <div>
          <p className="text-xs font-semibold text-forest-700">{t('result')}</p>
          <p className="mt-0.5 text-sm font-medium text-forest-950">{caseStudy.result[locale]}</p>
        </div>
      </div>
    </div>
  );
}
