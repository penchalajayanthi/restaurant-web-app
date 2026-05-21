import { useEffect, useState } from "react";
import axios from "axios";
import { notification, Spin } from "antd";
import {FaBoxOpen,FaCheckCircle,} from "react-icons/fa";

function Orders() {

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      notification.error({
        message: "Please Login",
      });
      return;
    }

    axios.get(`http://localhost:5000/api/orders/${user._id}`).then((res) => {
        setOrders(res.data);
        setLoading(false);
      })
      .catch(() => {
        notification.error({
          message: "Failed to Load Orders",
        });
        setLoading(false);
      });
  }, []);
  if (loading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{height: "100vh",}}
      >
        <Spin size="large" />
      </div>

    );
  }

  return (
    <div style={{backgroundColor: "#fff8f0",minHeight: "100vh", padding: "30px", }} >
      <div className="container">
        <div className="text-center mb-5">
          <h5 style={{color: "#e65100",fontWeight: "bold",}}>📦 My Orders </h5>
          <p className="text-muted"> Track your delicious food orders 🚀 </p>
        </div>
        {orders.length === 0 ? (
          <div className="text-center mt-1">
            <FaBoxOpen size={70} color="#ff9800"/>
            <h3 className="mt-4"> No Orders Yet 😔 </h3>
            <p className="text-muted"> Start ordering your favorite food </p>
          </div>
        ) : (
          <div className="row">
            {orders.map((order, i) => (
              <div className="col-lg-6 mb-4" key={i} >
                <div
                  className="card border-0 shadow-lg h-70"
                  style={{borderRadius: "22px", overflow: "hidden", }}
                >
                  <div style={{background: "linear-gradient(to right, #ff6f00, #ff9800)", padding: "18px", color: "white"}} >
                    <div className="d-flex justify-content-between align-items-center">
                      <h4 style={{fontWeight: "bold", }} > Order #{i + 1} </h4>

                      <span  style={{backgroundColor: "white", color: "#e65100",padding:"6px 14px",borderRadius: "20px", fontWeight: "bold", fontSize: "14px", }}>
                        Delivered
                      </span>
                    </div>
                  </div>
                  <div className="card-body">
                    <p className="text-muted" style={{fontSize: "14px",}}>
                      Ordered on:
                      {" "}
                      {new Date( order.date ).toDateString()}
                    </p>
                    <hr />

                    <h5 style={{ color: "#e65100", fontWeight: "bold", }} >  Ordered Items </h5>
                    {order.items.map(
                      (item, index) => (
                        <div key={index} className="d-flex justify-content-between align-items-center mt-3">
                          <div className="d-flex align-items-center">
                            <img
                              src={item.image}
                              alt={item.name}
                              style={{width: "70px", height: "70px",objectFit: "cover", borderRadius: "12px", marginRight: "15px", }}
                            />
                            <div>
                              <h6 style={{ margin: 0,fontWeight:"bold",}} > {item.name}</h6>
                              <small className="text-muted">
                                Qty :
                                {" "}
                                {item.quantity}
                              </small>
                            </div>
                          </div>
                          <h6 style={{color: "#e65100",  fontWeight: "bold",}}>
                            ₹{item.price * item.quantity}
                          </h6>
                        </div>
                      )
                    )}
                    <hr />
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <h5 style={{fontWeight: "bold",}}>   Total</h5>
                        <h4 style={{   color: "#e65100", fontWeight: "bold",}}>  ₹{order.total} </h4>
                      </div>
                      <div className="text-success" style={{ fontWeight: "bold",}}>
                        <FaCheckCircle />
                        {" "}
                        Paid
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
export default Orders;