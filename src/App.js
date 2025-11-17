//import logo from './logo.svg';
//import './App.css';

import About from "./Components/About";
import Navbar from "./Components/Navbar";
import TextForm from "./Components/TextForm";



function App() {
  return (
    <>
        <Navbar  title="Title until text" aboutText="About Us" homeText= "Home"/>
        <div className="container my-3">
       
          <TextForm heading = "Enter the Text"/>
          <About />
        </div>

    </>
  );
}

export default App;
