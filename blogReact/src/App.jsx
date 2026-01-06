import React from 'react'
import Header from './components/Header'
import Cards from './components/Cards'
import PasswordGen from './components/PasswordGen'

 function App() {
  return (
    <>
    <div>
    <Header/>
    <div className='flex items-center justify-center flex-wrap mt-10'>
    <Cards title='Jail' desc='This is a description of Card 1. It gives the user a brief overview of the content.'/>
    </div>

     <div className='flex items-center justify-center mt-30 mb-30'>
      <PasswordGen/>
    </div>
    </div>
   
    </>
  )
}

export default App