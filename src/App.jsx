import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import Top_navbar from "./components/top_navbar"
import Services from './components/services'
import Home from './components/home'
import About from './components/about'
import Categories from './components/categories'
import Product from './components/product'
import  Contact from "./components/contact"
import Footer from './components/footer'
import "bootstrap/dist/css/bootstrap.min.css";


function App() {
 

  return (
  <div>

    <Top_navbar></Top_navbar>
    <Home></Home>
    <About></About>
    <Services></Services>
    <Categories></Categories>
    <Product></Product>
    <Contact></Contact>
    <Footer></Footer>
    
  </div>
  )
}

export default App
