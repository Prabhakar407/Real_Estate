import React from 'react'
import { FaRegArrowAltCircleLeft } from "react-icons/fa";
import { FaRegArrowAltCircleRight } from "react-icons/fa";
import { projectData } from './assets';  // Use './assets' because both files are in the same folder
import { useState } from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
function Projects() {


  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1
  };
  return (
    <div className='container py-4 pt-20 px-6 md:px-20  lg:px-32 my-20 w-full overflow-hidden '>
      <h1 className='text-5xl sm:text-4xl font-bold text-white text-center'>Projects  
        <span className='underline font-light'>Completed</span></h1>
      <p className='text-center text-gray-100 mb-8 max-w-80 mx-auto'> Crafting Spaces, Building Legacies-Explore Our Portfolio</p>
    
    
    
    {/* div section */}
     
       
        <div className='w-3/4 m-auto'>
          <div className=' mt-10'>
             <Slider {...settings}>
            {projectData.map((project, index) => (<div key={index} className='flex relative  items-center justify-center '>
              <img src={project.image} alt={project.title} className='h-[350px] w-[360px] object-cover border border-black rounded-3xl' />
              <div className='absolute inset-0 flex pt-50 items-center justify-center'>
                <div className='text-center bg-white rounded-lg font-semibolde px-4 py-1  text-gray-800'>
<h2 className='text-2xl text-gray-800 font-bold'> {project.title}</h2>
<p className='text-xl text-gray-800'>{project.prices} <span> </span></p>
                </div>
              </div>  </div>
            ))}
            </Slider>
          </div>
        </div>
       
      </div>
   
  )
}

export default Projects
