import React from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import History from './components/History.jsx';
import Founders from './components/Founders.jsx';
import Gallery from './components/Gallery.jsx';
import VideoSection from './components/VideoSection.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return <>
    <Header />
    <main>
      <Hero />
      <About />
      <History />
      <Founders />
      <Gallery />
      <VideoSection />
    </main>
    <Footer />
  </>;
}
