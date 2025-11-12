import React from "react";
import "./BannerVideo.css";

const BannerVideo = () => {
  return (
    <div className="banner-video">
      <div className="player-wrapper">
        <div style={{ width: "100%", height: "100%" }}>
          <video
            src="https://symphonylimited.com/wp-content/uploads/2023/05/symphony_banner_new.webm"
            preload="auto"
            autoPlay
            muted
            loop
            playsInline
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          ></video>
        </div>
      </div>
    </div>
  );
};

export default BannerVideo;
