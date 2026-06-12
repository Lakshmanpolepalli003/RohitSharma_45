
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import CareerTimeline from './components/CareerTimeline';
import StatsDashboard from './components/StatsDashboard';
import Records from './components/Records';
import Achievements from './components/Achievements';
import MemorableInnings from './components/MemorableInnings';
import Gallery from './components/Gallery';
import VideoHighlights from './components/VideoHighlights';
import Quotes from './components/Quotes';
import FanZone from './components/FanZone';
import CareerComparison from './components/CareerComparison';
import LatestNews from './components/LatestNews';
import FunFacts from './components/FunFacts';
import Footer from './components/Footer';

import { Analytics } from '@vercel/analytics/react';

export default function App() {
  return (
    <div style={{ background: '#0a0f1e', color: 'white', overflowX: 'hidden' }}>
      <Navbar />
      <Hero />
      <About />
      <CareerTimeline />
      <StatsDashboard />
      <Records />
      <Achievements />
      <MemorableInnings />
      <Gallery />
      <VideoHighlights />
      <Quotes />
      <FanZone />
      <Footer />

      <Analytics />
    </div>
  );
}