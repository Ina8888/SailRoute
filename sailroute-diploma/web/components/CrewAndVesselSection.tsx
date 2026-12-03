import React from 'react';

const SETUP_STEPS = [
  { number: '1', title: 'Apply boat properties', alignClass: 'self-start' },
  { number: '2', title: 'Apply crew details', alignClass: 'self-center' },
  { number: '3', title: 'Calculate route', alignClass: 'self-end' },
] as const;

export default function CrewAndVesselSection() {
  return (
    <div className="crew-setup-band w-full">
      <section id="crew" className="crew-section w-full">
        <div className="w-full max-w-4xl mx-auto px-6 sm:px-10">
          <div className="crew-wrapper ml-auto max-w-xl text-right">
            <h2 className="crew-heading">
              <span className="dot">•</span> Crew profile
            </h2>
            <p className="crew-text">
              Standard routing software pushes boats to their theoretical limits, even in
              dangerous seas. SailRoute adjusts the routing algorithm based on your crew&apos;s
              experience level, number of sailors on board, maximum comfortable wind speed,
              wave height limits, heel angle tolerance, and night-sailing preferences.
            </p>
          </div>
        </div>

        <div
          className="crew-wheel-slot w-[85vw] max-w-[900px] mx-auto aspect-[2/1] overflow-hidden"
          aria-hidden="true"
        >
          <img
            src="/svg/rudder_homepage.svg"
            alt=""
            className="w-full h-auto block translate-y-[1px]"
          />
        </div>
      </section>

      <section id="setup" className="setup-section w-full bg-white rounded-t-[32px]">
        <div className="setup-wrapper w-full max-w-4xl mx-auto px-6 sm:px-10">
          <div className="setup-header-content w-full text-left">
            <h2 className="setup-heading">
              <span className="dot">•</span> Personal vessel Setup
            </h2>
            <p className="setup-text max-w-3xl">
              Every sailboat reacts differently to the wind. Add your boats by selecting
              from thousands of standardized models or entering custom hull
              parameters—Length Overall (LOA), beam, draft, weight, and auxiliary motor
              speed. SailRoute pairs each vessel with its Polar Diagram to calculate exact
              target boat speeds at any wind angle.
            </p>
          </div>

          <div className="setup-steps w-full max-w-3xl mx-auto flex flex-col gap-6 sm:gap-7 mt-10 pr-5 sm:pr-7">
            {SETUP_STEPS.map((step) => (
              <div
                key={step.number}
                className={`step-card min-w-[210px] sm:min-w-[260px] max-w-[85%] ${step.alignClass}`}
              >
                <span className="step-title">{step.title}</span>
                <span className="step-number" aria-hidden="true">
                  {step.number}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
