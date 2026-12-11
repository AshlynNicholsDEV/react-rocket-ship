import React from 'react';
import Landing from '../components/Landing';
import Highlights from '../components/Highlights';
import Featured from '../components/Featured';
import Discount from '../components/Discount';
import Explore from '../components/Explore';

const Home = () => {
  return (
    <>
      <Landing />
      <Highlights />
      <Featured />
      <Discount />
      <Explore />
    </>
  );
};

export default Home;
