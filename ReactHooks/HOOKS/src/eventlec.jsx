import React, { useState } from "react";
import './eventlec.css'

function Eventlec() {

    const [message, setMessage] = useState("Buttons");

    function btnclick() {
        alert("Mouse Hovered");
    }

    function singleClick() {
        setMessage("Button Clicked");
    }

    function doubleClick() {
        setMessage("Button Double Clicked");
    }

    function mouseDown() {
        setMessage("Mouse Button Pressed");
    }

    function mouseUp() {
        setMessage("Mouse Button Released");
    }

    function mouseEnter() {
        setMessage("Mouse Entered");
    }

    function mouseLeave() {
        setMessage("Mouse Left");
    }

    function btnFocus() {
        setMessage("Button Focused");
    }

    function btnBlur() {
        setMessage("Button Lost Focus");
    }

    function keyDown(event) {
        setMessage("Key Pressed: " + event.key);
    }

    function resetMessage() {
        setMessage("Try the buttons below");
    }

    return(
        <>
            <h2>Welcome to my react button pafg</h2>
            <p>{message}</p>

            <button onMouseOver={btnclick} className="HI">Mouse Hovered</button>
            <br />

            <button onClick={singleClick} className="HI">Click Me</button>
            <br />

            <button onDoubleClick={doubleClick} className="HI">Double Click Me</button>
            <br />

            <button onMouseDown={mouseDown} onMouseUp={mouseUp} className="HI">
                Press and Release
            </button>
            <br />

            <button onMouseEnter={mouseEnter} onMouseLeave={mouseLeave} className="HI">
                Mouse Enter and Leave
            </button>
            <br />

            <button onFocus={btnFocus} onBlur={btnBlur} className="HI">
                Focus and Blur
            </button>
            <br />

            <button onKeyDown={keyDown} className="HI">
                Click Here and Press Any Key
            </button>
            <br />

            <button onClick={resetMessage} className="HI">Reset Message</button>
            <br />

            <button className="HI" onClick={()=>alert("This is an inline function")}>Inline on CLick</button> <br />
            <button className="HI" onClick={()=>setMessage("Replace the document write")}>Document.write</button>
        </>
    )
}

// Types of Hooks 
// Use state - stores component state
//useeffect - runds side effects
//usecontext reads shared context
//useref stores a mutable value or refrence a DOM element
//usememo memorizes a calculated value 
//usecallback memorize a function
//usereducer manages more complex state transistion
//customehooks reusable logic buit from other hook
//
//
//
//
export default Eventlec
