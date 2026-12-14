import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Journey } from './components/sections/Journey';
import { ProductDevelopment } from './components/sections/ProductDevelopment';
import { EvChargingProject } from './components/sections/EvChargingProject';
import { KotlProject } from './components/sections/KotlProject';
import { WebDevelopment } from './components/sections/WebDevelopment';
import { Experience } from './components/sections/Experience';
import { Skills } from './components/sections/Skills';
import { Resume } from './components/sections/Resume';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/layout/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans selection:bg-blue-100 selection:text-blue-900 overflow-x-hidden w-full max-w-full">
      {/* Sticky Clean Navbar */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-1 w-full overflow-x-hidden">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. About / Engineering Philosophy */}
        <About />

        {/* 3. Engineering Journey (4 Stages) */}
        <Journey />

        {/* 4. EV DC Fast Charger QC & Commissioning (Priority Showcase) */}
        <EvChargingProject />

        {/* 5. Product Development & Electronics (Symbian Vending) */}
        <ProductDevelopment />

        {/* 6. Active Personal Project: KOTL Desktop AI Robot */}
        <KotlProject />

        {/* 7. Commercial Web Development & Client Projects (Compact) */}
        <WebDevelopment />

        {/* 8. Work Experience (Griden Power, Altius Infoway & Symbian Vending) */}
        <Experience />

        {/* 9. Technical Skills (3 confirmed categories) */}
        <Skills />

        {/* 10. Resume & Technical Documentation */}
        <Resume />

        {/* 11. Contact / Direct Inquiry */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
