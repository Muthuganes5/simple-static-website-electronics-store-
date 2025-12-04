import React from "react";

const items = [
  { title: "Store Front", url: "https://via.placeholder.com/600x400?text=Store+Front" },
  { title: "Mobile Display", url: "https://via.placeholder.com/600x400?text=Mobile+Section" },
  { title: "Laptop Section", url: "https://via.placeholder.com/600x400?text=Laptop+Section" },
];

function Gallery() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold mb-4">Gallery</h1>
      <p className="text-sm text-slate-600 mb-4">
        A quick look at our store and product displays. (Replace with your actual photos.)
      </p>
      <div className="grid gap-4 md:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.title}
            className="bg-white border rounded-2xl overflow-hidden"
          >
            <div className="aspect-[4/3] bg-slate-100">
              <img
                src={item.url}
                alt={item.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-3 text-sm text-slate-700">{item.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Gallery;
