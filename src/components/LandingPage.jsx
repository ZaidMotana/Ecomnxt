import React from 'react';
import Hero from './Hero';
import Services from './Services';
import Trending from './Trending';
import PromoBanner from './PromoBanner';

const LandingPage = ({ openLocationPopup }) => {
  return (
    <>
      <Hero openLocationPopup={openLocationPopup} />
      <Services />
      <Trending />
      <PromoBanner />
    </>
  );
};

export default LandingPage;
