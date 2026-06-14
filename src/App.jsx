import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Restaurants from "./pages/Restaurants";
import Cart from "./pages/Cart";
import Menu from "./pages/Menu";
import OrderTracking from "./pages/OrderTracking";

function App() {

  const [isLogin, setIsLogin] = useState(
    localStorage.getItem("isLogin") === "true"
  );

  return (
    <div>

      {isLogin && <Navbar setIsLogin={setIsLogin} />}

      <Routes>

        <Route
          path="/"
          element={isLogin ? <Home /> : <Navigate to="/register" />}
        />

        <Route
          path="/register"
          element={isLogin ? <Navigate to="/" /> : <Register />}
        />

        <Route
          path="/login"
          element={<Login setIsLogin={setIsLogin} />}
        />

        <Route
          path="/restaurants"
          element={isLogin ? <Restaurants /> : <Navigate to="/login" />}
        />

        <Route
          path="/cart"
          element={isLogin ? <Cart /> : <Navigate to="/login" />}
        />

        <Route
          path="/restaurant/:id"
          element={isLogin ? <Menu /> : <Navigate to="/login" />}
        />

        <Route
          path="/order"
          element={isLogin ? <OrderTracking /> : <Navigate to="/login" />}
        />

      </Routes>

      {isLogin && <Footer />}

    </div>
  );
}

export default App;