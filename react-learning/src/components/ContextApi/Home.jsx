import React, { useContext } from 'react'
import { MainContext } from '.'

function Home() {
    const {name , age} = useContext(MainContext)
  return (
    <>
    <div>Learning the UseCOntext-Api</div>
    <h1>Hey {name} Welcome to the Learning channel !! And your age is {age}</h1>
    </>
  )
}

export default Home