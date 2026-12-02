import {useCallback, useState} from "react";
function Callbackkkk() {

    const [count, setCount] = useState(0);
    const showmessage = useCallback(() => {
        console.log("Hello world");
    }, []);
    return (
        <>
           <h1>Count is - {count}</h1> 
           <button onClick={() => setCount(count + 1)}>Increment</button>
           <button onClick={showmessage}>Show Message</button>
        </>
    );
}

export default Callbackkkk;