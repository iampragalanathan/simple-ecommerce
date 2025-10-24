import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import OfferBanner from './components/OfferBanner';
import FeaturedProducts from './components/FeaturedProducts';
import RecentProducts from './components/RecentProducts';
import MostLiked from './components/MostLiked';
import PeopleChoice from './components/PeopleChoice';
import DeliveryInfo from './components/DeliveryInfo';
import About from './components/About';
import LoginSignup from './components/LoginSignup';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <OfferBanner />
      <FeaturedProducts />
      {/* <RecentProducts /> */}
      {/* <MostLiked /> */}
      <PeopleChoice />
      <DeliveryInfo />
      <About />
      <LoginSignup />
      <Contact />
      <Footer />
    </>
  );
}

export default App;