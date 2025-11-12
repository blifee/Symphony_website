import React from "react";
import "./Footer.css";
import {
  FaFacebookF,
  FaXTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        {/* === 6 MAIN COLUMNS === */}
        <div className="footer-columns">
          <div className="footer-col">
            <h4>Customer Care</h4>
            <ul>
              <li>Customer Care Overview</li>
              <li>Troubleshooting</li>
              <li>Tips and FAQs</li>
              <li>Owner’s Manual</li>
              <li>Preventive Maintenance</li>
              <li>Offers</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Products</h4>
            <ul>
              <li>Air Cooler</li>
              <li>Residential Cooler</li>
              <li>Commercial Coolers</li>
              <li>Industrial Air Coolers</li>
              <li>Tower Fans</li>
              <li>Personal Cooler</li>
              <li>Desert Cooler</li>
              <li>Tower Cooler</li>
              <li>Portable Cooler</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Careers</h4>
            <ul>
              <li>Overview</li>
              <li>Our Culture</li>
              <li>People Philosophy</li>
              <li>Life@Symphony</li>
              <li>Current Openings</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Investors</h4>
            <ul>
              <li>Corporate Governance</li>
              <li>Corporate Presentation</li>
              <li>Financials</li>
              <li>Results</li>
              <li>Shareholding Pattern</li>
              <li>Shareholder’s Information</li>
              <li>Investor’s FAQs</li>
              <li>Investor’s Contact</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Media</h4>
            <ul>
              <li>Media Coverage</li>
              <li>Media Campaign</li>
              <li>Media Kit</li>
            </ul>
            <h4>Innovation</h4>
            <ul>
              <li>Innovation</li>
              <li>Quality Commitment</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Reach Us</h4>
            <ul>
              <li>Customer Care Overview</li>
              <li>Product & Sales Inquiries</li>
              <li>Become An Associate</li>
              <li>Free Site Survey</li>
              <li>Symphony Dealer Locator</li>
            </ul>
            <h4>Coolopedia</h4>
            <ul>
              <li>LSV Case Studies</li>
              <li>LSV Key Installations</li>
              <li>Blog</li>
            </ul>
          </div>
        </div>

        {/* === SOCIAL LINKS === */}
        <div className="footer-social">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <FaFacebookF />
            <FaXTwitter />
            <FaLinkedinIn />
            <FaInstagram />
            <FaYoutube />
            <FaEnvelope />
            <FaPhone />
          </div>
        </div>
      </div>

      {/* === BOTTOM COPYRIGHT === */}
      <div className="footer-bottom">
        <p>
          © 2025 Symphony. All Rights Reserved.{" "}
          <a href="#">Trusted Air Cooler Company</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
