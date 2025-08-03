import React from 'react';
import './Home.css';
import Banner from '../../components/Banner/Banner';
import Topcollege from '../../components/Topcollege/Topcollege';
import colleges from '../../Utils/MockData';
import { Link } from 'react-router-dom';
import { useParams } from 'react-router-dom';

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
        <h1 style={{textAlign:'center'
        }}>Other Top colleges</h1>
      <div className="topcolleges d-flex justify-content-evenly flex-wrap gap-3">
      {
        colleges.map(college=> <Topcollege college={college}/>)
      }
      
      
</div>

</div>
    

    </>
  );
};

export default Home;
