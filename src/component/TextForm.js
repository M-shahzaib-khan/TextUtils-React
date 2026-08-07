import React, { useState } from 'react'
import PropTypes from 'prop-types'


export default function TextForm(props) {
    const [text, setText] = useState('');
    //const [wordCount, getWordCount] = useState('0');
    const handleUpClick = () => {
        if (text.length === 0) {
            alert("Please enter some text to convert to uppercase.");
            return;
        }
        setText(text.toUpperCase());
    }

        const handleDownClick = () => {
        if (text.length === 0) {
            alert("Please enter some text to convert to uppercase.");
            return;
        }
        setText(text.toLowerCase());
    }

    const CopyText = () =>{
        let text = document.getElementById("myBox");
        text.select();
        navigator.clipboard.writeText(text.value);

    }

    const removeExtraSpaces = () => {
        setText(text.trim());
        
    }


    
    const handleOnChange = (event) => {
        setText(event.target.value);

    }

    return (
        <>
            <div className="container">
                <div className="mb-3">
                    <label htmlFor="myBox" className="form-label"><h1>{props.heading} </h1></label>
                    <textarea className="form-control" value={text} onChange={handleOnChange} id="myBox" rows="7"></textarea>
                </div>
                <button className="btn btn-primary mx-2" onClick={handleUpClick}>Convert to Uppercase</button>
                <button className="btn btn-primary mx-2" onClick={handleDownClick}>Convert to Lowercase</button>
                <button className="btn btn-primary mx-2" onClick={CopyText}>Copy Text</button>
                <button className="btn btn-primary mx-2" onClick={removeExtraSpaces}>Trim Text</button>

            </div>

            <div className="container">
                <h3>Your text summary</h3>
                <p>characters count: {text.length}</p>
                <p>words count:  {text.split(" ").length - 1}</p>


            </div>

        </>

    )
}

TextForm.propTypes = {
    heading: PropTypes.string
} 