import { useContext, useState } from "react";
import { Route,Router, Routes } from "react-router-dom";
import { Home } from "./pages/Home";
import { Result } from "./pages/Result"; ;
import { Buycredit } from "./pages/Buycredit";
import Navbar from "./components/navbar";
import Footer from "./components/Footer";
import Login from "./components/Login";
import { AppContext } from "./context/AppContex";


function App() {
  const {showLogin}=useContext(AppContext)  
  
  const [state , setstate]=useState(true)
  
  
  return (
    
      <div className="px-9 sm:px-18 md:px-20 lg:px-24 min-h-screen 
       bg-gradient-to-b from-teal-50 to-orange-50">
      <Navbar/>
      {showLogin &&<Login/>}


        <Routes>
          <Route path='/' element={ <Home/>}/>
          <Route path='/Result' element={<Result/> }/>
          <Route path='/buy' element={<Buycredit/> }/>
        
        
        

        </Routes>
        <Footer/>
        
        
      </div>
    
  )
}

export default App
