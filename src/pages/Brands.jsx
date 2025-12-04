import React from "react";

const brands = {
  Mobiles: ["Apple", "Samsung", "OnePlus", "Realme", "Redmi"],
  Laptops: ["Dell", "HP", "Lenovo", "Asus", "Acer"],
  Accessories: ["boAt", "JBL", "Sony", "Mi", "Realme"],
};

function Brands() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold mb-4">Brands We Deal With</h1>
      <div className="grid gap-6 md:grid-cols-3">
        {Object.entries(brands).map(([category, list]) => (
          <div key={category} className="bg-white border rounded-2xl p-4">
            <h2 className="font-semibold text-slate-900 mb-2">{category}</h2>
            <ul className="space-y-1 text-sm text-slate-700">
              {list.map((brand) => (
                <li key={brand}>• {brand}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Brands;
