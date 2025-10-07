import React, { useState } from 'react';
import './Header.css';

const Header = () => {
  const [activeSection, setActiveSection] = useState('');

  const scrollToMenu = () => {
    setActiveSection('explore-menu'); // optional, if you want to highlight the section
    const menuSection = document.getElementById('explore-menu');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className='header'>
      <div className="header-contents">
        <h2>Order your favourite food here</h2>
        <p>Delicious food delivered to your doorstep</p>
        <button 
          onClick={scrollToMenu} 
          className={activeSection === 'explore-menu' ? 'active' : ''}
        >
          View Menu
        </button>
      </div>
    </div>
  );
};

export default Header;
