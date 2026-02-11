
// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// import React,{ useState } from "react"     
// 
                                                //first time react default hoti hai(using hooks userstate )
// import React,{App} from "react"

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App


//--------------------------(React.fragement)---------------------------------------------------------------------

// function set(){
//   return (
//   <React.Fragment>
//     <h1>hello Manish this side </h1>
//     <input type="text" placeholder="Enter your name"/>

//   </React.Fragment>
//   ) 
// }

// export default set


//--------------------------------Sentatic sugar form-------------------------------------------------------------

// function Set(){
//   return (
//   <>
//     <h1>hello Vikram this side </h1>
//     <input type="text" placeholder="Enter your name"/>
//  </>
//   ) 
// }

// export default Set


// //-----------------------using javascript in react----------------------------------------------------------------
// function set(){
//   let FirstName = "Manish"
//   return (
//   <>
//     <h1>{FirstName}</h1>
//     <input type="text" placeholder="Enter your name"/>
//     <button>click me!</button>
//  </>
//   ) 
// }

// export default set

//---------------------------------------------------------------------------------------------------------------------------------
// function Counter(){
//   let [counter, setCounter] = useState(10)               //(counter)state variable hai &(setcounter)ek setter function hai
  
//  function increment(){
//   setCounter(counter+1)                                   //setter ek predefine function hai react mey.
//  }
//   return (
//   <>
//   <h1>{counter}</h1>
//     <button onClick={increment}>click me!</button>
//  </>
//   ) 
// }

// export default Counter
//-----------------------------------------------------------------------------------------------------------------------------------

// function Counter(){
//   let [counter, setCounter] = useState(50)               //(counter)state variable hai &(setcounter)ek setter function hai
//   return (
//   <>
//   <h1>{counter}</h1>
//     <button onClick={()=>setCounter(counter+1)}>click me!</button>
//  </>
//   ) 
// }

// export default Counter

                                                              //memorization(Use-memo).


//-------------------------------Increment decrement button clickable------------------------------------------------------------------------

// function Counter(){
//   let [counter, setCounter] = useState(10)         
//   return (
//   <>
//   <h1>{counter}</h1>
//     <button onClick={()=>setCounter(counter+1)}>Increment</button>
//     <button onClick={()=>setCounter(counter-1)}>Decrement</button>
//  </>
//   ) 
// }

// export default Counter

//------------------------------Toogle use in (OFF & ON)--------------------------------------------------------------------


//   function Counter(){
//   let [isOn, setIsOn] = useState(false)      
//   return (
//   <>
//   <h1>{isOn ? "ON" : "OFF"}</h1>
//     <button onClick={()=>setIsOn(!isOn)}>Toogle</button>
//  </>
//   ) 
// }

// export default Counter

//------------------------------First-time Content show  second time click kare to empty ho jaiye----------------------------------------

// function Counter(){
//   let [show, setShow] = useState("Manish Nirmal")      
//   return (
//   <>
//    <h1>{show ? "Manish Nirmal" : ""}</h1> 
//   {/* {show && <h1>Manish Nirmal</h1> } */}
//     <button onClick={()=>setShow(!show)}>Toogle</button>
//  </>
//   ) 
// }

// export default Counter

//---------------------------------------Add Css Internal(Embeded) style-----------------------------------------------------------
    
    // function App(){
    //   let divstyle = {
    //     backgroundColor:"yellow",
    //     textAlign:"center",
    //     width:"300px"
    //   }
    //   let heading = {
    //     color:"white"
    //   }
    //   return(
    //   <>
    //   <div style={divstyle}>
    //     <h1 style={heading}>Hello</h1>
    //   </div>
    //   </>
    // )
    // }
    
    // export default App

  //------------------------------------------Button by using in color change by code-------------------------------------------------

//     function App(){
//   let [color, setColor] = useState("red")      
//   return (
//   <>
//   <h1 style={{color:color}}>{color}</h1>
//     <button onClick={()=>setColor("blue")}>Blue</button>
//  </>
//   ) 
// }

// export default App




//----------------------print the empty name but button click and show the name-----------------------------------


// function Counter(){
//   let [show, setShow] = useState("Manish Nirmal")      
//   return (
//   <>
//    <h1>{show ? "" : "Manish Nirmal"}</h1> 
//     <button onClick={()=>setShow(!show)}>Log In</button>
//  </>
//   ) 
// }

// export default Counter


//------------create the array but (output the list) ------------------------------------------------------------

// function Counter() {
//   let [show, setShow] = useState(["Mango", "Banana", "Apple", "Grapess"]);

