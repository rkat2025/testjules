import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Link } from 'react-router-dom';

const ParticleField = () => {
  const pointsRef = useRef();
  const particleCount = window.innerWidth < 768 ? 100 : 300;

  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 10;
  }

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.05;
      pointsRef.current.rotation.x = state.clock.elapsedTime * 0.02;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.02} color="#1a6fff" transparent opacity={0.6} sizeAttenuation={true} />
    </points>
  );
};

const Footer = () => {
  return (
    <footer className="relative bg-brand-bg pt-16 pb-8 border-t border-brand-muted/20 overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
          <ParticleField />
        </Canvas>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 mb-12">
          <div className="md:col-span-4">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <img src="/src/assets/images/logo.png" alt="LLM Advocates Logo" className="h-8 w-8 object-contain filter invert opacity-80" />
              <span className="font-display text-lg font-bold tracking-wider text-brand-text">LLM ADVOCATES</span>
            </Link>
            <p className="text-brand-muted text-sm mb-6 max-w-xs font-body">
              Uncompromising legal excellence in the digital age. Defending your rights across emerging technologies, cyber law, and traditional courts.
            </p>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-display font-semibold text-brand-text mb-4 text-sm uppercase tracking-wider">Firm</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about.php" className="text-brand-muted hover:text-brand-primary transition-colors">About Us</Link></li>
              <li><Link to="/practice.php" className="text-brand-muted hover:text-brand-primary transition-colors">Practice Areas</Link></li>
              <li><Link to="/advocates.php" className="text-brand-muted hover:text-brand-primary transition-colors">Our Advocates</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-display font-semibold text-brand-text mb-4 text-sm uppercase tracking-wider">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/resources.php" className="text-brand-muted hover:text-brand-primary transition-colors">Tools & OSINT</Link></li>
              <li><a href="https://legalinsights.llmadvocates.com" target="_blank" rel="noopener noreferrer" className="text-brand-muted hover:text-brand-primary transition-colors">Blogs</a></li>
              <li><a href="https://faq.llmadvocates.com" target="_blank" rel="noopener noreferrer" className="text-brand-muted hover:text-brand-primary transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-display font-semibold text-brand-text mb-4 text-sm uppercase tracking-wider">Stay Informed</h4>
            <p className="text-brand-muted text-sm mb-4">Get the latest legal insights on AI and Cyber Law directly to your inbox.</p>
            <form className="flex group relative">
              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-brand-surface border border-brand-muted/30 text-brand-text px-4 py-2 text-sm focus:outline-none focus:border-brand-primary transition-colors focus:ring-1 focus:ring-brand-primary font-mono rounded-l-sm"
              />
              <button
                type="button"
                className="bg-brand-primary text-brand-bg px-4 py-2 text-sm font-bold uppercase tracking-wider hover:bg-brand-primary/90 transition-colors relative overflow-hidden rounded-r-sm"
              >
                <span className="relative z-10">Subscribe</span>
                <span className="absolute inset-0 bg-white/20 transform -translate-x-full group-hover:translate-x-full transition-transform duration-500 ease-in-out" />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-brand-muted/20 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-brand-muted font-mono">
          <p>&copy; 2026 LLM Advocates. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="/privacy.php" className="hover:text-brand-text transition-colors">Privacy Policy</Link>
            <button className="hover:text-brand-text transition-colors">Privacy Settings</button>
            <Link to="/contact.php" className="hover:text-brand-text transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
