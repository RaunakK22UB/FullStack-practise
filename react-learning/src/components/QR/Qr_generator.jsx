import React, { useState } from 'react'
import QrCode from 'react-qr-code'

function Qr_generator() {

          const [ qrCode , setQrcode] = useState('')
          const [ inputItem , setInputItem] = useState('')

          function handleGenerateQRcode(){
                 setQrcode(inputItem)
          }

    return (
        <>
            <h1 className='text-center pt-10 text-4xl font-bold'>Qr-Generator</h1>
            <div onChange={(e)=> setInputItem(e.target.value)}  className='flex justify-center pt-10'>
                <input type='text' placeholder='Enter your URL' className='border-4 border-gray-900 p-2 rounded'></input>
            </div>
            <div className='flex justify-center pt-15'> 
                <button onClick={handleGenerateQRcode}  className='border-2 rounded cursor-pointer bg-green-400 pt-3 pb-3 pl-2 pr-2'>Generate</button>
            </div>
              
            <div className='flex justify-center pt-5'>
                <QrCode
                    value={qrCode}
                    size={400}
                    className='border-2'
                />
            </div>


        </>
    )
}

export default Qr_generator