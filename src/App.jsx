import React, { useState } from "react";
import "./App.css";


export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="counter-container">
      <div className="counter-line">
      <h1 className="counter-title">Counter App</h1>
      <div className="counter-value">{count}</div>
      <div className="button-group">
        <button className="btn increment" onClick={() => setCount(count + 1)}>
          +
        </button>
        <button className="btn decrement" onClick={() => setCount(count - 1)}>
          -
        </button>
        <button className="btn reset" onClick={() => setCount(0)}>
          Reset
        </button>
      </div>
      </div>

    </div>
  );
}
