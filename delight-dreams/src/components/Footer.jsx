import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-box">

        {/* LEFT */}
        <div className="footer-col left">
          <div className="title">Contact Us</div>

          <p><span>Address:</span> P-38, Villa Complex, Ground Floor,<br />
            Wathoda, Nagpur 440034. (MS)</p>

          <p><span>Customer Care No:</span> +91-9175483126</p>
          <p><span>Email:</span> info@ddps24.in</p>
          <p><span>Office Timing:</span> 10:00 (AM) to 6:00 (PM)</p>
          <p><span>Lunch Timing:</span> 1:00 (PM) to 2:00 (PM)</p>
        </div>

        {/* CENTER */}
        <div className="footer-col center">
          <div className="title">About Our Company</div>

          <p>
            Delight Dreams is a networking company which aims at providing low cost
            products to their customers.
          </p>

          <p>
            It is possible by eliminating the profits of the middlemen and by
            providing the products directly from the manufacturers.
          </p>

          <div className="social">
            <div className="icon fb">f</div>
            <div className="icon tw">t</div>
            <div className="icon g">G</div>
            <div className="icon yt">▶</div>
            <div className="icon ig">◎</div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="footer-col right">
          <div className="title">Why Delight Dreams ?</div>

          <p>The Company will develop unique solution as well as services.</p>
          <p>Provide One stop solution to client.</p>
          <p>Offer an opportunity to everyone to realize his/her potential.</p>
          <p>Become undisputed leader in every segment by providing excellent solutions.</p>
          <p>Help The weaker sections of the society to rise.</p>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        Privacy Policy &nbsp; Terms of use &nbsp; Disclaimer &nbsp; Refund Policy
        <br />
        ©2025 All rights reserved | ❤️ Se DD
      </div>
    </footer>
  );
}

export default Footer;
