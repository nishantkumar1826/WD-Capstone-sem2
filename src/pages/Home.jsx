import React from 'react';
import Navbar from '../components/Navbar';
import Banner from '../components/Banner';
import Row from '../components/Row';

const Home = () => {
  return (
    <div className="home">
      <Navbar />
      <Banner />
      <Row title="MovieFlix Originals" fetchUrl="/discover/tv" isLargeRow />
      <Row title="Trending Now" fetchUrl="/trending/all/week" />
      <Row title="Top Rated" fetchUrl="/movie/top_rated" />
      <Row title="Action Movies" fetchUrl="/discover/movie?with_genres=28" />
      <Row title="Comedy Movies" fetchUrl="/discover/movie?with_genres=35" />
    </div>
  );
};
export default Home;
