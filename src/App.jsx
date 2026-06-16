import { CTAButtons } from './components/CTAButtons.jsx';
import { Footer } from './components/Footer.jsx';
import { Header } from './components/Header.jsx';
import { Hero } from './components/Hero.jsx';
import { NavBar } from './components/NavBar.jsx';
import { NewsSection } from './components/NewsSection.jsx';
import { Sidebar } from './components/Sidebar.jsx';
import { campaign } from './data/campaign.js';

export default function App() {
  return (
    <>
      <Header campaign={campaign} />
      <NavBar items={campaign.navItems} />
      <Hero campaign={campaign} />
      <CTAButtons items={campaign.ctas} />
      <div className="portal-wrap">
        <div className="site-shell portal-grid">
          <Sidebar campaign={campaign} />
          <NewsSection campaign={campaign} />
        </div>
      </div>
      <Footer campaign={campaign} />
    </>
  );
}
