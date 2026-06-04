import './index.css';
import MouseGlow from './components/MouseGlow';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import EnhancementsSection from './components/EnhancementsSection';
import NeuralDashboard from './components/NeuralDashboard';
import GallerySection from './components/GallerySection';
import StatsSection from './components/StatsSection';
import CTASection from './components/CTASection';
import AIAssistant from './components/AIAssistant';

function Footer() {
  return (
    <footer style={{
      padding: '40px 8%',
      borderTop: '1px solid rgba(0,229,255,0.08)',
      background: '#050816',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: 16,
    }}>
      <div style={{
        fontFamily: 'Orbitron, monospace',
        fontSize: 12, color: '#A0AEC0', letterSpacing: 2,
      }}>
        © 2077 <span style={{ color: '#00E5FF' }}>CYBORGX</span> CORP. ALL RIGHTS RESERVED.
      </div>
      <div style={{
        fontFamily: 'Share Tech Mono, monospace',
        fontSize: 11, color: '#ffffff22',
      }}>
        HUMANITY UPGRADED · v4.2.1
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <MouseGlow />
      <Navbar />
      <main>
        <HeroSection />
        <EnhancementsSection />
        <NeuralDashboard />
        <GallerySection />
        <StatsSection />
        <CTASection />
      </main>
      <Footer />
      <AIAssistant />
    </>
  );
}
