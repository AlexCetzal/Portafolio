import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import SobreMi from "./pages/SobreMi";
import Proyectos from "./pages/Proyectos";
import Tecnologias from "./pages/Tecnologias";
import Contacto from "./pages/Contactos";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-to-br from-[#0f1b1f] via-[#07090d] to-[#050608] text-white">

        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre-mi" element={<SobreMi />} />
          <Route path="/proyectos" element={<Proyectos />} />
          <Route path="/tecnologias" element={<Tecnologias />} />
          <Route path="/contacto" element={<Contacto />} />
        </Routes>

        <Footer />

      </div>
    </BrowserRouter>
  );
}

export default App;
