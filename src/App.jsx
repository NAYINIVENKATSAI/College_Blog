import React from 'react'
import Login from './Pages/Login/Login'
import Registration from './Pages/Registration/Registration'
import Home from './Pages/Home/Home'
import Navbar from './components/Navbar/Navbar'
import Footer from './Pages/Footer/Footer'
import Category from './Pages/Category/Category'
import { Routes,Route } from 'react-router-dom'
import Dedicatedcollege from './Pages/Dedicatedcollege/Dedicatedcollege'

const App = () => {
  return (
    <>
       <Navbar/> 

       
       


       <Routes>
<Route path='/' element={<Home/>}/>
<Route path='/Login' element={  <Login/>}/>
<Route  path='/Registration' element={<Registration/>}/>
<Route id='#about' path='/colleges/:category' element={<Category/>}/>
<Route path='/college/:id' element={<Dedicatedcollege/>}/> 


        </Routes> 
          <Footer/> 
        
      

       </>
  )
}

export default App
