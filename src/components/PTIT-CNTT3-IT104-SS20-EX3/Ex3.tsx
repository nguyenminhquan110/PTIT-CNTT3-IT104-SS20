import React, { useEffect } from "react";

export default function Ex3() {
  useEffect(() => {
    console.log("Component đã được render lần đầu!");
  }, []);

  return (
    <div style={{ 
        margin: "20px auto",
         textAlign: "center"
          }}>
            <h1>Bài tập 3</h1>
      <h2 style={{ 
        border: "1px solid black",
         display: "inline-block",
          padding: "10px"
           }}>
        Chào mừng bạn đến với ứng dụng của chúng tôi!
      </h2>
    </div>
  );
}
