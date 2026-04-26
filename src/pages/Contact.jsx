import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { MapPin, Mail, Phone, Clock } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DisclaimerModal from '../components/DisclaimerModal';

const ContactGlobe = () => {
  const meshRef = useRef();
  const locations = [
    { name: "Delhi", pos: [1.3, 0.8, 1.2] }, { name: "Chandigarh", pos: [1.2, 0.9, 1.1] }, { name: "Gurugram", pos: [1.35, 0.75, 1.25] },
  ];

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.05;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.05;
    }
  });

  return (
    <group ref={meshRef}>
      <Sphere args={[2, 32, 32]}><meshBasicMaterial color="#1a6fff" wireframe transparent opacity={0.15} /></Sphere>
      <Sphere args={[1.98, 64, 64]}><meshStandardMaterial color="#050a14" roughness={0.7} metalness={0.2} /></Sphere>
      {locations.map((loc, idx) => (
        <group key={idx} position={loc.pos}>
          <mesh><sphereGeometry args={[0.03, 16, 16]} /><meshBasicMaterial color="#c9a84c" /></mesh>
          <mesh><sphereGeometry args={[0.08, 16, 16]} /><meshBasicMaterial color="#c9a84c" transparent opacity={0.3} blending={THREE.AdditiveBlending} /></mesh>
          <mesh rotation={[Math.PI/2, 0, 0]}><ringGeometry args={[0.05, 0.06, 32]} /><meshBasicMaterial color="#c9a84c" transparent opacity={0.5} side={THREE.DoubleSide} /></mesh>
        </group>
      ))}
    </group>
  );
};

