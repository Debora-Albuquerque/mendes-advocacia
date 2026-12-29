import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PracticeAreas } from './components/PracticeAreas';
import { HowWeWork } from './components/HowWeWork';
import { AboutOffice } from './components/AboutOffice';
import { FaqSection } from './components/FaqSection';
import { ContactFooter } from './components/ContactFooter';

export function App() {
  return (
    <div className="flex flex-col bg-[#F8F7F4] text-[#111827]">
      <Navbar />
      <main>
        <Hero />
        <PracticeAreas />
        <HowWeWork />
        <AboutOffice />
        <FaqSection />
      </main>
      <ContactFooter />
    </div>
  );
}

export default App;
