import { BrowserRouter } from "react-router-dom";
import Website from "./Website";
import Varrri from "./Varrri";

// Previous hook lectures are still available in the src folder.

function App() {
  const islogin = true;

  if (islogin) {
    return (
      <BrowserRouter>
        <Website />
      </BrowserRouter>
    );
  } else {
    return <Varrri />;
  }
}

export default App;
