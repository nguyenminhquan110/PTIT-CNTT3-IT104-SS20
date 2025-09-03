import React, { useReducer } from "react";

const reducer = (state: any, action: any) => {
  switch (action.type) {
    case "SET_NAME":
      return { ...state, name: action.payload };
    case "SET_EMAIL":
      return { ...state, email: action.payload };
    default:
      return state;
  }
};

const Ex8: React.FC = () => {
  const [state, dispatch] = useReducer(reducer, { name: "", email: "" });

  return (
    <div style={{ maxWidth: 400, margin: "20px auto", padding: 20, border: "1px solid #ccc", borderRadius: 8 }}>
        <h1>Bài tập 8</h1>
      <h2 style={{ textAlign: "center" }}>User Information Form</h2>

      <div style={{ marginBottom: 10 }}>
        <label>Tên: </label>
        <input
          type="text"
          value={state.name}
          onChange={(e) => dispatch({ type: "SET_NAME", payload: e.target.value })}
          style={{ width: "100%", padding: 5 }}
        />
      </div>

      <div style={{ marginBottom: 10 }}>
        <label>Email: </label>
        <input
          type="email"
          value={state.email}
          onChange={(e) => dispatch({ type: "SET_EMAIL", payload: e.target.value })}
          style={{ width: "100%", padding: 5 }}
        />
      </div>

      <div style={{ marginTop: 15, padding: 10, border: "1px solid #ddd", borderRadius: 5 }}>
        <h3>Thông tin người dùng:</h3>
        <p><b>Tên:</b> {state.name || "(Chưa nhập)"}</p>
        <p><b>Email:</b> {state.email || "(Chưa nhập)"}</p>
      </div>
    </div>
  );
};

export default Ex8;
