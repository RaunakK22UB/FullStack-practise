import React from 'react'

function Header() {
    return (
        <header style={{

            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap:'10px'

        }}>
            <p >Logo</p>
            <div style={{ display:'flex', gap:'20px'}}>
                <a href="">Home</a>

                <a href="">community</a>
                <a href="">Help</a>
            </div>

            <div style={{ display:'flex', gap:'20px'}}>
            <button>Login</button>
            <button>Logout</button>
            </div>
        </header>
    )
}

export default Header