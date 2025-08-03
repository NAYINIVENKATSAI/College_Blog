import React, { useEffect, useState } from 'react';
import './Category.css';
import Banner from '../../components/Banner/Banner';
import Topcollege from '../../components/Topcollege/Topcollege';
import colleges from '../../Utils/MockData';
import { useParams } from 'react-router-dom';

const Categoryb = () => {
  const[currentcategory,setcurrentcategory]=useState('')
  const {category}=useParams();
  console.log("Line:11",category);
  useEffect(()=>{
    if(category){
      setcurrentcategory(category)
    }
  },[])
  
  return ( 
    <>
    
        <Banner/>
      <h1 className="text-center my-4">{currentcategory}</h1>
      <div className="topcolleges d-flex justify-content-evenly flex-wrap gap-3">
        {
          colleges.map(college =>
            college.category === currentcategory && (
              <Topcollege key={college.id} college={college} />
            )
          )
        }
      </div>
    </>
  );
};

export default Categoryb;
