import React from "react";
// import Eventlec from "./eventlec";
// import Usestatelec from "./Usestatelec";
// import Useeffectlec from "./Useeffectlec";
import ContextLec from "./ContextLec";
import Reducerlec from "./reducerrlec";

function App() {
  return (
    <>
      <ContextLec />
      <Reducerlec />
    </>
  );
}

export default App;

// useContext lets child components access a value from a provider
// without passing it through props at every level.
