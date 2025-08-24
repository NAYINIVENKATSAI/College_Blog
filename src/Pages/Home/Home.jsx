import React from 'react';
import './Home.css';
import Banner from '../../components/Banner/Banner';
import Topcollege from '../../components/Topcollege/Topcollege';
import colleges from '../../Utils/MockData';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <>
      <Banner />

      <div className="cards my-3 d-flex justify-content-evenly flex-wrap gap-3" >
        <Link to={'/colleges/University'} style={{textDecoration:'none'}}>
          <div className="card" style={{ width: '18rem' }}>
            <img src="/Media/univercity.jpg" className="card-img-top" alt="University" />
            <div className="card-body">
              <h5 className="card-title">University</h5>
            </div>
          </div>
        </Link>

        <Link to={'/colleges/Autonomous'} style={{textDecoration:'none'}}>
          <div className="card" style={{ width: '18rem' }}>
            <img src="/Media/autonomous.avif" className="card-img-top" alt="Autonomous" />
            <div className="card-body">
              <h5 className="card-title">Autonomous</h5>
            </div>
          </div>
        </Link>

        <Link to={'/colleges/Affiliated'} style={{textDecoration:'none'}}>
          <div className="card" style={{ width: '18rem' }}>
            <img src="/Media/affilited.jpeg" className="card-img-top" alt="Affiliated" />
            <div className="card-body">
              <h5 className="card-title" style={{ marginTop: '10px' }}>Affiliated</h5>
            </div>
          </div>
        </Link>
      </div>

      <div className="topcolleges1">
        <h1 style={{textAlign:'center'}}>Other Top colleges</h1>
        <div className="topcolleges d-flex justify-content-evenly flex-wrap gap-3">
          {
            colleges.map(college=> <Topcollege key={college.id} college={college}/>)
          }
        </div>
        <div className="d-flex justify-content-center gap-3 my-4">
          <Link to="/Registration">
            <button className="btn btn-success px-4 py-2 rounded">Register</button>
          </Link>
          <Link to="/Login">
            <button className="btn btn-primary px-4 py-2 rounded">Sign Up</button>
          </Link>
        </div>
      </div>
    </>
  );
};

export default Home;
