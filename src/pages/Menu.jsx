import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";
import { CartContext } from "../context/CartContext";

function Menu() {

  const { id } = useParams();

  const [foods, setFoods] = useState([]);

  const { addToCart } = useContext(CartContext);

  const foodImages = [
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmSA3yzL9XE0wEkMZllFTRQxZdIiZBQYjl9w&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-_kjurOazse5RY2OAzXtojWzFRtpLR9XQhg&s",
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
    "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRweA809utilAr3oH-r4DijgflrcX3xevrkCQ&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQICW3cj1vTtXtT4ZPwBXKG1W6K0kbH-QkzQg&s",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7eBf3x2RmCmef3utD8DFFDYyCTNLsOE9Yqg&s"
  ];

  useEffect(() => {

    const fetchFoods = async () => {

      const res = await API.get(`/posts?userId=${id}`);
      setFoods(res.data);

    };

    fetchFoods();

  }, [id]);

  return (

    <div className="p-6">

      <h1 className="text-4xl font-bold text-center mb-8">
        Restaurant Menu
      </h1>

      <div className="grid md:grid-cols-2 gap-4">

        {foods.map((food, index) => (

          <div key={food.id} className="border p-4 rounded shadow">

           
            <img
              src={foodImages[index % foodImages.length]}
              alt="food"
              className="w-full h-40 object-cover rounded mb-3"
            />

            <h2 className="font-bold text-xl">
              {food.title}
            </h2>

            <p>{food.body}</p>

            <button
              onClick={() => {
                addToCart(food);
                alert("Added to cart successfully");
              }}
              className="bg-green-600 text-white px-4 py-2 rounded mt-3"
            >
              Add To Cart
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Menu;