import React, { useState, useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import gsap from 'gsap';
import { ChevronDown } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DisclaimerModal from '../components/DisclaimerModal';

const TopologyBackground = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none opacity-20 bg-brand-bg">
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="displacementFilter">
            <feTurbulence type="fractalNoise" baseFrequency="0.01" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="50" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
        <g filter="url(#displacementFilter)" stroke="#1a6fff" strokeWidth="1" fill="none">
          {Array.from({ length: 30 }).map((_, i) => (
            <ellipse key={i} cx="50%" cy="50%" rx={200 + i * 40} ry={150 + i * 30} style={{ animation: `pulse ${10 + i}s infinite alternate` }} />
          ))}
        </g>
      </svg>
    </div>
  );
};

const TechIcon = () => {
  const meshRef = useRef();
  useFrame((state) => {
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
  });
  return (
    <mesh ref={meshRef}>
      <octahedronGeometry args={[1, 0]} />
      <meshBasicMaterial color="#1a6fff" wireframe />
    </mesh>
  );
};

const TradIcon = () => {
  const meshRef = useRef();
  useFrame((state) => {
    meshRef.current.rotation.y = state.clock.elapsedTime * -0.5;
  });
  return (
    <mesh ref={meshRef}>
      <cylinderGeometry args={[0.5, 0.5, 1.5, 6]} />
      <meshBasicMaterial color="#c9a84c" wireframe />
    </mesh>
  );
};

const primaryPractices = [
  { id: "cyber", title: "Cyber Law & Cyber Crime Investigation", desc: "Specialized expertise in cyber law and cyber crime investigation. Comprehensive legal counsel on cyber crimes, digital fraud, online harassment, data breaches, and technology-related offenses.", isTech: true },
  { id: "privacy", title: "Data Privacy (GDPR, DPDP Act)", desc: "Legal protection against cyber-crimes, data breaches, and digital fraud resources. Compliance strategies for GDPR, DPDP, and other global data protection regulations.", isTech: true },
  { id: "iso42001", title: "ISO 42001:2023 Audit Services", desc: "AI Management System (AIMS) auditing, compliance, and risk management certification.", isTech: true },
  { id: "iso27001", title: "ISO 27001:2022 Audit Services", desc: "Information Security Management Systems (ISMS) auditing and compliance certification.", isTech: true },
  { id: "digital", title: "Digital Policies", desc: "Drafting and reviewing terms of service, privacy policies, and digital usage agreements.", isTech: true },
  { id: "family", title: "Family Law", desc: "Divorce, Custody, Domestic Violence, Alimony.", isTech: false },
  { id: "criminal", title: "Criminal Defense", desc: "Bail, FIR Guidance, and comprehensive criminal litigation.", isTech: false },
  { id: "realestate", title: "Real Estate & Property Law", desc: "Property disputes, real estate transactions, and land matters.", isTech: false },
];

const additionalPractices = [
  "Corporate Law (business registration, compliance, IP)", "IPR (patents, trademarks, copyrights, trade secrets)", "Labour & Employment Law", "Regulatory & Administrative Law", "Tax Law", "Consumer Protection", "Environmental Law", "Immigration Law", "Insurance Law", "Startup Legal Structuring & Funding", "General Corporate Counsel", "High Court Representation", "Supreme Court Advocacy", "NCLT / Insolvency Matters"
];

const AccordionItem = ({ item, isTech }) => {
  const [isOpen, setIsOpen] = useState(false);
  const contentRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      gsap.to(contentRef.current, { height: 'auto', duration: 0.5, ease: 'power3.out' });
      gsap.to(contentRef.current, { opacity: 1, duration: 0.3, delay: 0.1 });
    } else {
      gsap.to(contentRef.current, { height: 0, duration: 0.4, ease: 'power3.inOut' });
      gsap.to(contentRef.current, { opacity: 0, duration: 0.2 });
    }
  }, [isOpen]);

  return (
    <div className="glass rounded-xl border border-brand-muted/30 overflow-hidden mb-4 transition-colors hover:border-brand-primary/50">
      <button onClick={() => setIsOpen(!isOpen)} className="w-full p-6 flex items-center justify-between text-left focus:outline-none">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 rounded-lg bg-brand-surface border border-brand-muted/20 relative hidden sm:block">
            <Canvas camera={{ position: [0, 0, 3] }}>
              <ambientLight intensity={0.5} />
              {isTech ? <TechIcon /> : <TradIcon />}
            </Canvas>
          </div>
          <div>
            <h3 className="font-display text-xl md:text-2xl font-bold text-brand-text mb-1">{item.title}</h3>
            {isTech && <span className="font-mono text-[10px] text-brand-primary border border-brand-primary/30 px-2 py-0.5 rounded uppercase tracking-wider">Tech Focus</span>}
          </div>
        </div>
        <div className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand-primary' : 'text-brand-muted'}`}>
          <ChevronDown size={24} />
        </div>
      </button>
      <div ref={contentRef} className="h-0 opacity-0 overflow-hidden px-6 sm:px-28">
        <p className="font-body text-brand-text/80 pb-6 leading-relaxed">{item.desc}</p>
        <div className="pb-6">
           <a href="/contact.php" className="inline-block text-sm font-mono text-brand-bg bg-brand-primary hover:bg-brand-primary/90 px-4 py-2 uppercase font-bold tracking-wider rounded-sm transition-colors">Consult an Expert</a>
        </div>
      </div>
    </div>
  );
};

const Practice = () => {
  return (
    <>
      <DisclaimerModal />
      <Navbar />
      <TopologyBackground />
      <main className="pt-32 pb-24 relative z-10 min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="font-display text-5xl md:text-6xl font-bold text-brand-text mb-6">Areas of Practice</h1>
            <p className="font-body text-xl text-brand-text/80">Comprehensive legal solutions tailored for the digital age and traditional courts.</p>
          </div>
          <div className="mb-16">
            <h2 className="font-mono text-sm text-brand-primary uppercase tracking-widest mb-6 border-b border-brand-muted/30 pb-2">Primary Practices</h2>
            <div className="space-y-4">
              {primaryPractices.map((practice) => (
                <AccordionItem key={practice.id} item={practice} isTech={practice.isTech} />
              ))}
            </div>
          </div>
          <div>
            <h2 className="font-mono text-sm text-brand-primary uppercase tracking-widest mb-6 border-b border-brand-muted/30 pb-2">Additional Practice Modules</h2>
            <div className="glass p-8 rounded-xl border border-brand-muted/30">
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {additionalPractices.map((practice, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-brand-text/80 font-body text-sm md:text-base">
                    <span className="text-brand-gold mt-1">▹</span><span>{practice}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Practice;
