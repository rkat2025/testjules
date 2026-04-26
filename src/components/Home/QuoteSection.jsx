import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Center, Text3D } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const AuroraBackground = () => {
  const meshRef = useRef();

  const shaderArgs = useMemo(() => {
    return {
      uniforms: {
        time: { value: 0 },
        color1: { value: new THREE.Color('#050a14') },
        color2: { value: new THREE.Color('#1a6fff') },
        color3: { value: new THREE.Color('#c9a84c') },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float time;
        uniform vec3 color1;
        uniform vec3 color2;
        uniform vec3 color3;
        varying vec2 vUv;

        vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
        float snoise(vec2 v){
          const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
          vec2 i  = floor(v + dot(v, C.yy) );
          vec2 x0 = v -   i + dot(i, C.xx);
          vec2 i1;
          i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
          vec4 x12 = x0.xyxy + C.xxzz;
          x12.xy -= i1;
          i = mod(i, 289.0);
          vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 )) + i.x + vec3(0.0, i1.x, 1.0 ));
          vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
          m = m*m ; m = m*m ;
          vec3 x = 2.0 * fract(p * C.www) - 1.0;
          vec3 h = abs(x) - 0.5;
          vec3 ox = floor(x + 0.5);
          vec3 a0 = x - ox;
          m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
          vec3 g;
          g.x  = a0.x  * x0.x  + h.x  * x0.y;
          g.yz = a0.yz * x12.xz + h.yz * x12.yw;
          return 130.0 * dot(m, g);
        }

        void main() {
          vec2 uv = vUv;
          float noise1 = snoise(uv * 2.0 + time * 0.1);
          float noise2 = snoise(uv * 3.0 - time * 0.15);
          float mix1 = smoothstep(-1.0, 1.0, noise1);
          float mix2 = smoothstep(-1.0, 1.0, noise2);
          vec3 finalColor = mix(color1, color2, mix1 * 0.5);
          finalColor = mix(finalColor, color3, mix2 * 0.2);
          gl_FragColor = vec4(finalColor, 1.0);
        }
      `
    };
  }, []);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.material.uniforms.time.value = state.clock.elapsedTime;
    }
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[20, 10]} />
      <shaderMaterial args={[shaderArgs]} />
    </mesh>
  );
};

const AnimatedText3D = () => {
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.05;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      <Center>
        <Text3D
          font="https://threejs.org/examples/fonts/helvetiker_bold.typeface.json"
          size={0.5} height={0.1} curveSegments={12}
          bevelEnabled bevelThickness={0.02} bevelSize={0.02} bevelOffset={0} bevelSegments={5} letterSpacing={0.05}
        >
          {`JUSTICE MUST EVOLVE.`}
          <meshStandardMaterial color="#e8edf5" metalness={0.8} roughness={0.2} />
        </Text3D>
      </Center>
    </group>
  );
};

const QuoteSection = () => {
  const sectionRef = useRef(null);
  return (
    <section ref={sectionRef} className="relative py-32 overflow-hidden bg-brand-bg flex items-center justify-center min-h-[60vh]">
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <pointLight position={[-10, -10, -5]} color="#1a6fff" intensity={2} />
          <AuroraBackground />
          <AnimatedText3D />
        </Canvas>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-48 pointer-events-none">
        <h2 className="font-display text-2xl md:text-4xl font-bold text-white mb-6 drop-shadow-lg invisible">
          "In the digital age, justice must evolve. We defend your rights in both worlds."
        </h2>
        <div className="flex flex-col md:flex-row justify-center items-center gap-4 text-brand-text/90 font-mono text-sm tracking-widest uppercase">
          <span className="glass px-4 py-2 rounded-full border border-brand-primary/30 shadow-[0_0_15px_rgba(26,111,255,0.2)]">Protecting Digital Rights</span>
          <span className="hidden md:block w-2 h-2 rounded-full bg-brand-gold animate-pulse"></span>
          <span className="glass px-4 py-2 rounded-full border border-brand-primary/30 shadow-[0_0_15px_rgba(26,111,255,0.2)]">Ensuring Data Privacy</span>
          <span className="hidden md:block w-2 h-2 rounded-full bg-brand-gold animate-pulse" style={{ animationDelay: '0.5s' }}></span>
          <span className="glass px-4 py-2 rounded-full border border-brand-primary/30 shadow-[0_0_15px_rgba(26,111,255,0.2)]">Advancing AI Governance</span>
        </div>
      </div>
    </section>
  );
};

export default QuoteSection;
