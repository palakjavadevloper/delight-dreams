import Navbar from "./components/Navbar";
import Collection from "./components/Collection";
import WhatsHot from "./components/WhatsHot";
import Footer from "./components/Footer";
import banner from "./assets/1.jpeg";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <div className="banner">
        <img src={banner} alt="Banner" />
      </div>

      <Collection />
      <WhatsHot />
      <Footer />   {/* ✅ FOOTER */}
    </>
  );
}

export default App;
