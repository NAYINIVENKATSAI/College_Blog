import React from 'react';
import './Navbar.css';
import { Link } from 'react-router';

const Navbar = () => {
  return (
    <>
      <div className='navbar1'>
        <div className="navbar2">
          <img id='one' src="/Media/btech.png" alt="logo" />
          <Link to='/' style={{textDecoration:'none'}}>
          <h3  className="titles">Home</h3> </Link>
          <Link to= '/colleges/University' style={{textDecoration:'none'}}>
          <h3 className="titles">University</h3></Link>
          <Link to= '/colleges/Autonomous' style={{textDecoration:'none'}}>
          <h3 className="titles">Autonomous</h3></Link>
        
          <Link to= '/colleges/Affiliated' style={{textDecoration:'none'}}>
          <h3 className="titles">Affiliated</h3></Link>
          <Link to='/' style={{textDecoration:'none'}}>

          <h3 className="titles" >Contact</h3> </Link>

        </div>
      </div> 
    </>
  );
};

export default Navbar;
