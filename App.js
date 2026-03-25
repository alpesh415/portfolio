import logo from './logo.svg';
import React from 'react'
import List from  "./comp/List"; 
import './App.css';
import Counter from './comp/Counter';
import Todo from './comp/Todo';
import Table from './comp/Table';
import Card from './comp/Card';
import Timer from './comp/Timer';
import { useState } from 'react';
import Api from './comp/Api';
import Timer2 from './comp/Timer2';
import Uncontrolled from './comp/Uncontrolled';
import Crud from './comp/Crud';
import A from './comp/A';

import { useEffect } from 'react';
import AOS from "aos";
import "aos/dist/aos.css";

import A1 from './comp/A1';
import Header from './comp/Header';
import { Route, Routes} from 'react-router';
import Navbar from './comp/Navbar';
import Project from './comp/Project';
import Electronic from './comp/Electronic'
//  import { Routes, Route } from 'react-router-dom';
import Protfilo from './comp/Portfilo'
import Input from './comp/Redux/Input';
import Display from './comp/Redux/Display';

function App() {
  const [state,setState]=useState(true)  
  
  useEffect(() => {
    AOS.init({
      duration: 1000, // speed
      once: true      // ek baar animation
    });
  }, []);
  return (
    <div className="app">
{/* <Timer2></Timer2> */}
      {/* <List/> */
      // <Counter></Counter>
    }
       {/* <Todo></Todo> */}
   {/* <Timer></Timer> */}
   {/* <Api></Api>/ */}
      {/* {
        state?<Card/>:<Table/>
      }

   <button onClick={(()=>{setState(true)})}>Show Card</button>
   <button onClick={(()=>{setState(false)})}>Show Table</button> */}

   {/* <Uncontrolled></Uncontrolled> */}
   {/* <Crud></Crud> */}
{/* 

<Input/>
<Display/> */}

<Protfilo/>
   {/* <A/> */}
  
 {/* <Header/> */}
   {/* <A1/> */}

{/* <Product/>
<Elctronic/>
     <Navbar/>
 <Routes>
  <Route path="/" element={<Counter />} />
  <Route path="/card" element={<Card />} />
  <Route path="/table" element={<Table />} />
  <Route path="/Product" element={<Product />} />
  <Route path="/electronic" element={<Electronic />} />
  
  <Route path="*" element={<Found />} />
</Routes> */}
{/* <Project/> */}
    </div>
  )
}
export default App;



// import React from "react";
// import { Routes, Route } from "react-router-dom";

// // import Counter from "./comp/Counter";
// import Card from "./comp/Card";
// import Table from "./comp/Table";
// import Product from "./comp/Product";
// import Electronic from "./comp/Electronic";
// import Navbar from "./comp/Navbar";
// import Found from "./comp/Found";

// function App() {
//   return (
//     <div>

//       <Navbar />

//       <Routes>
//         {/* <Route path="/" element={<Counter />} /> */}
//         <Route path="/card" element={<Card />} />
//         <Route path="/table" element={<Table />} />

//         <Route path="/product" element={<Product />}>
//           <Route path="electronic" element={<Electronic />} />
//         </Route>

//         <Route path="*" element={<Found />} />
//       </Routes>

//     </div>
//   );
// }

// export default App;