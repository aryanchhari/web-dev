import React, { useState } from "react";
import './eventlec.css'

function Eventlec() {

    const [message, setMessage] = useState("Try the buttons below");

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
            <h2>React Events</h2>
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
        </>
    )
}

export default Eventlec
