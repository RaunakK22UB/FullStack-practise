import React, { useEffect, useState } from 'react'
import {BsArrowLeftCircleFill , BsArrowRightCircleFill}   from 'react-icons/bs'

function Image({url ,page=1,limit=10}) {

    const [images , setImage] = useState([]);
    const [currentImage , setCurrentImage] = useState(0);

    const [errorMessage , setError] =useState(null);

    const [loading , setLoading] = useState(false);
    

async function fetchImage(getUrl){
    try{
      setLoading(true)
      const response = await fetch(`${getUrl}?page=${page}&limit=${limit}`)
      const data = await response.json();
    
      if(data){
        setImage(data)
       
      }
       setLoading(false)
             
    }catch(e){
        setError(e.message)
        setLoading(false)
    }

}
useEffect(()=>{
  if(url !=""){
      fetchImage(url)
  }
},[url])


if(loading){
    return  <div><p>Please wait we are Fetching the data </p></div>
}
if(errorMessage != null){
    return  <div><p>Error occured ! {errorMessage} </p></div>
}


function handlePrevious(){
  setCurrentImage( currentImage === 0 ? images.length - 1 : currentImage - 1)
}

function handleForword(){
  setCurrentImage( currentImage === images.length - 1 ? 0 : currentImage + 1)
}

  return (
    <div className='relative w-[400px] h-[300px] mx-auto flex items-center justify-center overflow-hidden '>
        <BsArrowLeftCircleFill
          className='cursor-pointer relative left-2 z-1'
          onClick={()=>handlePrevious()}
        />

        {
            images.map((image,index)=>(
                <img
                  key={index}
                  src={image.download_url}
                  className={`
                        pt-7
                        h-[300px]
                        w-[400px]
                        object-cover
                        absolute
                        
                      ${currentImage === index ?"opacity-100 scale-100" : "opacity-0 scale-0"}

                  `}
                 />
            ))
        }

        <BsArrowRightCircleFill
         className='cursor-pointer relative right-2 z-50'
         onClick={()=>handleForword()}
        />
    </div>
  )


}

export default Image