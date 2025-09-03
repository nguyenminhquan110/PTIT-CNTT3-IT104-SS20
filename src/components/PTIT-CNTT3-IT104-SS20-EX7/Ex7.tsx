import React, { useEffect, useRef, useState } from "react";

export default function Ex7() {
  const [isOpen, setIsOpen] = useState(false);
  const usernameRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && usernameRef.current) {
      usernameRef.current.focus();
    }
  }, [isOpen]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && passwordRef.current) {
      passwordRef.current.focus();
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>Bài tập 7</h1>
      <h2>Ứng dụng React với Modal đăng nhập</h2>
      <button
        onClick={() => setIsOpen(true)}
        style={{
          padding: "10px 20px",
          backgroundColor: "green",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
        }}
      >
        Mở Modal
      </button>

      {isOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              backgroundColor: "#fff",
              padding: "20px",
              borderRadius: "10px",
              minWidth: "300px",
              textAlign: "center",
            }}
          >
            <h3>Đăng nhập</h3>
            <input
              ref={usernameRef}
              type="text"
              placeholder="Tên người dùng"
              onKeyDown={handleKeyDown}
              style={{ padding: "8px", width: "100%", marginBottom: "10px" }}
            />
            <input
              ref={passwordRef}
              type="password"
              placeholder="Mật khẩu"
              style={{ padding: "8px", width: "100%", marginBottom: "15px" }}
            />
            <br />
            <button
              onClick={() => setIsOpen(false)}
              style={{
                padding: "8px 15px",
                backgroundColor: "red",
                color: "#fff",
                border: "none",
                borderRadius: "5px",
              }}
            >
              Đóng
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
