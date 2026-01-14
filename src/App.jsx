import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Cources from './Pages/Cources'
import Contact from './Pages/Contact'
import AllCources from './Pages/AllCources'
import Detail from './Pages/Detail'
import NotFound from './Pages/NotFound'
import Dashboard from './Pages/Dashboard'
import Profile from './Pages/Profile'
import Settings from './Pages/Settings'
import Footer from './components/Footer'

const App = () => {
  return (
    <div className='h-screen w-screen bg-black text-white '>
   <Navbar/>
 
<Routes>
  <Route path='/' element={<Home/>}/>
  <Route path='/about' element={<About/>}/>
  <Route path='/contact' element={<Contact/>}/>
   <Route path='/cources' element={<Cources/>}/>
    <Route path='/cources/:id' element={<AllCources/>}/>
    <Route path='/cources/:id/detail' element={<Detail/>}/>
    <Route path='/dashboard' element={<Dashboard/>}>
    
    <Route path='profile' element={<Profile/>}/>
        <Route path='setting' element={<Settings/>}/>
    </Route>
    <Route path='*' element={<NotFound/>}/>

</Routes>
  <Footer/>

    </div>
  )
}

export default App