import React from "react";

export default function ImageGrid({ items }) {
  if (!items || items.length === 0) {
    return <p className="text-center text-gray-500">No products found</p>;
  }

  return (
    <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {items.map((item, index) => (
        <div
          key={index}
          className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition"
        >
          <img
  src={`https://raw.githubusercontent.com/akhilasuresh02/homecentre-api/refs/heads/main/${encodeURIComponent(item.image)}`}
  alt={item.name}
  className="w-full h-48 object-cover"
/>

          <div className="p-2">
            <p className="font-semibold text-sm truncate">{item.name}</p>
            <p className="text-gray-600 text-xs">₹{item.price}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
