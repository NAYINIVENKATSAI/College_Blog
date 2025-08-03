import React from 'react';
import Banner from '../../components/Banner/Banner';
import './Dedicatedcollege.css';
import colleges from '../../Utils/MockData';
import { useParams } from 'react-router-dom';

const Dedicatedcollege = () => {
  const { id } = useParams();
  const collegeid = Number(id); // ensures number type
  const collegetodisplay = colleges.find(college => college.id == collegeid);

  return (
    <>
      <Banner />
      {collegetodisplay ? (
        <>
          <h1>{collegetodisplay.title}</h1>
          <h6>{collegetodisplay.category}</h6>
          <p>{collegetodisplay.content}</p>
        </>
      ) : (
        <p>College not found</p>
      )}
    </>
  );
};

export default Dedicatedcollege;
