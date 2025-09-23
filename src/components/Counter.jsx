import { useState } from "react";
import { useEffect } from "react";


const Counter = () => {

    const [count, setCount] = useState(0);

    const increment = () => {
        setCount(count + 1);
    }

    const reset = () => {
        setCount(0);
    }

    const decrement = () => {
        setCount(count - 1);
    }

  return (
    <>
    <div className="justify-items-center  font-sans pt-[40px] bg-pink-400 ">
      <h2 className="text-[15em] m-0">{count}</h2>
      <div className="p-50">
        <button className="p-5 text-[3em] m-10 bg-blue-500 rounded-[5px] hover:bg-blue-700" onClick={decrement}>Decrease</button>
        <button className="p-5 text-[3em] m-10 bg-blue-500 rounded-[5px] hover:bg-blue-700" onClick={reset}>Reset</button>
        <button className="p-5 text-[3em] m-10 bg-blue-500 rounded-[5px] hover:bg-blue-700" onClick={increment}>Increase</button>
      </div>
    </div>
    </>
  )
}

export default Counter