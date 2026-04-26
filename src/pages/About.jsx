import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Box } from '@react-three/drei';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DisclaimerModal from '../components/DisclaimerModal';

gsap.registerPlugin(ScrollTrigger);

const Monolith = ({ position, color, speed }) => {
  const meshRef = useRef();

  useFrame((state) => {
    meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed) * 0.1;
    meshRef.current.rotation.y = state.clock.elapsedTime * (speed * 0.5);
  });

  return (
    <Box ref={meshRef} args={[1, 3, 1]} position={position}>
      <meshStandardMaterial color={color} roughness={0.2} metalness={0.8} wireframe={true} />
    </Box>
  );
};

const About = () => {
  const contentRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(".about-reveal",
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.2, duration: 1, ease: "power3.out", scrollTrigger: { trigger: contentRef.current, start: "top 80%" } }
    );

    if (imageRef.current) {
      gsap.to(imageRef.current, {
        filter: "blur(0px)", scale: 1, duration: 1.5,
        scrollTrigger: { trigger: imageRef.current, start: "top 80%", end: "bottom 20%", scrub: true }
      });
    }

    return () => { ScrollTrigger.getAll().forEach(t => t.kill()); };
  }, []);

  return (
    <>
      <DisclaimerModal />
      <Navbar />
      <main className="pt-32 pb-24 relative overflow-hidden bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
          <div className="text-center max-w-3xl mx-auto about-reveal">
            <h1 className="font-display text-5xl md:text-7xl font-bold text-brand-text mb-6">About LLM Advocates</h1>
            <p className="font-body text-xl text-brand-text/80 leading-relaxed">
              Founded on principles of excellence, integrity, and unwavering advocacy, LLM Advocates has built a reputation as one of the most trusted law firms in the region.
            </p>
          </div>
        </div>

        <div className="relative h-[60vh] min-h-[500px] w-full mb-24 flex items-center justify-center bg-brand-surface border-y border-brand-muted/20">
          <div className="absolute inset-0 z-0">
            <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
              <ambientLight intensity={0.5} />
              <directionalLight position={[5, 5, 5]} intensity={2} />
              <pointLight position={[-5, -5, -5]} color="#1a6fff" intensity={2} />
              <Monolith position={[-3, 0, 0]} color="#c9a84c" speed={0.5} />
              <Monolith position={[0, 0, 0]} color="#1a6fff" speed={0.7} />
              <Monolith position={[3, 0, 0]} color="#e8edf5" speed={0.4} />
            </Canvas>
          </div>
          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center pointer-events-none">
            <div className="glass p-6 rounded border border-brand-primary/20 backdrop-blur-md bg-brand-bg/60">
              <h3 className="font-display text-2xl font-bold text-brand-gold mb-2">Excellence</h3>
              <p className="font-body text-sm text-brand-text/80">Maintaining the highest standards combining deep expertise with innovative thinking.</p>
            </div>
            <div className="glass p-6 rounded border border-brand-primary/20 backdrop-blur-md bg-brand-bg/60 mt-12 md:mt-0">
              <h3 className="font-display text-2xl font-bold text-brand-primary mb-2">Integrity</h3>
              <p className="font-body text-sm text-brand-text/80">Commitment to ethical practice and transparent communication to build lasting trust.</p>
            </div>
            <div className="glass p-6 rounded border border-brand-primary/20 backdrop-blur-md bg-brand-bg/60 mt-12 md:mt-0">
              <h3 className="font-display text-2xl font-bold text-brand-text mb-2">Results</h3>
              <p className="font-body text-sm text-brand-text/80">Strategic, aggressive representation focused on achieving your objectives efficiently.</p>
            </div>
          </div>
        </div>

        <div ref={contentRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 about-reveal">
              <h2 className="font-mono text-brand-primary tracking-widest text-sm uppercase mb-4">Firm Overview</h2>
              <h3 className="font-display text-4xl font-bold text-brand-text mb-6">Decades of Combined Experience</h3>
              <div className="space-y-6 font-body text-lg text-brand-text/80">
                <p>Our attorneys bring decades of combined experience across multiple practice areas, delivering sophisticated legal solutions to complex challenges.</p>
                <p>We represent corporations, institutions, and individuals who demand the highest caliber of legal representation. Whether navigating the complexities of emerging AI regulations, defending against cyber crimes, or handling traditional civil and family law matters, our approach remains the same: strategic, uncompromising, and results-driven.</p>
                <p>At LLM Advocates, we bridge the gap between traditional legal wisdom and the demands of the digital frontier.</p>
              </div>
            </div>
            <div className="order-1 lg:order-2 perspective-[1000px]">
              <div className="relative rounded-xl overflow-hidden glass border-2 border-brand-primary/20 aspect-square transform-style-3d rotate-y-[-10deg] shadow-2xl">
                <div className="absolute inset-0 bg-brand-primary/10 z-10 mix-blend-overlay"></div>
                <img ref={imageRef} src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=800" alt="Law Firm Office" className="w-full h-full object-cover filter blur-[10px] scale-110 grayscale contrast-125" />
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default About;
