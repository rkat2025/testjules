import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Clock, Calendar, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DisclaimerModal from '../components/DisclaimerModal';

gsap.registerPlugin(ScrollTrigger);

const posts = [
  { id: 1, title: "IT Amendment Rules 2026 – India's Deepfake & AI Content Regulation", excerpt: "The Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Amendment Rules, 2026, notified on February 10, 2026, represent India's legislative response to synthetically generated information...", date: "Feb 15, 2026", readTime: "8 min read", category: "AI Governance", featured: true, image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=1200" },
  { id: 2, title: "CVE-2022-38392 — The Rickroll Vulnerability", excerpt: "In the vast catalog of cybersecurity vulnerabilities, CVE-2022-38392 stands out as one of the most unusual—and frankly, entertaining—entries...", date: "Jan 28, 2026", readTime: "5 min read", category: "Cybersecurity", featured: false, image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800" },
  { id: 3, title: "OpenAI's Adult Mode Decision — Against Board Recommendation", excerpt: "Not seven out of eight. Not a slim majority. Every member of OpenAI's own wellbeing advisory board voted unanimously against launching an adult mode...", date: "Jan 12, 2026", readTime: "6 min read", category: "AI Ethics", featured: false, image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800" },
  { id: 4, title: "LiteLLM Supply Chain Attack — PyPI Poisoning", excerpt: "On March 24, 2026, a poisoned version of LiteLLM landed on PyPI... The moment you ran pip install litellm, your machine began quietly sending everything to an attacker's server.", date: "Mar 25, 2026", readTime: "10 min read", category: "Cyber Law", featured: false, image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=800" },
  { id: 5, title: "AI Robot Hires Human for $100 in Cryptocurrency", excerpt: "For $100 in cryptocurrency, an artificial intelligence bought what it could never build: hands to hold a sign, legs to stand on a sidewalk...", date: "Dec 05, 2025", readTime: "4 min read", category: "AI Ethics", featured: false, image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800" }
];

const ReadTimeRing = ({ time }) => {
  const minutes = parseInt(time.split(' ')[0]);
  const progress = Math.min((minutes / 15) * 100, 100);
  return (
    <div className="flex items-center gap-2 font-mono text-xs text-brand-muted">
      <div className="relative w-5 h-5">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36"><path className="text-brand-surface stroke-current" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" strokeWidth="3" /><path className="text-brand-primary stroke-current" strokeDasharray={`${progress}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" strokeWidth="3" strokeLinecap="round" /></svg>
      </div>
      <span>{time}</span>
    </div>
  );
};

const Blog = () => {
  const headerRef = useRef(null);
  const featuredRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    gsap.fromTo(headerRef.current.children, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power3.out" });
    if (featuredRef.current) {
      const img = featuredRef.current.querySelector('img');
      gsap.to(img, { yPercent: 20, ease: "none", scrollTrigger: { trigger: featuredRef.current, start: "top bottom", end: "bottom top", scrub: true } });
    }
    cardsRef.current.forEach((card, idx) => {
      gsap.fromTo(card, { rotationY: 90, opacity: 0, z: -200 }, { rotationY: 0, opacity: 1, z: 0, duration: 0.8, ease: "back.out(1.5)", scrollTrigger: { trigger: card, start: "top 85%" } });
    });
    return () => { ScrollTrigger.getAll().forEach(t => t.kill()); };
  }, []);

  const featuredPost = posts.find(p => p.featured);
  const regularPosts = posts.filter(p => !p.featured);

  return (
    <>
      <DisclaimerModal />
      <Navbar />
      <main className="pt-32 pb-24 min-h-screen bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={headerRef} className="mb-16">
            <h1 className="font-display text-5xl md:text-7xl font-bold text-brand-text mb-4">Legal Insights</h1>
            <p className="font-body text-xl text-brand-text/80 max-w-2xl border-l-2 border-brand-primary pl-4">Analysis and perspectives on the intersection of law, technology, and AI governance.</p>
          </div>
          {featuredPost && (
            <div ref={featuredRef} className="relative w-full rounded-2xl overflow-hidden glass border border-brand-primary/30 mb-16 group cursor-pointer perspective-[1000px] transform-style-3d hover:shadow-[0_20px_50px_rgba(26,111,255,0.15)] transition-all duration-500 min-h-[500px] flex items-end">
              <div className="absolute inset-0 z-0 bg-brand-bg translate-z-[-50px]"><div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-brand-bg/80 to-transparent z-10"></div><img src={featuredPost.image} alt={featuredPost.title} className="w-full h-[120%] object-cover object-center filter grayscale-[50%] opacity-60 mix-blend-luminosity -translate-y-[10%]" /></div>
              <div className="relative z-10 p-8 md:p-12 w-full max-w-4xl translate-z-20">
                <div className="flex items-center gap-4 mb-4"><span className="font-mono text-[10px] text-brand-bg bg-brand-primary px-3 py-1 uppercase tracking-widest rounded-full font-bold shadow-[0_0_10px_rgba(26,111,255,0.5)]">{featuredPost.category}</span><div className="flex items-center gap-1.5 font-mono text-xs text-brand-text/70"><Calendar size={12} />{featuredPost.date}</div><ReadTimeRing time={featuredPost.readTime} /></div>
                <h2 className="font-display text-3xl md:text-5xl font-bold text-brand-text mb-4 leading-tight group-hover:text-brand-primary transition-colors duration-300">{featuredPost.title}</h2>
                <p className="font-body text-lg text-brand-text/80 mb-6 max-w-3xl line-clamp-2 md:line-clamp-none">{featuredPost.excerpt}</p>
                <div className="inline-flex items-center gap-2 font-mono text-sm font-bold uppercase tracking-wider text-brand-primary group/btn">Read Article<ArrowRight size={16} className="transform group-hover/btn:translate-x-2 transition-transform" /></div>
              </div>
            </div>
          )}
          <div className="columns-1 md:columns-2 gap-8 space-y-8 perspective-[1200px]">
            {regularPosts.map((post, idx) => (
              <div key={post.id} ref={el => cardsRef.current[idx] = el} className="break-inside-avoid">
                <div className="glass rounded-xl border border-brand-muted/20 overflow-hidden group cursor-pointer hover:border-brand-primary/50 transition-colors transform-style-3d hover:-translate-y-2 duration-300 bg-brand-surface/80">
                  {post.image && (<div className="relative h-48 overflow-hidden translate-z-10 bg-brand-bg"><div className="absolute inset-0 bg-brand-primary/10 group-hover:bg-transparent transition-colors z-10 mix-blend-overlay"></div><img src={post.image} alt={post.title} className="w-full h-full object-cover filter grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 opacity-80" /></div>)}
                  <div className="p-6 relative translate-z-20">
                    <div className="flex items-center justify-between mb-4"><span className="font-mono text-[10px] text-brand-primary border border-brand-primary/30 px-2 py-1 uppercase tracking-widest rounded shadow-[inset_0_0_10px_rgba(26,111,255,0.1)]">{post.category}</span><ReadTimeRing time={post.readTime} /></div>
                    <h3 className="font-display text-2xl font-bold text-brand-text mb-3 leading-snug group-hover:text-brand-primary transition-colors">{post.title}</h3>
                    <p className="font-body text-sm text-brand-text/70 mb-6 line-clamp-3">{post.excerpt}</p>
                    <div className="flex items-center justify-between border-t border-brand-muted/30 pt-4 mt-auto"><div className="flex items-center gap-1.5 font-mono text-[10px] text-brand-muted"><Calendar size={12} />{post.date}</div><ArrowRight size={16} className="text-brand-primary transform group-hover:translate-x-1 transition-transform" /></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-16 text-center"><a href="https://legalinsights.llmadvocates.com" target="_blank" rel="noopener noreferrer" className="inline-block border border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-brand-bg font-mono text-sm uppercase tracking-widest font-bold px-8 py-3 transition-colors">Visit Full Blog Portal</a></div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Blog;
