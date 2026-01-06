import React, { useEffect, useState } from 'react'

function LoadMore() {
    const [count , setCount] = useState(0);
    const[products , setProducts]=useState([]);
    const [loading , setLoading] = useState(false);
    const [erorMessage , setError] = useState(null);
    const [disableButton , setDisableButton] = useState(false)

    async function fetchData(){
        try{
            setLoading(true)
            const response = await fetch(`https://dummyjson.com/products?limit=10&skip=${
                count == 0 ? 0 : count * 20
            }`)
            const data = await response.json();
            console.log(data)

            if(data){
                setLoading(false)
                setProducts((PrevData)=>[...PrevData,...data.products])

            }


        }catch(e){
            setLoading(false)
            setError(e.message)
        }
    }
useEffect(()=>{
    fetchData();
   
},[count])

useEffect(()=>{
    if(products && products.length >= 100 ) setDisableButton(true)
   
},[products])


if (loading){
        return <div className='text-yellow-500 text-center'>Please wait we are fetching your data!!</div>
    }
if (erorMessage != null){
        return <div className='text-red-500 text-center'>Some error occured!!{erorMessage} </div>
    }

  return (
    <>
    <div className='flex flex-wrap justify-center items-center justify-around gap-4'>
        { products.map((product,index)=>(
             <div key={index} className='border border-gray-900 pl-8 pr-8 object-cover ' >
                <img
                 src={product.thumbnail}
                />
                <p>{product.title}</p>
             </div>
        ))}
    </div>
    <div className='flex justify-center items-center'>
        <button disabled={disableButton} onClick={()=>setCount(count + 1)} className='cursor-pointer bg-gray-900 text-white pt-3 pb-3 pr-6 pl-6 mt-10 mb-10 rounded'>Load-More</button>
    </div>
    {
        disableButton ? <p className='text-red-500'>You reached the limit</p> :null
    }
    </>

  )
}

export default LoadMore