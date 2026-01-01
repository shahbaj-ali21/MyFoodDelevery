import React from "react"
import Home from "./Pages/Home"
import {ToastContainer} from "react-toastify"
function App() {
  return (
    <>
    <h1 className="h-15 text-center text-white font-bold bg-green-500 pt-4 text-3xl">FOOD DELIVERY</h1>
      <div>
        <Home/>
        <ToastContainer/>
      </div>
    </>
  )
}

export default App
