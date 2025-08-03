import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <>
      <div className='navbar1'>
        <div className="navbar2">
          <img id='one' src="/Media/btech.png" alt="logo" />
          <h3 className="titles">Home</h3>
          <h3 className="titles">About</h3>
          <h3 className="titles">Contact</h3>
        </div>
      </div>
    </>
  );
};

export default Navbar;
