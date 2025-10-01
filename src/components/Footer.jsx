import React from "react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p>
          Built with ❤️ for Symbiotic learners • © Adebusoye Timilehin{" "}
          {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
