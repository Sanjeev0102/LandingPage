import React from "react";
import { HiArrowRight } from "react-icons/hi";

const Newsletter = () => {
  return (
    <>
      <section
        className='container mx-auto px-4 sm:px-6 lg:px-8 py-16'
        id='Newsletter'
      >
        <div className='bg-blue-600 rounded-2xl overflow-hidden'>
          <div className='relative md:px-16 py-16 px-6 md:py-24'>
            {/* gradient bg */}
            <div
              className='absolute top-0 right-0 w-1/2 h-full
             bg-blue-700 clip-path-slant hedden md:block'
            ></div>
          </div>
          {/* left content */}
          <div className='text-white max-w-lg text-center md:text-left'>
            <h2 className='text-2xl sm:text-3xl lg:text-4xl font-medium mb-4'>
              Subscribe Newsletter
            </h2>
            <p className='text-blue-100 text-sm sm:text-base'>
              Lorem Ipsum is simply dummy text of the printing and
              typesetting industry. Lorem Ipsum has been the industry's
              standard
            </p>
          </div>
          <div className='flex flex-col sm:flex-row gap-0'>
            <input
              type='email'
              placeholder='Enter your email address'
              className='w-full bg-white sm:w-auto md:w-80 px-4 sm:px-6 py-3 sm:py-4 rounded-xl sm:rounded-l-xl sm:rounded-r-none focus:outline-none'
            />
            <button
              className='w-full sm:w-auto cursor-pointer bg-green-500 
            text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-l-none sm:rounded-r-lg flex'
            >
              <span>Discover</span>
              <HiArrowRight className='size-5 mt-1' />
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Newsletter;
