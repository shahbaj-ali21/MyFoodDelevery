import React, { createContext, useState } from 'react'
import { food_items } from '../food'
export const dataContaxt=createContext()

function UserContext({children}) {
     let[cate,setCate]=useState(food_items)
    let [input,setInput]=useState("")
    let [showCart,setShowCart]=useState(false)
    let data={
        input,
        setInput,
        cate,
        setCate,
        showCart,
        setShowCart


    }
  return (
    <div>
        <dataContaxt.Provider value={data}>  
      {children}
      </dataContaxt.Provider>

    </div>
  )
}

export default UserContext
