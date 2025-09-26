import React, { useRef, useState } from "react";


const Demo2 = () => {
    const [stateNumber,setStateNumber]=useState(0)
const ref=useRef(0)
  let x = 10;
  return (
    <div className="m-4 p-2 bg-slate-100 border border-black w-96">
      <div>
        <button className="bg-green-200 p-2 m-4" onClick={()=>{x=x+1}}>Increase X</button>
        <h1 className="font-bold text-xl">Let = {x}</h1>
      </div>
      <div>
        <h1 className="font-bold text-xl">State = {stateNumber}</h1>
        <button className="bg-green-200 p-2 m-4" onClick={()=>{setStateNumber(stateNumber+1)}}>Increase State</button>
      </div>
    </div>
  );
};

export default Demo2;
