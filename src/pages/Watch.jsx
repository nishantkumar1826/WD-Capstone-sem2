import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const Watch = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { movie } = location.state || {};

  if (!movie) {
    return (
      <div className="watch-error">
        <h2>Movie not found</h2>
        <button onClick={() => navigate('/')}>Back to Home</button>
      </div>
    );
  }

  // Fallback to a Netflix trailer search or explicit video if available
  const youtubeUrl = `https://www.youtube.com/embed?listType=search&list=${movie.title || movie.name}+trailer`;

  return (
    <div className="watch">
      <div className="watch-nav">
        <button onClick={() => navigate(-1)}>⬅ Back</button>
      </div>
      <div className="watch-player">
        <iframe
          width="100%"
          height="100%"
          src={youtubeUrl}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
      <div className="watch-info">
        <h1>{movie.title || movie.name}</h1>
        <p>{movie.overview}</p>
      </div>
    </div>
  );
};
export default Watch;
