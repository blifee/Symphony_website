import React, { useEffect, useRef, useState } from "react";
import "./SymphonyHeroSlider.css";

/**
 * SymphonyHeroSlider
 * - 4 slides (Symphony-like content)
 * - bottom-left arrows
 * - overlay on left (dark gradient)
 * - fade transition, autoplay with pause on hover
 * - keyboard left/right navigation
 *
 * Replace slide image URLs if you want local assets.
 */

const slides = [
  {
    id: 1,
    title: "Pioneer of evaporative air coolers for households with a presence in 60+ countries",
    btnText: "Explore Household Coolers",
    btnLink: "",
    img: "https://symphonylimited.com/wp-content/uploads/2023/05/product-image-1.webp",
  },
  {
    id: 2,
    title: "Energy-efficient cooling solutions for commercial & industrial spaces",
    btnText: "Explore Commercial Coolers",
    // btnLink: "https://symphonylimited.com/products/commercial-cooler/",
    img: "https://symphonylimited.com/wp-content/uploads/2023/05/product-image-2.webp",
  },
  {
    id: 3,
    title: "High performance tower fans with unmatched aesthetics.",
    btnText: "Explore Tower Fans",
    // btnLink: "https://symphonylimited.com/products/tower-fans/",
    img: "https://symphonylimited.com/wp-content/uploads/2023/05/tower-fan-hero.webp",
  },
  {
    id: 4,
    title: "Thinking of Tomorrow — innovation & sustainable air-cooling",
    btnText: "Learn About Innovation",
    // btnLink: "https://symphonylimited.com/innovation/",
    img: "https://symphonylimited.com/wp-content/uploads/2023/05/Innovating-for-Better-Tomorrow.webp",
  },
];

export default function SymphonyHeroSlider({
  autoplay = true,
  autoplayDelay = 6000, // ms
}) {
  const [index, setIndex] = useState(0);
  const [hover, setHover] = useState(false);
  const timerRef = useRef(null);
  const rootRef = useRef(null);

  const next = () => setIndex((i) => (i + 1) % slides.length);
  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const goTo = (i) => setIndex(i % slides.length);

  useEffect(() => {
    // autoplay
    if (!autoplay) return;
    if (hover) return;

    timerRef.current = setTimeout(() => {
      next();
    }, autoplayDelay);

    return () => {
      clearTimeout(timerRef.current);
    };
  }, [index, hover, autoplay, autoplayDelay]);

  // keyboard navigation
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <div
      className="symphony-hero"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      ref={rootRef}
      role="region"
      aria-label="Hero slider"
    >
      {/* slides */}
      <div className="slides">
        {slides.map((s, i) => (
          <div
            key={s.id}
            className={`slide ${i === index ? "active" : ""}`}
            aria-hidden={i !== index}
          >
            <img src={s.img} alt={s.title} />
            <div className="overlay-content">
              <div className="overlay-inner">
                <h2 className="overlay-title">{s.title}</h2>
                <a
                  href={s.btnLink}
                  className="overlay-cta"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {s.btnText}
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* bottom-left arrows */}
      <div className="controls-bottom-left">
        <button
          className="arrow-btn prev"
          onClick={() => {
            prev();
          }}
          aria-label="Previous slide"
        >
          ‹
        </button>

        <button
          className="arrow-btn next"
          onClick={() => {
            next();
          }}
          aria-label="Next slide"
        >
          ›
        </button>
      </div>

      {/* small dots (optional) */}
      <div className="dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`dot ${i === index ? "dot-active" : ""}`}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
