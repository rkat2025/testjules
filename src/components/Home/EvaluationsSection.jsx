import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Shield, Lock, FileCheck, BrainCircuit } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const evaluations = [
  {
    id: 1,
    title: "Bank Account Defreezing Case Evaluation",
    desc: "Evaluate your bank account defreezing case based on DBAG SOP guidelines. Get instant assessment of your case strength, required documentation, and recommended legal strategy.",
    link: "/case-evaluation.php",
    icon: <Lock size={48} className="text-brand-primary mb-6" />
  },
  {
    id: 2,
    title: "ISO 27001:2022 Evaluation",
    desc: "Assess your organization's Information Security Management System readiness against ISO 27001:2022 standards. Identify gaps and receive actionable recommendations.",
    link: "/iso27001-evaluation.php",
    icon: <Shield size={48} className="text-brand-primary mb-6" />
  },
  {
    id: 3,
    title: "DPDP Act 2023 Self-Assessment",
    desc: "Evaluate your organisation's compliance readiness under India's Digital Personal Data Protection Act 2023. 12-question quiz with instant risk scoring and recommendations.",
    link: "/dpdp-quiz.php",
    icon: <FileCheck size={48} className="text-brand-primary mb-6" />
  },
  {
    id: 4,
    title: "ISO 42001:2023 Evaluation",
    desc: "Evaluate your AI Management System compliance with ISO 42001:2023 standards. Comprehensive assessment of AI governance, risk management, and ethical AI practices.",
    link: "/iso42001-evaluation.php",
    icon: <BrainCircuit size={48} className="text-brand-primary mb-6" />
  }
];

const EvaluationsSection = () => {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const cardsRef = useRef([]);
  const progressRef = useRef(null);

  useEffect(() => {
    const isDesktop = window.innerWidth >= 1024;

    if (isDesktop && containerRef.current && sectionRef.current) {
      const container = containerRef.current;
      const totalWidth = container.scrollWidth - window.innerWidth;

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1,
          end: () => `+=${totalWidth}`,
          invalidateOnRefresh: true,
        }
      });

      timeline.to(container, {
        x: -totalWidth,
        ease: "none"
      });

      if (progressRef.current) {
        timeline.to(progressRef.current, {
          scaleX: 1,
          ease: "none"
        }, 0);
      }

      cardsRef.current.forEach((card, i) => {
        gsap.set(card, { rotationY: 90, opacity: 0 });

        timeline.to(card, {
          rotationY: 0,
          opacity: 1,
          duration: 0.5,
          ease: "back.out(1.5)"
        }, i * (totalWidth / cardsRef.current.length) / totalWidth);
      });
    } else {
      cardsRef.current.forEach((card) => {
        gsap.fromTo(card,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
            }
          }
        );
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-brand-bg relative overflow-hidden lg:h-screen lg:flex lg:flex-col lg:justify-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 relative z-10 w-full">
        <h2 className="font-mono text-brand-primary tracking-widest text-sm uppercase mb-4 pl-2 border-l-2 border-brand-primary">Pre-Audits & Systems</h2>
        <h3 className="font-display text-4xl md:text-5xl font-bold text-brand-text mb-6">Evaluation Tools</h3>
        <p className="font-body text-xl text-brand-text/80 max-w-3xl">
          Assess your legal position or compliance readiness with our comprehensive evaluation tools. Get instant insights and recommendations before engaging in formal legal proceedings or audits.
        </p>
      </div>

      <div className="hidden lg:block absolute top-0 left-0 w-full h-1 bg-brand-surface z-20">
        <div ref={progressRef} className="h-full bg-brand-primary transform scale-x-0 origin-left" />
      </div>

      <div className="w-full relative z-10 overflow-hidden lg:overflow-visible perspective-[1200px]">
        <div ref={containerRef} className="flex flex-col lg:flex-row gap-8 px-4 sm:px-6 lg:px-8 lg:w-[200vw]">
          {evaluations.map((evalItem, idx) => (
            <div key={evalItem.id} ref={el => cardsRef.current[idx] = el} className="lg:w-[45vw] lg:max-w-xl shrink-0 group relative">
              <div className="glass h-full p-8 md:p-10 rounded-xl border border-brand-muted/30 transition-all duration-300 neon-border hover:-translate-y-2 relative overflow-hidden">
                <div className="absolute inset-0 bg-brand-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10 h-full flex flex-col">
                  {evalItem.icon}
                  <h4 className="font-display text-2xl md:text-3xl font-bold text-brand-text mb-4">{evalItem.title}</h4>
                  <p className="font-body text-lg text-brand-text/70 mb-8 flex-grow">{evalItem.desc}</p>
                  <Link to={evalItem.link} className="inline-flex items-center gap-2 font-mono text-brand-primary text-sm uppercase tracking-wider font-bold group/link">
                    Start Evaluation
                    <span className="transform transition-transform group-hover/link:translate-x-2">→</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EvaluationsSection;
