import { createContext, useContext } from "react";
import "./ContextLec.css";

const MyContext = createContext();

function DisplayName() {
    const value = useContext(MyContext);

    return (
        <h2>My name is {value}</h2>
    );
}

function ContextLec() {
    return (
        <div className="context-box">
            <h1>useContext Demo</h1>

            <MyContext.Provider value="Aryan">
                <DisplayName />
            </MyContext.Provider>
        </div>
    );
}

export default ContextLec;
