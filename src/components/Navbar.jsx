import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Navbar({ setIsLogin }) {

  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  const user = localStorage.getItem("currentUser");

  const logoutUser = () => {

    localStorage.removeItem("isLogin");
    localStorage.removeItem("currentUser");

    setIsLogin(false);   

    navigate("/login", { replace: true });
  };

  return (
    <nav className="bg-red-600 text-white p-4 flex justify-between">

      <h1 className="font-bold text-2xl">
        Food Delivery
      </h1>

      <div className="space-x-4">

        

        <Link to="/">Home</Link>

        <Link to="/restaurants">Restaurants</Link>

        <Link to="/cart">
          Cart ({cart.length})
        </Link>
 <Link to="/order">Track Order</Link>
        <button
          onClick={logoutUser}
          className="bg-white text-red-600 px-3 py-1 rounded"
        >
          Logout
        </button>

      </div>

    </nav>
  );
}

export default Navbar;