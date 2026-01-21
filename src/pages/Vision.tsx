import './Vision.css'

const Vision = () => {
  return (
    <div className="vision">
      <section className="section hero-section">
        <div className="container">
          <h1 className="section-title">India's Web3 Moment</h1>
          <p className="section-subtitle">
            India's DPI leadership (Aadhaar, UPI, DigiLocker) transformed access and inclusion. 
            The next leap is programmable trust.
          </p>
        </div>
      </section>

      <section className="section challenge-section">
        <div className="container">
          <h2 className="section-title">The Challenge</h2>
          <p className="section-subtitle">Without a national blockchain architecture:</p>
          
          <div className="grid grid-2">
            <div className="card challenge-card">
              <h3 className="card-title">Siloed Evolution</h3>
              <p className="card-content">
                DPI blockchains will evolve in silos, preventing interoperability and creating 
                redundant systems.
              </p>
            </div>
            <div className="card challenge-card">
              <h3 className="card-title">Increased Complexity</h3>
              <p className="card-content">
                Costs and complexity will multiply as each system develops independently without 
                shared standards.
              </p>
            </div>
            <div className="card challenge-card">
              <h3 className="card-title">Interoperability Issues</h3>
              <p className="card-content">
                Interoperability and auditability will suffer, making it difficult to create 
                seamless cross-sector services.
              </p>
            </div>
            <div className="card challenge-card">
              <h3 className="card-title">Global Leadership</h3>
              <p className="card-content">
                SETU enables India to lead globally in democratic, privacy-preserving digital trust.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section why-now-section">
        <div className="container">
          <h2 className="section-title">Why Now</h2>
          <div className="grid grid-2">
            <div className="card">
              <h3 className="card-title">DPDP Act</h3>
              <p className="card-content">
                DPDP Act mandates consent-first data sharing, requiring new infrastructure for 
                privacy-preserving data exchange.
              </p>
            </div>
            <div className="card">
              <h3 className="card-title">CBDC Pilots</h3>
              <p className="card-content">
                CBDC pilots need programmable trust rails to enable secure, transparent, and 
                efficient digital currency systems.
              </p>
            </div>
            <div className="card">
              <h3 className="card-title">AI Security Risks</h3>
              <p className="card-content">
                AI increases identity and document fraud risks, necessitating stronger verification 
                and trust mechanisms.
              </p>
            </div>
            <div className="card">
              <h3 className="card-title">Global Competition</h3>
              <p className="card-content">
                Global peers (EU, China, UAE) are moving fast, making it imperative for India to 
                establish its leadership position.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section proposal-section">
        <div className="container">
          <h2 className="section-title">The Proposed SETU Initiative</h2>
          <div className="proposal-steps">
            <div className="proposal-step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3 className="card-title">National Architecture Approach</h3>
                <p className="card-content">
                  Establishes a national architecture approach for the secure and efficient management 
                  of an evolving network of localised, bespoke, blockchain networks.
                </p>
              </div>
            </div>
            <div className="proposal-step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3 className="card-title">Decentralised Trust Anchor</h3>
                <p className="card-content">
                  Delivers a decentralised trust anchor for identity, value transfer, user empowerment 
                  & cross-network interoperability.
                </p>
              </div>
            </div>
            <div className="proposal-step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3 className="card-title">Co-creation Framework</h3>
                <p className="card-content">
                  Enables co-creation with industry, academia and government across prioritised sectors 
                  of digital India (including NBF) through leveraging the trust anchor.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section benefits-section">
        <div className="container">
          <h2 className="section-title">SETU Benefits</h2>
          <p className="section-subtitle">
            By providing a unified, trust-based digital backbone, SETU supports secure data exchange, 
            regulatory compliance, and seamless interoperability across sectors. It addresses systemic 
            inefficiencies in existing siloed platforms and unlocks the next wave of innovation in identity, 
            finance, health, education, and governance.
          </p>

          <div className="benefit-grid">
            <div className="benefit-card">
              <h3>TRUST</h3>
              <ul>
                <li>Secured Verified Identity</li>
                <li>Consent-based Self-Sovereign Data Empowerment</li>
                <li>Transparency, Portability and Interoperability</li>
                <li>Real-time, Privacy-preserving Compliance Monitoring</li>
              </ul>
            </div>
            <div className="benefit-card">
              <h3>ADOPTION</h3>
              <ul>
                <li>Simplify Integrations (avoids many-to-many bridges)</li>
                <li>Reduce Entry Barriers For Govt. & Industry</li>
                <li>Accelerate Blockchain And dApps Adoption</li>
                <li>Self-Sustaining Operational Service Models</li>
                <li>Future-proofed and enabled for Agentic AI and IOT</li>
              </ul>
            </div>
            <div className="benefit-card">
              <h3>INCLUSION</h3>
              <ul>
                <li>Digitally Inclusive, Accessible, Cross-sector Services</li>
                <li>Privacy-respecting data sharing and simplified KYCs</li>
                <li>More Use Cases & Resilience with broad-based Hosting</li>
                <li>Clear ownership of virtual assets, devices and AI agents</li>
              </ul>
            </div>
            <div className="benefit-card">
              <h3>INDEPENDENCE</h3>
              <ul>
                <li>Cryptographic Sovereignty</li>
                <li>Control over National Infrastructure</li>
                <li>Indigenous Blockchain Capabilities</li>
                <li>Global Competitiveness, Leadership and Readiness</li>
              </ul>
            </div>
            <div className="benefit-card">
              <h3>INNOVATION</h3>
              <ul>
                <li>Encourage experimentation & entrepreneurship</li>
                <li>Growth & Optimisation of Digital India Ecosystem</li>
                <li>Public-Private Collaboration</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Vision