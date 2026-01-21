import './About.css'

const About = () => {
  return (
    <div className="about">
      <section className="section hero-section">
        <div className="container">
          <h1 className="section-title">About SETU</h1>
          <p className="section-subtitle">
            An innovative, bold and strategic, national proposal for India's sovereign blockchain 
            architecture that includes an universal identity trust anchor to modernise Digital India 
            from web2 to web3 through democratisation of trust, data empowerment and digital inclusion, 
            in order to unlock huge efficiencies and opportunities in the Indian economy.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="about-content">
            <p className="about-description">
              Spearheaded by IIT Madras, a national thought leader in blockchain, cryptography, and 
              digital systems, in partnership with C-DAC, the premier R&D body of the Ministry of 
              Information Technology, this proposal aims to unlock efficiencies, reduce fragmentation, 
              and catalyse innovation, and thereby GDP growth.
            </p>
          </div>
        </div>
      </section>

      <section className="section partners-section">
        <div className="container">
          <h2 className="section-title">Partners</h2>
          <div className="partners-grid">
            <div className="partner-card">
              <h3 className="partner-title">CyStar, IIT Madras</h3>
              <p className="partner-description">
                IITM, established in 1959, is a premier public technical university in Chennai, India, 
                recognized as an Institute of National Importance and consistently ranked among the top 
                engineering institutions in the country. The institute has several academic departments 
                and numerous research centers, fostering a vibrant environment for innovation and 
                interdisciplinary collaboration.
              </p>
              <p className="partner-description">
                In October 2024, IIT Madras launched the Centre for Cybersecurity, Trust and Reliability 
                (CyStar) to advance both fundamental and applied research in cybersecurity. CyStar focuses 
                on areas such as blockchain, AI security, cryptography, quantum security, and IoT security, 
                aiming to protect critical national infrastructure and address sector-specific security 
                challenges.
              </p>
              <a 
                href="https://cystar.iitm.ac.in/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="partner-link"
              >
                https://cystar.iitm.ac.in/
              </a>
            </div>

            <div className="partner-card">
              <h3 className="partner-title">C-DAC</h3>
              <p className="partner-description">
                Centre for Development of Advanced Computing (C-DAC), a premier R&D organization of the 
                Ministry of Electronics and Information Technology (MeitY), India.
              </p>
              <a 
                href="https://www.cdac.in/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="partner-link"
              >
                https://www.cdac.in/
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section team-section">
        <div className="container">
          <h2 className="section-title">Team</h2>
          
          <div className="team-category">
            <h3 className="team-category-title">IIT Madras</h3>
            <div className="team-grid">
              <div className="team-member">
                <h4 className="member-name">Prof. John Augustine</h4>
                <p className="member-role">Department of Computer Science & Engg. (Principal Investigator, IIT Madras)</p>
              </div>
              <div className="team-member">
                <h4 className="member-name">Rammohan Srinivasan</h4>
                <p className="member-role">CEO, Centre for CyberSecurity, Trust & Reliability (CYSTAR)</p>
              </div>
              <div className="team-member">
                <h4 className="member-name">Deepak Norman</h4>
                <p className="member-role">Program Consultant, CAMS IIT-M Fintech Innovation Lab (CIFIL)</p>
              </div>
              <div className="team-member">
                <h4 className="member-name">Kamlesh Nagware</h4>
                <p className="member-role">DLT Consultant, CyStar, IIT Madras</p>
              </div>
            </div>
          </div>

          <div className="team-category">
            <h3 className="team-category-title">C-DAC</h3>
            <div className="team-grid">
              <div className="team-member">
                <h4 className="member-name">Dr Padmaja Joshi</h4>
                <p className="member-role">Scientist – G, Head (PS&O - Corporate), Dept Head (SENG), Centre for Development of Advanced Computing (C-DAC), Principal Investigator, C-DAC</p>
              </div>
              <div className="team-member">
                <h4 className="member-name">Ms. Nirmala Salam</h4>
                <p className="member-role">Scientist F, C-DAC Mumbai</p>
              </div>
            </div>
          </div>

          <div className="team-category">
            <h3 className="team-category-title">Inputs, research and feedback:</h3>
            <div className="team-grid">
              <div className="team-member">
                <h4 className="member-name">Sankaranarayanan Balasubramanian</h4>
                <p className="member-role">Senior Project Consultant, CyStar, IIT Madras</p>
              </div>
              <div className="team-member">
                <h4 className="member-name">Dr. Rashmi P. Sarode</h4>
                <p className="member-role">Principal Project Scientist, CyStar, IIT Madras</p>
              </div>
              <div className="team-member">
                <h4 className="member-name">Prof. M. Thenmozhi</h4>
                <p className="member-role">Department of Management Studies, IIT Madras. Also, Head, CIFIL</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About