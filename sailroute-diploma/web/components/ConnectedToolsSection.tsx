import React from 'react';

interface ConnectedTool {
  id: string;
  name: string;
  logoSrc: string;
  logoAlt: string;
  description: string;
  href: string;
}

const CONNECTED_TOOLS: ConnectedTool[] = [
  {
    id: 'navily',
    name: 'Navily',
    logoSrc: '/logos/navily.svg',
    logoAlt: 'Navily',
    description:
      'Navily is a global digital cruising guide and boaters platform designed to help sailors find anchorages, research marinas, and connect with a community of boaters.',
    href: 'https://www.navily.com/',
  },
  {
    id: 'safety-anchor-alarm',
    name: 'Safety Anchor Alarm',
    logoSrc: '/logos/safety_anchor.svg',
    logoAlt: 'Safety Anchor Alarm',
    description:
      "Safety Anchor Alarm is a mobile and wearable navigation application designed for sailors to monitor a boat's GPS position in real time and trigger loud alerts if the vessel drifts from its anchored spot.",
    href: 'https://safetyanchoralarm.com/',
  },
];

export default function ConnectedToolsSection() {
  return (
    <section
      id="connected-tools"
      className="tools-section w-full pb-[280px] sm:pb-[340px] md:pb-[380px] lg:pb-[460px]"
    >
      <div className="tools-backdrop" aria-hidden="true">
        <div className="tools-cloud-stage">
          <div className="tools-cloud-crop">
            <img
              src="/svg/blue_circles.svg"
              alt=""
              className="tools-cloud-img"
            />
          </div>
        </div>

        <div className="tools-blue-fill" />
      </div>

      <img
        src="/svg/swimming_girdle_homepage.svg"
        alt=""
        aria-hidden="true"
        className="tools-bg-girdle"
      />

      <img
        src="/images/image_connected_tools.png"
        alt="Sailboats gliding across open ocean water"
        className="tools-ocean-img w-full h-[280px] sm:h-[340px] md:h-[380px] lg:h-[460px] object-cover object-[center_68%]"
      />

      <div className="tools-wrapper w-full max-w-5xl mx-auto px-8">
        <div className="tools-header-content max-w-[calc(100%-8.5rem)] sm:max-w-[calc(100%-12rem)] md:max-w-xl">
          <h2 className="section-title">
            <span className="dot">•</span> Connected tools to help a sailor:
          </h2>
          <p className="tools-subtitle">
            Switch seamlessly between navigation, marina booking, and anchoring with a single tap. SailRoute automatically passes your live GPS position or destination straight to your favorite marine apps–no manual setup required.
          </p>
        </div>

        <div className="tools-cards-row grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
          {CONNECTED_TOOLS.map((tool) => (
            <article key={tool.id} className="tool-card">
              <div className="tool-card-icon">
                <img src={tool.logoSrc} alt={tool.logoAlt} className="tool-icon-img" />
              </div>
              <p className="tool-card-text">{tool.description}</p>
              <a
                href={tool.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-read-more"
              >
                {tool.name}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
