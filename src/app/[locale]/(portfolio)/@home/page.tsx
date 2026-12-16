import { ArrowDown, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import CtaButton from '@/components/CtaButton';
import Icons from '@/components/Icons';
import { localizedPath } from '@/i18n/paths';
import type { Locale } from '@/i18n/routing';

type Props = { params: Promise<{ locale: string }> };

export default async function Home({ params }: Props) {
  const { locale: loc } = await params;
  setRequestLocale(loc);
  const locale = loc as Locale;
  const t = await getTranslations('Home');

  return (
    <section
      id="home"
      className="hero-enter mx-auto grid max-w-6xl scroll-mt-[var(--header-h)] items-center gap-8 px-4 py-12 md:grid-cols-[1.4fr_1fr] md:py-20 lg:py-24"
    >
      <div>
        <p className="text-primary flex items-center gap-3 text-xs font-bold tracking-[0.17em] uppercase before:h-px before:w-8 before:bg-current">
          {t('eyebrow')}
        </p>
        <h1 className="mt-5 text-[clamp(2.6rem,11vw,5.6rem)] leading-[1.08] font-extrabold tracking-[-0.065em] md:text-[clamp(3rem,6.6vw,5.6rem)]">
          Charles Heller
          <span aria-hidden className="text-primary after:content-['.']" />
        </h1>
        <h2 className="mt-4 text-xl font-semibold tracking-tight lg:text-2xl">{t('headline')}</h2>
        <p className="text-cool-grey mt-5 max-w-[33rem] leading-7 lg:text-lg lg:leading-8">
          {t('body')}
        </p>
        <div className="mt-8 flex flex-wrap gap-3 text-sm sm:text-base">
          <CtaButton
            name={t('viewWork')}
            targetId="work"
            icon={<ArrowDown size={17} />}
            addClass="inline-flex items-center gap-2"
          />
          <a
            href={localizedPath(locale, '/cv')}
            className="focus-ring hover:border-primary inline-flex items-center gap-2 rounded-lg border border-white/25 px-4 py-3 font-semibold transition-colors"
          >
            {t('viewCv')}
            <ArrowUpRight size={17} />
          </a>
        </div>
        <Icons />
      </div>
      <div className="hero-portrait mx-auto w-full max-w-[25rem]">
        <div className="border-primary/25 relative mx-auto aspect-square w-11/12 rounded-full border p-3">
          <div className="bg-primary/10 relative h-full overflow-hidden rounded-full">
            <Image
              src="/me.png"
              alt={t('portraitAlt')}
              fill
              priority
              sizes="(max-width: 430px) 85vw, 370px"
              className="object-cover object-top"
            />
          </div>
        </div>
        <p className="text-cool-grey before:bg-primary mt-6 text-center text-xs leading-5 text-balance before:mr-2 before:inline-block before:size-2 before:rounded-full">
          {t('availability')}
        </p>
      </div>
    </section>
  );
}
