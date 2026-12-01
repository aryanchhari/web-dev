import React from "react";
import './eventlec.css'

function Eventlec() {
    
    function btnclick() {
      alert("Mouse Hovered")
    }
    return(
      <>
      <button onMouseOver={btnclick} className="HI">Mouse Hovered</button>
      </>
    )

 
}
export default Eventlec