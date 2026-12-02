import React from "react";
import Eventlec from "./eventlec";
import Usestatelec from "./Usestatelec";
import Useeffectlec from "./Useeffectlec";


function App() {
  return (
    <>
      
      <ContextLec />
    </>
  );
}

export default App;


// Use context - is used when i wanna access a variable from a diffrent component location whcoh with traditional ways can not be accessed like a const which have a diffrent parent container and i want to call that containers const to a diffrent con
// Container!