import React, { useState } from "react";

export default function Ex2() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ maxWidth: 400, margin: "20px auto", padding: "20px", border: "1px solid #ddd", borderRadius: "10px" }}>
        <h1>Bài tập 2</h1>
      <h3>Thông tin người dùng</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nhập tên"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "10px", borderRadius: "5px", border: "1px solid #ccc" }}
        />
        <input
          type="email"
          placeholder="Nhập email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "10px", borderRadius: "5px", border: "1px solid #ccc" }}
        />
        <button
          type="submit"
          style={{ background: "green", color: "white", padding: "8px 16px", border: "none", borderRadius: "5px" }}
        >
          Gửi
        </button>
      </form>

      {submitted && (
        <div style={{ marginTop: "15px", padding: "10px", background: "#e6ffe6", borderRadius: "5px" }}>
          <p><b>Tên:</b> {name}</p>
          <p><b>Email:</b> {email}</p>
        </div>
      )}
    </div>
  );
}
