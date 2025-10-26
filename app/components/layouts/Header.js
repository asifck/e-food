import React from 'react'
import Image from 'next/image'
import logo from '../../../public/mooments-logo.png'

function Header() {
  return (
    <div>
        <nav className="bg-transparent border-b border-gray-200 px-4 py-3 flex items-center justify-between">
            <div className="text-xl font-bold text-pink-600"><Image src={logo} alt="Logo" width={250} height={50} /></div>
            <button className="md:hidden text-gray-700 focus:outline-none" aria-label="Open Menu">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
            </button>
            <div className="hidden md:flex space-x-6">
                <a href="/" className="text-pink-600 hover:text-blue-600">Home</a>
                <a href="#" className="text-pink-600 hover:text-blue-600">About</a>
                <a href="foodlist" className="text-pink-600 hover:text-blue-600">Browse food</a>
            </div>
        </nav>
    </div>
  )
}

export default Header