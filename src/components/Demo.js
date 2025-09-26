import React, { useMemo } from "react";
import { useState } from "react";
import { nthPrime } from "../utils/helper";
const Demo = () => {
  const [text, setText] = useState(0);
  const [isDarkTheme, setIsDarkTheme] = useState(false);
 

  const prime = useMemo(() => {
    return nthPrime(text);
  },[text]);
  return (
    <div
      className={`m-4 p-2 w-96 border border-black ${
        isDarkTheme ? "bg-black text-white" : "bg-white text-black"
      }`}
    >
      <div>
        <input
          className="border border-black w-60 px-2"
          type="number"
          value={text}
          onChange={(e) => setText(e.target.value)}
        ></input>
      </div>
      <div>
        <h1 className="mt-4 font-bold ">nth Prime:{prime}</h1>
      </div>
      <button
        className="m-10 p-2 bg-purple-600 text-white"
        onClick={() => setIsDarkTheme(!isDarkTheme)}
      >
        Toggle Mode
      </button>
    </div>
  );
};

export default Demo;
