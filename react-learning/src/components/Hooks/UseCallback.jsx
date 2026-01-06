import React, { memo ,  useCallback,  useMemo,  useState } from 'react'

const Variabble = memo(({item})=>{
    console.log("This is variable component")


      return (
         <>
              <p>{item.name}</p>
              <p>{item.age}</p>
         <h1>This is variable component</h1>
         </>
      )
   });

function UseCallback() {
    const [count , setCount] = useState(0);
    
   const object = useMemo(()=>{
        return {
         name :"raunak",
          age:"20"
       };
   },[]) 
   
  return (
     <>
     <Variabble item={object}/>
     <div>Counter</div>
     <h1>{count}</h1>
     <button onClick={()=>setCount(prev =>prev + 1)}>Increment</button>
     </>
    
  )
}

export default UseCallback