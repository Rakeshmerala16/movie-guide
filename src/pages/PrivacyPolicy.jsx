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

const PrivacyPolicy = () => (
  <section style={styles.aboutPageSection}>
    <div style={styles.aboutContainer}>
      <h1 style={styles.aboutTitle}>Privacy Policy</h1>
      <div style={styles.aboutContent}>
        <p style={styles.aboutLead}>
          At Movie Source Hub, protecting your privacy is a top priority. This Privacy Policy explains how we collect, use, and safeguard your personal information when you use our platform.
        </p>

        <h2 style={styles.aboutSubtitle}>Information We Collect</h2>
        <ul style={styles.ul}>
          <li style={styles.li}>Personal details you provide such as your email, username, and preferences.</li>
          <li style={styles.li}>Usage data including how you interact with our website and services.</li>
          <li style={styles.li}>Device and connection information to improve security and performance.</li>
        </ul>

        <h2 style={styles.aboutSubtitle}>How We Use Your Information</h2>
        <ul style={styles.ul}>
          <li style={styles.li}>To provide and maintain our services effectively.</li>
          <li style={styles.li}>To personalize content and recommendations for you.</li>
          <li style={styles.li}>To communicate important updates and respond to inquiries.</li>
          <li style={styles.li}>To monitor usage and improve our platform continuously.</li>
        </ul>

        <h2 style={styles.aboutSubtitle}>Sharing and Disclosure</h2>
        <ul style={styles.ul}>
          <li style={styles.li}>We do not sell or trade your personal information to third parties.</li>
          <li style={styles.li}>We may share anonymized data with trusted partners for analytics and service improvement only.</li>
          <li style={styles.li}>We comply with legal requirements and cooperate with law enforcement if necessary.</li>
        </ul>

        <h2 style={styles.aboutSubtitle}>Data Security</h2>
        <p>
          We use industry-standard security measures to help safeguard your information. However, no method of transmission over the internet or electronic storage is completely secure.
        </p>

        <h2 style={styles.aboutSubtitle}>Your Rights</h2>
        <ul style={styles.ul}>
          <li style={styles.li}>You have the right to access, update, or delete your personal data.</li>
          <li style={styles.li}>You can control communications and preferences via your account settings.</li>
          <li style={styles.li}>
            For any questions about your privacy, please contact us at {" "}
            <a href="mailto:info@moviesourcehub.com" style={styles.link}>
               info@moviesourcehub.com
            </a>.
          </li>
        </ul>

        <div style={styles.aboutCredits}>
          <p>Effective date: October 2025</p>
        </div>
      </div>
    </div>
  </section>
);

export default PrivacyPolicy;
