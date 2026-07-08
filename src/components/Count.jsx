import { useState } from "react";

export default function Count() {
  const [count, setCount] = useState(0);
  const handleIncrement = () => {
    setCount(prev => prev + 1);
  }
  const handleDecrement = () => {
    setCount(count - 1);
  }
  return (
    <div>
        <h1>Count: {count}</h1>
        <button onClick={handleDecrement}>-</button>
        <button onClick={handleIncrement}>+</button>
    </div>
  )
}
