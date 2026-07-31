import React from 'react';

function MovieCard({ movie }) {
  return (
    <div style={{ border: '1px solid #ddd', borderRadius: '8px', padding: '15px', width: '200px', backgroundColor: '#fff', textAlign: 'center' }}>
      <img src={movie.image} alt={movie.title} style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '4px' }} />
      <h4 style={{ margin: '10px 0 5px' }}>{movie.title}</h4>
      <p style={{ fontSize: '14px', color: '#666' }}>{movie.description}</p>
    </div>
  );
}

export default MovieCard;