//   return (
//     <>
//       <div>
//         <ol>
//           {show.map((item, index) => (
//             <li key={index}>{item}</li>
//           ))}
//         </ol>
//       </div>
//     </>
//   );
// }

// export default Counter;


///



// function App(){
//       let heading = {
//         backgroundColor:"yellow",
//         textAlign:"center",
//         width:"300px"
//       }
      
//       return(
//       <>
// <div>
// <h1 style={heading}></h1>
// </div> 
//     <button onClick={()=>heading(heading)}>Log In</button>
//      </>
//   )
// }
// export default App

//--------------------button click the div background color-----------------------------------------------------------

//  function App(){
//   let [color, setColor] = useState("white");
//   const changeColor =() => {
//     setColor(color === 'white'? 'yellow': 'green');
//   };    
//   return (
//   <div style={{backgroundColor:color,height:"300px"}}>
//     <button onClick={changeColor}>Change background color</button>
//  </div>
//   ) ;
// }

// export default App

/////////////////////////////////////////////////////////////////////////////////////////

// import Profile from "./Profile";
// const App = ()=>{
//     return(
//         <>
//         <Profile/>
//         </>
//     )
// }
// export default App

/////////////////////////////////////////////////////////////////////////////////////////

// import Student from "./Student"
// import React from 'react'

// function App() {
//     let name = "Manish"
//     let age = 23
//   return (
//     <>
//         <h1>Hello student from app</h1>
//         <Student name={name} age={age}/>
//         {/* <Student name="Rahul" age="23"/> */}
//     </>
//   )
// }

// export default App


//////-----------------Table create function in react (V.V.Most Important Code)---------------------------------------------------

// import React, { useState } from 'react';
// import Table from "./table"
//  //// Import the Table component

// //// Sample array of objects with 15 objects
// const data = [
//   { id: 1, name: 'John Doe', age: 28, country: 'USA' },
//   { id: 2, name: 'Jane Smith', age: 32, country: 'Canada' },
//   { id: 3, name: 'Sara Lee', age: 25, country: 'UK' },
//   { id: 4, name: 'Michael Scott', age: 45, country: 'Germany' },
//   { id: 5, name: 'Tina Fey', age: 39, country: 'Australia' },
//   { id: 6, name: 'Tom Hanks', age: 64, country: 'USA' },
//   { id: 7, name: 'Emma Watson', age: 35, country: 'UK' },
//   { id: 8, name: 'Chris Hemsworth', age: 40, country: 'Australia' },
//   { id: 9, name: 'Robert Downey', age: 55, country: 'USA' },
//   { id: 10, name: 'Scarlett Johansson', age: 36, country: 'USA' },
//   { id: 11, name: 'Brad Pitt', age: 58, country: 'USA' },
//   { id: 12, name: 'Angelina Jolie', age: 45, country: 'USA' },
//   { id: 13, name: 'Will Smith', age: 53, country: 'USA' },
//   { id: 14, name: 'Morgan Freeman', age: 84, country: 'USA' },
//   { id: 15, name: 'Keanu Reeves', age: 56, country: 'Canada' },
// ];

// function App() {
//   const [dataList, setDataList] = useState(data); // Store data in state

//   //// Function to handle edit - it can be expanded to actually edit data
//   const handleEdit = (id) => {
//     console.log('Edit item with ID:', id);
//     //// You can modify the logic to open a modal or update an item in the state
//   };

//   //// Function to handle delete - delete an item by its id
//   const handleDelete = (id) => {
//     const updatedData = dataList.filter(item => item.id !== id);
//     setDataList(updatedData);
//   };

//   return (
//     <div>
//       <h1>User Data Table</h1>
//       <Table data={dataList} onEdit={handleEdit} onDelete={handleDelete} />
//     </div>
//   );
// }

// export default App;



//--------------------------------Pass Object in a props--------------------------------------------
// import Student from "./Student";

// function App() {
//   const studentData = {
//     name: "Rahul",
//     age: 22,
//     city: "Bhopal"
//   };

//   return (
//     <div>
//       <Student info={studentData} />
//     </div>
//   );
// }

// export default App;

//-------------------------Subject(Component)--------------------------------------------------------------------

import Subject from './Subject';
// function App() {

// return  (
//   <>
//   <h1>hii</h1>
//   <Subject list={["Mango","Apple","Banana","Litchi"]}></Subject>
//   </>
// )
   
// }

// export default App;

//-------------------------------Children Box Using----------------------------------------------------

function App() {                    //Box ke andhar kaise setter function bheje jate hai check karana hai study karna hai
return  (
  <>
  <box>
    <h2>Hello World</h2>
    </box>
  </>
)
   
}

export default App;