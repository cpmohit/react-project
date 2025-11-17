import React, {useState} from 'react';
import PropTypes from 'prop-types';



export default function TextForm(props) {

  
  const [text, setText] = useState("Enter Your Text Here");
 
  const changeText = (event)=>{
    setText(event.target.value);
  }
  
  const convertToUpr = ()=>{
    let newText = text.toUpperCase();
    setText(newText);
  }

  const convertToLwr = ()=>{
    let newText = text.toLowerCase();
    setText(newText);
  }

  const handleClearText = ()=>{
     setText('');
  }

  const handleCopyText = ()=>{
    let textval = document.getElementById('myBox');
    textval.select();
    navigator.clipboard.writeText(textval.value);
  }
  
  return (
    <>
    <div className='container'>
        <h2>{props.heading}</h2> 
        <div className="mb-3">
            {/* <label htmlFor="myBox" className="form-label">{props.heading}</label> */}
            <textarea className="form-control" value={text} onChange={changeText} id="myBox" rows="8"></textarea>
        </div>
        
        <button className='btn btn-primary mx-2' onClick={convertToUpr}>Concert Upper case</button>
        <button className='btn btn-primary pl-10 mx-2' onClick={convertToLwr}>Convert Lower case</button>
        <button className='btn btn-primary pl-10 mx-2' onClick={handleClearText}>Clear</button>
         <button className='btn btn-primary pl-10 mx-2' onClick={handleCopyText}>Copy</button>
    </div>
    <div className='container my-4'>
        <h2>Your text Summary</h2>
        <p>{text.split(" ").length} Words, {text.length} Characters</p>
        <p>{0.008 * text.split(" ").length} Minutes read</p>
        <h2>Preview</h2>
        <p>{text}</p>
    </div>
    </>
  );
}

TextForm.propTypes = {
    heading: PropTypes.string.isRequired,
}


TextForm.defaultProps  = {
    heading : "default heading",
}