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
    props.showAlert("Text converted into upper case", "success")
  }

  const convertToLwr = ()=>{
    let newText = text.toLowerCase();
    setText(newText);
    props.showAlert("Text converted into lower case", "success")
  }

  const handleClearText = ()=>{
    setText('');
    props.showAlert("Text Cleared", "success")
  }

  const handleCopyText = ()=>{
    let textval = document.getElementById('myBox');
    textval.select();
    navigator.clipboard.writeText(textval.value);
    props.showAlert("Text copied", "success")
  }
  
  return (
    <>
    <div className='container' style={{color: props.mode === 'dark'?'white':'black'}}>
        <h2>{props.heading}</h2> 
        <div className="mb-3">
            <textarea className="form-control" value={text} onChange={changeText} id="myBox" rows="8" style={{backgroundColor: props.mode === 'dark'? 'grey':'white', color: props.mode === 'dark'? 'white':'black'}} />
        </div>
        
        <button className='btn btn-primary mx-2' onClick={convertToUpr}>Concert Upper case</button>
        <button className='btn btn-primary pl-10 mx-2' onClick={convertToLwr}>Convert Lower case</button>
        <button className='btn btn-primary pl-10 mx-2' onClick={handleClearText}>Clear</button>
         <button className='btn btn-primary pl-10 mx-2' onClick={handleCopyText}>Copy</button>
    </div>
    <div className='container my-4'  style={{color: props.mode === 'dark'? 'white':'black'}}>
        <h2>Your text Summary</h2>
        <p>{text.split(" ").length} Words, {text.length} Characters</p>
        <p>{0.008 * text.split(" ").length} Minutes read</p>
        <h2>Preview</h2>
        <p>{text.length > 0 ? text:'Enter your text'}</p>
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