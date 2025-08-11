import React from "react";
import { FaStar } from "react-icons/fa6";
import { GiAlarmClock } from "react-icons/gi";
import { FaLongArrowAltRight } from "react-icons/fa";
import heroImage from "../assets/heroImage.png";
import { motion } from "framer-motion";
import { fadeIn, textVariant } from "../ultils/motion";

export default function Hero() {
  return (
    <section
      className='container mx-auto flex flex-col
    md:flex-row justify-between items-center pt-44 pb-6 px-4 sm:px-6 lg:px-8'
      id='home'
    >
      <div className='w-full md:w-1/2 space-y-8'>
        <div
          className='absolute -top-28 -left-28 w-full h-full bg-gradient-to-tr
       from-indigo-800/10 to-pink-500/30 rounded-full blur-[80px] -z-10'
        ></div>
        <motion.div
          variants={fadeIn("right", 0.2)}
          initial='hidden'
          whileInView='show'
        >
          <div
            className='flex items-center gap-2 bg-gray-100 w-fit px-4 py-2 
      rounded-full hover:bg-gray-200 transition-color cursor-pointer group'
          >
            <span className='text-blue-700 text-lg group-hover:scale-110 transition-transform text-md group-hover:text-amber-300'>
              {" "}
              <FaStar />
            </span>
            <span className='text-md font-medium text-lg'>
              Jump start your Growth
            </span>
          </div>
        </motion.div>

        <motion.h1
          variants={textVariant(0.3)}
          initial='hidden'
          whileInView='show'
          className='text-4xl md:text-5xl lg:text-6xl font-bold leading-tight'
        >
          We boost the growth for{" "}
          <span className='text-blue-600 relative inline-block'>
            Startup to Fortune 500
            <span className='absolute bottom-0 left-0 w-full h-0.5'></span>
          </span>
          Companies
          <span className='inline-block ml-2 animate-pulse text-pink-300'>
            {" "}
            <GiAlarmClock />{" "}
          </span>
        </motion.h1>
        <motion.p
          variants={fadeIn("up", 0.4)}
          initial='hidden'
          whileInView='show'
          className='text-gray-600 text-lg md:text-xl max-w-xl'
        >
          Get the most accurate leads, sales, people training and
          conversion,tools and more -all within the same one billing.
        </motion.p>
        <div className='flex gap-3 max-w-md'>
          <input
            type='email'
            placeholder='Email Address'
            className='flex-1 px-6 py-4 border border-gray-200 rounded-xl focus:outline-none
            focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all '
          />

          <button
            type='button'
            className='bg-blue-600 text-white rounded-xl px-8 py-4
            hover:bg-blue-700 cursor-pointer transition-all hover:shadow-lg hover:shadow-blue-300'
          >
            <FaLongArrowAltRight />
          </button>
        </div>
      </div>

      {/* Right side column */}
      <motion.div
        variants={fadeIn("left", 0.5)}
        initial='hidden'
        whileInView='show'
        className='w-full md:w-1/2 mt-16 md:mt-0 md:pl-12'
      >
        <div>
          <img
            src={heroImage}
            alt='Hero Image'
            className='rounded-lg relative z-10 hover:scale(1.02 transition-transform duration-300'
          />
        </div>
      </motion.div>
    </section>
  );
}
