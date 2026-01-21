import './Home.css'

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <h1>A Sovereign Trust Backbone for Digital India</h1>
          <p>
            A national, federated blockchain architecture to modernise India's Digital Public Infrastructure 
            from Web2 to Web3 — embedding trust, consent, interoperability and digital sovereignty by design.
          </p>
        </div>
      </section>

      <section className="section intro-section">
        <div className="container">
          <div className="intro-content">
            <p className="intro-text">
              An innovative, bold and strategic, national proposal for India's sovereign blockchain architecture 
              that includes an universal identity trust anchor to modernise Digital India from web2 to web3 through 
              democratisation of trust, data empowerment and digital inclusion, in order to unlock huge efficiencies 
              and opportunities in the Indian economy.
            </p>
          </div>
        </div>
      </section>

      <section className="section problem-section">
        <div className="container">
          <h2 className="section-title">The Problem</h2>
          <p className="section-subtitle">Digital India is scaling fast — trust infrastructure is not.</p>
          
          <div className="grid grid-2">
            <div className="card">
              <h3 className="card-title">Fragmented Infrastructure</h3>
              <p className="card-content">
                Siloed blockchain pilots across ministries and states create inefficiencies and 
                prevent seamless interoperability.
              </p>
            </div>
            <div className="card">
              <h3 className="card-title">Repeated Processes</h3>
              <p className="card-content">
                Repeated KYC, document verification and audits increase costs and create friction 
                for citizens and businesses.
              </p>
            </div>
            <div className="card">
              <h3 className="card-title">Fragmented Data Flows</h3>
              <p className="card-content">
                Fragmented identity, data and value flows prevent the creation of unified digital 
                experiences across sectors.
              </p>
            </div>
            <div className="card">
              <h3 className="card-title">Rising Security Risks</h3>
              <p className="card-content">
                Rising fraud, AI-driven impersonation and compliance costs threaten the integrity 
                of digital systems.
              </p>
            </div>
          </div>

          <div className="problem-summary">
            <p className="summary-text">
              <strong>India needs a unified blockchain trust layer, not thousands of disconnected chains.</strong>
            </p>
          </div>
        </div>
      </section>

      <section className="section solution-section">
        <div className="container">
          <h2 className="section-title">The Solution</h2>
          <p className="section-subtitle">
            SETU introduces a National Blockchain Trust Anchor
          </p>
          <p className="solution-description">
            Like UPI unified payments, SETU unifies identity, consent, credentials and value exchange 
            across sectors — without replacing existing systems.
          </p>

          <div className="grid grid-3">
            <div className="feature-card">
              <div className="feature-icon">🏗️</div>
              <h3 className="card-title">Modular Architecture</h3>
              <p className="card-content">
                Modular, layered, federated architecture that can scale and adapt to India's diverse needs.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔗</div>
              <h3 className="card-title">Unified Anchoring</h3>
              <p className="card-content">
                Anchors Aadhaar, DigiLocker, AA, UPI, CBDC to create a seamless trust layer across 
                existing systems.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🤝</div>
              <h3 className="card-title">Public-Private Co-creation</h3>
              <p className="card-content">
                Enables secure public–private co-creation, fostering innovation while maintaining 
                sovereignty and security.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home