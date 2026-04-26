import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LayoutDashboard, ShieldCheck, MessageSquareWarning } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const StartupSection = () => {
  const sectionRef = useRef(null);
  const dashboardRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    gsap.fromTo(dashboardRef.current,
      { y: 100, rotationX: -20, opacity: 0 },
      { y: 0, rotationX: 10, opacity: 1, duration: 1.5, ease: "power3.out", scrollTrigger: { trigger: sectionRef.current, start: "top 70%" } }
    );

    gsap.to(dashboardRef.current, { y: "-=15", rotationY: "+=2", rotationX: "+=2", duration: 3, yoyo: true, repeat: -1, ease: "sine.inOut" });

    cardsRef.current.forEach((card, idx) => {
      gsap.fromTo(card,
        { x: -50, opacity: 0, rotationY: -15 },
        { x: 0, opacity: 1, rotationY: 0, duration: 0.8, ease: "back.out(1.2)", scrollTrigger: { trigger: sectionRef.current, start: "top 60%" }, delay: idx * 0.2 }
      );
    });

    return () => { ScrollTrigger.getAll().forEach(t => t.kill()); };
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-brand-bg relative border-t border-brand-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="font-mono text-brand-primary tracking-widest text-sm uppercase mb-4 pl-2 border-l-2 border-brand-primary">Corporate Solutions</h2>
            <h3 className="font-display text-4xl md:text-5xl font-bold text-brand-text mb-6">Startup Compliance & Due Diligence</h3>
            <p className="font-body text-xl text-brand-text/80 mb-10 leading-relaxed">
              We help startups and enterprises navigate complex regulatory landscapes, from data privacy (GDPR, DPDP Act) to ISO 42001:2023 AI Governance. Our secure compliance portal keeps your team on track.
            </p>
            <div className="space-y-4 mb-10 perspective-[1000px]">
              {[
                { icon: <LayoutDashboard className="text-brand-primary" />, text: "Real-time Compliance Tracking Dashboard" },
                { icon: <ShieldCheck className="text-brand-primary" />, text: "ISO & Data Privacy Readiness Assessments" },
                { icon: <MessageSquareWarning className="text-brand-primary" />, text: "Direct Secure Communication with Advocates" }
              ].map((item, idx) => (
                <div key={idx} ref={el => cardsRef.current[idx] = el} className="glass p-4 rounded-lg border border-brand-muted/30 flex items-center gap-4 transform-style-3d hover:border-brand-primary/50 transition-colors">
                  <div className="bg-brand-surface p-2 rounded border border-brand-muted/20">{item.icon}</div>
                  <span className="font-body text-lg font-bold text-brand-text">{item.text}</span>
                </div>
              ))}
            </div>
            <div className="mb-10 overflow-hidden rounded-lg border border-brand-muted/30">
              <table className="w-full text-sm font-body">
                <thead className="bg-brand-surface border-b border-brand-muted/30">
                  <tr>
                    <th className="text-left py-3 px-4 text-brand-text font-display font-bold">Why Compliance Matters</th>
                    <th className="text-left py-3 px-4 text-brand-muted font-normal text-xs uppercase tracking-wider">Impact</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-muted/20">
                  <tr className="hover:bg-brand-surface/50 transition-colors"><td className="py-3 px-4 text-brand-gold font-bold">Funding Readiness</td><td className="py-3 px-4 text-brand-text/80">Investors require strict legal and data compliance before committing funds.</td></tr>
                  <tr className="hover:bg-brand-surface/50 transition-colors"><td className="py-3 px-4 text-brand-gold font-bold">Risk Mitigation</td><td className="py-3 px-4 text-brand-text/80">Avoid hefty fines under the new DPDP Act and international regulations.</td></tr>
                  <tr className="hover:bg-brand-surface/50 transition-colors"><td className="py-3 px-4 text-brand-gold font-bold">Market Trust</td><td className="py-3 px-4 text-brand-text/80">Certifications like ISO 42001 show clients their data and AI models are safe.</td></tr>
                </tbody>
              </table>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link to="/privacy-scanner.php" className="group relative px-6 py-3 bg-transparent border border-brand-primary text-brand-text font-mono text-sm font-bold uppercase tracking-wider overflow-hidden">
                <span className="relative z-10 group-hover:text-brand-bg transition-colors duration-300">Free Privacy Scanner</span>
                <div className="absolute bottom-0 left-0 w-full h-0 bg-brand-primary transition-all duration-300 group-hover:h-full z-0"></div>
              </Link>
              <a href="#contact" className="group relative px-6 py-3 bg-transparent border border-brand-text/50 text-brand-text font-mono text-sm font-bold uppercase tracking-wider overflow-hidden">
                <span className="relative z-10 group-hover:text-brand-bg transition-colors duration-300">Request Audit</span>
                <div className="absolute bottom-0 left-0 w-full h-0 bg-brand-text transition-all duration-300 group-hover:h-full z-0"></div>
              </a>
              <Link to="/portal.php" className="px-6 py-3 text-brand-primary font-mono text-sm font-bold uppercase tracking-wider flex items-center gap-2 hover:text-brand-text transition-colors">
                Client Portal Login <span>→</span>
              </Link>
            </div>
          </div>
          <div className="order-1 lg:order-2 perspective-[2000px] h-[400px] lg:h-[600px] flex items-center justify-center">
            <div ref={dashboardRef} className="w-full max-w-lg aspect-video glass rounded-xl border-2 border-brand-primary/30 shadow-[0_20px_50px_rgba(26,111,255,0.2)] transform-style-3d relative overflow-hidden" style={{ transform: 'rotateX(10deg) rotateY(-15deg)' }}>
              <div className="absolute top-0 left-0 w-full h-8 bg-brand-surface border-b border-brand-muted/30 flex items-center px-4 gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div><div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></div><div className="w-2.5 h-2.5 rounded-full bg-green-500/80"></div>
                <div className="mx-auto text-[10px] font-mono text-brand-muted tracking-widest">PORTAL.LLMADVOCATES.COM</div>
              </div>
              <div className="p-6 pt-12 h-full flex flex-col gap-4">
                <div className="flex justify-between items-end border-b border-brand-muted/30 pb-2">
                  <div><div className="text-[10px] text-brand-primary font-mono uppercase">Status</div><div className="text-xl font-display font-bold text-white">Compliance Overview</div></div>
                  <div className="px-2 py-1 bg-green-500/20 text-green-400 text-[10px] font-mono rounded border border-green-500/30">92% SECURE</div>
                </div>
                <div className="grid grid-cols-2 gap-4 flex-grow">
                  <div className="bg-brand-surface/50 rounded border border-brand-muted/20 p-3 flex flex-col justify-between">
                    <div className="text-[10px] text-brand-muted font-mono uppercase">DPDP Readiness</div>
                    <div className="w-full h-1.5 bg-brand-bg rounded overflow-hidden mt-2"><div className="w-[85%] h-full bg-brand-primary"></div></div>
                  </div>
                  <div className="bg-brand-surface/50 rounded border border-brand-muted/20 p-3 flex flex-col justify-between">
                    <div className="text-[10px] text-brand-muted font-mono uppercase">ISO 42001 Gaps</div>
                    <div className="text-2xl font-display text-brand-gold">3</div>
                  </div>
                  <div className="col-span-2 bg-brand-surface/50 rounded border border-brand-muted/20 p-3 relative overflow-hidden">
                    <div className="text-[10px] text-brand-muted font-mono uppercase mb-2">Threat Intelligence</div>
                    <svg className="absolute bottom-0 left-0 w-full h-1/2 opacity-50" preserveAspectRatio="none" viewBox="0 0 100 100"><path d="M0,100 L0,50 L20,80 L40,30 L60,60 L80,20 L100,40 L100,100 Z" fill="rgba(26,111,255,0.2)" /><path d="M0,50 L20,80 L40,30 L60,60 L80,20 L100,40" fill="none" stroke="#1a6fff" strokeWidth="2" /></svg>
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StartupSection;
