import React from "react";

function Footer() {
  return (
    <footer style={{
      textAlign: "center",
      padding: "20px",
      color: "white"
    }}>
      Moviexa |
      <a
        href="https://github.com/Dhaval_jikadara"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          marginLeft: "8px",
          color: "#ff4ecd",
          textDecoration: "none"
        }}
      >
        GitHub
      </a>
    </footer>
  );
}

export default Footer;