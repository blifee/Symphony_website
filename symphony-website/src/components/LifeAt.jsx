import React from "react";
import "./LifeAt.css";
import mainImg from "../assets/life.webp";        // your main image
import badgeImg from "../assets/bd.webp";      // your badge image

const LifeAtSymphony = () => {
  return (
    <div className="life-wrapper">
      <div className="life-image-section">
        <div className="image-container">
          <div className="certificate">
            <img src={badgeImg} alt="Great Place to Work" />
          </div>
          <img src={mainImg} alt="Life at Symphony" className="main-image" />
        </div>
      </div>

      <div className="life-text-section">
        <h2 className="life-heading">Life@Symphony</h2>
        <p className="life-description">
          Chart a path of purpose in the profession of your choice at Symphony –
          the world leader in evaporative air cooling.
        </p>
        <div className="cta">
          <a
            href="https://symphonylimited.com/careers/lifesymphony/"
            className="btn-link"
          >
            Explore Opportunities
          </a>
        </div>
      </div>
    </div>
  );
};

export default LifeAtSymphony;
