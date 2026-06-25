import { LucideIcon } from 'lucide-react';

export default function ProcessStep({
  step,
  stepLabel,
  icon: Icon,
  title,
  desc,
}: {
  step: number;
  stepLabel: string;
  icon: LucideIcon;
  title: string;
  desc: string;
}) {
  return (
    <div className="relative rounded-2xl bg-white p-7 shadow-md">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest-50 text-forest-700">
          <Icon size={24} />
        </div>
        <span className="text-sm font-semibold tracking-wide text-forest-700">
          {stepLabel} {step}
        </span>
      </div>
      <h3 className="mt-5 text-xl font-semibold text-forest-950">{title}</h3>
      <p className="mt-3 text-sm text-stone-600 leading-relaxed">{desc}</p>
    </div>
  );
}
