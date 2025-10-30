import React from 'react';

function About() {
  return (
    <div className=' mt-20 flex flex-col items-center relative min-h-screen justify-center container mx-auto p-14 md:px-15 lg:px-20 w-full'>
      <h1 className='text-3xl sm:text-4xl font-bold mb-2 text-white'>
        About <span className='underline font-light'>Our Brand</span>
      </h1>
      <p className='text-gray-400 text-sm sm:text-xl max-w-100 text-center mb-8 font-bold'>
        Passionate About Properties, Dedicated to your Vision
      </p>
      <div className='flex flex-col  items-center md:flex-row gap-15 md:gap-30 '>
        <img src="/image7.jpg" alt="" className=' rounded-2xl w-full sm:w-1/2 lg:w-[400px] md:3/5 max-w-lg '/>
      <div className='flex flex-col items-center  md:items-start'>
         <div className='grid grid-cols-2 gap-6 md:gap-10'>
          <div className=''>
            <p className='text-4xl font-medium text-gray-100'>10+</p>
            <p className='text-gray-100 font-bold text-lg'>Years of Excellence</p>
          </div>
           <div className=''>
            <p className='text-4xl font-medium text-gray-100'>12+</p>
            <p className='text-gray-100 font-bold text-lg'>Projects Completed</p>
          </div>
           <div className=''>
            <p className='text-4xl font-medium text-gray-100'>20+</p>
            <p className='text-gray-100 font-bold text-lg'>Projects Delivered</p>
          </div>
           <div className=''>
            <p className='text-4xl font-medium text-gray-100'>25+</p>
            <p className='text-gray-100 font-bold text-lg'>Ongoing Projects</p>
          </div>
        </div>
        <p className='text-gray-100 sm:text-lg mt-8 font-semibold'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatum blanditiis, similique perspiciatis cumque reiciendis quis. Fugiat doloremque tempora quia atque voluptatum recusandae ut, eos voluptatem, libero aspernatur reprehenderit in quidem.</p>
        <button className=' bg-blue-700 mt-5 md:w-[110px] px-3 py-2 font-semibold rounded-2xl border text-white  hover:text-gray-200 cursor-pointer hover:bg-blue-800 border-black shadow-2xl'>Learn More</button>

      </div>
      
      </div> 

      {/* Flex container to align image on the left and text on the right */}
      <div className=" flex flex-col sm:flex-row items-center justify-between w-full mt-35 sm:mt-27 md:mt-24 lg:space-x-30 md:space-x-17 sm:space-x-20 text-white ">

        {/* Image on the left - making it responsive */}
        <img 
          src="/image4.jpg" 
          alt="About Us" 
          className="h-50 w-50 sm:h-[200px] md:h-[230px] lg:h-[270px] lg:w-[270px] sm:w-[200px] md:w-[230px] object-cover float-left rounded-2xl shadow-lg "
        />

        {/* Text on the right */}
        <div className="w-full sm:w-[200px] md:w-[400px] lg:w-[450px] lg:h-[300px]">
          <p className="mt-10 text-2xl font-bold">
            Our mission is simple: to make the real estate process seamless and stress-free
          </p>
        </div>
      </div>
        <div className="flex flex-col sm:flex-row items-center justify-between w-full mt-15 lg:space-x-30 md:space-x-17 sm:space-x-20 text-white ">

        {/* Image on the left - making it responsive */}
        <img 
          src="/image6.jpg" 
          alt="About Us" 
          className="h-50 w-50 float-right lg:w-[250px] sm:h-[200px] md:h-[270px] lg:h-[250px]  sm:w-[250px] md:w-[270px] object-cover rounded-2xl shadow-lg "
        />

        {/* Text on the right */}
        <div className="w-full  sm:w-[400px] md:w-[450px] lg:w-[500px] ">
          <p className="mt-10 text-2xl font-bold">
           
          We are committed to helping you find your dream home.</p>
          <p className="mt-2 text-2xl font-bold"> Our goal is to make real estate simple, transparent, and accessible for everyone.
        
          </p>
        </div>
      </div>

      {/* Optional: Add more content below */}
      
    </div>
  );
}

export default About;
