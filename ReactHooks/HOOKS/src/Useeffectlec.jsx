import {useEffect} from "react";
import {useState} from "react";
function Eff(){
    const [Count, setCount] = useState(0);
    useEffect(() => {
        setTimeout(() => {
        setCount((Count) => Count + 1)
    },100);
})
  return (
    <>
    <h1>{Count}</h1>
    </>
  )
}

export default Eff;
