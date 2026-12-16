import { getLocale, getTranslations } from 'next-intl/server';

import { getCredibility } from '@/data/proof';
import type { Locale } from '@/i18n/routing';

export default async function CredibilityStrip() {
  const t = await getTranslations('Credibility');
  const locale = (await getLocale()) as Locale;
  const items = getCredibility(locale);

  return (
    <section
      aria-label={t('ariaLabel')}
      className="border-t border-white/10 bg-white/[0.025] px-1 py-8 sm:px-5"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-cool-grey text-xs tracking-[0.2em] uppercase">{t('prefix')}</p>
        <ul className="grid gap-5 md:grid-cols-3 md:gap-10">
          {items.map((item) => (
            <li key={item.label}>
              <p className="mb-1 text-base font-semibold">{item.label}</p>
              <p className="text-cool-grey text-xs">{item.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
