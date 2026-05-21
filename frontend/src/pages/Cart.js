import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import axios from "axios";
import { Modal, notification } from "antd";
import { useState } from "react";
import {FaGooglePay,FaMoneyBillWave,} from "react-icons/fa";
import {SiPhonepe,SiPaytm,} from "react-icons/si";

function Cart() {

  const {cart,increaseQty,decreaseQty,removeItem,clearCart,} = useContext(CartContext);
  const [open, setOpen] = useState(false);
  // TOTAL PRICE
  const total = cart.reduce( (sum, item) => sum + item.price * item.quantity, 0);

  // PLACE ORDER
  const placeOrder = async () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user || !user._id) {
      notification.error({
        message: "Login Required",
        description: "Please login again",
      });
      return;
    }
    const order = {
      userId: user._id,
      items: cart.map((item) => ({
        name: item.name,
        price: item.price,
        image: item.image,
        quantity: item.quantity,
      })),
      total,
    };
    try {
      await axios.post("http://localhost:5000/api/orders", order);
      notification.success({
        message: "Order Placed Successfully 🎉",
      });
      clearCart();
    } catch (error) {
      notification.error({
        message: "Order Failed",
      });
    }
  };

  return (

    <div style={{backgroundColor: "#fff8f0",minHeight: "100vh",padding: "30px",}}>
      <div className="container">
        <div className="text-center mb-5">
          <h4 style={{fontWeight: "bold",color: "#e65100",}} > 🛒 Your Cart </h4>

          <p className="text-muted">Fresh food delivered fast 🚀</p>
        </div>
        {cart.length === 0 ? (
          <div className="text-center mt-5">
            <h3>No items in cart 😔</h3>
          </div>
        ) : (
          <div className="row">
            <div className="col-lg-8">
              {cart.map((item) => (
                <div
                  key={item._id}
                  className="card border-0 shadow-sm mb-4"
                  style={{
                    borderRadius: "20px",
                    overflow: "hidden",
                  }}
                >
                  <div className="row g-0 align-items-center">
                    <div className="col-md-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        style={{
                          width: "100%",
                          height: "180px",
                          objectFit: "cover",
                        }}
                      />
                    </div>
                    <div className="col-md-9">
                      <div className="card-body">
                        <div className="d-flex justify-content-between">
                          <h5 style={{ fontWeight: "bold", }} >  {item.name} </h5>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() =>removeItem(item._id)}
                          >
                            Remove
                          </button>
                        </div>
                        <h5 style={{color: "#e65100",fontWeight: "bold", }}> ₹{item.price}</h5>
                        
                        <div className="d-flex align-items-center mt-3">
                          <button
                            className="btn btn-outline-dark"
                            onClick={() =>
                              decreaseQty(item._id)
                            }
                          >
                            -
                          </button>
                          <span
                            className="mx-3"
                            style={{fontSize: "20px",fontWeight: "bold", }}>
                            {item.quantity}
                          </span>
                          <button
                            className="btn btn-outline-dark"
                            onClick={() =>
                              increaseQty(item._id)
                            }
                          >
                            +
                          </button>
                        </div>
                        <h6 className="mt-3">
                          Item Total :
                          <span
                            style={{
                              color: "#e65100",
                              fontWeight: "bold",
                            }}
                          >
                            {" "}
                            ₹
                            {item.price * item.quantity}
                          </span>
                        </h6>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="col-lg-4">
              <div
                className="card border-0 shadow-lg p-4"
                style={{borderRadius: "20px", position: "sticky",top: "20px",}}>
                <h4 style={{color: "#e65100",fontWeight: "bold",}}> Bill Summary</h4>
                <hr />
                <div className="d-flex justify-content-between">
                  <h5>Items Total</h5>
                  <h6>₹{total}</h6>
                </div>
                <div className="d-flex justify-content-between mt-2">
                  <h6>Delivery Fee</h6>
                  <h6>₹40</h6>
                </div>
                <hr />
                <div className="d-flex justify-content-between">
                  <h5>Total Pay</h5>
                  <h4 style={{color: "#e65100", fontWeight: "bold",}}> ₹{total + 40} </h4>
                </div>
                <button
                  className="btn mt-4 w-100"
                  style={{background:"linear-gradient(to right, #ff6f00, #ff9800)", color: "white", padding: "14px",borderRadius: "14px",
                    fontWeight: "bold",fontSize: "18px",border: "none", }}
                   onClick={() => setOpen(true)}
                >
                  Proceed To Pay
                </button>
                <Modal open={open} footer={null} onCancel={() => setOpen(false)} centered >
                  <div className="text-center">
                    <h2 style={{color: "#e65100", fontWeight: "bold",}}> Payment Options</h2>
                    <p className="text-muted mb-4">Select your preferred payment method </p>
                  </div>
                  <button
                    className="btn w-100 mb-3"
                    style={{
                      backgroundColor: "#fff3e0",
                      border: "2px solid #ff9800",
                      padding: "14px",
                      borderRadius: "14px",
                      fontWeight: "bold",
                      fontSize: "17px",
                    }}
                    onClick={async () => {
                      await placeOrder();
                      setOpen(false);
                      notification.success({
                        message: "Order Placed Successfully 🎉",
                        description: "Cash On Delivery Selected",
                      });
                    }}
                  >
                    <FaMoneyBillWave size={22} /> Cash On Delivery
                  </button>
                  <button
                    className="btn btn-light w-100 mb-3"
                    style={{
                      border: "1px solid #ddd",
                      padding: "14px",
                      borderRadius: "14px",
                      fontWeight: "bold",
                      fontSize: "17px",
                    }}
                    onClick={async () => {

                      notification.success({
                        message: "Google Pay Payment Successful ✅",
                      });
                      await placeOrder();
                      setOpen(false);
                    }}
                  >
                    <FaGooglePay size={28} /> Google Pay
                  </button>
                  <button
                    className="btn btn-light w-100 mb-3"
                    style={{
                      border: "1px solid #ddd",
                      padding: "14px",
                      borderRadius: "14px",
                      fontWeight: "bold",
                      fontSize: "17px",
                    }}
                    onClick={async () => {
                      notification.success({
                        message: "PhonePe Payment Successful ✅",
                      });
                      await placeOrder();
                      setOpen(false);
                    }}
                  >
                    <SiPhonepe size={22} color="#5f259f" /> PhonePe
                  </button>
                  <button
                    className="btn btn-light w-100"
                    style={{
                      border: "1px solid #ddd",
                      padding: "14px",
                      borderRadius: "14px",
                      fontWeight: "bold",
                      fontSize: "17px",
                    }}
                    onClick={async () => {
                      notification.success({
                        message: "Paytm Payment Successful ✅",
                      });
                      await placeOrder();
                      setOpen(false);
                    }}
                  >
                    <SiPaytm size={22} color="#00baf2" /> Paytm
                  </button>
                </Modal>
              </div>

            </div>

          </div>

        )}

      </div>

    </div>

  );
}

export default Cart;