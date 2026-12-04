// function Name() {
//     function Name1 () {
//         return "AAAryan"
//     }
//     const name = "Aryan"
//     return (
//         <>
//         <h1>My Name is {Name1()}</h1>
//         {name}
//         </>
//     )
// }

// export default Name;

// currly bracket to call a function

// function Hello () {
//     const Date = (Lab) => {
//         return Lab;
//     }
//     const bal ="12/11/2006"
//     return (
//         <>
//         <h1>Todays date is {Date(bal)}</h1>
//         </>
//     )
// }

// export default Hello;

// function Hello () {
//     const addd = (Num1 , Num2) => {
//         return Num1 + Num2;
//     }
//     const total = addd(5, 10);
//     return (
//         <>
//         <h1> addition is {total}</h1>
//         </>
//     )
// }

// export default Hello;

function Arr () {
    const names = ["Aryan","Joha","Rohan","Sohan"];
    const namelist = names.map((n) => <h1>{n}</h1>);
    return (
        <>
        {namelist}
        </>
    )
}

export default Arr;