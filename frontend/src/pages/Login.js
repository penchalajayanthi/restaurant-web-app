import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { notification } from "antd";

function Login({ setUser }) {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);
  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login",data);
      localStorage.setItem("user",JSON.stringify(res.data));
      setUser(res.data);
      notification.success({
        message: "Login Successful 🎉",
        description: "Welcome back!",
      });
      navigate("/");
      console.log(res.data);
    } catch (err) {
      notification.error({
        message: "Login Failed ❌",
        description: err.response.data.message,
      });
    }
  };

  return (

    <div className={`d-flex justify-content-center align-items-center vh-100 px-3 ${darkMode ? "bg-dark text-light" : ""}`}
      style={{
        backgroundImage:"url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
      }}
    >
      <div style={{ position: "absolute", inset: 0, background: darkMode ? "rgba(0,0,0,0.75)" : "rgba(0,0,0,0.45)", }}></div>
      <div className={`card shadow-lg border-0 position-relative ${darkMode ? "bg-dark text-light" : ""}`}
        style={{ width: "100%", maxWidth: "420px", borderRadius: "20px", zIndex: 2,backdropFilter: "blur(10px)", background: darkMode ? "rgba(33,37,41,0.9)" : "rgba(255,255,255,0.92)",}}
      >
        <div className="card-body p-4 p-md-5">
          <div className="text-center mb-4">
            <div style={{ fontSize: "55px" }}>🍔 </div>
            <h2 style={{fontWeight: "bold",}}> Foodies Restaurant</h2>
            <p className="text-muted">Login to continue your food journey   </p>
          </div>
          <form onSubmit={handleSubmit}>
            <input
              type="email"
              className="form-control mb-3"
              placeholder="Enter Email"
              value={data.email}
              onChange={(e) => setData({ ...data,email: e.target.value, }) }
            />

            <input
              type="password"
              className="form-control mb-4"
              placeholder="Enter Password"
              value={data.password}
              onChange={(e) =>
                setData({...data,password: e.target.value,}) }
            />

            <button
              type="submit"
              className="btn w-100"
              style={{backgroundColor: "#e65100",color: "white",ontWeight: "bold",borderRadius: "12px",padding: "10px",fontSize: "17px",}}
            >
              Login
            </button>
          </form>

          <p className="text-center mt-4 mb-0">
            New User?{" "}
            <span
              style={{color: darkMode ? "#ffc107" : "#e65100",cursor: "pointer",fontWeight: "bold",}}
              onClick={() => navigate("/register")}
            >
              Register
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;