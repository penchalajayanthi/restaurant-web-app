import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { notification } from "antd";
import {FaEye,FaEyeSlash,} from "react-icons/fa";

function Register({ setUser }) {

  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword,setShowConfirmPassword] =useState(false);
  const [passwordError,setPasswordError] = useState("");
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    confirmpassword: "",
  });
  const isFormValid =
    data.name.trim() !== "" &&
    data.email.trim() !== "" &&
    data.password.trim() !== "" &&
    data.confirmpassword.trim() !== "" &&
    data.password === data.confirmpassword;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (data.password !== data.confirmpassword) {
      notification.error({
        message: "Password Mismatch ❌",
        description:
          "Passwords do not match",
      });
      return;
    }
    try {
      const userData = {
        name: data.name,
        email: data.email,
        password: data.password,
      };
      const res = await axios.post("http://localhost:5000/api/auth/register", userData);
      notification.success({
        message: "Registration Successful 🎉",
        description:
          "Welcome to Foodies Restaurant",
      });
      localStorage.setItem( "user",JSON.stringify(res.data.user) );
      setUser(res.data.user);
      navigate("/");
    } catch (err) {
      notification.error({
        message: "Registration Failed ❌",
        description:
          err.response?.data?.message ||
          "Server Error",
      });
    }
  };

  return (
    <>
      <ToastContainer position="top-center" />

      <div
        className={`d-flex justify-content-center align-items-center vh-100 px-3 ${darkMode? "bg-dark text-light": "" }`}
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836')",
          backgroundSize: "cover",backgroundPosition: "center",position: "relative", }}
      >
        <div style={{ position: "absolute",inset: 0,background: darkMode ? "rgba(0,0,0,0.7)" : "rgba(0,0,0,0.45)", }} ></div>
        <div className={`card shadow-lg border-0 position-relative ${darkMode ? "bg-dark text-light" : "" }`}
          style={{ width: "100%", maxWidth: "420px", borderRadius: "20px", zIndex: 2, backdropFilter: "blur(8px)",
            background: darkMode ? "rgba(33,37,41,0.9)" : "rgba(255,255,255,0.92)", }}
        >
          <div className="card-body p-4 p-md-4">
            <div className="text-center mb-4">
              <div  style={{fontSize: "50px",}}> 🍕 </div>
              <h2 style={{fontWeight: "bold",color: darkMode? "#ffc107": "#e65100",}}>
                Foodies Restaurant
              </h2>
              <p className="text-muted">
                Create your foodie account
              </p>
            </div>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                className="form-control mb-3"
                placeholder="Enter Name"
                value={data.name}
                onChange={(e) => setData({ ...data,name: e.target.value,})}
              />

              <input
                type="email"
                className="form-control mb-3"
                placeholder="Enter Email"
                value={data.email}
                onChange={(e) => setData({ ...data, email: e.target.value, }) }
              />
              <div className="position-relative mb-3" >
                <input
                  type={showPassword  ? "text"  : "password"}
                  className="form-control"
                  placeholder="Enter Password"
                  value={data.password}
                  onChange={(e) =>setData({ ...data,password: e.target.value,})}
                />
                <span
                  onClick={() =>setShowPassword( !showPassword)}
                  style={{position: "absolute", right: "15px", top: "50%",transform:"translateY(-50%)",
                    cursor: "pointer",color: "#777", }}
                >
                  {showPassword? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
              <div className="position-relative mb-4" >
                <input
                  type={showConfirmPassword ? "text" : "password" }
                  className="form-control"
                  placeholder="Confirm Password"
                  value={data.confirmpassword}
                  onChange={(e) => {
                    const value = e.target.value;
                    setData({ ...data, confirmpassword: value, });
                    if ( data.password && value && data.password !== value ) {
                      setPasswordError( "Passwords do not match" );
                    } else {
                      setPasswordError("");
                    }
                  }}
                />
                <span onClick={() =>setShowConfirmPassword( !showConfirmPassword)}
                  style={{ position: "absolute", right: "15px", top: "50%",transform:"translateY(-50%)",cursor: "pointer",color: "#777", }}
                >
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>
              {passwordError && (
                <p style={{ color: "red", fontSize: "14px", marginTop: "-10px", marginBottom: "15px", fontWeight: "500",}}>
                  ❌ {passwordError}
                </p>

              )}
              <button
                type="submit"
                disabled={!isFormValid}
                className="btn w-100"
                style={{ backgroundColor: isFormValid ? "#e65100" : "#999", color: "white",
                  fontWeight: "bold", borderRadius: "12px", padding: "10px", fontSize: "17px", border: "none",
                  cursor: isFormValid ? "pointer" : "not-allowed", transition: "0.3s",
                }}
              >
                Register
              </button>
            </form>
            <p className="text-center mt-4 mb-0">
              Already have an account?{" "}
              <span
                style={{color: darkMode ? "#ffc107" : "#e65100",cursor: "pointer", fontWeight: "bold",}}
                onClick={() => navigate("/login")}
              >
                Login
              </span>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Register;