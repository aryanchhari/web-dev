import {useRef, useEffect} from "react";

function Refdes() {
    const myRef = useRef(0);
    function increment() {
        myRef.current = myRef.current + 1;
        console.log(myRef.current);
    }
    return(
        <>
            <button onClick={increment}>Increment</button>
        </>
    )
}

export default Refdes;