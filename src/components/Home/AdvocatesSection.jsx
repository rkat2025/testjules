import React, { useRef } from 'react';
import gsap from 'gsap';
import { ExternalLink } from 'lucide-react';

const advocates = [
  {
    name: "Ritik Khurana", role: "Distinguished Advocate",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400&h=500",
    reg: "Punjab and Haryana High Court", edu: "BA.LLB, LLM (Cyber Law)",
    certs: ["ISO 42001:2023 Lead Auditor"], url: "https://rkhurana.llmadvocates.com/", linkedin: "https://in.linkedin.com/in/rkkhurana"
  },
  {
    name: "Parul Kumar", role: "Accomplished Advocate",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400&h=500",
    reg: "Punjab and Haryana High Court", edu: "BA.LLB, LLM (Cyber Law)",
    certs: ["ISO 42001:2023 Lead Auditor", "ISO 27001:2022 Lead Auditor"], url: "https://parulkumar.llmadvocates.com/", linkedin: "https://in.linkedin.com/in/parul-kumar-41092231a"
  }
];

const AdvocatesSection = () => {
  const cardsRef = useRef([]);

  const handleMouseMove = (e, idx) => {
    const card = cardsRef.current[idx];
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; const y = e.clientY - rect.top;
    const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -15;
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 15;

    gsap.to(card, { rotationX: rotateX, rotationY: rotateY, transformPerspective: 1000, ease: "power2.out", duration: 0.4 });
    const shimmer = card.querySelector('.shimmer');
    if (shimmer) gsap.to(shimmer, { backgroundPosition: `${x/rect.width * 100}% ${y/rect.height * 100}%`, opacity: 0.6, duration: 0.1 });
    const img = card.querySelector('.parallax-img');
    if (img) gsap.to(img, { x: rotateY * -0.5, y: rotateX * 0.5, scale: 1.05, duration: 0.4 });
  };

  const handleMouseLeave = (idx) => {
    const card = cardsRef.current[idx];
    if (!card) return;
    gsap.to(card, { rotationX: 0, rotationY: 0, ease: "power3.out", duration: 0.5 });
    const shimmer = card.querySelector('.shimmer');
    if (shimmer) gsap.to(shimmer, { opacity: 0, duration: 0.5 });
    const img = card.querySelector('.parallax-img');
    if (img) gsap.to(img, { x: 0, y: 0, scale: 1, duration: 0.5 });
  };

  return (
    <section className="py-24 bg-brand-surface relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-mono text-brand-primary tracking-widest text-sm uppercase mb-4">Our Advocates</h2>
          <h3 className="font-display text-4xl md:text-5xl font-bold text-brand-text mb-6">Uncompromising Representation</h3>
        </div>
        <div className="flex flex-col md:flex-row justify-center gap-10 md:gap-16 perspective-[1500px]">
          {advocates.map((advocate, idx) => (
            <div key={idx} ref={el => cardsRef.current[idx] = el} onMouseMove={(e) => handleMouseMove(e, idx)} onMouseLeave={() => handleMouseLeave(idx)} className="w-full max-w-sm mx-auto group transform-style-3d cursor-pointer">
              <div className="glass rounded-xl overflow-hidden relative border border-brand-primary/20 shadow-xl bg-brand-bg/80">
                <div className="shimmer absolute inset-0 z-30 pointer-events-none opacity-0 transition-opacity mix-blend-overlay" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.4) 0%, transparent 50%), linear-gradient(105deg, transparent 20%, rgba(201,168,76,0.2) 25%, rgba(26,111,255,0.2) 50%, transparent 55%)', backgroundSize: '200% 200%' }}></div>
                <div className="h-64 relative overflow-hidden border-b border-brand-muted/30 translate-z-10 bg-brand-bg">
                  <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(#1a6fff 1px, transparent 1px), linear-gradient(90deg, #1a6fff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                  <img src={advocate.image} alt={advocate.name} className="parallax-img w-full h-full object-cover object-top filter grayscale contrast-125 group-hover:grayscale-0 transition-all duration-700 relative z-10 mix-blend-luminosity opacity-80" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20 pointer-events-none">
                    <div className="w-full h-full rounded-full border border-brand-primary border-dashed animate-[spin_10s_linear_infinite]"></div>
                  </div>
                </div>
                <div className="p-6 translate-z-20 relative bg-gradient-to-b from-transparent to-brand-bg/90">
                  <h4 className="font-display text-2xl font-bold text-brand-text mb-1">{advocate.name}</h4>
                  <p className="font-mono text-xs text-brand-primary uppercase tracking-wider mb-4 pb-4 border-b border-brand-muted/30">{advocate.role}</p>
                  <div className="space-y-3 font-body text-sm text-brand-text/80">
                    <div className="flex gap-2"><span className="text-brand-gold font-bold">Reg:</span><span>{advocate.reg}</span></div>
                    <div className="flex gap-2"><span className="text-brand-gold font-bold">Edu:</span><span>{advocate.edu}</span></div>
                    <div className="flex gap-2"><span className="text-brand-gold font-bold">Cert:</span><div className="flex flex-col gap-1">{advocate.certs.map((c, i) => (<span key={i} className="bg-brand-surface px-2 py-0.5 rounded text-xs font-mono border border-brand-muted/50 inline-block w-fit">{c}</span>))}</div></div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-brand-muted/30 flex justify-between items-center">
                    <a href={advocate.linkedin} target="_blank" rel="noopener noreferrer" className="text-brand-muted hover:text-brand-primary transition-colors font-mono text-xs uppercase">LinkedIn</a>
                    <a href={advocate.url} className="flex items-center gap-1 text-brand-primary hover:text-brand-text transition-colors font-mono text-xs font-bold uppercase group/link">View Profile<ExternalLink size={12} className="transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 transition-transform" /></a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12"><a href="/advocates.php" className="inline-block border border-brand-primary/50 text-brand-primary px-6 py-3 font-mono text-sm uppercase tracking-wider hover:bg-brand-primary hover:text-brand-bg transition-colors">View All Advocates</a></div>
      </div>
    </section>
  );
};

export default AdvocatesSection;
