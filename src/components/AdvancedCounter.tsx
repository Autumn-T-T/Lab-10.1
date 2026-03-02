import React, { useState, useEffect } from "react";

const AdvancedCounter: React.FC = () => {
  // ------------------------
  // State
  // ------------------------
  const [count, setCount] = useState<number>(() => {
    const saved = localStorage.getItem("count");
    return saved ? JSON.parse(saved) : 0;
  });

  const [history, setHistory] = useState<number[]>([count]);
  const [step, setStep] = useState<number>(1);
  const [isSaving, setIsSaving] = useState<boolean>(false);

  // ------------------------
  // Counter Handlers
  // ------------------------
  const increment = () => {
    setCount(prev => prev + step);
  };

  const decrement = () => {
    setCount(prev => prev - step);
  };

  const reset = () => {
    setCount(0);
    setHistory([0]);
  };

  // ------------------------
  // Track History
  // ------------------------
  useEffect(() => {
    setHistory(prev => [...prev, count]);
  }, [count]);

  // ------------------------
  // Auto-Save with Cleanup
  // ------------------------
  useEffect(() => {
    setIsSaving(true);

    const timeout = setTimeout(() => {
      localStorage.setItem("count", JSON.stringify(count));
      setIsSaving(false);
    }, 500); // simulate async save delay

    // Cleanup prevents race conditions
    return () => clearTimeout(timeout);
  }, [count]);

  // ------------------------
  // Keyboard Event Listeners
  // ------------------------
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp") {
        setCount(prev => prev + step);
      }
      if (e.key === "ArrowDown") {
        setCount(prev => prev - step);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    // Cleanup on unmount
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [step]);

  // ------------------------
  // Render
  // ------------------------
  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>Advanced Counter</h1>

      <h2>Current Count: {count}</h2>

      <button onClick={decrement}>Decrement</button>
      <button onClick={increment} style={{ marginLeft: "10px" }}>
        Increment
      </button>
      <button onClick={reset} style={{ marginLeft: "10px" }}>
        Reset
      </button>

      <div style={{ marginTop: "20px" }}>
        <label>
          Step Value:
          <input
            type="number"
            value={step}
            onChange={(e) => setStep(Number(e.target.value))}
            style={{ marginLeft: "10px", width: "60px" }}
          />
        </label>
      </div>

      <div style={{ marginTop: "20px" }}>
        {isSaving ? <p>Saving...</p> : <p>Changes saved.</p>}
      </div>

      <div style={{ marginTop: "20px" }}>
        <h3>Count History:</h3>
        <p>{history.join(", ")}</p>
      </div>

      <p style={{ marginTop: "20px", fontStyle: "italic" }}>
        Use ArrowUp to increment and ArrowDown to decrement.
      </p>
    </div>
  );
};

export default AdvancedCounter;