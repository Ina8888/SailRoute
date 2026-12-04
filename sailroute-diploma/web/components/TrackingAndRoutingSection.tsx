import React from 'react';

export default function TrackingAndRoutingSection() {
  return (
    <section id="tracking" className="tracking-section w-full">
      <div className="tracking-wave-stage w-full" aria-hidden="true">
        <img
          src="/svg/boat_homepage.svg"
          alt=""
          className="tracking-bg-boat"
        />
        <img
          src="/svg/wave_element_homepage.svg"
          alt=""
          className="tracking-top-wave w-full h-auto block"
        />
      </div>

      <div className="tracking-wrapper w-full max-w-4xl mx-auto px-6 sm:px-10 pt-[56vw] sm:pt-[44vw]">
        <div className="tracking-block text-left max-w-md">
          <h2 className="tracking-heading font-normal">
            <span className="dot">•</span> Real-time vessel tracking
          </h2>
          <p className="tracking-text font-normal">
            Track your vessel&apos;s live progress along the planned route using your
            device&apos;s built-in satellite GNSS receiver or local NMEA Wi-Fi
            streams—even without an internet connection.
          </p>
        </div>

        <div id="routing" className="routing-block ml-auto text-right max-w-lg mt-12 sm:mt-16">
          <h2 className="tracking-heading font-normal">
            <span className="dot">•</span> Shortest route calculation
          </h2>
          <p className="tracking-text font-normal">
            SailRoute analyzes real-time wind vectors, wave height, sea currents, and
            shallow hazards at every time step to calculate optimal tacking angles,
            avoid storms, and give you an accurate Estimated Time of Arrival.
          </p>
        </div>
      </div>
    </section>
  );
}
