import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { Terminal, Shield, FileCheck, BrainCircuit, Play } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DisclaimerModal from '../components/DisclaimerModal';

const CodeRain = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth; canvas.height = window.innerHeight;
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789§¶ΔΣΩ';
    const fontSize = 14;
    const columns = canvas.width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);

    const draw = () => {
      ctx.fillStyle = 'rgba(5, 10, 20, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = 'rgba(26, 111, 255, 0.3)';
      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
      for (let i = 0; i < drops.length; i++) {
        const text = letters.charAt(Math.floor(Math.random() * letters.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
    };
    const interval = setInterval(draw, 50);
    const handleResize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    window.addEventListener('resize', handleResize);
    return () => { clearInterval(interval); window.removeEventListener('resize', handleResize); };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 z-0 opacity-30 pointer-events-none" />;
};

const tools = [
  { id: "bank", title: "Bank Account Defreezing Evaluator", subtitle: "DBAG SOP Guidelines", icon: <Terminal size={32} className="text-brand-primary" />, url: "/case-evaluation.php", metrics: [{ label: "Algorithm", value: "DBAG_v2" }, { label: "Accuracy", value: "High" }] },
  { id: "iso27001", title: "ISMS Readiness Evaluator", subtitle: "ISO 27001:2022", icon: <Shield size={32} className="text-brand-gold" />, url: "/iso27001-evaluation.php", metrics: [{ label: "Framework", value: "ISO_27001" }, { label: "Coverage", value: "Global" }] },
  { id: "dpdp", title: "DPDP Act 2023 Self-Assessment", subtitle: "12-Question Quiz", icon: <FileCheck size={32} className="text-brand-primary" />, url: "/dpdp-quiz.php", metrics: [{ label: "Jurisdiction", value: "India" }, { label: "Time", value: "~5 mins" }] },
  { id: "iso42001", title: "AI Governance Evaluator", subtitle: "ISO 42001:2023", icon: <BrainCircuit size={32} className="text-brand-gold" />, url: "/iso42001-evaluation.php", metrics: [{ label: "Domain", value: "AI_AIMS" }, { label: "Standard", value: "ISO_42001" }] }
];

const Resources = () => {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);
  const navigate = useNavigate();
  const [isZooming, setIsZooming] = useState(false);

  useEffect(() => {
    cardsRef.current.forEach((card, idx) => {
      gsap.fromTo(card, { z: -800, opacity: 0, rotationX: 45, rotationY: (idx % 2 === 0 ? 45 : -45) }, { z: 0, opacity: 1, rotationX: 0, rotationY: 0, duration: 1.5, ease: "power3.out", delay: idx * 0.15 });
    });
  }, []);

  const handleToolClick = (e, url, idx) => {
    e.preventDefault();
    if (isZooming) return;
    setIsZooming(true);
    const clickedCard = cardsRef.current[idx];
    const otherCards = cardsRef.current.filter((_, i) => i !== idx);
    const tl = gsap.timeline({ onComplete: () => { navigate(url); } });
    tl.to(otherCards, { opacity: 0, scale: 0.8, duration: 0.4, ease: "power2.in" }, 0);
    tl.to(clickedCard, { scale: 3, z: 500, opacity: 0, duration: 0.8, ease: "power4.in" }, 0);
  };

  return (
    <>
      <DisclaimerModal />
      <Navbar />
      <CodeRain />
      <main className="pt-32 pb-24 relative min-h-screen bg-brand-bg flex flex-col items-center justify-center overflow-hidden">
        <div className="text-center relative z-10 mb-12">
          <div className="inline-flex items-center justify-center p-2 bg-brand-primary/10 border border-brand-primary/30 rounded mb-6 backdrop-blur-sm"><span className="font-mono text-brand-primary font-bold tracking-widest text-sm px-2 animate-pulse">OSINT & EVALUATION TERMINAL</span></div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-brand-text mb-4">Compliance Evaluation Tools</h1>
          <p className="font-body text-brand-text/70 max-w-xl mx-auto">Access our proprietary evaluation systems to assess your legal position or compliance readiness instantly.</p>
        </div>
        <div ref={containerRef} className="relative z-10 w-full max-w-6xl mx-auto px-4 perspective-[2000px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {tools.map((tool, idx) => (
              <div key={tool.id} ref={el => cardsRef.current[idx] = el} onClick={(e) => handleToolClick(e, tool.url, idx)} className="group cursor-pointer transform-style-3d hover:translate-z-10 transition-transform duration-300">
                <div className="glass h-full p-1 rounded-lg border border-brand-primary/30 bg-brand-surface/80 hover:border-brand-primary hover:shadow-[0_0_30px_rgba(26,111,255,0.2)] transition-all">
                  <div className="flex items-center px-4 py-2 border-b border-brand-muted/30 bg-brand-bg/50">
                    <div className="flex gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-brand-muted"></div><div className="w-2.5 h-2.5 rounded-full bg-brand-muted"></div><div className="w-2.5 h-2.5 rounded-full bg-brand-muted"></div></div>
                    <div className="mx-auto font-mono text-[10px] text-brand-muted uppercase tracking-wider">{tool.id}.exe</div>
                  </div>
                  <div className="p-8 flex flex-col h-full relative overflow-hidden">
                    <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.1)_50%)] bg-[length:100%_4px] pointer-events-none opacity-20"></div>
                    <div className="flex items-start justify-between mb-8 relative z-10">
                      <div className="p-3 bg-brand-bg border border-brand-muted/30 rounded shadow-inner">{tool.icon}</div>
                      <div className="text-right">
                        {tool.metrics.map((m, i) => (<div key={i} className="font-mono text-[10px] text-brand-muted mb-1">{m.label}: <span className="text-brand-text">{m.value}</span></div>))}
                      </div>
                    </div>
                    <div className="relative z-10 flex-grow">
                      <h3 className="font-mono text-[10px] text-brand-primary uppercase tracking-widest mb-2">{tool.subtitle}</h3>
                      <h2 className="font-display text-2xl font-bold text-brand-text mb-4 group-hover:text-brand-primary transition-colors">{tool.title}</h2>
                    </div>
                    <div className="mt-8 relative z-10 flex items-center justify-between border-t border-brand-muted/30 pt-4">
                      <div className="font-mono text-xs text-brand-muted group-hover:text-brand-text transition-colors flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse inline-block"></span>SYSTEM READY</div>
                      <div className="flex items-center gap-2 text-brand-primary font-mono text-xs font-bold uppercase tracking-wider group-hover:translate-x-2 transition-transform">Launch <Play size={12} fill="currentColor" /></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Resources;
