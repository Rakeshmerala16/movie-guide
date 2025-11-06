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

const Contact = () => (
  <section style={styles.aboutPageSection}>
    <div style={styles.aboutContainer}>
      <h1 style={styles.aboutTitle}>Contact Us</h1>
      <div style={styles.aboutContent}>
        <p style={styles.aboutLead}>
          We’d love to hear from you! Whether you have questions, feedback, or need support, reach out and our team will get back to you as soon as possible.
        </p>

        <h2 style={styles.aboutSubtitle}>Customer Support</h2>
        <p>
          For help with your account or technical issues, please email us at{" "}
          <a href="mailto:info@moviesourcehub.com" style={styles.link}>
            info@moviesourcehub.com
          </a>.
        </p>

        <h2 style={styles.aboutSubtitle}>Business Inquiries</h2>
        <p>
          Interested in partnerships or media inquiries? Contact our business team at{" "}
          <a href="mailto:info@moviesourcehub.com" style={styles.link}>
            info@moviesourcehub.com
          </a>.
        </p>

        <h2 style={styles.aboutSubtitle}>General Feedback</h2>
        <p>
          Share your thoughts, suggestions, or anything else with us at{" "}
          <a href="mailto:info@moviesourcehub.com" style={styles.link}>
            info@moviesourcehub.com
          </a>.
        </p>

        <div style={styles.aboutCredits}>
          <p>We aim to respond to all inquiries within 2 business days.</p>
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
