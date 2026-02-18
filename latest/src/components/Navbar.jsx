import React from 'react'

const Navbar = ({state,setState}) => {
  return (
    <div> 
  
  

    <div className='main-header'>
    
      <div className='main-nav'>

        <div className='logo-style'>
           <img src="https://rukminim2.flixcart.com/fk-p-flap/26/22/image/d2ecfddf891a3922.png?q=80" alt="Logo" />
          <img src="https://rukminim2.flixcart.com/fk-p-flap/46/18/image/31f7e3af490c225f.png?q=80" alt="logo" />
           </div>

           <div className='nav-info'>
            <p className='location'>📍Location not set Select delivery Location </p> 
           </div>
           </div>
            
            <div className='main-nav2'>
           <div className='box-1'>
            <p className='search'><button className='box-2'>🔍 Search for Products,brands and More</button></p>
            </div>
            <div>
           
            <p className='login'><button className='login2'  onClick={()=>{
              setState(!state)
            }}> {state?"Login" :"Logout"}  </button></p>
             
             </div>
            </div>
           </div>
            <hr />
    </div>
  )
}

export default Navbar
                                                       
  