import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';

const DisclaimerModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const modalRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const hasAgreed = localStorage.getItem('llm_advocates_disclaimer_agreed');

    if (!hasAgreed) {
      const timer = setTimeout(() => {
        setIsOpen(true);
        if (modalRef.current && contentRef.current) {
          gsap.fromTo(modalRef.current,
            { opacity: 0 },
            { opacity: 1, duration: 0.3, ease: 'power2.inOut' }
          );
          gsap.fromTo(contentRef.current,
            { rotationX: -90, transformPerspective: 1000, opacity: 0, transformOrigin: "top center" },
            { rotationX: 0, opacity: 1, duration: 0.8, ease: 'back.out(1.2)', delay: 0.2 }
          );
        }
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAgree = () => {
    if (contentRef.current && modalRef.current) {
      gsap.to(contentRef.current, {
        rotationX: 90,
        opacity: 0,
        duration: 0.5,
        transformOrigin: "top center",
        ease: 'power2.in'
      });
      gsap.to(modalRef.current, {
        opacity: 0,
        duration: 0.3,
        delay: 0.4,
        onComplete: () => {
          localStorage.setItem('llm_advocates_disclaimer_agreed', 'true');
          setIsOpen(false);
        }
      });
    } else {
      localStorage.setItem('llm_advocates_disclaimer_agreed', 'true');
      setIsOpen(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div ref={modalRef} className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-bg/90 backdrop-blur-md p-4 opacity-0">
      <div ref={contentRef} className="glass max-w-2xl w-full border border-brand-primary/30 p-8 shadow-2xl shadow-brand-primary/10 relative">
        <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-brand-primary/50" />
        <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-brand-primary/50" />
        <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-brand-primary/50" />
        <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-brand-primary/50" />

        <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-text mb-6 border-b border-brand-muted/30 pb-4">
          Legal Disclaimer
        </h2>

        <div className="prose prose-invert prose-sm md:prose-base max-w-none text-brand-text/90 font-body mb-8 space-y-4">
          <p>Based on the rules of the Bar Council of India, we are not permitted to solicit work or advertise. By clicking "I Agree" below, the user acknowledges the following:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>There has been no advertisement, personal communication, solicitation, invitation, or inducement of any sort whatsoever from us or any of our members to solicit any work through this website.</li>
            <li>The information about us is provided to the user only on his/her specific request and any information obtained or materials downloaded from this website is completely at the user's volition.</li>
            <li>We are not liable for any consequence of any action taken by the user relying on material/information provided on this website.</li>
          </ul>
        </div>

        <div className="flex justify-end">
          <button onClick={handleAgree} className="group relative px-8 py-3 bg-brand-primary text-brand-bg font-bold font-mono text-sm tracking-wider uppercase overflow-hidden">
            <span className="relative z-10">I Agree</span>
            <div className="absolute inset-0 h-full w-0 bg-brand-text transition-all duration-300 ease-out group-hover:w-full z-0" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default DisclaimerModal;
