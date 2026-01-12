import logo from "../assets/logo.png";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <img src={logo} alt="Logo" />
      </div>

      <ul className="nav-links">
        <li>Home</li>
        <li>About Us</li>
        <li>Products</li>
        <li>Gallery</li>
        <li>Opportunities</li>
        <li>Our Details</li>
        <li>Contact</li>
      </ul>

      <div className="auth-buttons">
        <button className="login">Login</button>
        <button className="signup">SignUp</button>
      </div>
    </nav>
  );
}

export default Navbar;
