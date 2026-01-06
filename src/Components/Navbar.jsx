import React from 'react'
import { Link } from 'react-router-dom'


const Navbar = () => {
  return (
      <div>
      <nav className="flex gap-4 p-4 bg-gray-200">
        {/* <Link to="/">Landing</Link> 
         <Link to="/homepage">HomePage</Link>
         <Link to="/create">Create</Link> */}
         <Link to="/employeedashboard">EmployeeDashboard</Link>
          {/* <Link to="/homepage">HomePage</Link> */}
      </nav>
      </div>
  )
}

export default Navbar;
