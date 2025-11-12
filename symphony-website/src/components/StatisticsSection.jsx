import "./StaticSection.css";
import Counter from "./Counter";

const StatisticsSection = () => {
  return (
    <section className="statistics-section">
      <div className="content">

        <h2>
          <Counter endValue={25000000} /> Million +
        </h2>
        <p className="label">coolers sold till date</p>

        <h2>
          <Counter endValue={144277133} />
        </h2>
        <p className="label">tons of CO2 saved till date</p>

        <h2>
          <Counter endValue={2015488573} />
        </h2>
        <p className="label">equivalent trees planted till date*</p>

        <button className="primary-btn">
          Learn About Sustainable Air Cooling Solutions
        </button>

        <button className="primary-btn secondary">
          Click here to know the humidity levels at your location
        </button>
      </div>

      {/* <div className="globe-image"></div> */}
    </section>
  );
};

export default StatisticsSection;
