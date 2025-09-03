import React, { useRef, useState, useEffect } from "react";

const Ex6: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>Bài tập 6</h1>
      <h2>Ứng dụng React với Modal và Focus Input</h2>
      <button
        onClick={() => setIsOpen(true)}
        style={{ padding: "10px 20px", backgroundColor: "green", color: "#fff", border: "none", borderRadius: "5px" }}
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
              ref={inputRef}
              type="text"
              placeholder="Nhập tên người dùng"
              style={{ padding: "8px", width: "100%", marginBottom: "15px" }}
            />
            <br />
            <button
              onClick={() => setIsOpen(false)}
              style={{ padding: "8px 15px", backgroundColor: "red", color: "#fff", border: "none", borderRadius: "5px" }}
            >
              Đóng
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Ex6;
