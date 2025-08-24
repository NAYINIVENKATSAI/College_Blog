import React from 'react'
import './Topcollege.css'
import { Link } from 'react-router-dom';
const Topcollege = ({college}) => {
let image='';
switch(college.category){
  case "Autonomous":
  image='autonomous.avif'
  break

   case "Affiliated":
  image='affilited.jpeg'
  break

   case "University":
  image='univercity.jpg'
  break

   case "Private University":
  image='privateunversity.webp'
  break

  default:
  image='privateunversity.webp'
  break

}

console.log("Line 14:",college.category, "->" ,image);

  return (
  <Link to={`/college/${college.id}`} style={{textDecoration:'none'}}>
  <div>
    <div className="card" style={{width: '18rem'}}>
  <img src={`/Media/${image}`} className="card-img-top" alt="..."/>
  <div className="card-body">
    <h5 className="card-title">{college.title}</h5>
    <p className='category'>{college.category}</p>
  <p className="card-text">{college.previewDescription}</p>
    
    <button href="#" className="btn btn-primary">About</button>
  </div>
</div>
  </div>

  </Link>

  )

}

export default Topcollege
