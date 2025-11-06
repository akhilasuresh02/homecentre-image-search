import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    axios
      .get(
        "https://raw.githubusercontent.com/akhilasuresh02/homecentre-api/main/products.json"
      )
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  const filteredProducts = products.filter((item) => {
    const matchesName = item.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      category === "" || item.category === category;
    return matchesName && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav
        className="w-full p-4 flex justify-center items-center"
        style={{ backgroundColor: "#093d39" }}
      >
        <h1 className="text-2xl font-bold text-white">
          Homecentre Product Gallery
        </h1>
      </nav>

      {/* Search and Filter Section */}
      <div className="max-w-4xl mx-auto mt-8 flex flex-col sm:flex-row justify-center gap-4 px-4">
        <input
          type="text"
          placeholder="Search by product name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border border-gray-300 p-2 rounded-md w-full sm:w-1/2"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border border-gray-300 p-2 rounded-md w-full sm:w-1/4"
        >
          <option value="">All Categories</option>
          <option value="Wall Decor">Wall Decor</option>
          <option value="Clocks">Clocks</option>
          <option value="Pots and Planters">Pots and Planters</option>
          <option value="Lighting">Lighting</option>
        </select>

        <button
          onClick={() => {}}
          style={{ backgroundColor: "#093d39" }}
          className="text-white px-4 py-2 rounded-md"
        >
          Search
        </button>
      </div>

      {/* Products Grid */}
      <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              <img
                src={`https://raw.githubusercontent.com/akhilasuresh02/homecentre-api/main/${encodeURIComponent(
                  item.image
                )}`}
                alt={item.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h2 className="text-lg font-semibold text-gray-800">
                  {item.name}
                </h2>
                <p className="text-sm text-gray-500">{item.category}</p>
                <p className="text-gray-700 font-medium mt-2">
                  {item.price}
                </p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500">
            No products found.
          </p>
        )}
      </div>
    </div>
  );
}

export default App;
