
import React, { useState } from "react";

const PlaceOrder = ({ orders, setOrders }) => {
  const [orderId, setOrderId] = useState("");
  const [productName, setProductName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newOrder = {
      orderId,
      productName,
      status: "Order Placed"
    };

    setOrders([...orders, newOrder]);
    setOrderId("");
    setProductName("");
    alert("Order Placed!");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Place Order</h2>
      <form onSubmit={handleSubmit}>
        <input value={orderId} onChange={(e)=>setOrderId(e.target.value)} placeholder="Order ID" required />
        <input value={productName} onChange={(e)=>setProductName(e.target.value)} placeholder="Product Name" required />
        <button>Place Order</button>
      </form>
    </div>
  );
};

export default PlaceOrder;
