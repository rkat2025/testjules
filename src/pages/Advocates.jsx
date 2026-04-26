import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ExternalLink } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DisclaimerModal from '../components/DisclaimerModal';

const advocatesList = [
  { name: "Ritik Khurana", role: "Distinguished Advocate", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400&h=500", reg: "Punjab and Haryana High Court", edu: "BA.LLB, LLM (Cyber Law)", certs: ["ISO 42001:2023 Lead Auditor"], bio: "Ritik Khurana is a distinguished advocate specializing in cyber law...", url: "https://rkhurana.llmadvocates.com/", linkedin: "https://in.linkedin.com/in/rkkhurana" },
  { name: "Parul Kumar", role: "Accomplished Advocate", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400&h=500", reg: "Punjab and Haryana High Court", edu: "BA.LLB, LLM (Cyber Law)", certs: ["ISO 42001:2023", "ISO 27001:2022"], bio: "Parul Kumar is an accomplished advocate with specialized expertise...", url: "https://parulkumar.llmadvocates.com/", linkedin: "https://in.linkedin.com/in/parul-kumar-41092231a" },
  { name: "Mannat Jonathan", role: "Criminal Law Practitioner", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400&h=500", reg: "District Court", edu: "LL.M. in Criminal Law", certs: [], bio: "Adv. Mannat Jonathan is a dedicated Criminal Law practitioner...", url: "#", linkedin: "#" },
  { name: "Rahul", role: "Associate Advocate", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400&h=500", reg: "Bar Council of UP", edu: "LL.M., LL.B.", certs: ["MCPC Mediation Training"], bio: "Rahul has gained practical exposure through internships under senior advocates...", url: "#", linkedin: "#" }
];

const AdvocateCard = ({ advocate }) => {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; const y = e.clientY - rect.top;
    const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -10;
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 10;
    gsap.to(card, { rotationX: rotateX, rotationY: rotateY, transformPerspective: 1000, ease: "power2.out", duration: 0.4 });
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    gsap.to(cardRef.current, { rotationX: 0, rotationY: 0, ease: "power3.out", duration: 0.5 });
  };

  return (
    <div className="perspective-[1500px] h-full w-full">
      <div ref={cardRef} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} className="glass rounded-xl border border-brand-primary/20 h-full transform-style-3d group relative bg-brand-surface shadow-2xl transition-all duration-300 hover:border-brand-primary/50">
        <div className="absolute inset-0 z-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+CjxwYXRoIGQ9Ik0wIDBoNDB2NDBIMHoiIGZpbGw9IiMwZDE4MjUiLz4KPHBhdGggZD0iTTAgMTBoNDB2MWgtNDB6bTAgMTBoNDB2MWgtNDB6bTAgMTBoNDB2MWgtNDB6IiBmaWxsPSIjMWE2ZmZmIiBmaWxsLW9wYWNpdHk9IjAuMSIvPgo8L3N2Zz4=')]"></div>
        <div className="relative z-10 p-6 flex flex-col h-full translate-z-10">
          <div className="flex flex-col md:flex-row gap-6 mb-6 pb-6 border-b border-brand-muted/30 items-center md:items-start">
            <div className="relative w-32 h-32 shrink-0">
              <div className="absolute inset-0 rounded-full border-2 border-brand-primary/30 animate-[spin_10s_linear_infinite]"></div>
              {advocate.certs.length > 0 && <div className="absolute inset-0 rounded-full border-2 border-brand-gold/50 border-dashed animate-[spin_15s_linear_infinite_reverse]"></div>}
              <img src={advocate.image} alt={advocate.name} className="w-full h-full rounded-full object-cover p-2 filter grayscale contrast-125 group-hover:grayscale-0 transition-all duration-500" />
            </div>
            <div className="text-center md:text-left flex-grow">
              <h3 className="font-display text-2xl md:text-3xl font-bold text-brand-text mb-1">{advocate.name}</h3>
              <p className="font-mono text-sm text-brand-primary uppercase tracking-wider mb-3">{advocate.role}</p>
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                {advocate.certs.map((cert, idx) => (<span key={idx} className="bg-brand-bg px-2 py-1 border border-brand-gold/30 rounded text-xs font-mono text-brand-gold">{cert}</span>))}
              </div>
            </div>
          </div>
          <div className="flex-grow space-y-4 mb-6 text-sm">
            <div className="grid grid-cols-[80px_1fr] gap-2 items-baseline"><span className="font-mono text-brand-muted uppercase text-xs font-bold">Court:</span><span className="font-body text-brand-text/90">{advocate.reg}</span></div>
            <div className="grid grid-cols-[80px_1fr] gap-2 items-baseline"><span className="font-mono text-brand-muted uppercase text-xs font-bold">Edu:</span><span className="font-body text-brand-text/90">{advocate.edu}</span></div>
            <div className="mt-4 pt-4 border-t border-brand-muted/20"><p className="font-body text-brand-text/80 italic leading-relaxed text-sm">"{advocate.bio}"</p></div>
          </div>
          <div className="mt-auto pt-4 border-t border-brand-primary/20 flex justify-between items-center">
            {advocate.linkedin !== "#" ? <a href={advocate.linkedin} target="_blank" rel="noopener noreferrer" className="text-brand-muted hover:text-brand-primary transition-colors font-mono text-xs uppercase">LinkedIn</a> : <span></span>}
            {advocate.url !== "#" && <a href={advocate.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-brand-primary hover:text-brand-text transition-colors font-mono text-xs font-bold uppercase group/link bg-brand-primary/10 px-3 py-1.5 rounded">View Full Profile<ExternalLink size={12} className="transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 transition-transform" /></a>}
          </div>
        </div>
      </div>
    </div>
  );
};

const Advocates = () => {
  return (
    <>
      <DisclaimerModal />
      <Navbar />
      <main className="pt-32 pb-24 relative min-h-screen bg-brand-bg">
        <div className="absolute inset-0 pointer-events-none opacity-20 z-0" style={{ backgroundImage: 'radial-gradient(circle at 20% 30%, #1a6fff 2px, transparent 2px), radial-gradient(circle at 80% 40%, #c9a84c 2px, transparent 2px), radial-gradient(circle at 40% 80%, #1a6fff 2px, transparent 2px), radial-gradient(circle at 70% 90%, #e8edf5 2px, transparent 2px)', backgroundSize: '100% 100%' }}></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h1 className="font-display text-5xl md:text-6xl font-bold text-brand-text mb-6">Our Advocates</h1>
            <p className="font-body text-xl text-brand-text/80 max-w-2xl mx-auto">A collaborative network of distinguished legal professionals delivering comprehensive solutions across traditional and digital domains.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {advocatesList.map((advocate, idx) => (<AdvocateCard key={idx} advocate={advocate} />))}
          </div>
          <div className="text-center"><p className="font-mono text-sm text-brand-muted uppercase tracking-widest border border-brand-muted/30 inline-block px-6 py-3 bg-brand-surface rounded">Collaborating with distinguished legal professionals to deliver comprehensive legal solutions.</p></div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Advocates;
