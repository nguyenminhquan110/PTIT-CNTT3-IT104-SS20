import React, { useState, useEffect } from "react";

export default function Ex4() {
  const [name, setName] = useState("");

  useEffect(() => {
    if (name) {
      document.title = `Xin chào, ${name}`;
    } else {
      document.title = "Trang mặc định";
    }
  }, [name]);

  return (
    <div style={{ maxWidth: 400, margin: "20px auto", textAlign: "center" }}>
        <h1>Bài tập 4</h1>
      <h2>Chào mừng bạn đến với trang của chúng tôi!</h2>
      <input
        type="text"
        placeholder="Nhập tên của bạn"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{
          width: "100%",
          padding: "8px",
          marginTop: "10px",
          border: "1px solid #ccc",
          borderRadius: "5px",
        }}
      />
      <p style={{ marginTop: "10px", color: "#555" }}>
        Tiêu đề trang sẽ thay đổi khi bạn nhập tên vào trường trên.
      </p>
    </div>
  );
}
