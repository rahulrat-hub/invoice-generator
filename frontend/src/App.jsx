import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Hero from './components/Hero'
import Navbar from './components/Navbar'

function App() {
  return (
   
<BrowserRouter>
<Navbar />
<Routes>
<Route path="/" elements={<Hero />} />
</Routes>
</BrowserRouter>



  )
}

export default App