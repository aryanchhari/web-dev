# Task: Add Two Numbers in React

## What does this task do?

The user enters two numbers in two input boxes. When the user clicks the Add button, the application displays their sum.

## Files used

- [task.jsx](src/task.jsx): Contains the React component and addition logic.
- [task.css](src/task.css): Styles the input boxes, button and calculator container.
- [App.jsx](src/App.jsx): Imports and displays the calculator component.

## Step-by-step explanation

### 1. Import useState and CSS

```jsx
import { useState } from "react";
import "./task.css";
```

useState is a React hook that stores values and updates the screen when those values change. The CSS import connects our stylesheet to the component.

### 2. Create three state variables

```jsx
const [num1, setNum1] = useState("");
const [num2, setNum2] = useState("");
const [result, setResult] = useState(null);
```

- num1 stores the first input.
- num2 stores the second input.
- result stores the answer.
- setNum1, setNum2 and setResult are functions that update their respective state values.

Initially, both inputs are empty and the result is null because no calculation has been performed.

### 3. Take input from the user

```jsx
<input
  type="number"
  placeholder="Enter first number"
  value={num1}
  onChange={(e) => setNum1(e.target.value)}
/>
```

type="number" creates a numeric input. value connects the input to num1. onChange runs whenever the user changes the input. e.target.value gives the current input value, and setNum1 stores it in state.

The second input works the same way using num2 and setNum2. These are called controlled inputs because React state controls their values.

### 4. Create the addition function

```jsx
function add() {
  setResult(Number(num1) + Number(num2));
}
```

Input values are strings even when type="number" is used. Number() converts them into actual numbers before addition. setResult stores the sum and React updates the screen.

For example, without Number(), "10" + "20" gives "1020". With Number(), 10 + 20 gives 30.

### 5. Connect the button

```jsx
<button onClick={add} disabled={num1 === "" || num2 === ""}>
  Add
</button>
```

onClick runs the add function when the button is clicked. The disabled condition prevents clicking Add if either input is empty. || means OR.

### 6. Display the result

```jsx
{result !== null && <h3>Result: {result}</h3>}
```

This is conditional rendering. The result is displayed only after a calculation has been performed. Checking against null also allows zero to be displayed.

### 7. Display the component in App.jsx

```jsx
import AddTwoNumbers from "./task";

function App() {
  return <AddTwoNumbers />;
}

export default App;
```

The calculator is exported from task.jsx and imported into App.jsx. React component names start with a capital letter.

### 8. Style the calculator

The outer div uses className="task", which connects it to the .task selector in task.css. The stylesheet centers the calculator and adds spacing, borders, a background and a blue Add button. CSS does not perform the addition.

## Example

First number: 10
Second number: 20
Click Add.
Result: 30

## How to explain this to the teacher

I used three useState variables to store the two inputs and the result. When the user types, onChange updates the input states using e.target.value. When the Add button is clicked, the add function converts both input values into numbers using Number(), adds them and stores the answer using setResult. React then updates the screen and shows the result. I used a separate CSS file for styling and imported the calculator into App.jsx.

## Quick viva questions

| Question | Answer |
| --- | --- |
| What is useState? | A React hook used to store and update component state. |
| Why use three states? | To store the two input values and the answer separately. |
| What is onChange? | An event that runs when an input value changes. |
| What is e.target.value? | The current value of the input that triggered the event. |
| Why use Number()? | To convert strings to numbers so + performs addition. |
| What is onClick? | An event that runs a function when the button is clicked. |
| Why is result initially null? | No calculation has been performed yet. |
| What is conditional rendering? | Showing an element only when a condition is true. |
| Why use className? | To apply a CSS class to a JSX element. |

## Run the project

From the ReactHooks/HOOKS folder:

```bash
npm install
npm run dev
```
