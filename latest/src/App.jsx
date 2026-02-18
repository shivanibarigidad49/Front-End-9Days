import React from 'react'
import Body from './components/Body'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Login from './components/Login'
import { useState } from 'react'


const App = () => {
  const [state,setState]=useState(true)

  return (
    <div>

    <Navbar  state={state} setState={setState}/>
   
   <div style={{display:"flex",justifyContent:"center",flexWrap:"wrap",gap:"30px"}}>
     <Body  productname="Fashion"  img="https://rukminim2.flixcart.com/fk-p-flap/98/98/image/f03c562321e764bb.jpg?q=80"/>
     
          
    
     </div>
    <Footer />
    </div>
  )
}

export default App