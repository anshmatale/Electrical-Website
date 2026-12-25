import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { LanguageProvider } from './context/LanguageContext';
import type { ServiceId } from './i18n/translations';

export function App() {
  const [selectedServiceForEnquiry, setSelectedServiceForEnquiry] = useState<ServiceId | ''>('');

  return (
    <LanguageProvider>
      <div className="flex min-h-screen flex-col bg-[#F5F6F7] text-[#202A33]">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <AboutSection />
          <ServicesSection onSelectServiceForEnquiry={setSelectedServiceForEnquiry} />
          <ContactSection selectedService={selectedServiceForEnquiry} />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;
