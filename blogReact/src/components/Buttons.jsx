import React from 'react'

function Buttons(props) {
  return (
    <>
    <button className='bg-zinc-900 text-gray-100 py-2 px-6 text-lg font-bold rounded cursor-pointer hover:bg-gray-500 '>{props.text}</button>
    </>
  )
}

export default Buttons