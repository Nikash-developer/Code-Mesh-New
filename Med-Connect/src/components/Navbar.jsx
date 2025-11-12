import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Navbar(){
  const loc = useLocation()
  return (
    <nav className="bg-white shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">M</div>
            <span className="text-2xl font-bold text-green-600">MedConnect</span>
          </Link>
          <div>
            {loc.pathname !== '/login' && <Link to="/login" className="px-4 py-2 bg-green-500 text-white rounded-full">Pharmacy Login</Link>}
          </div>
        </div>
      </div>
    </nav>
  )
}
