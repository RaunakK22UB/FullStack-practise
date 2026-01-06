import { createContext } from "react";

export const MainContext = createContext();
        
export const MainProvider = ({children})=>{
      const name = "raunak";
      const age = 21;
      console.log({children});

      return(
      <MainContext.Provider value={{name,age}}>
          {children}
      </MainContext.Provider>
      )
}

