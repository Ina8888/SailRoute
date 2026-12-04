'use client';

import React from 'react';

export default function MapVisualizationSection() {
  const handleSignUp = () => {
    // Placeholder until the dedicated signup route is implemented.
  };

  const handleLogIn = () => {
    // Placeholder until the dedicated login route is implemented.
  };

  return (
    <section id="map" className="map-section w-full">
      <div className="map-wrapper w-full max-w-4xl mx-auto px-6 sm:px-10">
        <h2 className="map-heading w-full text-center sm:text-right font-normal">
          <span className="dot">•</span> 2D Map visualization
        </h2>

        <button
          type="button"
          onClick={handleSignUp}
          aria-label="SignUp to see full map and features"
          className="map-preview-card w-full rounded-[24px] overflow-hidden relative cursor-pointer block border-0 p-0"
        >
          <img
            src="/images/map_preview.jpg"
            alt="Bathymetric nautical contour map preview"
            className="w-full h-[260px] sm:h-[320px] md:h-[360px] object-cover block"
          />
          <span className="absolute inset-0 flex items-center justify-center px-4">
            <span className="map-overlay-box bg-[#1E3B58]/85 rounded-[20px] px-8 py-6 sm:px-12 sm:py-8 text-center text-white font-normal">
              SignUp to see full map
              <br />
              and features
            </span>
          </span>
        </button>

        <div className="flex items-center justify-center gap-4 mt-6 flex-wrap w-full">
          <button
            type="button"
            onClick={handleSignUp}
            className="map-btn-signup font-extralight rounded-full bg-[#D9ECF2] border border-[#1A2530] cursor-pointer"
          >
            SignUp
          </button>
          <button
            type="button"
            onClick={handleLogIn}
            className="map-btn-login font-extralight rounded-full bg-[#EF4D37] border-0 cursor-pointer"
          >
            LogIn
          </button>
        </div>

        <p className="map-description max-w-2xl mx-auto text-center mt-6 font-normal">
          View dynamic weather layers, nautical seamarks and depth contours on a single
          interactive canvas. Dangerous shallow zones are dynamically highlighted based
          on your vessel&apos;s specific draft, and critical map packs can be cached for
          full Offline PWA navigation at sea.
        </p>
      </div>
    </section>
  );
}
