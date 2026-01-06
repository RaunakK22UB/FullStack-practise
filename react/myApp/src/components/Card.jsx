import React from 'react'
import '../styles/Card.css'

import reactLogo from '../assets/react.svg'
import Button from './Button'
function Card() {
  return (
    <>
      <div className="MainCard">
        <div className="card">
          <h4>Title</h4>
          <img src={reactLogo} alt="react logo" />
          <p>Product discription</p>
        </div>
        <span class="inline-block top">A</span>
        <span class="inline-block middle">B</span>
        <span class="inline-block bottom">C</span>

        <Button />
      </div>
    </>
  )
}

export default Card;