import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import DisclaimerModal from '../components/DisclaimerModal';
import Hero from '../components/Home/Hero';
import AboutSection from '../components/Home/AboutSection';
import EvaluationsSection from '../components/Home/EvaluationsSection';
import PracticeSection from '../components/Home/PracticeSection';
import QuoteSection from '../components/Home/QuoteSection';
import AdvocatesSection from '../components/Home/AdvocatesSection';
import ContactSection from '../components/Home/ContactSection';
import StartupSection from '../components/Home/StartupSection';

const Home = () => {
  return (
    <>
      <DisclaimerModal />
      <Navbar />
      <main className="w-full overflow-hidden">
        <Hero />
        <AboutSection />
        <EvaluationsSection />
        <PracticeSection />
        <QuoteSection />
        <AdvocatesSection />
        <ContactSection />
        <StartupSection />
      </main>
      <Footer />
    </>
  );
};

export default Home;
