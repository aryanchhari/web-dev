import { useState } from "react";
import "./task.css";

function AddTwoNumbers() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState(null);

  function add() {
    setResult(Number(num1) + Number(num2));
  }

  return (
    <div className="task">
      <h2>Add Two Numbers</h2>

      <input
        type="number"
        placeholder="Enter first number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter second number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />

      <button onClick={add} disabled={num1 === "" || num2 === ""}>
        Add
      </button>

      {result !== null && <h3>Result: {result}</h3>}
    </div>
  );
}

export default AddTwoNumbers;
