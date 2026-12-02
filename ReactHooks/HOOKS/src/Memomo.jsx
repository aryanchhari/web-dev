import {useMemo, useState} from "react";

function Memomo() {
    const [count, setCount] = useState(0);

    const result = useMemo(() => { return count * 5 }, [count]);
    return (
        <>
            <h1>Welcome to my useMemo lec</h1>
            <p>Count: {count}</p>
            <p>Result: {result}</p>
            <button onClick={() => setCount(count + 1)}>Increment</button>
        </>
    );
} 

export default Memomo;