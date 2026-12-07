import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './layout/Navbar';
import Footer from './layout/Footer';

import Home from './pages/Home';
import Work from './pages/Work';
import Skills from './pages/Skills';
import Resources from './pages/Resources';
import DeveloperSetup from './pages/DeveloperSetup';

import './App.css';

function App() {
  return (
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <div className="app">
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/work" element={<Work />} />

          <Route path="/skills" element={<Skills />} />

          <Route path="/resources" element={<Resources />} />

          <Route path="/setup" element={<DeveloperSetup />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
