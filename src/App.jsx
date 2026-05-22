import { Route, Routes } from "react-router-dom";
import "./App.css";
import HomeLayout from "./Layout/HomeLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Servises from "./pages/Servises";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomeLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Servises />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
