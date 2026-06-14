import React from "react";

const CounterButtons = ({ increment, decrement, reset }) => {
  return (
    <div className="btn-container">
      <button className="btn increment" onClick={increment}>
        Increment
      </button>

      <button className="btn decrement" onClick={decrement}>
        Decrement
      </button>

      <button className="btn reset" onClick={reset}>
        Reset
      </button>
    </div>
  );
};

export default CounterButtons;