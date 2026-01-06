import React from 'react'
import { useState } from 'react'
import data from './data'
function Accordian() {
  const [show, setShow] = useState(null)
  const [enableMultislection , setEnableMultiSelection] = useState(false)
  const [multi , setMulti] = useState([])

  function handleSingleSelection(selectedId) {
    setShow(selectedId === show ? null : selectedId )

  }

  function handleMultiSelection(selectrdId){
       const cpyMulti = [...multi]
       const foundIndex = cpyMulti.indexOf(selectrdId);
       if (foundIndex == -1 ){
           cpyMulti.push(selectrdId)
       }else{
            cpyMulti.splice(foundIndex,1)
       }
       setMulti(cpyMulti)
  }
  return (
    <div className='bg-gray-500 flex flex-col items-center justify-center min-h-screen w-screen'>
      <div>
        <button onClick={()=>setEnableMultiSelection(!enableMultislection)} className={ enableMultislection ? 'bg-red-500 text-white p-4 m-5 rounded-xl cursor-pointer' :'bg-gray-900 text-white p-4 m-5 rounded-xl cursor-pointer' }>Enable-Multi-Slection</button>
      </div>
      {
        data.map((dataItem) => (
          // <div onClick={() => handleSingleSelection(dataItem.id)} key={dataItem.id} className='bg-orange-200 rounded m-2 w-76 p-5 cursor-pointer'>
          <div onClick={ enableMultislection ? ()=>handleMultiSelection(dataItem.id) : ()=>handleSingleSelection(dataItem.id)} key={dataItem.id} className='bg-orange-200 rounded m-2 w-76 p-5 cursor-pointer'>
            <p>{dataItem.question}</p>
            <span className='text-center'>{show == dataItem.id ? "-" : "+"}</span>
            {
              
                  enableMultislection 
                  ? multi.indexOf(dataItem.id) !== -1 && (
                      <div className='p-3 '><span className='font-bold'>Answer:</span>: {dataItem.answer}</div> 
                  )

                  :  show === dataItem.id && (

                    <div className='p-3 '><span className='font-bold'>Answer:</span>: {dataItem.answer}</div> 
                  )

                  
              




            /* {
              show === dataItem.id ?
                <div className='p-3 '><span className='font-bold'>Answer:</span>: {dataItem.answer}</div> : null

            } */}
          </div>

        ))
      }

    </div>
  )
}

export default Accordian