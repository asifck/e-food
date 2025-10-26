import React from 'react'
import Image from 'next/image'
import logo from '../../../public/mooments-logo.png'

function Footer() {
return (
    <footer style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', background: '#000' }}>
        <Image src={logo} alt="Logo" width={250} height={50} />
        <nav style={{ display: 'flex', gap: '16px' }}>
            <a href="#" style={{ textDecoration: 'none', color: '#333' }}>Home</a>
            <a href="#" style={{ textDecoration: 'none', color: '#333' }}>About</a>
            <a href="#" style={{ textDecoration: 'none', color: '#333' }}>Contact</a>
            <a href="#" style={{ textDecoration: 'none', color: '#333' }}>Services</a>
            <a href="#" style={{ textDecoration: 'none', color: '#333' }}>Blog</a>
            <a href="#" style={{ textDecoration: 'none', color: '#333' }}>FAQ</a>
        </nav>
    </footer>
)
}

export default Footer