// App.jsx
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, incrementByAmount, reset } from "./features/counter/counterSlice";

const CounterApp = () => {
  const count = useSelector((state) => state.counter.value); // Redux state access
  const dispatch = useDispatch(); // dispatch actions
  const [amount, setAmount] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Redux Toolkit Counter</h1>
      <h2>Count: {count}</h2>

      <div style={{ margin: "20px" }}>
        <button onClick={() => dispatch(increment())} style={{ marginRight: "10px" }}>Increment</button>
        <button onClick={() => dispatch(decrement())} style={{ marginRight: "10px" }}>Decrement</button>
        <button onClick={() => dispatch(reset())}>Reset</button>
      </div>

      <div style={{ marginTop: "20px" }}>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          placeholder="Enter amount"
          style={{ marginRight: "10px" }}
        />
        <button onClick={() => dispatch(incrementByAmount(amount))}>
          Increment by Amount
        </button>
      </div>
    </div>
  );
};

export default CounterApp;
