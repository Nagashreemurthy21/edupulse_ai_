export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>EduPulse AI</h2>
    </nav>
  );
}

const styles = {
  nav: {
    height: "70px",
    display: "flex",
    alignItems: "center",
    padding: "0 30px",
    background: "rgba(0,0,0,0.4)",
    backdropFilter: "blur(10px)",
    color: "white",
    position: "sticky",
    top: 0,
    zIndex: 10,
  },
  logo: {
    fontSize: "1.4rem",
    fontWeight: "bold",
  },
};
