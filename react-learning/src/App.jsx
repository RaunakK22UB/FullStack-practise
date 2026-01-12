import React from 'react'
import Accordian from './components/Accordian/accordian'
import Star from './components/starRating/StarRating'
import Image from './components/Image/Image'
import LoadMore from './components/Load-More/LoadMore'
import UseCallback from './components/Hooks/UseCallback'
import Home from './components/ContextApi/Home'
import { MainProvider } from './components/ContextApi'
import Propss from './components/props/props'
import Qr_generator from './components/QR/Qr_generator'


function App() {
  return (
    <>
      {/* <Accordian/> */}
      {/* <Star/> */}

      {/* <Image 
        url={"https://picsum.photos/v2/list"}
        page={"1"}
        limit={"10"}
      /> */}

      {/* <LoadMore/> */}
      {/* <UseCallback/> */}
      {/* <MainProvider>
         <Home/>
      </MainProvider> */}
      {/* <Propss/> */}
      <Qr_generator/>
    </>
  )
}

export default App