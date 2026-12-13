/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AboutAndCoverage } from './components/AboutAndCoverage';
import { ContactAndFooter } from './components/ContactAndFooter';
import { HeaderHero } from './components/HeaderHero';
import { ProofAndFaq } from './components/ProofAndFaq';
import { QuoteSection } from './components/QuoteSection';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { ServiceAreaSection } from './components/ServiceAreaSection';
import { ServiceMarquee } from './components/ServiceMarquee';
import { ServicesAndBanner } from './components/ServicesAndBanner';
import { ServiceOption } from './data/novaireData';
import { ScrollTrigger } from './motion/gsapConfig';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceOption>('Junk Removal');
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuota = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);

    let active = true;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (active) ScrollTrigger.refresh();
      });
    }

    return () => {
      active = false;
      window.removeEventListener('gmp-quota-exceeded', handleQuota);
    };
  }, []);

  return (
    <div className="min-h-screen bg-surface text-on-surface font-body">
      <ScrollProgressBar />
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <HeaderHero />
      <main>
        <ServiceMarquee onSelectService={setSelectedService} />
        <QuoteSection
          selectedService={selectedService}
          onSelectService={setSelectedService}
        />
        <AboutAndCoverage />
        <ServicesAndBanner onSelectService={setSelectedService} />
        <ServiceAreaSection />
        <ProofAndFaq />
      </main>
      <ContactAndFooter />
    </div>
  );
}
