import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const practices = [
  { title: "Cyber Law & Investigation", desc: "Expert representation in cyber crime investigations, digital fraud, and online harassment.", isTech: true },
  { title: "Data Privacy (GDPR, DPDP)", desc: "Strategic compliance with GDPR, DPDP Act, and global privacy regulations. Data protection audits.", isTech: true },
  { title: "ISO 42001:2023 Audit", desc: "Certified Lead Auditor services for AI Management Systems. Implementation and certification support.", isTech: true },
  { title: "Digital Privacy & AI Governance", desc: "Development of digital policies, smart contract compliance, and AI ethics frameworks.", isTech: true },
  { title: "Family Law", desc: "Sensitive counsel on divorce, child custody, matrimonial disputes, and domestic violence.", isTech: false },
  { title: "Civil Law", desc: "Comprehensive civil litigation including property disputes, contracts, and consumer protection.", isTech: false },
  { title: "Criminal Law", desc: "Aggressive defense in criminal matters, white-collar crimes, and traditional offenses.", isTech: false },
  { title: "Writs Filing", desc: "Expert filing of constitutional writs including Habeas Corpus, Mandamus, and Certiorari.", isTech: false },
  { title: "Consumer Protection", desc: "Representation before Consumer Forums for defective products and unfair trade practices.", isTech: false },
];

const PracticeSection = () => {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    cardsRef.current.forEach((card, idx) => {
      gsap.fromTo(card,
        { z: -500, scale: 0.6, opacity: 0, rotationX: 20 },
        {
          z: 0,
          scale: 1,
          opacity: 1,
          rotationX: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 85%", toggleActions: "play none none reverse" },
          delay: (idx % 3) * 0.1
        }
      );
    });

    gsap.fromTo(".timeline-spine",
      { height: 0 },
      { height: "100%", ease: "none", scrollTrigger: { trigger: sectionRef.current, start: "top 50%", end: "bottom 50%", scrub: true } }
    );

    return () => { ScrollTrigger.getAll().forEach(t => t.kill()); };
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-brand-surface relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-mono text-brand-primary tracking-widest text-sm uppercase mb-4">Areas of Practice</h2>
          <h3 className="font-display text-4xl md:text-5xl font-bold text-brand-text mb-6">Comprehensive Legal Expertise</h3>
          <p className="font-body text-xl text-brand-text/80 max-w-2xl mx-auto">
            From traditional courtrooms to the digital frontier. We offer specialized counsel across a wide spectrum of legal domains.
          </p>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-brand-muted/20 -translate-x-1/2 z-0">
            <div className="timeline-spine w-full bg-brand-primary shadow-[0_0_15px_#1a6fff] origin-top"></div>
          </div>

          <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 perspective-[1200px]">
            {practices.map((practice, idx) => (
              <div key={idx} ref={el => cardsRef.current[idx] = el} className={`glass p-6 rounded-xl border border-brand-muted/20 transition-all duration-300 hover:border-brand-primary/50 group relative transform-style-3d hover:-translate-y-2 hover:translate-z-20 hover:shadow-[0_10px_30px_rgba(26,111,255,0.15)] z-10 bg-brand-bg/60 backdrop-blur-xl ${idx % 2 === 0 ? 'md:translate-x-4 lg:translate-x-0' : 'md:-translate-x-4 lg:translate-x-0'}`}>
                <div className="absolute top-4 right-4 opacity-50 group-hover:opacity-100 transition-opacity">
                  {practice.isTech ? (
                    <div className="w-8 h-8 rounded bg-brand-primary/10 border border-brand-primary/30 flex items-center justify-center">
                      <span className="font-mono text-[10px] text-brand-primary font-bold">TECH</span>
                    </div>
                  ) : (
                    <div className="w-8 h-8 rounded bg-brand-gold/10 border border-brand-gold/30 flex items-center justify-center">
                      <span className="font-display text-lg text-brand-gold font-bold">§</span>
                    </div>
                  )}
                </div>

                <h4 className="font-display text-xl font-bold text-brand-text mb-3 pr-10">{practice.title}</h4>
                <p className="font-body text-brand-text/70 text-sm leading-relaxed">{practice.desc}</p>
                <div className={`absolute -inset-px rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none ${practice.isTech ? 'shadow-[inset_0_0_20px_rgba(26,111,255,0.2)]' : 'shadow-[inset_0_0_20px_rgba(201,168,76,0.15)]'}`}></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PracticeSection;
