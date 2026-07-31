import React from 'react';
import MovieCard from '../components/MovieCard';

// Dữ liệu giả (Mock Data)
const mockMovies = [
  { id: 1, title: 'Avengers: Endgame', description: 'Biệt đội siêu anh hùng tái đấu.', image: 'https://via.placeholder.com/200x250?text=Avengers' },
  { id: 2, title: 'Spider-Man', description: 'Người nhện giải cứu thế giới.', image: 'https://via.placeholder.com/200x250?text=SpiderMan' },
  { id: 3, title: 'Avatar', description: 'Hành trình khám phá hành tinh Pandora.', image: 'https://via.placeholder.com/200x250?text=Avatar' },
];

function HomePage() {
  return (
    <div style={{ padding: '20px' }}>
      <h2>Danh Sách Phim Nổi Bật</h2>
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginTop: '20px' }}>
        {mockMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default HomePage;