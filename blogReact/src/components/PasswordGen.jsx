import React, { useCallback, useEffect, useState,useRef } from 'react'

function PasswordGen() {
 const [password,setPassword] = useState("");
 const [isNumberAllowed, setisNumberAllowed]= useState(false);
 const [isCharAllowed , setisCharAllowed] = useState(false);
 const [length , setLength] = useState(6);
 const passwordRef = useRef(null)


 const genaratePassword = useCallback(()=>{

    let str ="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    let pass = "";
    if(isCharAllowed) str+="!@#$%&*";
    if(isNumberAllowed) str+="1234567890"

    

    for(let i =0;i<length;i++){
             const pos = Math.floor(Math.random()*str.length) ;
             pass+= str.charAt(pos)  ;
    }

    setPassword(pass);

 },[length,isCharAllowed,isNumberAllowed,setPassword]);




 const copyPassword = ()=>{
      passwordRef.current?.select()
     

      window.navigator.clipboard.writeText(password);

 }



 useEffect(()=>{

    genaratePassword ();

 },[length,isCharAllowed,isNumberAllowed,setPassword])

  return (
    <>
    <div>
        <input type='text'
        placeholder='Password'
        value={password}
        className='bg-gray-300 rounded-lg w-94'
        ref = {passwordRef}
        />
        <button 
        onClick={copyPassword}
        className='bg-blue-500 rounded-lg pl-3 pr-3'>
            copy
        </button>
        
        <div >
        <input type='range'
        min={6}
        max={100}
        value={length}
        onChange={(e)=>setLength(e.target.value)}
        className='bg-gray-300 rounded-lg mt-6'
        />
        <label>Length:{length}</label>

        <input type='checkbox'
        onChange={()=>setisCharAllowed((prev)=>!prev)}
        className='bg-gray-300 rounded-lg mt-6'
        />
         <label>Add Special Characters</label>

         <input type='checkbox'
        onChange={()=>setisNumberAllowed((prev)=>!prev)}
        className='bg-gray-300 rounded-lg mt-6'
        />
         <label>Add Numbers</label>
        


      
        
    </div>
    </div>
    
    </>
  )
}

export default PasswordGen