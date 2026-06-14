import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Cart() {

  const { cart, removeFromCart } = useContext(CartContext);
  const navigate = useNavigate();

  const placeOrder = () => {

    const order = {
      items: cart,
      status: "Pending",
      time: new Date().toLocaleString()
    };

    localStorage.setItem("order", JSON.stringify(order));

    alert("Order Placed Successfully!");

    navigate("/order");
  };

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold text-center mb-5">
        Your Cart
      </h1>

      {cart.map((item) => (
        <div key={item.id} className="border p-3 mb-3">
          <h2>{item.title}</h2>

          <button
            onClick={() => removeFromCart(item.id)}
            className="bg-red-500 text-white px-3 py-1 mt-2"
          >
            Remove
          </button>
        </div>
      ))}

      <button
        onClick={placeOrder}
        className="bg-green-600 text-white px-4 py-2 mt-5"
      >
        Place Order
      </button>

    </div>
  );
}

export default Cart;