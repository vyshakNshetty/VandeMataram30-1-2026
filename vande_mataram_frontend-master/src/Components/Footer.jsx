import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-gray-300">
      <div className="max-w-7xl mx-auto py-12 px-6 sm:px-8 md:py-16">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-16 lg:gap-20">
          
          {/* Column 1: About Us */}
          <div>
            <h3 className="text-sm font-bold tracking-wider text-white uppercase">About Us</h3>
            <p className="mt-4 text-gray-400 leading-relaxed">
              Vande Mataram Gurukulam is a free residential learning space rooted in Indian culture, nurturing holistic development through value-based education, self-reliance, and spiritual growth.
            </p>
            <Link 
              to="/about" 
              className="mt-4 inline-block text-yellow-400 hover:text-yellow-300 transition-colors"
            >
              Read More
            </Link>
          </div>

          {/* Column 2: Social Media */}
          <div className="sm:ml-3 md:ml-10 lg:ml-14">
            <h3 className="text-sm font-bold tracking-wider text-white uppercase mb-4">Social Media</h3>

            {/* Gurukulam Socials */}
            <div className="mb-8">
              <p className="text-xs font-semibold tracking-wider text-gray-400 uppercase mb-3">Vande Mataram Gurukulam</p>
              <div className="flex flex-wrap gap-4">
                <a href="https://youtube.com/@vandemataramgurukulam2466?si=B4jrdqMi7PHVYDvQ" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-yellow-400 transition-colors">
                  <svg fill="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-6 h-6" viewBox="0 0 24 24">
                    <path d="M18 2h-12a4 4 0 00-4 4v12a4 4 0 004 4h12a4 4 0 004-4V6a4 4 0 00-4-4zm-7 13.5v-7l6 3.5-6 3.5z"></path>
                  </svg>
                </a>
                <a href="https://instagram.com/vandemataram_gurukulam?igshid=MzRlODBiNWFlZA==" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-yellow-400 transition-colors">
                  <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-6 h-6" viewBox="0 0 24 24">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1112.63 8a4 4 0 013.37 3.37zm1.5-4.87h.01"></path>
                  </svg>
                </a>
                <a href="https://www.facebook.com/profile.php?id=100089705583218&mibextid=ZbWKwL" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-yellow-400 transition-colors">
                  <svg fill="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-6 h-6" viewBox="0 0 24 24">
                    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path>
                  </svg>
                </a>
                <a href="https://www.linkedin.com/in/vande-mataram-gurukulam-527393262" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-yellow-400 transition-colors">
                  <svg fill="currentColor" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0" className="w-6 h-6" viewBox="0 0 24 24">
                    <path stroke="none" d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"></path>
                    <circle cx="4" cy="4" r="2" stroke="none"></circle>
                  </svg>
                </a>
                <a href="https://twitter.com/VM_Gurukulam?t=NygY-iVlrPkl1r06UKn77w&s=09" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-yellow-400 transition-colors">
                  <svg fill="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-6 h-6" viewBox="0 0 24 24">
                    <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c11 3 21 0 21-11.19v-1z"></path>
                  </svg>
                </a>
              </div>
            </div>

            {/* Adrishya Social Media */}
            <div>
              <p className="text-xs font-semibold tracking-wider text-gray-400 uppercase mb-3">Adrishya</p>
              <div className="flex flex-wrap gap-4">
                <a href="https://www.facebook.com/share/1CwjzNW9gM/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-yellow-400 transition-colors">
                  <svg fill="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-6 h-6" viewBox="0 0 24 24">
                    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"></path>
                  </svg>
                </a>
                <a href="https://www.instagram.com/adrishya_47?igsh=MmxlcDZsbGs3aDA5" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-yellow-400 transition-colors">
                  <svg fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="w-6 h-6" viewBox="0 0 24 24">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1112.63 8a4 4 0 013.37 3.37zm1.5-4.87h.01"></path>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Column 3: Contact */}
          <div className="sm:-ml-0">
            <h3 className="text-sm font-bold tracking-wider text-white uppercase">Get Connected</h3>
            <ul className="mt-4 space-y-4">
              <li className="flex items-start space-x-3">
                <svg className="h-5 w-5 text-yellow-400 flex-shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-sm leading-relaxed">
                  Vande Mataram Gurukulam,  Thimmapur-M-Tadakoda, Dharwad, Karnataka - 581105
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <svg className="h-5 w-5 text-yellow-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28l1.498 4.493-2.257 1.13A11.042 11.042 0 0013.515 14l1.13-2.257 4.493 1.498V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:+919916963664" className="hover:text-yellow-400 transition-colors">99169 63664  </a>
                <a href="tel:+918217474419 " className="hover:text-yellow-400 transition-colors">8217474419   </a>
                <a href="tel:+919036110872 " className="hover:text-yellow-400 transition-colors">9036110872   </a>


              </li>
              <li className="flex items-center space-x-3">
                <svg className="h-5 w-5 text-yellow-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7H3v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:vmgurukulam.acc@gmail.com" className="hover:text-yellow-400 transition-colors">vmgurukulam.acc@gmail.com</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright Sub-footer */}
        <div className="mt-10 border-t border-gray-700 pt-8 text-center">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} All rights reserved | Vande Mataram Gurukulam 
            <Link to="/terms-conditions" className="ml-2 hover:text-yellow-400 transition-colors">
              Terms and Conditions
            </Link>
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
