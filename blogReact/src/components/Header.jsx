import React from 'react'
import Buttons from './Buttons'

function Header() {
  return (
  
    <div className='  p-6 flex items-center justify-between gap-6 bg-zinc-100'>

        <p className='font-black text-4xl'>Holocaust</p>
        
      <div className='flex items-center gap-6'>
    
    <div className='flex gap-6 text-lg font-bold'>
        <a href="">Home</a>
        <a href="">Archive</a>
        <a href="">Members</a>
    </div>

    <Buttons text='Login'/>
    
</div>

        



    </div>
  
  )
}

export default Header