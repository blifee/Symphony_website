import React from "react";
import "./GlobalSection.css";

const GlobalSection = () => {
  return (
    <section className="global-section">
      <div className="overlay"></div>

      <video
        className="global-video"
        src="https://symphonylimited.com/wp-content/uploads/2023/05/technology.webm"
        autoPlay
        muted
        loop
        playsInline
      ></video>


      {/* <video src="" preload="auto" loop="" style="width: 100%; height: 100%;" autoplay=""></video> */}

      <div className="global-content">
        <h2>
          From offices around the world, we serve <br />
          millions of customers across weather zones.
        </h2>

        <div className="stats">
          <div className="stat-card">
            <svg width="32" height="32" strokeWidth="2" className="icon">
              <path
                d="M12 2L15 8L22 9L17 14L18 21L12 18L6 21L7 14L2 9L9 8L12 2Z"
                stroke="white"
                fill="none"
              />
            </svg>
            <p>
              <strong>80+ years</strong> of experience
            </p>
          </div>

          <div className="stat-card">
            <svg width="32" height="32" strokeWidth="2" className="icon">
              <circle cx="12" cy="12" r="10" stroke="white" fill="none" />
              <path
                d="M2 12h20M12 2a15 15 0 010 20M12 2a15 15 0 000 20"
                stroke="white"
              />
            </svg>
            <p>
              <strong>60+ </strong>countries
            </p>
          </div>

          <div className="stat-card">
            <svg width="32" height="32" strokeWidth="2" className="icon">
              <path
                d="M3 9L12 3L21 9V21H3V9Z"
                stroke="white"
                fill="none"
              />
            </svg>
            <p>
              <strong>25 million+</strong> <br />
              air coolers sold
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GlobalSection;
