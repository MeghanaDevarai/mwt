
import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => (
  <nav style={{ background: "#222", padding: "10px" }}>
    <Link to="/" style={{ color: "white", marginRight: "20px" }}>Place Order</Link>
    <Link to="/track" style={{ color: "white", marginRight: "20px" }}>Track Order</Link>
    <Link to="/orders" style={{ color: "white" }}>All Orders</Link>
  </nav>
);

export default Navbar;
