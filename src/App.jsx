import { useState } from "react";
import "./index.css";

function App() {
  const [count, setCount] = useState(0);

  const increase = () => {
    setCount(count + 1);
  };

  const decrease = () => {
    setCount(count - 1);
  };

  return (
    <div className="container">
      <div className="card">
        <h1>The Counter App</h1>

        <p>
          The count is : <span>{count}</span>
        </p>

        <div className="btns">
          <button onClick={increase}>Increase</button>

          <button onClick={decrease}>Decrease</button>
        </div>
      </div>
    </div>
  );
}

export default App;