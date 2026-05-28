import './App.css';

import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

import Home from './pages/Home';
import About from './pages/About';
import Team from "./pages/Team";
import Mission from "./pages/Mission";
import Careers from "./pages/Careers";
import Services from './pages/Services';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import Checkout from './pages/Checkout';

import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <div className="app-layout">

      <Sidebar />

      <div className="main-content">

        <Navbar />

        <Routes>

          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/team" element={<Team />} />

          <Route path="/mission" element={<Mission />} />

          <Route path="/careers" element={<Careers />} />

          <Route path="/services" element={<Services />} />

          <Route path="/blog" element={<Blog />} />

          <Route path="/contact" element={<Contact />} />

          {/* Checkout Route */}
          <Route path="/checkout" element={<Checkout />} />

        </Routes>

      </div>

    </div>
  );
}

export default App;