import React from "react";
import { FaFacebookF, FaLinkedin, FaTwitter } from "react-icons/fa";
import { NavLink } from "react-router";

// footer section
const footerLinks = {
  company: [
    { name: "About", href: "#" },
    { name: "Terms of Use", href: "#" },
    { name: "Privacy Policy", href: "#" },
    { name: "How it Works", href: "#" },
    { name: "Contact Us", href: "#" },
  ],
  getHelp: [
    { name: "Support Carrer", href: "#" },
    { name: "24h Service", href: "#" },
    { name: "Quick Chat", href: "#" },
  ],
  support: [
    { name: "FAQ", href: "#" },
    { name: "Policy", href: "#" },
    { name: "Business", href: "#" },
  ],
  contact: [
    { name: "WhatsApp", href: "#" },
    { name: "Support 24", href: "#" },
  ],
};

const Footer = () => {
  return (
    <footer className='bg-gray-50'>
      <div className='container mx-auto px-4 sm:px-6 lg:px-8 py-16 pb-8'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12'>
          <div className='lg:col-span-4'>
            {/* brand Column */}
            <div className='flex gap-1 items-center'>
              <div className='flex items-center gap-1 cursor-pointer'>
                <div className='w-4 h-4 bg-blue-600 rounded-full opacity-75 hover:opacity-100 transition-opacity'></div>
                <div className='w-4 h-4 bg-red-500 -ml-2 rounded-full opacity-100 hover:opacity-100 transition-opacity'></div>
                {/* <img src="" alt="" /> */}
              </div>
              <span className='text-xl font-medium ml-1'>
                The Next Design
              </span>
            </div>
            <p className='text-gray-600 mb-6 mt-6'>
              Lorem Ipsum is simply dummy text of the printing and
              typesetting industry.
            </p>
            <div className='flex gap-4'>
              <NavLink
                to='#'
                className='w-10 h-10 bg-gray-200 rounded-full flex 
            items-center justify-center text-blue-600 hover:bg-blue-600 transition-all duration-200 hover:text-white'
              >
                <FaFacebookF className='size-5' />
              </NavLink>
              <NavLink
                to='#'
                className='w-10 h-10 bg-gray-200 rounded-full flex 
            items-center justify-center text-blue-600 hover:bg-blue-600 transition-all duration-200 hover:text-white'
              >
                <FaTwitter className='size-5' />
              </NavLink>
              <NavLink
                to='#'
                className='w-10 h-10 bg-gray-200 rounded-full flex 
            items-center justify-center text-blue-600 hover:bg-blue-600 transition-all duration-200 hover:text-white'
              >
                <FaLinkedin className='size-5' />
              </NavLink>
            </div>
          </div>
          {/* Footer Nav items */}
          <div className='lg:col-span-8'>
            <div className='grid grid-cols-2 md:grid-cols-4 gap-8'>
              {Object.entries(footerLinks).map(
                ([category, link], index) => (
                  <div key={index}>
                    <h3 className='text-lg font-medium mb-4 uppercase'>
                      {category}
                    </h3>
                    <ul className='space-y-3'>
                      {link.map((item, index) => (
                        <li key={index}>
                          <NavLink
                            to='#'
                            className='text-gray-600 hover:text-gray-900'
                          >
                            {item.name}
                          </NavLink>
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
        <div className='border-t border-gray-300 mt-8 pt-5'>
          <div>
            <p>Copyright @ Test {new Date().getFullYear()}</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
