
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { Problem } from './components/sections/Problem';
import { AuditOffer } from './components/sections/AuditOffer';
import { Services } from './components/sections/Services';
import { Process } from './components/sections/Process';
import { Partnership } from './components/sections/Partnership';
import { MarketIntelligence } from './components/sections/MarketIntelligence';
import { WhoWeHelp } from './components/sections/WhoWeHelp';
import { Leadership } from './components/sections/Leadership';
import { Credibility } from './components/sections/Credibility';
import { ContactCTA } from './components/sections/ContactCTA';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Problem />
        <AuditOffer />
        <Services />
        <Partnership />
        <Process />
        <MarketIntelligence />
        <WhoWeHelp />
        <Leadership />
        <Credibility />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
