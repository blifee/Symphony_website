import React, { useEffect, useRef } from "react";
import "./ThinkingSection.css";
import innovationImg from "../assets/IN.webp";

const ThinkingBlock = () => {
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  useEffect(() => {
    const els = [leftRef.current, rightRef.current].filter(Boolean);

    if (!("IntersectionObserver" in window)) {
      // fallback: immediately show
      els.forEach((el) => el.classList.add("show"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            // Uncomment next line if you want it to animate only once:
            // io.unobserve(entry.target);
          } else {
            // remove to allow re-trigger when scrolling out/in
            entry.target.classList.remove("show");
          }
        });
      },
      { threshold: 0.15 }
    );

    els.forEach((el) => io.observe(el));

    return () => {
      els.forEach((el) => io.unobserve(el));
      io.disconnect();
    };
  }, []);

  return (
    <section className="thinking-block thinking-block-reverse">
      <div className="container">
        <div className="fade-left" ref={leftRef}>
          <img src={innovationImg} alt="innovation" className="image" />
        </div>

        <div className="fade-right" ref={rightRef}>
          <div className="block">
            <h2 className="h3 text-white">
              Thinking of <br /> Tomorrow
            </h2>
            <p>
              A diverse team of ambitious engineers, designers, marketers, and
              thinkers come together to develop technology, innovate next-gen
              cooling solutions, and define the next steps for Symphony.
            </p>
            <div className="cta">
              <a href="/innovation" className="btn-link text-white">
                Learn About Air Cooling Innovation
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ThinkingBlock;
