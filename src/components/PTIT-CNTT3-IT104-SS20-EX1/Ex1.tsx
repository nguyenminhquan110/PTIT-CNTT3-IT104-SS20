import React, { useState } from "react";

export default function Ex1() {
  const [inputValue, setInputValue] = useState("");

  return (
    <div style={{ maxWidth: 400, margin: "20px auto", textAlign: "center" }}>
        <h1>Bài tập 1</h1>
      <h2>Kiểm tra độ dài chuỗi nhập vào</h2>
      <input
        type="text"
        placeholder="Nhập vào đây"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        style={{
          width: "100%",
          padding: "8px",
          border: "1px solid #ccc",
          borderRadius: "5px",
        }}
      />
      {inputValue.length > 5 && (
        <p
          style={{
            color: "red",
            marginTop: "10px",
            border: "1px solid red",
            borderRadius: "5px",
            padding: "5px",
          }}
        >
          Chuỗi nhập vào dài hơn 5 ký tự!
        </p>
      )}
    </div>
  );
}
