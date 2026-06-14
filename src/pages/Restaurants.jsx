import { useEffect, useState, useRef } from "react";
import API from "../services/api";
import RestaurantCard from "../components/RestaurantCard";

function Restaurants() {

  const [restaurants, setRestaurants] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const searchRef = useRef();

  useEffect(() => {

    const fetchRestaurants = async () => {

      const res = await API.get("/users");

      setRestaurants(res.data);
      setFiltered(res.data);

    };

    fetchRestaurants();

  }, []);

  const searchRestaurant = () => {

    const keyword = searchRef.current.value.toLowerCase();

    const result = restaurants.filter((item) =>
      item.name.toLowerCase().includes(keyword)
    );

    setFiltered(result);

  };

  const focusInput = () => {
    searchRef.current.focus();
  };

  return (
    <div className="p-6">

      <h1 className="text-4xl font-bold text-center mb-6">
        Restaurants
      </h1>

      <div className="flex justify-center gap-3 mb-8">

        <input
          type="text"
          placeholder="Search Restaurant"
          ref={searchRef}
          className="border p-2 rounded w-80"
        />

        <button
          onClick={searchRestaurant}
          className="bg-blue-600 text-white px-4 rounded"
        >
          Search
        </button>

        
      </div>

      <div className="grid md:grid-cols-3 gap-6">

        {filtered.map((restaurant) => (

          <RestaurantCard
            key={restaurant.id}
            restaurant={restaurant}
          />

        ))}

      </div>

    </div>
  );
}

export default Restaurants;