import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';

function App() {
  return (
    <Router>
      <div className="App" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <Header />
        
        <main style={{ padding: '20px', flex: 1 }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<h3>Trang Giới Thiệu (Đang phát triển...)</h3>} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;