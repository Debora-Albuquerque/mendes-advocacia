import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PracticeAreas } from './components/PracticeAreas';
import { AboutOffice } from './components/AboutOffice';
import { HowWeWork } from './components/HowWeWork';
import { FaqSection } from './components/FaqSection';
import { ContactFooter } from './components/ContactFooter';
import { WhatsAppFloat } from './components/WhatsAppFloat';

export function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#111827]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <PracticeAreas />
        <AboutOffice />
        <HowWeWork />
        <FaqSection />
      </main>
      <ContactFooter />
      <WhatsAppFloat />
    </div>
  );
}

export default App;
