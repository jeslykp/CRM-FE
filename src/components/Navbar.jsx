import React from 'react'
import { NavLink } from 'react-router-dom'
import { Link } from 'react-router-dom'

export default function NavBar() {
  const base = 'px-3 py-2 rounded hover:text-blue-500 border  border-black bg-white'
  return (
    <nav className="bg-blue-400 shadow h-[60px]">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          <Link to="/">
            <div className="font-bold text-lg bg-red-500 text-white rounded-md p-2 hover:bg-red-600 transition">
              MyApp
            </div>
          </Link>          <div className="flex items-center  gap-4">
            <div className="flex items-center  gap-2">
              <NavLink to="/" end className={({ isActive }) => isActive ? base + ' active-link' : base}>Home</NavLink>
              <NavLink to="/about" className={({ isActive }) => isActive ? base + ' active-link' : base}>About</NavLink>
              <NavLink to="/users" className={({ isActive }) => isActive ? base + ' active-link' : base}>Users</NavLink>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
