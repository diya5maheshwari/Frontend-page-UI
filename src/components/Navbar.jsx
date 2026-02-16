import React from 'react'
import logo from '../assets/logo.png';
import '../app.css'

function Navbar() {
  return (
    <div>
        <nav className='navbar'>
            <div className='navbar-left'>
                <img className='logo' src={logo} alt="company logo image" />
                <h2>Gluckscare Pharmaceuticals</h2>
            </div>
              <div className='navbar-right'>
                <div className='profile'>
                    <img src="https://cdn.vectorstock.com/i/1000v/00/74/young-man-profile-vector-14770074.jpg"
                     alt="profile" 
                     className='profile-img' />
                    <span>John Doe</span>

                </div>
              </div>
               
        </nav>
    </div>
  )
}

export default Navbar