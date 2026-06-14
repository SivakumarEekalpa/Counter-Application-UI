import React, { useState } from "react";
import CounterButtons from "./components/CounterButtons";
import "./App.css";

const App = () => {
  const [count, setCount] = useState(0);

  const incrementCount = () => {
    setCount(count + 1);
  };

  const decrementCount = () => {
    setCount(count - 1);
  };

  const resetCount = () => {
    setCount(0);
  };

  return (
    <div className="container">
      <h1>Counter App</h1>

      <h2 className="count">{count}</h2>

      <CounterButtons
        increment={incrementCount}
        decrement={decrementCount}
        reset={resetCount}
      />
    </div>
  );
};

export default App;