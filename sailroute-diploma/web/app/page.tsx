'use client';

import React from 'react';
import ConnectedToolsSection from '@/components/ConnectedToolsSection';
import CrewAndVesselSection from '@/components/CrewAndVesselSection';
import MapVisualizationSection from '@/components/MapVisualizationSection';
import TrackingAndRoutingSection from '@/components/TrackingAndRoutingSection';
import './home.css';

export default function Home() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="homepage overflow-x-hidden">
      <header className="navbar w-full">
        <div className="w-full flex items-center justify-between px-6 md:px-12">
          <a href="#" className="nav-logo">
            <img src="/svg/logo.svg" alt="SailRoute Logo" className="nav-logo-img" />
          </a>
          <nav className="nav-menu">
            <a href="#" className="nav-link">
              HOME
            </a>
          </nav>
        </div>
      </header>

      <section className="hero-section w-full">
        <div className="hero-content w-full max-w-4xl mx-auto px-6 sm:px-10">
          <h1 className="hero-title">SAILROUTE</h1>
          <p className="hero-subtitle">
            Your sailing routing solution.<br />
            Real time mapping and vessel<br />
            manipulation.
          </p>

          <div className="hero-buttons">
            <button type="button" className="btn-register" onClick={() => scrollToSection('map')}>
              SignUp
            </button>
            <button type="button" className="btn-login" onClick={() => scrollToSection('connected-tools')}>
              Login
            </button>
          </div>
        </div>

        <img src="/svg/wave1_heather.svg" alt="Wave" className="hero-wave w-full h-20 sm:h-28 md:h-36" />
      </section>

      <section className="about-section w-full">
        <div className="about-wrapper w-full flex flex-col sm:flex-row items-center sm:justify-between gap-8 sm:gap-12">
          <div className="about-anchor-box self-start sm:self-center w-52 sm:w-72 md:w-88 max-w-[380px] shrink-0 ml-0 pl-0">
            <img src="/svg/anchor_homepage.svg" alt="Anchor" className="anchor-img" />
          </div>
          <div className="about-text-box w-full max-w-[540px] ml-auto px-6 sm:px-0 sm:pr-8 lg:pr-20 flex flex-col items-end text-right">
            <h2 className="about-title">
              For an easier sailing with a trustful crew.
            </h2>
            <p className="about-description">
              Plan your journeys, manage your vessels, and ensure safety with crew-aware routing.
              SailRoute integrates external maritime APIs and weather forecasting to calculate
              the safest and most optimal path for your team.
            </p>
          </div>
        </div>
      </section>

      <section className="features-section w-full">
        <div className="w-full max-w-4xl mx-auto px-11 sm:px-10 flex flex-col items-center">
          <h2 className="features-brand">SAILROUTE</h2>
          <h3 className="features-heading">What does it do?</h3>

          <div className="features-grid grid grid-cols-1 sm:grid-cols-2 gap-5 w-full max-w-3xl mx-auto px-5 sm:px-0">
            <button type="button" className="feature-button relative" onClick={() => scrollToSection('connected-tools')}>
              <img src="/svg/redfish_homepage.svg" alt="Fish" className="fish-icon fish-left" />
              <span>Integrations</span>
            </button>

            <button type="button" className="feature-button relative" onClick={() => scrollToSection('routing')}>
              <span>Shortest<br />sailroute</span>
            </button>

            <button type="button" className="feature-button relative" onClick={() => scrollToSection('map')}>
              <span>2D map<br />visualization</span>
            </button>

            <button type="button" className="feature-button relative" onClick={() => scrollToSection('setup')}>
              <span>Personal Vessels</span>
            </button>

            <button type="button" className="feature-button relative" onClick={() => scrollToSection('crew')}>
              <span>Crew profile</span>
            </button>

            <button type="button" className="feature-button relative" onClick={() => scrollToSection('tracking')}>
              <span>Real-time<br />tracking</span>
              <img src="/svg/redfish_homepage.svg" alt="Fish" className="fish-icon fish-right" />
            </button>
          </div>
        </div>
      </section>

      <ConnectedToolsSection />

      <CrewAndVesselSection />

      <MapVisualizationSection />

      <TrackingAndRoutingSection />

      <footer className="footer w-full">
        <div className="w-full max-w-4xl mx-auto px-6 sm:px-10">
          <p>© 2026 SailRoute. TUES Diploma Thesis.</p>
        </div>
      </footer>
    </main>
  );
}
