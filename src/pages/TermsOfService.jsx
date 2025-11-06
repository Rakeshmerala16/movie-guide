import React from "react";

const styles = {
  aboutPageSection: {
    minHeight: "80vh",
    background: "linear-gradient(120deg,#f8fafc 60%,#e3e3ee 100%)",
    padding: "40px 0",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
  },
  aboutContainer: {
    backgroundImage: `url(${import.meta.env.BASE_URL}images/hero1.jpeg)`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    borderRadius: "14px",
    boxShadow: "0 4px 22px rgba(0,0,0,0.08)",
    maxWidth: "750px",
    width: "90%",
    padding: "32px 28px 28px 28px",
  },
  aboutTitle: {
    fontSize: "2.25rem",
    fontWeight: "700",
    color: "#ffffff",
    margin: "0 0 20px 0",
  },
  aboutContent: {
    color: "#f0f4f8",
  },
  aboutLead: {
    fontSize: "1.2rem",
    fontWeight: "500",
    marginBottom: "28px",
  },
  aboutSubtitle: {
    fontSize: "1.1rem",
    fontWeight: "600",
    color: "#ffffff",
    marginBottom: "8px",
    marginTop: "18px",
    letterSpacing: "0.02em",
  },
  ul: {
    paddingLeft: "24px",
  },
  li: {
    marginBottom: "6px",
    fontSize: "1rem",
    lineHeight: 1.6,
    display: "flex",
    alignItems: "flex-start",
  },
  aboutCredits: {
    fontSize: "0.98rem",
    color: "#e5e7eb",
    marginTop: "22px",
    borderTop: "1px solid #ececf4",
    paddingTop: "16px",
  },
  link: {
    color: "#ffffff",
    textDecoration: "underline",
  },
};

const TermsOfService = () => (
  <section style={styles.aboutPageSection}>
    <div style={styles.aboutContainer}>
      <h1 style={styles.aboutTitle}>Terms of Service</h1>
      <div style={styles.aboutContent}>
        <p style={styles.aboutLead}>
          These Terms of Service (“Terms”) govern your use of Movie Source Hub. By accessing or using our platform, you agree to comply with and be bound by these Terms.
        </p>

        <h2 style={styles.aboutSubtitle}>Use of Services</h2>
        <ul style={styles.ul}>
          <li style={styles.li}>You agree to use Movie Source Hub only for lawful purposes and in accordance with these Terms.</li>
          <li style={styles.li}>You shall not use the service to violate any laws, infringe rights, or distribute inappropriate content.</li>
          <li style={styles.li}>We reserve the right to suspend or terminate accounts violating our policies.</li>
        </ul>

        <h2 style={styles.aboutSubtitle}>User Content</h2>
        <ul style={styles.ul}>
          <li style={styles.li}>You retain ownership of content you submit (reviews, lists).</li>
          <li style={styles.li}>By submitting content, you grant Movie Source Hub a license to use, display, and distribute it on the platform.</li>
          <li style={styles.li}>You warrant that you have the rights to post any content you submit.</li>
        </ul>

        <h2 style={styles.aboutSubtitle}>Disclaimer</h2>
        <p>
          Movie Source Hub provides information and services “as is” without warranties of any kind. We do not guarantee the accuracy, completeness, or timeliness of content.
        </p>

        <h2 style={styles.aboutSubtitle}>Limitation of Liability</h2>
        <p>
          Movie Source Hub shall not be liable for any direct, indirect, incidental, or consequential damages arising from your use or inability to use the service.
        </p>

        <h2 style={styles.aboutSubtitle}>Modifications</h2>
        <p>
          We reserve the right to modify these Terms at any time. Continued use after changes constitutes acceptance.
        </p>

        <h2 style={styles.aboutSubtitle}>Contact</h2>
        <p>
          For questions or concerns about these Terms, please contact us at <a href="mailto:info@moviesourcehub.com" style={styles.link}>info@moviesourcehub.com</a>.
        </p>

        <div style={styles.aboutCredits}>
          <p>Effective date: October 2025</p>
        </div>
      </div>
    </div>
  </section>
);

export default TermsOfService;
