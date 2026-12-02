// import { useReducer } from "react";
// import "./reducerrlec.css";

// function reducer(state, action) {
//     switch (action.type) {
//         case "increment":
//             return state + 1;
//         case "decrement":
//             return state - 1;
//         case "reset":
//             return 0;
//         default:
//             return state;
//     }
// }

// function Reducerlec() {
//     const [count, dispatch] = useReducer(reducer, 0);

//     function increment() {
//         dispatch({ type: "increment" });
//     }

//     function decrement() {
//         dispatch({ type: "decrement" });
//     }

//     function reset() {
//         dispatch({ type: "reset" });
//     }

//     return (
//         <div className="reducer-box">
//             <h1>useReducer Demo</h1>
//             <h2>Count: {count}</h2>

//             <button className="reducer-btn" onClick={increment}>Increment</button>
//             <button className="reducer-btn" onClick={decrement}>Decrement</button>
//             <button className="reducer-btn" onClick={reset}>Reset</button>
//         </div>
//     );
// }

// export default Reducerlec;


import { useReducer } from "react";
// import "./reducerrlec.css";

function reducer(state, action) {
    switch (action.type) {
        case "increment":
            return state + 1;
        case "decrement":
            return state - 1;
        case "reset":
            return 0;
        default:
            return state;
    }
}

function Reducerlec() {
    const [count, dispatch] = useReducer(reducer, 0);

    function increment() {
        dispatch({ type: "increment" });
    }

    function decrement() {
        dispatch({ type: "decrement" });
    }

    function reset() {
        dispatch({ type: "reset" });
    }

    return (
        <div className="reducer-box">
            <h1>Use reducer Example</h1>
            <h2>Count: {count}</h2>

            <button className="reducer-btn" onClick={increment}>up</button> 
            <button className="reducer-btn" onClick={decrement}>Down</button>
            <button className="reducer-btn" onClick={reset}>Reset</button>
        </div>
    );
}

export default Reducerlec;


