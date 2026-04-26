import React, { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Icosahedron } from '@react-three/drei';
import gsap from 'gsap';

const ScalesOfJustice = () => {
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.05, 0.1, 4, 16]} />
        <meshBasicMaterial color="#4a6080" wireframe />
      </mesh>

      <mesh position={[0, 1.8, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.05, 0.05, 3, 16]} />
        <meshBasicMaterial color="#1a6fff" wireframe />
      </mesh>

      <group position={[-1.4, 0.8, 0]}>
        <mesh position={[0, 1, 0]}>
          <cylinderGeometry args={[0.01, 0.01, 2, 8]} />
          <meshBasicMaterial color="#c9a84c" wireframe />
        </mesh>
        <Icosahedron args={[0.4, 1]} position={[0, 0, 0]}>
          <meshBasicMaterial color="#1a6fff" wireframe />
        </Icosahedron>
      </group>

      <group position={[1.4, 0.8, 0]}>
        <mesh position={[0, 1, 0]}>
          <cylinderGeometry args={[0.01, 0.01, 2, 8]} />
          <meshBasicMaterial color="#c9a84c" wireframe />
        </mesh>
        <Icosahedron args={[0.4, 1]} position={[0, 0, 0]}>
          <meshBasicMaterial color="#1a6fff" wireframe />
        </Icosahedron>
      </group>
    </group>
  );
};

const Particles = () => {
  const pointsRef = useRef();
  const particleCount = 200;

  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 15;
  }

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.05;
      pointsRef.current.rotation.z = state.clock.elapsedTime * 0.02;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#e8edf5" transparent opacity={0.4} sizeAttenuation />
    </points>
  );
};

const Hero = () => {
  const headlineRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (headlineRef.current) {
      const words = headlineRef.current.querySelectorAll('.word');
      gsap.fromTo(words,
        { rotationX: 90, opacity: 0, y: 50 },
        {
          rotationX: 0,
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
          delay: 0.5
        }
      );
    }

    gsap.fromTo('.hero-fade',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: "power2.out", delay: 1.2 }
    );
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen min-h-[600px] w-full overflow-hidden bg-brand-bg flex items-center">
      <div className="absolute inset-0 z-0 opacity-60">
        <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <ScalesOfJustice />
          <Particles />
        </Canvas>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col md:flex-row items-center">
        <div className="w-full md:w-3/5 pr-0 md:pr-12 text-center md:text-left">
          <h1 ref={headlineRef} className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-brand-text leading-tight mb-6 perspective-[1000px]">
            {["LLM", "Advocates"].map((word, idx) => (
              <span key={idx} className="word inline-block origin-bottom mr-4 drop-shadow-[0_0_15px_rgba(26,111,255,0.3)]">
                {word}
              </span>
            ))}
          </h1>

          <p className="hero-fade font-body text-xl md:text-2xl text-brand-text/80 mb-8 max-w-2xl mx-auto md:mx-0 border-l-2 border-brand-primary pl-4">
            Uncompromising legal excellence. Strategic counsel for complex matters. Decades of experience defending your interests.
          </p>

          <div className="hero-fade">
            <a href="/contact.php" className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-brand-bg bg-brand-primary hover:bg-brand-primary/90 transition-all shadow-[0_0_20px_rgba(26,111,255,0.4)] hover:shadow-[0_0_30px_rgba(26,111,255,0.6)] rounded-sm uppercase tracking-widest font-mono">
              Schedule Consultation
            </a>
          </div>
        </div>

        <div className="hidden md:flex w-full md:w-2/5 justify-center mt-12 md:mt-0 hero-fade perspective-[1000px]">
          <div className="relative group w-72 h-96 transition-transform duration-500 transform-style-3d hover:rotate-y-12 hover:-rotate-x-12">
            <div className="absolute inset-0 bg-brand-primary/20 blur-xl rounded-lg group-hover:bg-brand-primary/40 transition-colors"></div>
            <div className="absolute inset-0 glass border border-brand-primary/30 rounded-lg overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-bg/80 to-transparent z-10 pointer-events-none"></div>
              <div className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+CjxwYXRoIGQ9Ik0wIDBoNDB2NDBIMHoiIGZpbGw9IiMwZDE4MjUiLz4KPHBhdGggZD0iTTAgMTBoNDB2MWgtNDB6bTAgMTBoNDB2MWgtNDB6bTAgMTBoNDB2MWgtNDB6IiBmaWxsPSIjMWE2ZmZmIiBmaWxsLW9wYWNpdHk9IjAuMSIvPgo8L3N2Zz4=')] opacity-50 absolute inset-0"></div>

              <div className="z-20 p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 border border-brand-gold rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(201,168,76,0.3)]">
                  <span className="text-brand-gold font-display text-2xl font-bold">§</span>
                </div>
                <h3 className="font-mono text-brand-text text-sm mb-2 border-b border-brand-muted/50 pb-2">SECURE.LEGAL.PROTOCOL</h3>
                <div className="space-y-2 mt-4 text-left">
                  <div className="h-2 w-full bg-brand-muted/30 rounded"></div>
                  <div className="h-2 w-4/5 bg-brand-primary/50 rounded"></div>
                  <div className="h-2 w-full bg-brand-muted/30 rounded"></div>
                  <div className="h-2 w-2/3 bg-brand-gold/50 rounded"></div>
                </div>
              </div>

              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity transform -translate-x-full group-hover:translate-x-full duration-1000 z-30"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