const Contact = () => {
  const [formState, setFormState] = useState('idle');
  const [caseType, setCaseType] = useState('');
  const formRef = useRef(null);

  useEffect(() => {
    if (formRef.current) gsap.fromTo(formRef.current, { x: -50, opacity: 0 }, { x: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.2 });
    gsap.fromTo(".contact-info", { x: 50, opacity: 0 }, { x: 0, opacity: 1, duration: 1, stagger: 0.1, ease: "power3.out", delay: 0.4 });
  }, []);

  const handleSubmit = (e) => { e.preventDefault(); setFormState('submitting'); setTimeout(() => { setFormState('success'); }, 1500); };

  return (
    <>
      <DisclaimerModal />
      <Navbar />
      <main className="pt-32 pb-24 relative min-h-screen bg-brand-bg">
        <div className="absolute inset-0 pointer-events-none opacity-5 z-0" style={{ backgroundImage: 'linear-gradient(#e8edf5 1px, transparent 1px), linear-gradient(90deg, #e8edf5 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h1 className="font-display text-5xl md:text-6xl font-bold text-brand-text mb-4">Confidential Consultation</h1>
            <p className="font-body text-xl text-brand-text/80 max-w-2xl mx-auto">Secure your legal position today. Contact us for a confidential evaluation of your case.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7">
              <div ref={formRef} className="glass p-8 md:p-10 rounded-2xl border border-brand-primary/20 shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
                <div className="flex items-center gap-4 mb-8 pb-6 border-b border-brand-muted/30">
                  <div className="w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center border border-brand-primary/30"><Mail className="text-brand-primary" /></div>
                  <div><h2 className="font-display text-2xl font-bold text-brand-text">Send a Message</h2><p className="font-mono text-xs text-brand-muted uppercase tracking-wider">Encrypted Channel</p></div>
                </div>
                {formState === 'success' ? (
                  <div className="py-12 text-center">
                    <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/20 flex items-center justify-center border border-green-500 relative"><div className="absolute inset-0 rounded-full border border-green-500 animate-ping opacity-50"></div><span className="text-green-500 text-4xl font-bold">✓</span></div>
                    <h3 className="font-display text-2xl text-brand-text mb-2">Message sent successfully.</h3>
                    <p className="font-body text-brand-text/70">Our team will be in touch with you shortly to schedule your consultation.</p>
                    <button onClick={() => setFormState('idle')} className="mt-8 text-brand-primary font-mono text-sm uppercase tracking-wider hover:text-brand-text transition-colors">Send another message</button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="relative group"><input type="text" id="name" required className="w-full bg-transparent border-b border-brand-muted/50 py-2 text-brand-text focus:outline-none peer font-body placeholder-transparent transition-colors focus:border-brand-primary" placeholder="Name" /><label htmlFor="name" className="absolute left-0 top-2 text-brand-muted font-body transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-brand-primary peer-valid:-top-4 peer-valid:text-xs">Full Name</label></div>
                      <div className="relative group"><input type="tel" id="phone" required className="w-full bg-transparent border-b border-brand-muted/50 py-2 text-brand-text focus:outline-none peer font-body placeholder-transparent transition-colors focus:border-brand-primary" placeholder="Phone Number" /><label htmlFor="phone" className="absolute left-0 top-2 text-brand-muted font-body transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-brand-primary peer-valid:-top-4 peer-valid:text-xs">Phone Number</label></div>
                    </div>
                    <div className="relative group">
                      <select id="caseType" required value={caseType} onChange={(e) => setCaseType(e.target.value)} className="w-full bg-transparent border-b border-brand-muted/50 py-2 text-brand-text focus:outline-none peer font-body appearance-none transition-colors focus:border-brand-primary">
                        <option value="" disabled className="bg-brand-bg text-brand-muted">Select Type of Case</option>
                        <option value="cyber" className="bg-brand-surface">Cyber Law & Investigation</option>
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
                      <label htmlFor="caseType" className="absolute left-0 -top-4 text-xs text-brand-primary font-body">Matter Classification</label>
                      <div className="absolute right-0 top-3 text-brand-muted pointer-events-none">▼</div>
                    </div>
                    {caseType === 'other' && (
                      <div className="relative group animate-fade-in"><input type="text" id="specify" required className="w-full bg-transparent border-b border-brand-muted/50 py-2 text-brand-text focus:outline-none peer font-body placeholder-transparent transition-colors focus:border-brand-primary" placeholder="Please Specify" /><label htmlFor="specify" className="absolute left-0 top-2 text-brand-muted font-body transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-brand-primary peer-valid:-top-4 peer-valid:text-xs">Please Specify Case Type</label></div>
                    )}
                    <div className="relative group"><input type="date" id="date" required className="w-full bg-transparent border-b border-brand-muted/50 py-2 text-brand-text focus:outline-none peer font-body min-h-[2.5rem] transition-colors focus:border-brand-primary" /><label htmlFor="date" className="absolute left-0 -top-4 text-xs text-brand-primary font-body">Preferred Consultation Date</label></div>
                    <div className="pt-6">
                      <button type="submit" disabled={formState === 'submitting'} className="w-full py-4 bg-brand-primary text-brand-bg font-bold font-mono tracking-widest uppercase hover:bg-white transition-colors relative group overflow-hidden">
                        <span className="relative z-10">{formState === 'submitting' ? 'Processing...' : 'Submit Request'}</span>
                        <div className="absolute inset-0 bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out z-0"></div>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
            <div className="lg:col-span-5 flex flex-col gap-8">
              <div className="contact-info h-[300px] rounded-2xl overflow-hidden glass border border-brand-primary/20 relative">
                <Canvas camera={{ position: [0, 0, 4.5], fov: 45 }}><ambientLight intensity={0.5} /><directionalLight position={[5, 5, 5]} intensity={1} /><ContactGlobe /></Canvas>
                <div className="absolute top-4 left-4 font-mono text-[10px] text-brand-primary border border-brand-primary/30 px-2 py-1 rounded bg-brand-bg/80 backdrop-blur"><span className="w-1.5 h-1.5 rounded-full bg-brand-gold inline-block mr-1.5 animate-pulse"></span>OPERATIONAL ZONES</div>
              </div>
              <div className="space-y-4">
                <div className="contact-info glass p-6 rounded-xl border border-brand-muted/20 hover:border-brand-primary/50 transition-colors flex items-start gap-4">
                  <div className="text-brand-primary mt-1"><Mail size={20} /></div><div><h4 className="font-mono text-xs uppercase text-brand-muted mb-1 font-bold">Direct Email</h4><a href="mailto:contact@llmadvocates.com" className="font-display text-lg text-brand-text hover:text-brand-primary transition-colors">contact@llmadvocates.com</a></div>
                </div>
                <div className="contact-info glass p-6 rounded-xl border border-brand-muted/20 hover:border-brand-primary/50 transition-colors flex items-start gap-4">
                  <div className="text-brand-primary mt-1"><MapPin size={20} /></div><div><h4 className="font-mono text-xs uppercase text-brand-muted mb-1 font-bold">Coverage Areas</h4><p className="font-body text-brand-text/90 leading-relaxed">Delhi, Chandigarh, Mohali, Panchkula, Gurugram, Noida, Haryana</p></div>
                </div>
                <div className="contact-info glass p-6 rounded-xl border border-brand-muted/20 hover:border-brand-primary/50 transition-colors flex items-start gap-4">
                  <div className="text-brand-primary mt-1"><Clock size={20} /></div><div><h4 className="font-mono text-xs uppercase text-brand-muted mb-1 font-bold">Hours of Operation</h4><p className="font-body text-brand-text/90">Monday - Friday: 9:00 AM - 7:00 PM</p><p className="font-body text-brand-text/70 text-sm mt-1">24/7 availability for urgent cyber crime & criminal matters.</p></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Contact;
