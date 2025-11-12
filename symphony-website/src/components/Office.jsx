import React from "react";
import "./Office.css";

// import local images
import i1 from "../assets/i1.webp";
import i2 from "../assets/i2.webp";
import i3 from "../assets/i3.webp";
import i4 from "../assets/i4.webp";
import i5 from "../assets/i5.webp";
import i6 from "../assets/i6.webp";

const offices = [
  {
    flag: "🇮🇳",
    name: "Symphony Limited, India",
    description:
      "Pioneers of air cooling technology for households, industries and commercial spaces since 1988.",
    image: i1,
    link: "#",
  },
  {
    flag: "🇲🇽",
    name: "Impco S de RL de CV, Mexico",
    description:
      "Providing cost-effective, eco-friendly and high-performance cooling solutions.",
    image: i2,
    link: "#",
  },
  {
    flag: "🇨🇳",
    name: "Guangdong Symphony Keruilai Air Coolers Co. Ltd., China",
    description:
      "Manufacturers of effective and economical evaporative air coolers since 2001.",
    image: i3,
    link: "#",
  },
  {
    flag: "🇺🇸",
    name: "Symphony USA Inc.",
    description:
      "Delivering advanced cooling technologies tailored for American markets.",
    image: i4,
    link: "#",
  },
  {
    flag: "🇧🇷",
    name: "Symphony do Brasil Ltda.",
    description:
      "Innovating efficient cooling for tropical climates with local expertise.",
    image: i5,
    link: "#",
  },
  {
    flag: "🇿🇦",
    name: "Symphony South Africa Pty Ltd.",
    description:
      "Providing sustainable and powerful cooling systems for industries and homes.",
    image: i6,
    link: "#",
  },
];

const Offices = () => {
  return (
    <div className="offices-section">
      <h1>Our Global Offices</h1>
      <div className="offices-grid">
        {offices.map((office, index) => (
          <div className="office-card" key={index}>
            <img src={office.image} alt={office.name} className="office-image" />
            <div className="office-content">
              <h2>
                <span className="flag">{office.flag}</span> {office.name}
              </h2>
              <p>{office.description}</p>
              <a href={office.link} className="office-link">
                Visit Website
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Offices;
        