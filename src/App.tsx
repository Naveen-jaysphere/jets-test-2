import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { ServicePage } from './pages/ServicePage';
import { AreaPage } from './pages/AreaPage';
import { About, Contact } from './pages/AboutContact';
import { Gallery } from './pages/Gallery';

export default function App() {
  return (
    <HelmetProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/services/:slug" element={<ServicePage />} />
            <Route path="/locations/:slug" element={<AreaPage />} />
          </Routes>
        </Layout>
      </Router>
    </HelmetProvider>
  );
}
