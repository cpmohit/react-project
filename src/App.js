//import logo from './logo.svg';
//import './App.css';

import React, { useState } from 'react';
import Navbar from "./Components/Navbar";
import Alert from "./Components/Alert";
import TextForm from "./Components/TextForm";
import About from "./Components/About";


import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";

function App() {
  const [mode, setMode] = useState("light");
  const [alert,setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert(
        {
          msg:message, 
          type: type
        }
    )
    setTimeout(()=>{
      setAlert(null);
    },1500)
  }

  const toggleModeFun = () => {
    
    if (mode === 'light') {
      
      document.body.style.backgroundColor = 'gray';
      document.title = 'TextUtil-Dark Mode';
      setMode("dark"); 
      showAlert("Dark mode enbled", "success");
      
    } else {
     
      document.body.style.backgroundColor = 'white';
      document.title = 'TextUtil-Light Mode';
      setMode("light");
      showAlert("Light mode enbled", "success");
    }
  };

  return (
    <>
     <Router>
          <Navbar  title="Title until text" aboutText="About Us" homeText= "Home" mode = {mode} toggleMode = {toggleModeFun}/>
          <Alert alert = {alert}  />
          <div className="container my-3">
            <Routes>
              <Route path="/about" element={<About/>} />
              <Route path="/" element={<TextForm showAlert = {showAlert} heading = "Enter the Text" mode = {mode}/>} />
            </Routes>
          </div>
        </Router>
    </>
  );
}

export default App;
