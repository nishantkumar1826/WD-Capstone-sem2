import React, { useState, useEffect } from 'react';
import { fetchMovies } from '../services/api';
import MovieCard from './MovieCard';

const Row = ({ title, fetchUrl, isLargeRow }) => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const getMovies = async () => {
      const data = await fetchMovies(fetchUrl);
      setMovies(data);
    };
    getMovies();
  }, [fetchUrl]);

  return (
    <div className="row">
      <h2>{title}</h2>
      <div className="row-posters">
        {movies.map(
          (movie) =>
            ((isLargeRow && movie.poster_path) || (!isLargeRow && movie.backdrop_path)) && (
              <MovieCard key={movie.id} movie={movie} isLargeRow={isLargeRow} />
            )
        )}
      </div>
    </div>
  );
};
export default Row;
