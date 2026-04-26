import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere } from '@react-three/drei';
import * as THREE from 'three';

const Globe = () => {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.1;
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
    }
  });

  return (
    <group ref={meshRef}>
      <Sphere args={[2, 32, 32]}>
        <meshBasicMaterial color="#1a6fff" wireframe transparent opacity={0.3} />
      </Sphere>
      <Sphere args={[1.95, 64, 64]}>
        <meshStandardMaterial color="#050a14" roughness={0.8} />
      </Sphere>
      <mesh position={[1.4, 0.8, 1.2]}>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshBasicMaterial color="#c9a84c" transparent opacity={0.6} />
      </mesh>
      <mesh position={[1.4, 0.8, 1.2]}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshBasicMaterial color="#c9a84c" transparent opacity={0.2} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
};

const ContactSection = () => {
  const [formState, setFormState] = useState('idle');
  const [caseType, setCaseType] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormState('submitting');
    setTimeout(() => { setFormState('success'); }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-brand-bg relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='103.92304845413264' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 103.92304845413264L0 86.60254037844386L0 51.96152422706632L30 34.64101615137754L60 51.96152422706632L60 86.60254037844386Z' fill='none' stroke='%234a6080' stroke-width='1'/%3E%3C/svg%3E")`, backgroundSize: '60px 104px' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="w-full lg:w-1/2">
            <h2 className="font-mono text-brand-primary tracking-widest text-sm uppercase mb-4">Contact Us</h2>
            <h3 className="font-display text-4xl font-bold text-brand-text mb-2">Schedule Consultation</h3>
            <p className="font-body text-brand-text/70 mb-8">Secure your legal position today. Confidentiality guaranteed.</p>

            {formState === 'success' ? (
              <div className="glass p-8 border border-green-500/50 rounded-lg text-center animate-pulse">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-500/20 flex items-center justify-center border border-green-500 text-green-500 text-2xl font-bold">✓</div>
                <h4 className="font-display text-xl text-brand-text mb-2">Message sent successfully.</h4>
                <p className="font-body text-brand-muted">We'll be in touch soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative group">
                    <input type="text" id="name" required className="w-full bg-transparent border-b border-brand-muted/50 py-3 text-brand-text focus:outline-none peer font-body placeholder-transparent" placeholder="Name" />
                    <label htmlFor="name" className="absolute left-0 top-3 text-brand-muted font-body transition-all peer-focus:-top-3 peer-focus:text-xs peer-focus:text-brand-primary peer-valid:-top-3 peer-valid:text-xs">Name</label>
                    <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-primary transition-all duration-300 peer-focus:w-full"></div>
                  </div>
                  <div className="relative group">
                    <input type="tel" id="phone" required className="w-full bg-transparent border-b border-brand-muted/50 py-3 text-brand-text focus:outline-none peer font-body placeholder-transparent" placeholder="Phone Number" />
                    <label htmlFor="phone" className="absolute left-0 top-3 text-brand-muted font-body transition-all peer-focus:-top-3 peer-focus:text-xs peer-focus:text-brand-primary peer-valid:-top-3 peer-valid:text-xs">Phone Number</label>
                    <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-primary transition-all duration-300 peer-focus:w-full"></div>
                  </div>
                </div>

                <div className="relative group">
                  <select id="caseType" required value={caseType} onChange={(e) => setCaseType(e.target.value)} className="w-full bg-transparent border-b border-brand-muted/50 py-3 text-brand-text focus:outline-none peer font-body appearance-none">
                    <option value="" disabled className="bg-brand-bg text-brand-muted">Select Type of Case</option>
                    <option value="cyber" className="bg-brand-surface">Cyber Law</option>
                    <option value="privacy" className="bg-brand-surface">Data Privacy (GDPR, DPDP)</option>
                    <option value="iso42001" className="bg-brand-surface">ISO 42001:2023 Audit Services</option>
                    <option value="digital" className="bg-brand-surface">Digital Policies</option>
                    <option value="family" className="bg-brand-surface">Family Law</option>
                    <option value="civil" className="bg-brand-surface">Civil Law</option>
                    <option value="criminal" className="bg-brand-surface">Criminal Law</option>
                    <option value="writs" className="bg-brand-surface">Writs Filing</option>
                    <option value="consumer" className="bg-brand-surface">Consumer Protection</option>
                    <option value="other" className="bg-brand-surface">Other</option>
                  </select>
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-primary transition-all duration-300 peer-focus:w-full"></div>
                  <div className="absolute right-0 top-4 text-brand-muted pointer-events-none">▼</div>
                </div>

                {caseType === 'other' && (
                  <div className="relative group animate-fade-in">
                    <input type="text" id="specify" required className="w-full bg-transparent border-b border-brand-muted/50 py-3 text-brand-text focus:outline-none peer font-body placeholder-transparent" placeholder="Please Specify" />
                    <label htmlFor="specify" className="absolute left-0 top-3 text-brand-muted font-body transition-all peer-focus:-top-3 peer-focus:text-xs peer-focus:text-brand-primary peer-valid:-top-3 peer-valid:text-xs">Please Specify Case Type</label>
                    <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-primary transition-all duration-300 peer-focus:w-full"></div>
                  </div>
                )}

                <div className="relative group">
                  <input type="date" id="date" required className="w-full bg-transparent border-b border-brand-muted/50 py-3 text-brand-text focus:outline-none peer font-body min-h-[3rem]" />
                  <label htmlFor="date" className="absolute left-0 -top-3 text-xs text-brand-primary font-body">Preferred Date</label>
                  <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-primary transition-all duration-300 peer-focus:w-full"></div>
                </div>

                <div className="pt-4 perspective-[1000px]">
                  <button type="submit" disabled={formState === 'submitting'} className="w-full py-4 bg-brand-primary text-brand-bg font-bold font-mono tracking-widest uppercase transform-style-3d hover:translate-z-10 transition-transform active:translate-z-0 relative group overflow-hidden">
                    <span className="relative z-10">{formState === 'submitting' ? 'Transmitting...' : 'Send Message'}</span>
                    <div className="absolute inset-0 bg-white/20 transform -translate-x-full group-hover:translate-x-full transition-transform duration-500 ease-in-out z-0"></div>
                  </button>
                </div>

                <p className="text-center text-xs font-mono text-brand-muted mt-4">
                  Or email directly: <a href="mailto:contact@llmadvocates.com" className="text-brand-primary hover:underline">contact@llmadvocates.com</a>
                </p>
              </form>
            )}
          </div>

          <div className="w-full lg:w-1/2 h-[400px] lg:h-[600px] relative rounded-xl overflow-hidden glass border-brand-primary/20">
            <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
              <ambientLight intensity={0.5} />
              <directionalLight position={[5, 3, 5]} intensity={1} />
              <Globe />
            </Canvas>
            <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end pointer-events-none">
              <div className="font-mono text-xs text-brand-primary border border-brand-primary/30 bg-brand-bg/80 p-2 rounded backdrop-blur-md">
                <span className="animate-pulse inline-block w-2 h-2 bg-brand-gold rounded-full mr-2"></span>
                ACTIVE COVERAGE ZONES
              </div>
              <div className="text-right font-mono text-[10px] text-brand-muted">
                LAT: 28.6139° N<br/>
                LONG: 77.2090° E
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
