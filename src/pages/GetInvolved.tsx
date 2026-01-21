import './GetInvolved.css'

const GetInvolved = () => {
  return (
    <div className="get-involved">
      <section className="section hero-section">
        <div className="container">
          <h1 className="section-title">Shape India's Blockchain-Enabled Economy</h1>
          <p className="section-subtitle">
            SETU is a national mission — not a single platform. We invite ministries, regulators, 
            institutions, startups and researchers to co-create India's next digital trust layer.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="involvement-options">
            <div className="involvement-card">
              <div className="card-icon">📄</div>
              <h2 className="card-title">Request Briefing</h2>
              <p className="card-content">
                Download Our Whitepaper and To know more contact us.
              </p>
              <a href="#contact" className="btn btn-primary">Request Briefing</a>
            </div>

            <div className="involvement-card">
              <div className="card-icon">🚀</div>
              <h2 className="card-title">Join Pilot Program</h2>
              <p className="card-content">
                For startups looking to build on SETU infrastructure and contribute to India's 
                blockchain ecosystem.
              </p>
              <a href="#contact" className="btn btn-primary">Join Pilot</a>
            </div>

            <div className="involvement-card">
              <div className="card-icon">🤝</div>
              <h2 className="card-title">Partner With Us</h2>
              <p className="card-content">
                Collaborations with government agencies, institutions, and industry partners to 
                co-create solutions.
              </p>
              <a href="#contact" className="btn btn-primary">Partner</a>
            </div>

            <div className="involvement-card">
              <div className="card-icon">📧</div>
              <h2 className="card-title">Contact Us</h2>
              <p className="card-content">
                Get in touch with our team to discuss how you can contribute to SETU's mission 
                of building India's sovereign blockchain infrastructure.
              </p>
              <a href="#contact" className="btn btn-primary">Contact</a>
            </div>
          </div>

          <div id="contact" className="contact-section">
            <h2 className="section-title">Get In Touch</h2>
            <p className="section-subtitle">
              For inquiries, partnerships, or to learn more about SETU, please reach out to us.
            </p>
            <div className="contact-info">
              <div className="contact-item">
                <h3>IIT Madras - CyStar</h3>
                <p>Centre for Cybersecurity, Trust and Reliability</p>
                <p>
                  <a href="https://cystar.iitm.ac.in/" target="_blank" rel="noopener noreferrer">
                    https://cystar.iitm.ac.in/
                  </a>
                </p>
              </div>
              <div className="contact-item">
                <h3>C-DAC</h3>
                <p>Centre for Development of Advanced Computing</p>
                <p>
                  <a href="https://www.cdac.in/" target="_blank" rel="noopener noreferrer">
                    https://www.cdac.in/
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default GetInvolved