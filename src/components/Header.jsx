import React from 'react'
import './Header.css'
const Header = () => {
    return (
        <header className='Header'>
            <h2>🛒장보기 목록</h2>
            <h1>{new Date().toDateString()}</h1>
        </header>
    )
}

export default Header