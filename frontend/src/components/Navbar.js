import { useNavigate } from "react-router-dom";
import { Modal, notification } from "antd";
import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import {FiLogOut,FiHome,FiShoppingCart, FiPackage,} from "react-icons/fi";
import { Tooltip } from "antd";

function Navbar() {
    const navigate = useNavigate();
    const [loadingPage, setLoadingPage] = useState("");
    const [darkMode, setDarkMode] = useState(false);
    const { cart } = useContext(CartContext);

    const user = JSON.parse(localStorage.getItem("user"));
    const activeStyle = {
        backgroundColor: "#ff9800",
        color: "white",
        border: "none",
    };
    const handleNav = (path, name) => {
        setLoadingPage(name);

        setTimeout(() => {
            navigate(path);
            setLoadingPage("");
        }, 400);
    };

    const logout = () => {
        Modal.confirm({
            title: "Logout Confirmation",
            content: "Are you sure you want to logout?",
            okText: "Yes",
            cancelText: "No",
            centered: true,
            okButtonProps: {
                style: {
                    backgroundColor: "#ff9800",
                    borderColor: "#ff9800",
                },
            },
            onOk() {
                setLoadingPage("logout");
                setTimeout(() => {
                    localStorage.removeItem("user");
                    notification.success({
                        message: "Logged Out Successfully 👋",
                    });
                    window.location.href = "/login";
                }, 300);
            },
            onCancel() {
                notification.info({
                    message: "Logout Cancelled",
                });
            },
        });
    };

    return (

        <nav
            className="navbar navbar-expand-lg px-4 py-3 shadow"
            style={{background: "linear-gradient(to right, #ff6f00, #ff9800)",}}
        >
            <div className="container-fluid">
                <span
                    className="navbar-brand fw-bold"
                    style={{
                        cursor: "pointer",
                        color: darkMode ? "#ffc107" : "#e65100",
                        fontSize: "24px",
                    }}
                    onClick={() => handleNav("/", "Home")}
                >
                    🍕 Foodies
                </span>
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarContent"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Navbar Links */}
                <div
                    className="collapse navbar-collapse justify-content-end"
                    id="navbarContent"
                >
                    <div className="d-flex align-items-center flex-wrap gap-2">

                        {/* Welcome User */}
                        <span className={`fw-semibold me-2 ${darkMode ? "text-light" : "text-dark" }`} >
                            👋 Hi, {user?.name || "User"}
                        </span>

                        {/* HOME ICON */}
                        <Tooltip title="Home">
                            <div
                                onClick={() => handleNav("/", "Home")}
                                style={{
                                    width: "45px",
                                    height: "45px",
                                    borderRadius: "50%",
                                    backgroundColor:
                                        window.location.pathname === "/"
                                            ? "#fff3e0"
                                            : "#ff9800",
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    cursor: "pointer",
                                    transition: "0.3s",
                                    border: "2px solid #ff9800",
                                    color:
                                        window.location.pathname === "/"
                                            ? "black"
                                            : "white",
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform =
                                        "scale(1.08)";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform =
                                        "scale(1)";
                                }}
                            >
                                <FiHome size={22} />
                            </div>
                        </Tooltip>
                        {/* CART ICON */}
                        <Tooltip title="Cart">
                            <div
                                onClick={() => handleNav("/cart", "Cart")}
                                style={{
                                    width: "45px",
                                    height: "45px",
                                    borderRadius: "50%",
                                    backgroundColor:
                                        window.location.pathname === "/cart"
                                            ? "#fff3e0"
                                            : "#ff9800",
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    cursor: "pointer",
                                    transition: "0.3s",
                                    border: "2px solid #ff9800",
                                    position: "relative",
                                    color:
                                        window.location.pathname === "/cart"
                                            ? "black"
                                            : "white",
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform =
                                        "scale(1.08)";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform =
                                        "scale(1)";
                                }}
                            >
                                <FiShoppingCart size={22} />
                                {/* CART COUNT */}
                                {cart.length > 0 && (
                                    <span
                                        style={{
                                            position: "absolute",
                                            top: "-5px",
                                            right: "-5px",
                                            backgroundColor: "red",
                                            color: "white",
                                            borderRadius: "50%",
                                            width: "20px",
                                            height: "20px",
                                            fontSize: "12px",
                                            display: "flex",
                                            justifyContent: "center",
                                            alignItems: "center",
                                            fontWeight: "bold",
                                        }}
                                    >
                                        {cart.length}
                                    </span>
                                )}
                            </div>
                        </Tooltip>
                        {/* ORDERS ICON */}
                        <Tooltip title="Orders">
                            <div
                                onClick={() => handleNav("/orders", "Orders")}
                                style={{
                                    width: "45px",
                                    height: "45px",
                                    borderRadius: "50%",
                                    backgroundColor:
                                        window.location.pathname === "/orders"
                                            ? "#fff3e0"
                                            : "#ff9800",
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    cursor: "pointer",
                                    transition: "0.3s",
                                    border: "2px solid #ff9800",
                                    color:
                                        window.location.pathname === "/orders"
                                            ? "black"
                                            : "white",
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform =
                                        "scale(1.08)";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform =
                                        "scale(1)";
                                }}
                            >
                                <FiPackage size={22} />
                            </div>
                        </Tooltip>
                        {/* LOGOUT ICON */}
                        <Tooltip title="Logout">
                            <div
                                onClick={logout}
                                style={{
                                    width: "45px",
                                    height: "45px",
                                    borderRadius: "50%",
                                    backgroundColor: "transparent",
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    cursor: "pointer",
                                    transition: "0.3s",
                                    border: "2px solid transparent",
                                    color: "white",
                                }}
                                onMouseEnter={(e) => {

                                    e.currentTarget.style.backgroundColor =
                                        "#fff3e0";

                                    e.currentTarget.style.color =
                                        "#ff9800";

                                    e.currentTarget.style.transform =
                                        "scale(1.08)";

                                }}
                                onMouseLeave={(e) => {

                                    e.currentTarget.style.backgroundColor =
                                        "transparent";

                                    e.currentTarget.style.color =
                                        "white";

                                    e.currentTarget.style.transform =
                                        "scale(1)";

                                }}
                            >
                                <FiLogOut size={22} />
                            </div>
                        </Tooltip>
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;