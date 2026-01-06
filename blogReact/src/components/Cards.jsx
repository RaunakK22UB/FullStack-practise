import React from 'react'
import Buttons from './Buttons'

function Cards(props) {
  console.log(props.title)
  console.log(props.desc)
  return (
    <div className='p-6 '>
      <div className='w-72 rounded-2xl bg-red-100 overflow-hidden cursor-pointer'>
      <div className='h-52 w-full'>
            <img 
                className='h-full w-full object-cover' 
                src="https://images.unsplash.com/photo-1600267188229-1dd3dd776737?q=80&w=1169&auto=format&fit=crop" 
                alt="Holocaust Memorial"
            />
          </div>
        
        <h5 className=' text-center text-2xl font-bold'>{props.title}</h5>
        <p className=' text-center'>{props.desc}</p>
        <div className='text-center mt-5 mb-2'>
          <Buttons text='Read More'/>
        </div>
        
      </div>

    </div>
  )
}

export default Cards