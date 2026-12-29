import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PracticeAreas } from './components/PracticeAreas';
import { HowWeWork } from './components/HowWeWork';
import { AboutOffice } from './components/AboutOffice';
import { ArticlesSection } from './components/ArticlesSection';
import { FaqSection } from './components/FaqSection';
import { ContactFooter } from './components/ContactFooter';

export function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#111827]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <PracticeAreas />
        <HowWeWork />
        <AboutOffice />
        <ArticlesSection />
        <FaqSection />
      </main>
      <ContactFooter />
    </div>
  );
}

export default App;
