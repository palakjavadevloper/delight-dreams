import "./WhatsHot.css";
import hot1 from "../assets/hot1.jpg";
import hot2 from "../assets/hot2.jpg";
import hot3 from "../assets/hot3.jpg";

function WhatsHot() {
  return (
    <div className="whats-hot">
      <h2>What's Hot</h2>

      <div className="hot-cards">
        <div className="hot-card">
          <img src={hot1} alt="Latest News" />
          <div className="hot-overlay">
            <h3>LATEST NEWS</h3>
            <button>DELIGHT DREAMS</button>
            <span>Click here to view &gt;</span>
          </div>
        </div>

        <div className="hot-card">
          <img src={hot2} alt="Delight Office" />
          <div className="hot-overlay">
            <h3>DELIGHT OFFICE</h3>
            <button>DELIGHT DREAMS</button>
            <span>Click here to view &gt;</span>
          </div>
        </div>

        <div className="hot-card">
          <img src={hot3} alt="Bonus" />
          <div className="hot-overlay">
            <h3>BONUS</h3>
            <button>DELIGHT DREAMS</button>
            <span>Click here to view &gt;</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WhatsHot;
