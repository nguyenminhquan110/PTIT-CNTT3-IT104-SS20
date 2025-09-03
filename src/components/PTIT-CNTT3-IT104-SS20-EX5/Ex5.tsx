import React, { useState, useEffect } from "react";

export default function Ex5() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);

    return () => {
      clearInterval(timer);
      console.log("Timer đã được dọn dẹp!");
    };
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
        <h1>Bài tập 5</h1>
      <h2>Bộ đếm thời gian</h2>
      <p>Giá trị: {count}</p>
    </div>
  );
}
