import React, { useState } from "react";
function ccc () {
    const [count, setCount] = useState(0);

    function increment() {
        setCount(count + 1);
    }

    function Decrement() {
        setCount(count - 1);
    }

    return (
        <div>
     <h1>This is a use state lec</h1>
     <p>Count: {count}</p>
     <br/>
     <button onClick={increment}>Increment</button>
     <button onClick={Decrement}>Decrement</button>
     </div>
    ) ;
}

export default ccc;