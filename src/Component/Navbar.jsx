import React from "react";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { NavLink } from "react-router";
import { motion } from "framer-motion";
import { fadeIn } from "../ultils/motion";
// import { Button } from 'bootstrap';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [active, setActive] = useState("/home");

  const Navlinks = [
    { href: "#home", name: "Home" },
    { href: "#about", name: "About Us" },
    { href: "#services", name: "Our Services" },
    { href: "#testimonials", name: "Testiominals" },
  ];

  return (
    <>
      <motion.nav
        variants={fadeIn("down", 0.2)}
        initial='hidden'
        whileInView='show'
        viewport={{ once: true }}
        className='fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-sm z-50 border-b border-gray-100 shadow-sm'
      >
        <div className='w-full container mx-auto flex item-center justify-between px-4 py-5 sm:px-6 lg:px-8 md:h-20 h-16'>
          {/* Logo */}
          <div className='flex items-center gap-1 cursor-pointer'>
            <div className='w-4 h-4 bg-blue-600 rounded-full opacity-75 hover:opacity-100 transition-opacity'></div>
            <div className='w-4 h-4 bg-red-500 -ml-2 rounded-full opacity-100 hover:opacity-100 transition-opacity'></div>
            {/* <img src="" alt="" /> */}
          </div>

          {/* mobile toggle button */}
          <button
            className='md:hidden p-3'
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <HiX className='size-6' />
            ) : (
              <HiMenu className='size-6' />
            )}
          </button>
          {/* Nav Items */}
          <div className='navItems hidden md:flex items-center gap-10'>
            {Navlinks.map((links, index) => (
              <NavLink
                key={index}
                to={`${links.href}`}
                className={`text-sm font-medium relative 
                        after:absolute after:bottom-0 after:left-0 
                        after:h-0.5 after:w-0 hover:after:w-full after:bg-blue-600 after:transition-all 
                        ${
                          active === links.href
                            ? "text-blue-600"
                            : "text-gray-600 hover:text-gray-900"
                        }`}
                onClick={() => setActive(links.href)}
              >
                {links.name}
              </NavLink>
            ))}
          </div>
          {/* Get in Touch Button */}
          <button
            className='hidden md:block px-6 py-2.5 rounded-lg
         bg-blue-900 text-white hover:bg-blue-700 text-sm font-medium
         transition-all '
          >
            <a href='#Newsletter'>Get In Touch</a>
          </button>
        </div>

        {/* mobile Toggle menu */}

        {isMenuOpen && (
          <div className='md:hidden bg-white border-t border-gray-100 py-4'>
            <div className='container mx-auto px-4 space-y-3'>
              {Navlinks.map((links, index) => (
                <NavLink
                  key={index}
                  to={links.href}
                  className={`block text-sm font-medium py-2
                      ${
                        active === links.href
                          ? "bg-blue-600 text-white rounded-md px-5"
                          : "text-gray-600 hover:text-gray-900"
                      }`}
                  onClick={() => {
                    setActive(links.href);
                    setIsMenuOpen(false);
                  }}
                >
                  {links.name}
                </NavLink>
              ))}

              <button
                className='w-full px-6 py-2.5 rounded-lg
                      bg-blue-950 text-white hover:bg-blue-700 text-sm font-medium
                      transition-all '
              >
                <a href='#Newsletter'>Get In Touch</a>
              </button>
            </div>
          </div>
        )}
      </motion.nav>
    </>
  );
};

export default Navbar;
