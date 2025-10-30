import React from 'react'
import { NavLink } from 'react-router'
import About from './About'
import Projects from './Projects'

function Home() {
  return (
    <div className='text-white  mb-2 text-center container mx-auto py-4 px-6 md:px-10 lg:px-32  ' >
      
      <div className=' text-5xl sm:text-6xl md:text-[70px] inline-block max-w-3xl font-semibold '> 
        <p className='pt-50 text-white'>Explore homes that fit your dreams</p></div>
       <div className='space-x-8 mt-16 flex justify-center flex-wrap gap-4' >
         <NavLink to={"/projects"} className="font-bold text-white border border-white rounded-full px-6 py-3 hover:bg-white hover:text-blue-500">Projects</NavLink>
        <NavLink to={"/"} className="font-bold text-white border border-white bg-blue-500 hover:bg-blue-700 rounded-full px-6 py-3" >Contact Us</NavLink></div>
 <About />
 <Projects/>
  
  {/* fotter section  */}
  <div className='bg-gray-900'>
    <div className=''>hello</div>
  </div>
    </div>
   
  )
}

export default Home
