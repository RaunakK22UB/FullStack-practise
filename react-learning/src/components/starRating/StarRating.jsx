import React from 'react'
import {useState} from 'react'
import { FaStar } from 'react-icons/fa';

function Star() {
  const [rating , setRating] = useState(0);
  const [hover , setHover] = useState(0);
  const noOfStars = 5;
  function handleClick(index){
      setRating(index)
  }
  function handleMouseHover(index){
        setHover(index)
  }
  function handleMouseLeave(){
      setHover(rating)
  }
  return (
    <div className={
        rating >= 4 ? "bg-green-300" : rating < 3 ? "bg-red-300" : "bg-white"
    } >

      
        <div className='flex flex-row items-center justify-center p-50'>

        {[...Array(noOfStars)].map((_,index)=>{
           index+=1
             return (
                 <FaStar
                    key={index}
                     className={
                       index <= (hover || rating ) ? "text-yellow-400 " : "text-gray-400 "
                    }
                    onClick = {()=>handleClick(index)}
                    onMouseMove = {()=>handleMouseHover(index)}
                    onMouseLeave ={()=>handleMouseLeave()}
                    size={50}
                   
                 />
             )
        })}

      </div>
      
      
    </div>
  )
}

export default Star;