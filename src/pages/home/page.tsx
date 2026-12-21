import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import PageMeta from '@/components/seo/PageMeta';
import JsonLd from '@/components/seo/JsonLd';
import SiteHeader from '@/components/feature/SiteHeader';
import SiteFooter from '@/components/feature/SiteFooter';
import HomeHero from './components/HomeHero';
import HomeIntro from './components/HomeIntro';
import ServicesShowcase from './components/ServicesShowcase';
import TransformationsShowcase from './components/TransformationsShowcase';
import NewConstruction from './components/NewConstruction';
import WhyMainhills from './components/WhyMainhills';
import ProcessSteps from './components/ProcessSteps';
import WorkPreview from './components/WorkPreview';
import Testimonials from './components/Testimonials';
import HomeFaq from './components/HomeFaq';
import HomeEstimate from './components/HomeEstimate';
import { homeSchema } from './schema';

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    const el = document.getElementById(id);
    if (el) {
      window.setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    }
  }, [location.hash]);

  return (
    <div className="bg-white text-forest">
      <PageMeta />
      <JsonLd data={homeSchema} />
      <SiteHeader />
      <main>
        <HomeHero />
        <HomeIntro />
        <ServicesShowcase />
        <TransformationsShowcase />
        <NewConstruction />
        <WhyMainhills />
        <ProcessSteps />
        <WorkPreview />
        <Testimonials />
        <HomeFaq />
        <HomeEstimate />
      </main>
      <SiteFooter />
    </div>
  );
}