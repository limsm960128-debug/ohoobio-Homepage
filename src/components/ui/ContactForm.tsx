'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function ContactForm() {
  const t = useTranslations('contactForm');
  const [status, setStatus] = useState<Status>('idle');
  const [damageTypes, setDamageTypes] = useState<string[]>([]);

  const areaOptions = ['o1', 'o2', 'o3', 'o4', 'o5', 'o6'];
  const damageKeys = ['d1', 'd2', 'd3', 'd4', 'd5', 'd6'];

  const toggleDamage = (value: string) => {
    setDamageTypes((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = (data.get('name') as string)?.trim();
    const phone = (data.get('phone') as string)?.trim();

    if (!name || !phone) {
      setStatus('error');
      return;
    }

    setStatus('submitting');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          area: data.get('area'),
          damageTypes: damageTypes.map((k) => t(`damageOptions.${k}`)),
          message: data.get('message'),
        }),
      });
      if (!res.ok) throw new Error('failed');
      setStatus('success');
      form.reset();
      setDamageTypes([]);
    } catch {
      setStatus('error');
    }
  };

  const inputClass =
    'w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-stone-800 placeholder:text-stone-400 focus:border-forest-700 focus:outline-none focus:ring-1 focus:ring-forest-700';

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-2xl rounded-2xl bg-white p-6 md:p-8 shadow-xl text-left">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="mb-2 block text-sm font-medium text-stone-700">
            {t('name')} <span className="text-red-500">*</span>
          </label>
          <input name="name" type="text" required placeholder={t('namePlaceholder')} className={inputClass} />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-stone-700">
            {t('phone')} <span className="text-red-500">*</span>
          </label>
          <input name="phone" type="tel" required placeholder={t('phonePlaceholder')} className={inputClass} />
        </div>
      </div>

      <div className="mt-5">
        <label className="mb-2 block text-sm font-medium text-stone-700">{t('area')}</label>
        <select name="area" defaultValue="" className={inputClass}>
          <option value="" disabled>
            {t('areaOptions.select')}
          </option>
          {areaOptions.map((key) => (
            <option key={key} value={t(`areaOptions.${key}`)}>
              {t(`areaOptions.${key}`)}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-5">
        <label className="mb-2 block text-sm font-medium text-stone-700">{t('damage')}</label>
        <div className="grid grid-cols-2 gap-2">
          {damageKeys.map((key) => {
            const label = t(`damageOptions.${key}`);
            const checked = damageTypes.includes(label);
            return (
              <label
                key={key}
                className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-sm transition-colors ${
                  checked
                    ? 'border-forest-700 bg-forest-50 text-forest-950'
                    : 'border-stone-200 text-stone-600'
                }`}
              >
                <input
                  type="checkbox"
                  className="accent-forest-700"
                  checked={checked}
                  onChange={() => toggleDamage(label)}
                />
                {label}
              </label>
            );
          })}
        </div>
      </div>

      <div className="mt-5">
        <label className="mb-2 block text-sm font-medium text-stone-700">{t('message')}</label>
        <textarea name="message" rows={4} placeholder={t('messagePlaceholder')} className={inputClass} />
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="mt-6 w-full rounded-full bg-earth-700 px-6 py-3 font-medium text-white transition-colors hover:bg-earth-800 disabled:opacity-60"
      >
        {status === 'submitting' ? t('submitting') : t('submit')}
      </button>

      {status === 'success' && (
        <p className="mt-4 rounded-xl bg-forest-50 px-4 py-3 text-sm text-forest-800">
          {t('success')}
        </p>
      )}
      {status === 'error' && (
        <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{t('error')}</p>
      )}
    </form>
  );
}
