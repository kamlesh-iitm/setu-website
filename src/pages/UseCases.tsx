import './UseCases.css'

const UseCases = () => {
  return (
    <div className="use-cases">
      <section className="section hero-section">
        <div className="container">
          <h1 className="section-title">Use Cases</h1>
          <p className="section-subtitle">
            SETU enables transformative applications across multiple sectors, creating value through 
            trust, transparency, and interoperability.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="use-case-list">
            <div className="use-case-item">
              <div className="use-case-icon">🌾</div>
              <div className="use-case-content">
                <h2 className="use-case-title">Agriculture</h2>
                <ul className="use-case-features">
                  <li>
                    Integrate with agricultural supply chains to improve transparency, traceability 
                    (provenance), and credit access.
                  </li>
                  <li>
                    Carbon sequestration records that enable carbon credit capture through government 
                    certified soil-testing labs; enable farmers to evaluate, list and sell carbon credits 
                    in a carbon trading marketplace.
                  </li>
                </ul>
              </div>
            </div>

            <div className="use-case-item">
              <div className="use-case-icon">💰</div>
              <div className="use-case-content">
                <h2 className="use-case-title">Government Grants & Subsidies</h2>
                <ul className="use-case-features">
                  <li>
                    Automate and trace the entire disbursement process, reducing delays, leakages and fraud. 
                    For example, fertilizer subsidies and other subsidies; and grants provided to educational 
                    institutions.
                  </li>
                </ul>
              </div>
            </div>

            <div className="use-case-item">
              <div className="use-case-icon">🏛️</div>
              <div className="use-case-content">
                <h2 className="use-case-title">Land Records</h2>
                <ul className="use-case-features">
                  <li>
                    Enable conclusive titling with immutable records, reducing disputes and fraud.
                  </li>
                </ul>
              </div>
            </div>

            <div className="use-case-item">
              <div className="use-case-icon">🎓</div>
              <div className="use-case-content">
                <h2 className="use-case-title">Education</h2>
                <ul className="use-case-features">
                  <li>
                    Secure issuance and verification of academic credentials and grades to combat fake 
                    degrees and ease verification at a national level (across States).
                  </li>
                </ul>
              </div>
            </div>

            <div className="use-case-item">
              <div className="use-case-icon">🏥</div>
              <div className="use-case-content">
                <h2 className="use-case-title">Hospitals and Healthcare</h2>
                <ul className="use-case-features">
                  <li>
                    Employ blockchain to maintain tamper-proof electronic health records, ensuring privacy, 
                    consent-based data sharing, and auditability across healthcare providers and external 
                    non-health networks selectively, on a time-bound, need-basis, with state governments, 
                    financial networks, employment verification networks etc.
                  </li>
                  <li>
                    Facilitate supply chain traceability for pharmaceuticals and medical equipment, reducing 
                    counterfeit risks.
                  </li>
                </ul>
              </div>
            </div>

            <div className="use-case-item">
              <div className="use-case-icon">💳</div>
              <div className="use-case-content">
                <h2 className="use-case-title">Account Aggregator (Financial Data Sharing)</h2>
                <ul className="use-case-features">
                  <li>
                    Enhance the Account Aggregator framework (regulated by RBI) using blockchain for secure, 
                    consent-based financial data sharing between banks, insurers, and fintech companies.
                  </li>
                  <li>
                    Enable tamper-proof, auditable trails of data access and usage, enhancing trust and 
                    accountability among participants.
                  </li>
                  <li>
                    Facilitate composable financial services by allowing verified data from Account Aggregator 
                    to trigger smart contracts, automating credit underwriting, insurance premium calculation, 
                    or wealth management advice.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default UseCases