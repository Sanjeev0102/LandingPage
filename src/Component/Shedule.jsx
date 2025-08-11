import React from "react";
import stats from "../assets/stats.webp";
import { NavLink } from "react-bootstrap";
import { FaLongArrowAltRight } from "react-icons/fa";

const Shedule =
  () => {
    return (
      <>
        <section className='max-w-7xl mx-auto px-4 py-2 md:py-24'>
          <div className='flex flex-col md:flex-row items-center justify-between gap-12 md:gap-24'>
            {/* Left section */}
            <div className='md:w-1/2 w-full'>
              <img
                src={
                  stats
                }
                alt='schedule Image'
                className='w-full h-auto'
              />
            </div>
            {/* Right Section */}
            <div className='md:w-1/2 w-full'>
              <p className='text-orange-500 font-semibold'>
                SCHEDULE
              </p>
              <h2 className='text-3xl md:text-4xl font-bold text-neutral-900 mt-4 mb-6'>
                Streamline
                Your
                Business
                <br />
                With
                Smart
                Scheduling
                Solutions
              </h2>
              <p className='text-gray-600 mb-6'>
                Lorem
                Ipsum
                is
                simply
                dummy
                text
                of
                the
                printing
                and
                typesetting
                industry.
                Lorem
                Ipsum
                has
                been
                the
                industry's
                standard
                dummy
                text
                ever
                since
                the
                1500s,when
                an
                unknown
                printer
                took
                a
                galley
                of
                type
                and
                scrambled
                it
                to
                make
                a
                type
                specimen
                book.
              </p>

              <NavLink
                to='#'
                className='flex items-center text-blue-500 font-semibold gap-2 hover:gap-4 hover:text-blue-800 transition-all'
              >
                Explore
                Scheduling
                Features
                <FaLongArrowAltRight className='mt-1 size-5' />
              </NavLink>
            </div>
          </div>
        </section>
      </>
    );
  };

export default Shedule;
