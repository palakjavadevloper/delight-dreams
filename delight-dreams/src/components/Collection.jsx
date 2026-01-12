import "./Collection.css";
import { FaChartLine, FaBullseye, FaHandshake } from "react-icons/fa";

function Collection() {
  return (
    <div className="collection-container">
      <h2 className="collection-title">Our Collection</h2>

      <div className="collection-boxes">
        <div className="box">
          <div className="box-header">
            <FaChartLine />
            <h3>Success</h3>
          </div>
          <p>
            If you can dream it, then you can achieve it. You will get all you
            wanted in life, if you help enough people get what they wanted.
          </p>
          <span className="read-more">Read more &gt;</span>
        </div>

        <div className="box">
          <div className="box-header">
            <FaHandshake />
            <h3>Our Dream</h3>
          </div>
          <p>
            Delight Dreams is a Global Company, providing technology solutions
            and a range of quality educational programs for diverse age groups.
          </p>
          <span className="read-more">Read more &gt;</span>
        </div>

        <div className="box">
          <div className="box-header">
            <FaBullseye />
            <h3>Our Mission</h3>
          </div>
          <p>
            To help you generate substantial income by working right from your
            home or workplace just by investing a fraction of your daily time.
          </p>
          <span className="read-more">Read more &gt;</span>
        </div>
      </div>

      <h2 className="welcome-title">Welcome To Delight Dreams</h2>
      <p className="welcome-text">
        Delight Dreams is a Global Company, providing technology solutions and a range of quality educational programs for diverse age groups. Our motto is to redefine education and transform it through technology, making learning easy & fun. Delight Dreams is a networking company which aims at providing low cost products to their customers. It is possible by eliminating the profits of the middlemen and by providing the products directly from the manufacturers...
      </p>
    </div>
  );
}

export default Collection;
