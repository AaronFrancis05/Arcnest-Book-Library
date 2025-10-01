'use client'
import { useState } from "react"
import { createContext } from "react";

 const ContextLayout = createContext(null);

export const ContextProvider=({children})=>{
    const [dark,setDark]=useState(false)
    const handleClick = (e) => {
        e.preventDefault()
        setDark((prev) => !prev)
        //console.log("AAron");


    }

    return(
        <ContextLayout.Provider value={{dark,handleClick}}>
            <div className={`${dark ? "bg-gradient-to-t from-gray-800 via-slate-700  to-slate-900 text-white" :"bg-gradient-to-t from-white via-slate-50  to-slate-200"} `}>
                {
                    children
                } 
            </div>
            
        </ContextLayout.Provider>
    )
}
export default ContextLayout