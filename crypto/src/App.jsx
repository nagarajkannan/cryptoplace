import React from 'react'
import Navbar from './components/Navbar/Navbar'
import 'bootstrap/dist/css/bootstrap.min.css';
import {Route,Routes} from 'react-router-dom'
import Home from './pages/Home/Home';
import Coin from './pages/Home/Coin/Coin';
import Footer from './components/Footer/Footer';
import Login from './loginandregister/Login';
import bg from './assets/images/bimage.png'
import Register from './loginandregister/Register';
import Features from './pages/features/Features';
import Pricing from './pages/pricing/Pricing';
import Blog from './pages/blog/Blog';
import Frontelement from './components/frontportion/Frontelement';



const App = () => {
  
  return (
    <div className='app'
     style={{
         minHeight: '100vh',
        backgroundImage: `url(${bg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        color: 'white',
      
      }}
    >
      <Navbar/>
      <Routes>
        <Route path='/' element={<Frontelement/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/home' element={<Home/>}/>
        <Route path='/coin/:coinId' element={<Coin/>}/>
        <Route path='/features' element={<Features/>}/>
        <Route path='/pricing' element={<Pricing/>}/>
        <Route path='/blog' element={<Blog/>}/>
      
      </Routes>
      <Footer/>
    </div>
  )
}

export default App
