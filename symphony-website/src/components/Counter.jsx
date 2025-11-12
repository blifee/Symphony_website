import React, { useState, useEffect } from "react";

const Counter = ({ endValue, duration = 2000 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = endValue / (duration / 16); // 60fps approx becoz it wont work

    const updateCounter = () => {
      start += increment;
      if (start < endValue) {
        setCount(Math.floor(start));
        requestAnimationFrame(updateCounter);
      } else {
        setCount(endValue); // ✅ stop exactly on final number where do you want
      }
    };

    requestAnimationFrame(updateCounter);
  }, [endValue, duration]);

  return <span>{count.toLocaleString()}</span>;
};

export default Counter;
