
import React, { useState } from "react";
import OrderStatus from "./OrderStatus";

const TrackOrder = ({ orders }) => {
  const [searchId, setSearchId] = useState("");
  const [status, setStatus] = useState(null);

  const handleTrack = (e) => {
    e.preventDefault();
    const found = orders.find(o => o.orderId === searchId);
    setStatus(found ? "Shipped" : "Order Not Found");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Track Order</h2>
      <form onSubmit={handleTrack}>
        <input value={searchId} onChange={(e)=>setSearchId(e.target.value)} placeholder="Order ID" required />
        <button>Track</button>
      </form>
      <OrderStatus status={status} />
    </div>
  );
};

export default TrackOrder;
