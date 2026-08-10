import React, { useState } from 'react'
import PropTypes from 'prop-types'


export default function TextForm(props) {
    const [text, setText] = useState('');
    const handleUpClick = () => {
        if (text.length === 0) {
            alert("Please enter some text to convert to uppercase.");
            return;
        }
        setText(text.toUpperCase());
        props.showalert("Text has been converted to uppercase","success");
    }

        const handleDownClick = () => {
        if (text.length === 0) {
            alert("Please enter some text to convert to uppercase.");
            return;
        }
        setText(text.toLowerCase());
        props.showalert("Text has been converted to lowercase","success");
    }

    const CopyText = () =>{
        let text = document.getElementById("myBox");
        text.select();
        navigator.clipboard.writeText(text.value);
        props.showalert("Text has been copied to clipboard","success");

    }

    const removeExtraSpaces = () => {
        setText(text.trim());
        props.showalert("Extra spaces have been removed","success");      
    }

    const handleOnChange = (event) => {
        setText(event.target.value);
        props.showalert("Text has been changed","success");
    }

    return (
        <>
            <div className="container" style= {{color:props.mode === 'dark' ? 'white' : 'black'}}>
                <div className="mb-3" style= {{color:props.mode === 'dark' ? 'white' : 'black'}}>
                    <label htmlFor="myBox" className="form-label" ><h1>{props.heading} </h1></label>
                    <textarea className="form-control" value={text}  onChange={handleOnChange} style= {{backgroundColor:props.mode === 'dark' ? 'grey' : 'white', color:props.mode === 'dark' ? 'white' : 'black'}}  id="myBox" rows="7"></textarea>
                </div>
                <button className="btn btn-primary mx-2" onClick={handleUpClick}>Convert to Uppercase</button>
                <button className="btn btn-primary mx-2" onClick={handleDownClick}>Convert to Lowercase</button>
                <button className="btn btn-primary mx-2" onClick={CopyText}>Copy Text</button>
                <button className="btn btn-primary mx-2" onClick={removeExtraSpaces}>Trim Text</button>

            </div>

            <div className="container" style= {{color:props.mode === 'dark' ? 'white' : 'black'}}>
                <h3>Your text summary</h3>
                <p>characters count: {text.length}</p>
                <p>words count:  {text.split(" ").length - 1}</p>
                <h2>Preview</h2>
                <p>{text.length > 0? text:"Please Enter something to preview"}</p>
            </div>

        </>

    )
}

TextForm.propTypes = {
    heading: PropTypes.string
} 