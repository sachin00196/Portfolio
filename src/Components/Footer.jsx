import { section } from "framer-motion/client";
import React from "react";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <>
      <section id="footer">
        <footer className="footer">
          <div className="footer-content">
            <p>© {year} Sachin Kumar. All Rights Reserved.</p>
            <div className="footer-links">
              <a
                href="https://github.com/sachin00196"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/sachin-kumar-886694294"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>

              <a
                href="https://x.com/KrSachin53325"
                target="_blank"
                rel="noopener noreferrer"
              >
                Twitter
              </a>
            </div>
          </div>
        </footer>
      </section>
    </>
  );
};

export default Footer;
