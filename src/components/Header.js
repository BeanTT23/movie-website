import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header style={{ display: 'flex', justifyContent: 'space-between', padding: '15px 30px', backgroundColor: '#1a1a1a', color: '#fff', alignItems: 'center' }}>
      <h2>🎬 PhimHay HD</h2>
      <nav>
        <Link to="/" style={{ color: '#fff', marginRight: '20px', textDecoration: 'none' }}>Trang Chủ</Link>
        <Link to="/about" style={{ color: '#fff', textDecoration: 'none' }}>Giới Thiệu</Link>
      </nav>
    </header>
  );
}

export default Header;