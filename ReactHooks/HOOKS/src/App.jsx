import { BrowserRouter } from "react-router-dom";
import Website from "./Website";
import Varrri from "./Varrri";
import ObjectLecc from "./ObjectLecc"
// Previous hook lectures are still available in the src folder.

function App() {
  
    
      const islogin = true;
      if(islogin)
      {
        return <Website/>;
      }
      else{
        return <Varrri/>
      }
    
  
}

export default App;
