import {useContext} from "react";
import {createContext} from "react";
const MyContext = createContext();
function ENIP(){
    const value = useContext(MyContext);
    return(
        <h1> my name is
            {value}
        </h1>
    )
}

function ChildComponent(){
    return(
        
        <MyContext.Provider value="Aryan">
            <ENIP />
        </MyContext.Provider>
        
    )
}

export default ChildComponent;
