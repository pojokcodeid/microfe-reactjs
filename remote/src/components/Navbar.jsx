import React from 'react';

const Navbar = () => {
  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1rem 2rem',
      background: 'rgba(255, 255, 255, 0.1)',
      backdropFilter: 'blur(10px)',
      boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      borderRadius: '15px',
      margin: '1rem',
      color: '#fff',
      fontFamily: "'Inter', sans-serif"
    }}>
      <div style={{ fontSize: '1.5rem', fontWeight: 'bold', background: 'linear-gradient(45deg, #00dbde, #fc00ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        MicroRemote
      </div>
      <ul style={{ display: 'flex', listStyle: 'none', gap: '2rem', margin: 0, padding: 0 }}>
        <li style={{ cursor: 'pointer', transition: '0.3s', '&:hover': { color: '#00dbde' } }}>Home</li>
        <li style={{ cursor: 'pointer', transition: '0.3s' }}>Services</li>
        <li style={{ cursor: 'pointer', transition: '0.3s' }}>About</li>
        <li style={{ cursor: 'pointer', transition: '0.3s' }}>Contact</li>
      </ul>
      <button style={{
        padding: '0.5rem 1.5rem',
        borderRadius: '20px',
        border: 'none',
        background: 'linear-gradient(45deg, #00dbde, #fc00ff)',
        color: '#fff',
        fontWeight: 'bold',
        cursor: 'pointer',
        boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)'
      }}>
        Get Started Cuy
      </button>
    </nav>
  );
};

export default Navbar;
