import "./Hero.css";
import banner from "../assets/1.jpeg";

function Hero() {
  return (
    <div className="hero">
      <img src={banner} alt="Banner" />
    </div>
  );
}

export default Hero;
