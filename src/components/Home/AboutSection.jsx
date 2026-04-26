import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const pillars = [
  {
    title: "Excellence",
    desc: "We maintain the highest standards of legal practice, combining deep expertise with innovative thinking to achieve superior outcomes."
  },
  {
    title: "Integrity",
    desc: "Our commitment to ethical practice and transparent communication builds lasting relationships founded on trust."
  },
  {
    title: "Results",
    desc: "Strategic, aggressive representation focused on achieving your objectives efficiently and effectively."
  }
];

const AboutSection = () => {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const pillarsRef = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;

    gsap.fromTo(containerRef.current,
      { x: 100, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1,
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          end: "top 20%",
          scrub: 1
        }
      }
    );

    pillarsRef.current.forEach((pillar, index) => {
      gsap.fromTo(pillar,
        { rotationY: 45, opacity: 0, z: -100 },
        {
          rotationY: 0,
          opacity: 1,
          z: 0,
          duration: 0.8,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: section,
            start: "top 60%",
            toggleActions: "play none none reverse"
          },
          delay: index * 0.2
        }
      );
    });

    const numbers = section.querySelectorAll('.counter-number');
    numbers.forEach(num => {
      const target = parseInt(num.getAttribute('data-target'));
      ScrollTrigger.create({
        trigger: section,
        start: "top 60%",
        onEnter: () => {
          gsap.to(num, {
            innerHTML: target,
            duration: 2,
            ease: "power2.out",
            snap: { innerHTML: 1 },
            onUpdate: function() {
              num.innerHTML = Math.round(this.targets()[0].innerHTML) + "+";
            }
          });
        },
        once: true
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  const handleMouseMove = (e, idx) => {
    const card = pillarsRef.current[idx];
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    gsap.to(card, {
      rotationX: rotateX,
      rotationY: rotateY,
      transformPerspective: 1000,
      ease: "power1.out",
      duration: 0.5
    });
  };

  const handleMouseLeave = (idx) => {
    const card = pillarsRef.current[idx];
    if (!card) return;

    gsap.to(card, {
      rotationX: 0,
      rotationY: 0,
      ease: "power3.out",
      duration: 0.5
    });
  };

  return (
    <section ref={sectionRef} id="about" className="py-24 bg-brand-surface relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" style={{
        backgroundImage: `linear-gradient(rgba(26, 111, 255, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(26, 111, 255, 0.2) 1px, transparent 1px)`,
        backgroundSize: '40px 40px',
        transform: 'perspective(1000px) rotateX(60deg) scale(2.5) translateY(-100px)'
      }}></div>

      <div ref={containerRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div ref={textRef} className="lg:w-5/12">
            <h2 className="font-mono text-brand-primary tracking-widest text-sm uppercase mb-4 pl-2 border-l-2 border-brand-primary">About LLM Advocates</h2>
            <h3 className="font-display text-4xl md:text-5xl font-bold text-brand-text mb-6">Advocacy rooted in Excellence.</h3>
            <p className="font-body text-xl text-brand-text/80 mb-8 leading-relaxed">
              Founded on principles of excellence, integrity, and unwavering advocacy, LLM Advocates has built a reputation as one of the most trusted law firms in the region.
            </p>
            <p className="font-body text-lg text-brand-muted mb-8">
              Our attorneys bring decades of combined experience across multiple practice areas, delivering sophisticated legal solutions to complex challenges. We represent corporations, institutions, and individuals who demand the highest caliber of legal representation.
            </p>

            <div className="flex gap-12 pt-6 border-t border-brand-muted/30">
              <div>
                <div className="font-display text-4xl font-bold text-brand-gold mb-1 counter-number" data-target="25">0</div>
                <div className="font-mono text-xs text-brand-muted uppercase tracking-wider">Years Experience</div>
              </div>
              <div>
                <div className="font-display text-4xl font-bold text-brand-primary mb-1 counter-number" data-target="1500">0</div>
                <div className="font-mono text-xs text-brand-muted uppercase tracking-wider">Cases Handled</div>
              </div>
            </div>
          </div>

          <div className="lg:w-7/12 grid grid-cols-1 md:grid-cols-2 gap-6 perspective-[1000px]">
            {pillars.map((pillar, idx) => (
              <div
                key={idx}
                ref={el => pillarsRef.current[idx] = el}
                onMouseMove={(e) => handleMouseMove(e, idx)}
                onMouseLeave={() => handleMouseLeave(idx)}
                className={`glass p-8 rounded-xl border border-brand-primary/20 transform-style-3d hover:border-brand-primary/50 transition-colors shadow-lg shadow-black/50 ${idx === 2 ? 'md:col-span-2 md:w-1/2 md:mx-auto' : ''}`}
              >
                <h4 className="font-display text-2xl font-bold text-brand-text mb-4 translate-z-10">{pillar.title}</h4>
                <p className="font-body text-brand-text/80 translate-z-5">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
