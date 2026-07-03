import { BrowserRouter, Route, Routes } from "react-router-dom"
import Products from './pages/Products'
import Productdetail from './pages/Productdetail'

import React from 'react'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Products />} />
        <Route path='/products/:id' element={<Productdetail />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
