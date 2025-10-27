"use client";
import { useState } from "react";

export default function Counter({ initialCount = 0, initialStep = 1 }) {
  const [count, setCount] = useState(initialCount);
  const [step, setStep] = useState(initialStep);

  let disableDecrement = count - step < 0;

  return (
    <div>
      <label>
        Step:
        <input
          type="number"
          min="1"
          value={step}
          onChange={(e) => {
            let value = Math.max(1, +e.target.value);
            setStep(value);
          }}
          style={{ marginLeft: "0.5rem" }}
        />
      </label>

      <div aria-live="polite">Count: {count}</div>

      <button onClick={() => setCount(c => c + step)}>+{step}</button>
      <button
        onClick={() => setCount(c => Math.max(0, c - step))}
        disabled={disableDecrement}
      >
        -{step}
      </button>
      <button onClick={() => setCount(initialCount)}>Reset</button>
    </div>
  );
}
