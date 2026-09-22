import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import ParticleCanvas from './ParticleCanvas';

export default function Layout({ children }) {
  return (
    <>
      <ParticleCanvas />
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        <main style={{ flex: 1 }}>
          {children}
        </main>
        <Footer />
      </div>
    </>
  );
}
