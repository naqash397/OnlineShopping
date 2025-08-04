import React, { useEffect, useState, useRef } from "react";

function Counter({ end, label }) {
  const [count, setCount] = useState(0);
  const startRef = useRef(0);

  useEffect(() => {
    const duration = 2000; // 2 seconds
    const incrementTime = 10;
    const totalSteps = duration / incrementTime;
    const increment = end / totalSteps;

    const interval = setInterval(() => {
      startRef.current += increment;
      if (startRef.current >= end) {
        setCount(end);
        clearInterval(interval);
      } else {
        setCount(Math.ceil(startRef.current));
      }
    }, incrementTime);

    return () => clearInterval(interval);
  }, [end]);

  return (
    <div className="mb-6 text-center">
      <h1 className="text-4xl font-bold text-blue-700">{count}</h1>
      <p className="text-sm mt-2 text-gray-600">{label}</p>
    </div>
  );
}

export default Counter;
