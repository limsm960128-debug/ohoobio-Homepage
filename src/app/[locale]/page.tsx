import { setRequestLocale } from 'next-intl/server';
import HeroSection from '@/components/home/HeroSection';
import FeatureSection from '@/components/home/FeatureSection';
import ProductPreview from '@/components/home/ProductPreview';
import MediaSection from '@/components/home/MediaSection';
import ChannelsSection from '@/components/home/ChannelsSection';
import CTASection from '@/components/home/CTASection';

export default function HomePage({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale);

  return (
    <>
      <HeroSection />
      <FeatureSection />
      <ProductPreview />
      <MediaSection />
      <ChannelsSection />
      <CTASection />
    </>
  );
}
