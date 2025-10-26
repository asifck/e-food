// pages/admin/layout.js

import React from 'react';

const AdminLayout = ({ children }) => {
return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f7f7f7' }}>
        <nav style={{ width: '220px', background: '#222', color: '#fff', padding: '30px 0' }}>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                <li style={{ padding: '15px 30px' }}><a href="/admin/food" style={{ color: '#fff', textDecoration: 'none' }}>Giftcard</a></li>
                <li style={{ padding: '15px 30px' }}><a href="/admin/sales" style={{ color: '#fff', textDecoration: 'none' }}>Sales</a></li>
                <li style={{ padding: '15px 30px' }}><a href="/admin/report" style={{ color: '#fff', textDecoration: 'none' }}>Report</a></li>
                <li style={{ padding: '15px 30px' }}><a href="/admin/reseller" style={{ color: '#fff', textDecoration: 'none' }}>Reseller</a></li>
            </ul>
        </nav>
        <div style={{ flex: 1, padding: '40px' }}>
            <header>
                <h2 className='text-pink-800'>Admin Panel</h2>
                <hr />
            </header>
            <main>
                {/* Default landing admin page content */}
                <div style={{ background: '#fff', padding: '24px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                    <h3 className='text-black'>Welcome, Admin!</h3>
                    {/* <p>Date: {new Date().toLocaleDateString()}</p> */}
                    <p className='text-black'>User Name: admin</p>
                    {/* Add more data here as needed */}
                    {children}
                </div>
            </main>
        </div>
    </div>
);
};

export default AdminLayout;
