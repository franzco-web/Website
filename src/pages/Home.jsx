import React, { useRef, useState, useEffect } from 'react';

import Hero from '../components/homecomponents/Hero';
import Solutions from '../components/homecomponents/Solutions';
import Segments from '../components/homecomponents/Segments';
import Process from '../components/homecomponents/Process';
import Impact from '../components/homecomponents/Impact';
import Advantage from '../components/homecomponents/Advantage';
import Projects from '../components/homecomponents/Projects';
import Equipment from '../components/homecomponents/Equipment';
import Solutions2 from '../components/homecomponents/Solutions2'; 
import Steps from '../components/homecomponents/Steps';
import Testimonials from '../components/common/Testimonials';
import BlogSection from '../components/homecomponents/BlogSection';
import CTASection from '../components/homecomponents/CTASection';
import ContactSection from '../components/homecomponents/ContactSection';
import Footer from '../components/common/footerMenus ';

const Home = () => {
  const solutions2Ref = useRef(null);
  const segmentsRef = useRef(null);

  const [isPageLoading, setIsPageLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsPageLoading(false);
    }, 1000); // adjust if you want longer/shorter

    return () => clearTimeout(timer);
  }, []);

  const scrollToSolutions2 = () => {
    solutions2Ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToSegments = () => {
    segmentsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  if (isPageLoading) {
    // White background + FranzCo color accents + “equipment dial” loader
    return (
      <div className="flex items-center justify-center h-screen w-screen bg-white">
        <div className="flex flex-col items-center gap-4">
          {/* circular loader, like a rotating plate/gear */}
          <div className="relative">
            {/* outer light ring */}
            <div className="w-24 h-24 rounded-full border-[3px] border-[#FFE5DE]" />
            {/* active arc */}
            <div
              className="
                absolute inset-0
                rounded-full
                border-[3px]
                border-transparent
                border-t-[#C34A36]
                border-r-[#E85D4A]
                animate-spin
              "
            />
            {/* center disc – think weight plate */}
            <div className="absolute inset-3 rounded-full bg-[#FFF5F3] flex items-center justify-center">
              <div className="w-4 h-4 rounded-full bg-[#C34A36]" />
            </div>
          </div>

          {/* text: feels like a supplier dashboard booting */}
          <div className="text-center">
            <p
              className="font-unbounded text-[14px] tracking-[0.18em] uppercase"
              style={{ color: '#C34A36' }}
            >
              FranzCo Fitness Amenities
            </p>
            <p
              className="font-poppins text-[13px] mt-1"
              style={{ color: '#404040' }}
            >
              Calibrating gym equipment solutions...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ overflowX: 'hidden' }}>
      <Hero />
      <Solutions
        scrollToSolutions2={scrollToSolutions2}
        scrollToSegments={scrollToSegments}
      />
      <div ref={segmentsRef}>
        <Segments />
      </div>
      <Process />
      <Impact />
      <Advantage />
      <Projects />
      <Equipment />
      <div ref={solutions2Ref}>
        <Solutions2 />
      </div>
      <Steps />
      <Testimonials />
      {/* <BlogSection /> */}
      <CTASection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Home;
