
import React from "react";

const OrderStatus = ({ status }) => {
  if (!status) return null;
  return <h3 style={{ marginTop: "20px" }}>Order Status: {status}</h3>;
};

export default OrderStatus;
