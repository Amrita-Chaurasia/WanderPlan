function Footer() {
  return (
    <footer style={styles.footer}>
      <h2>✈ WanderPlan</h2>

      <p>Discover places. Create memories. Travel better.</p>

      <div style={styles.links}>
        <a href="/">Home</a>
        <a href="/login">Login</a>
        <a href="/register">Register</a>
      </div>

      <p style={styles.copyright}>
        © 2026 WanderPlan. All rights reserved.
      </p>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: "#17324d",
    color: "white",
    textAlign: "center",
    padding: "35px 20px",
    marginTop: "50px",
  },
  links: {
    display: "flex",
    justifyContent: "center",
    gap: "25px",
    margin: "20px 0",
  },
  copyright: {
    fontSize: "13px",
    color: "#cbd5e1",
  },
};

export default Footer;