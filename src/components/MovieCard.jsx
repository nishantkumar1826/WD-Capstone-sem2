import React from 'react';
import { useNavigate } from 'react-router-dom';
import { IMAGE_BASE_URL } from '../services/api';

const MovieCard = ({ movie, isLargeRow }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/watch', { state: { movie } });
  };

  return (
    <img
      onClick={handleClick}
      className={`movieCard ${isLargeRow ? 'movieCard-large' : ''}`}
      src={`${IMAGE_BASE_URL}${isLargeRow ? movie.poster_path : movie.backdrop_path}`}
      alt={movie.name || movie.title}
    />
  );
};
export default MovieCard;
