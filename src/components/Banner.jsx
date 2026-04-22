import React, { useEffect, useState } from 'react';
import { fetchMovies, IMAGE_BASE_URL } from '../services/api';

const Banner = () => {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const getMovie = async () => {
      const movies = await fetchMovies('/trending/all/day');
      setMovie(movies[Math.floor(Math.random() * movies.length)]);
    };
    getMovie();
  }, []);

  if (!movie) return <header className="banner"></header>;

  return (
    <header 
      className="banner"
      style={{
        backgroundImage: `url("${IMAGE_BASE_URL}${movie.backdrop_path}")`,
      }}
    >
      <div className="banner-contents">
        <h1 className="banner-title">{movie.title || movie.name}</h1>
        <div className="banner-buttons">
          <button className="banner-button">Play</button>
          <button className="banner-button outline">My List</button>
        </div>
        <p className="banner-description">
          {movie.overview?.length > 150 ? movie.overview.substring(0, 150) + '...' : movie.overview}
        </p>
      </div>
      <div className="banner-fadeBottom" />
    </header>
  );
};
export default Banner;
