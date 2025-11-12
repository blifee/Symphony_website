import "../components/AirCoolingSolution.css";
import homeCooler from "../assets/Cooler1.webp";
import towerFan from "../assets/Cooler2.webp";
import commercialCooler from "../assets/Cooler3.webp";
import largeSpaceCooler from "../assets/Cooler4.webp";

const AirCoolingSolutions = () => {
  const products = [
    {
      title: "Household Air Coolers",
      image: homeCooler,
      description:
        "Symphony Household Air Coolers are designed to provide efficient and affordable cooling solutions for homes. Read about Household Air Coolers.",
      link: "Shop Air Coolers For Home",
    },
    {
      title: "Tower Fans",
      image: towerFan,
      description:
        "Does your fan cool only in one spot? Introducing the all new Symphony Tower fans that are designed to provide high-quality, energy-efficient corner to corner air throw. Read about Tower Fans.",
      link: "Shop Tower Fans",
    },
    {
      title: "Commercial Cooling",
      image: commercialCooler,
      description:
        "Symphony Commercial Air Coolers are designed to provide effective cooling solutions with high airflow that can create a comfortable environment in commercial establishments such as workshops, restaurants, gyms, offices and shops etc. Read about Commercial Cooling.",
      link: "Shop Commercial Coolers",
    },
    {
      title: "Large Space Venti Cooling",
      image: largeSpaceCooler,
      description:
        "Keep your open and semi-open spaces cool and comfortable with Symphony Large Space Venti-cooling solutions. Read about Large Space Venti Cooling.",
      link: "Know About Large Space Venti Cooling",
    },
  ];

  return (
    <div className="solutions-container">
      <h2>Air Cooling Solutions for all your needs</h2>
      <p className="intro">
        Symphony is distinguished as the world's largest manufacturer of
        evaporative air coolers. Our air cooling solutions are eco-friendly and
        designed to serve residential, industrial, and commercial sectors with
        dominant market positions.{" "}
        Read about Air Cooling Solutions for all your needs.
      </p>

      <div className="grid">
        {products.map((item, index) => (
          <div key={index} className="card">
            <img src={item.image} alt={item.title} />
            <div className="card-content">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <a href="#">{item.link}</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AirCoolingSolutions;
