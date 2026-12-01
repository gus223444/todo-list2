import React from 'react'
import './Header.css'
const Header = () => {
    return (
        <header className='Header'>
            <h3>🛒장보기 목록</h3>
            <h1>{new Date().toDateString()}</h1>
        </header>
    )
}

export default Header