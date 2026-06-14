import { useEffect, useState, useContext } from "react";
import { CartContext } from "../context/CartContext";

function OrderTracking() {

  const { clearCart } = useContext(CartContext);

  const [order, setOrder] = useState(null);

  useEffect(() => {

    const data = JSON.parse(localStorage.getItem("order"));
    setOrder(data);

    if (data) {

      setTimeout(() => {
        setOrder(prev => ({ ...prev, status: "Preparing" }));
      }, 3000);

      setTimeout(() => {
        setOrder(prev => ({ ...prev, status: "On the way" }));
      }, 6000);

      setTimeout(() => {
        setOrder(prev => ({ ...prev, status: "Delivered" }));

       
        alert("Your order has been delivered");

      
        clearCart();

       
        localStorage.removeItem("order");

      }, 10000);
    }

  }, []);

  if (!order) {
    return (
      <h2 className="text-center mt-10">
        No Order Found
      </h2>
    );
  }

  return (
    <div className="text-center mt-10">

      <h1 className="text-3xl font-bold">
        Order Tracking
      </h1>
      <img
  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-J25gK9RBhHPQWf4k9QwWt8vM7ll940B-HA&s"
  className="w-72 mx-auto mt-5"
/>

      <p className="mt-5 text-xl">
        Status: {order.status}
      </p>

      <p className="mt-3">
        Time: {order.time}
      </p>

    </div>
  );
}

export default OrderTracking;