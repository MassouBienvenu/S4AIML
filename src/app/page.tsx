import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ContactForm } from "@/components/sections/ContactForm";

export default function Home() {
  return (
    <main className={styles.main}>
      {/* Header */}
      <header className={styles.header}>
        <div className={`${styles.headerContainer} container`}>
          <Link href="/">
            <Image
              src="/logo.png"
              alt="Stat4Analytics Logo"
              width={80}
              height={80}
              className={styles.logo}
              priority
            />
          </Link>
          <nav>
            <Button variant="primary" size="sm" asChild>
              <a href="#contact">Contact Us</a>
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <span className={styles.sectionLabel}>Your Analytics Partner</span>
            <h1 className={styles.heroTitle}>Unlock the Power of Your Data</h1>
            <p className={styles.heroSubtitle}>
              Adopt Data-Driven Actionable Insights for Smarter Decisions Leveraging AI, ML & Advanced Statistics.
            </p>
            <div className={styles.heroActions}>
              <Button size="lg" asChild>
                <a href="#methodologies">Explore Solutions</a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="#contact">Consult with an Expert</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section style={{ display: 'flex', flexDirection: 'column' }}>
        {/* Header Bar */}
        <div style={{ backgroundColor: '#135182', color: 'white', textAlign: 'center', padding: 'var(--space-6) var(--space-4)' }}>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 'bold', marginBottom: 'var(--space-2)', color: 'white' }}>STAT4ANALYTICS LTD</h2>
          <h3 style={{ fontSize: 'clamp(22px, 3vw, 32px)', fontWeight: '600', marginBottom: 'var(--space-2)', color: 'white' }}>A full Statistical Services provider</h3>
          <p style={{ fontSize: 'clamp(18px, 2.5vw, 26px)', margin: 0 }}>Your One-Stop Analytics Services Partner</p>
        </div>

        {/* Two Columns */}
        <div style={{ display: 'flex', flexWrap: 'wrap', backgroundColor: '#183b56' }}>
          {/* Image Column */}
          <div style={{ flex: '1 1 50%', minWidth: '300px', position: 'relative', minHeight: '400px' }}>
            <Image
              src="/firstimage.png"
              alt="Analytics Services"
              fill
              style={{ objectFit: 'cover', objectPosition: 'left' }}
              priority
            />
          </div>

          {/* Text Column */}
          <div style={{ flex: '1 1 50%', minWidth: '300px', padding: 'var(--space-6) var(--space-8)', color: 'white' }}>
            <ul style={{ listStyleType: 'square', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', fontSize: '18px', margin: 0 }}>
              <li>
                Statistics sciences are evolving with massive changes leveraging the power of analytics, machine learning (ML) and artificial intelligence (AI).
              </li>
              <li>
                The drivers of this evolution are:
                <ul style={{ listStyleType: 'disc', paddingLeft: '24px', marginTop: 'var(--space-2)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <li>Real-world data enables better designs and larger sample sizes;</li>
                  <li>Bayesian methods, machine learning, and causal inference drive smarter decisions;</li>
                  <li>AI-driven algorithms pave paths for personalized therapies and faster processes.</li>
                </ul>
              </li>
              <li>
                We aim and we strive to deliver evidence-based insights from your data by successfully blending:
                <ul style={{ listStyleType: 'disc', paddingLeft: '24px', marginTop: 'var(--space-2)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <li>Statistics &amp; Data Science;</li>
                  <li>Statistics &amp; Banking-Finance-Insurance</li>
                  <li>Statistics &amp; Market &amp; Survey Research;</li>
                  <li>Statistics &amp; Clinical Research-Epidemiology;</li>
                  <li>Statistics &amp; Applied Research;</li>
                  <li>Statistics &amp; Applied data-driven insights to decision-making in real-world scenarios</li>
                </ul>
              </li>
              <li>
                Thereby, your project, your business turns a mastered decision road map.
              </li>
              <li>
                Our Team at Stat4Analytics is committed to fulfill your business project from data to final report &amp; actions that drive your Business KPIs.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* The Evolution Section */}
      <section className={styles.section} id="evolution">
        <div className="container">
          <div className={styles.grid2}>
            <div>
              <span className={styles.sectionLabel}>The Evolution</span>
              <h2 className={styles.sectionTitle}>Drivers of Modern Analytics</h2>
              <p className={styles.sectionSubtitle}>
                We strive to deliver evidence-based insights from your data by successfully blending traditional statistics and modern data science.
              </p>
              <ul style={{ display: "flex", flexDirection: "column", gap: "16px", paddingLeft: "16px", listStyleType: "disc", color: "var(--color-gray-dark)" }}>
                <li><strong>Real-world data</strong> enables better designs and larger sample sizes.</li>
                <li><strong>Bayesian methods, machine learning, and causal inference</strong> drive smarter decisions.</li>
                <li><strong>AI-driven algorithms</strong> pave paths for personalized therapies and faster processes.</li>
              </ul>
            </div>
            <div>
              <Image
                src="/dashboard.png"
                alt="Analytics Dashboard showing trends"
                width={600}
                height={400}
                style={{ width: '100%', height: 'auto', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Methodologies & Value Proposition */}
      <section className={styles.sectionAlt} id="methodologies">
        <div className="container">
          <span className={styles.sectionLabel}>Expertise</span>
          <h2 className={styles.sectionTitle}>Core Methodologies</h2>
          <p className={styles.sectionSubtitle}>
            Our toolkit encompasses state-of-the-art statistical and machine learning approaches to solve complex business and research challenges.
          </p>

          <div className={styles.grid3} style={{ marginBottom: "var(--space-8)" }}>
            <Card hoverable className={styles.methodologyCard}>
              <div className={styles.methodologyIcon}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
              </div>
              <h3 className={styles.methodologyTitle}>Advanced Modeling</h3>
              <p className={styles.methodologyDesc}>Generalized Linear & Mixed effect Models, Time Series & Forecasting.</p>
            </Card>

            <Card hoverable className={styles.methodologyCard}>
              <div className={styles.methodologyIcon}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
              </div>
              <h3 className={styles.methodologyTitle}>Machine Learning</h3>
              <p className={styles.methodologyDesc}>Decision Trees & Random Forest, EFA & Clustering utilizing AI techniques.</p>
            </Card>

            <Card hoverable className={styles.methodologyCard}>
              <div className={styles.methodologyIcon}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
              </div>
              <h3 className={styles.methodologyTitle}>Bayesian Estimation</h3>
              <p className={styles.methodologyDesc}>Experimental & Observational Designs, Survival Analysis & Cure Models.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className={styles.sectionPrimary} id="why-us">
        <div className="container">
          <div className={`${styles.grid2} ${styles.grid2Center}`}>
            <div>
              <span className={styles.sectionLabel} style={{ color: 'var(--color-teal-light)' }}>Advantage</span>
              <h2 className={styles.sectionTitle}>Why Choose Stat4Analytics?</h2>
              <ul style={{ display: "flex", flexDirection: "column", gap: "24px", marginTop: "32px", listStyleType: "none", padding: 0 }}>
                <li style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                  <span style={{ color: "var(--color-teal)", marginTop: "4px" }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                  </span>
                  <div>
                    <strong style={{ fontSize: "18px", display: "block", marginBottom: "4px" }}>Cutting-Edge AI & ML</strong>
                    <span style={{ color: "var(--color-gray-light)" }}>Applications driving innovation in modern data analysis.</span>
                  </div>
                </li>
                <li style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                  <span style={{ color: "var(--color-teal)", marginTop: "4px" }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                  </span>
                  <div>
                    <strong style={{ fontSize: "18px", display: "block", marginBottom: "4px" }}>Versatile Data Tools</strong>
                    <span style={{ color: "var(--color-gray-light)" }}>SAS, R, Python, etc.: whichever best fits your Data structure and needs.</span>
                  </div>
                </li>
                <li style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                  <span style={{ color: "var(--color-teal)", marginTop: "4px" }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                  </span>
                  <div>
                    <strong style={{ fontSize: "18px", display: "block", marginBottom: "4px" }}>Broad Industry Expertise</strong>
                    <span style={{ color: "var(--color-gray-light)" }}>Delivering tailored solutions across Clinical Research, Banking, Market Survey and more.</span>
                  </div>
                </li>
              </ul>
            </div>

            <div style={{ backgroundColor: 'white', padding: 'var(--space-6)', borderRadius: 'var(--radius-lg)', color: 'var(--color-dark)' }}>
              <h3 style={{ fontSize: '24px', marginBottom: 'var(--space-4)', textAlign: 'center' }}>Our Value Proposition</h3>
              <p style={{ marginBottom: 'var(--space-3)' }}>We deliver evidence-based insights by successfully blending AI-driven analytics, Bayesian methods, and traditional statistics.</p>
              <p style={{ marginBottom: 'var(--space-3)' }}>Real-world data empowers smarter decision-making. Our expertise ensures your project or business follows a data-driven roadmap for maximum efficiency and success.</p>
              <p>Strives & stands for its business partners to fulfill your business project from data to final report & actions that drive your Business KPIs.</p>
            </div>
          </div>
        </div>
      </section>

      {/* References Section */}
      <section className={styles.marqueeContainer}>
        <div className="container">
          <h2 className={styles.marqueeTitle}>Our References &amp; Partners</h2>
        </div>
        <div className={styles.marqueeTrack} aria-hidden="true">
          {[
            { name: "GSK", src: "/gsk.png" },
            { name: "MSD", src: "/msd.png" },
            { name: "Bristol Myers Squibb", src: "https://logo.clearbit.com/bms.com" },
            { name: "AstraZeneca", src: "/Astrazeneca-.png" },
            { name: "BNP Paribas Fortis", src: "/bnp-paribas-fortis.png" },
            { name: "Sanofi", src: "/sanofi.png" },
            { name: "Nutricia", src: "/nutricia.2.png" },
            { name: "Edwards Lifesciences", src: "https://logo.clearbit.com/edwards.com" },
            { name: "Orange", src: "https://logo.clearbit.com/orange.com" },
            { name: "ECCRT", src: "/ECCRT.jpg" },
            { name: "Universite Senghor", src: "/universite senghor.jpeg" },
            { name: "ESG UQAM", src: "https://logo.clearbit.com/esg.uqam.ca" }
          ].map((company, index) => (
             <img key={`logo-1-${index}`} src={company.src} alt={company.name} className={styles.marqueeLogo} loading="lazy" />
          ))}
          {/* Duplicate for infinite scrolling effect */}
          {[
            { name: "GSK", src: "/gsk.png" },
            { name: "MSD", src: "/msd.png" },
            { name: "Bristol Myers Squibb", src: "https://logo.clearbit.com/bms.com" },
            { name: "AstraZeneca", src: "/Astrazeneca-.png" },
            { name: "BNP Paribas Fortis", src: "/bnp-paribas-fortis.png" },
            { name: "Sanofi", src: "/sanofi.png" },
            { name: "Nutricia", src: "/nutricia.2.png" },
            { name: "Edwards Lifesciences", src: "https://logo.clearbit.com/edwards.com" },
            { name: "Orange", src: "https://logo.clearbit.com/orange.com" },
            { name: "ECCRT", src: "/ECCRT.jpg" },
            { name: "Universite Senghor", src: "/universite senghor.jpeg" },
            { name: "ESG UQAM", src: "https://logo.clearbit.com/esg.uqam.ca" }
          ].map((company, index) => (
             <img key={`logo-2-${index}`} src={company.src} alt={company.name} className={styles.marqueeLogo} loading="lazy" />
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className={styles.section} id="about">
        <div className="container">
          <div className={styles.grid2}>
            <div>
              <span className={styles.sectionLabel}>Leadership</span>
              <h2 className={styles.sectionTitle}>About Anicet TCHIBOZO</h2>
              <ul style={{ display: "flex", flexDirection: "column", gap: "12px", listStyleType: "none", padding: 0, color: "var(--color-gray-dark)", marginBottom: "var(--space-6)" }}>
                <li>✓ Statistician, Biostatistician & Big Data & Analytics Consultant</li>
                <li>✓ Research Associate at UQAM</li>
                <li>✓ SAS, Python & R programming certified</li>
              </ul>

              <div style={{ display: "flex", gap: "var(--space-3)", flexWrap: "wrap" }}>
                <Button variant="outline" asChild>
                  <a href="https://scholar.google.com/citations?user=_S0OcqoAAAAJ&hl=fr" target="_blank" rel="noopener noreferrer">Google Scholar</a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="https://eccrt.com/trainer/anicet-tchibozo/" target="_blank" rel="noopener noreferrer">Statistics Trainer</a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="https://www.linkedin.com/in/anicettchibozo" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                </Button>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <div style={{ width: "280px", height: "320px", backgroundColor: "var(--color-gray-light)", borderRadius: "var(--radius-lg)", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ color: "var(--color-gray-dark)", fontSize: "14px", fontWeight: "500", letterSpacing: "1px", textTransform: "uppercase" }}>Portrait Integration</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className={styles.sectionAlt} id="contact">
        <div className="container">
          <div className={styles.grid2}>
            <div>
              <span className={styles.sectionLabel}>Get in Touch</span>
              <h2 className={styles.sectionTitle}>Contact Us</h2>
              <p className={styles.sectionSubtitle}>
                Reach out to adopt Data-Driven Actionable Insights for Smarter Decisions leveraging AI, ML & Advanced Statistics that drive your Biz KPIs.
              </p>

              <div style={{ marginTop: "var(--space-6)", display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
                <div>
                  <strong style={{ display: "block", color: "var(--color-dark)", marginBottom: "4px" }}>Stat4Analytics LTD</strong>
                  <span style={{ color: "var(--color-gray-dark)" }}>Avenue de Vise 69, B-1170 Brussels (Belgium)</span>
                </div>
                <div>
                  <strong style={{ display: "block", color: "var(--color-dark)", marginBottom: "4px" }}>Contact Info</strong>
                  <span style={{ color: "var(--color-gray-dark)", display: "block" }}>Email: contact@almustat.com</span>
                  <span style={{ color: "var(--color-gray-dark)", display: "block" }}>Email: tchibozo.anicet@uqam.ca</span>
                  <span style={{ color: "var(--color-gray-dark)", display: "block" }}>Mobile/WhatsApp: +32 471 812 997</span>
                </div>
                <div>
                  <strong style={{ display: "block", color: "var(--color-dark)", marginBottom: "4px" }}>Company Details</strong>
                  <span style={{ color: "var(--color-gray-dark)", display: "block" }}>VAT Number: BE0775 253 296</span>
                  <span style={{ color: "var(--color-gray-dark)", display: "block" }}>Website: www.almustat.com (under re-design)</span>
                </div>
              </div>
            </div>

            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerBottom}>
            <p>&copy; {new Date().getFullYear()} Stat4Analytics LTD. All rights reserved.</p>
            <div style={{ display: "flex", gap: "var(--space-4)" }}>
              <a href="#" style={{ color: "inherit", textDecoration: "none" }}>Privacy Policy</a>
              <a href="#" style={{ color: "inherit", textDecoration: "none" }}>Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
