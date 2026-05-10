import React from 'react'
import { Link } from "react-router-dom";
const Header = () => {
  return (
    <div className="relative">
      <div className="flex items-center p-5 bg-zinc-300 text-zinc-800 relative">

        {/* Logo */}
        <div className="flex items-center gap-4">
          <img  
            src='https://careersbridges.com/wp-content/uploads/2025/10/cropped-CB-logo.png'
            className="h-23 w-23"
            alt="logo"
          />

        
          <h1 className="font-semibold text-4xl font-mono mt-8">
            Career Bridge
          </h1>
        </div>

        
       <ul className="absolute left-1/2 -translate-x-1/2 flex gap-12 text-2xl font-medium">

  <li>
    <Link to="/" className="relative group">
      Home
      <span className="absolute left-1/2 -bottom-2 h-1 w-0 bg-blue-500 transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
    </Link>
  </li>

  <li>
    <Link to="/about" className="relative group">
      About
      <span className="absolute left-1/2 -bottom-2 h-1 w-0 bg-blue-500 transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
    </Link>
  </li>

</ul>

      </div>

      <hr className="w-full h-1 bg-zinc-500 border-none" />
    </div>
  )
}

export default Header
