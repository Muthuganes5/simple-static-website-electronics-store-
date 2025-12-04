import React from "react";
import { Link, useLocation } from "react-router-dom";
import { CATEGORIES, PRODUCTS } from "../data/products";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

function Products() {
  const query = useQuery();
  const activeCategory = query.get("category");

  const filtered = activeCategory
    ? PRODUCTS.filter((p) => p.category === activeCategory)
    : PRODUCTS;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex flex-wrap gap-3 items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold mb-1">Our Products</h1>
          <p className="text-sm text-slate-600">
            Mobiles, laptops and accessories from trusted brands.
          </p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        <Link
          to="/products"
          className={`px-3 py-1 rounded-full text-xs border ${
            !activeCategory
              ? "bg-primary text-white border-primary"
              : "bg-white text-slate-700 border-slate-200"
          }`}
        >
          All
        </Link>
        {CATEGORIES.map((cat) => (
          <Link
            key={cat}
            to={`/products?category=${encodeURIComponent(cat)}`}
            className={`px-3 py-1 rounded-full text-xs border ${
              activeCategory === cat
                ? "bg-primary text-white border-primary"
                : "bg-white text-slate-700 border-slate-200"
            }`}
          >
            {cat}
          </Link>
        ))}
      </div>

      {/* Product Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {filtered.map((p) => (
          <div
            key={p.id}
            className="bg-white border rounded-2xl overflow-hidden flex flex-col hover:shadow-md transition"
          >
            <div className="aspect-[4/3] bg-slate-100">
              {p.images?.[0] && (
                <img
                  src={p.images[0]}
                  alt={p.name}
                  className="w-full h-full object-cover"
                />
              )}
            </div>
            <div className="p-4 flex-1 flex flex-col">
              <h3 className="font-semibold text-slate-900 mb-1">{p.name}</h3>
              <p className="text-xs text-slate-500 mb-1">{p.category}</p>
              <p className="text-sm text-slate-600 mb-2 line-clamp-2">
                {p.shortSpecs}
              </p>
              {p.price && (
                <p className="text-base font-semibold text-primary mb-3">
                  {p.price}
                </p>
              )}
              <div className="mt-auto flex gap-2">
                <Link
                  to={`/products/${p.id}`}
                  className="btn-primary text-xs"
                >
                  View Details
                </Link>
                <a
                  href={`tel:+911234567890`}
                  className="btn-outline text-xs"
                >
                  Call Now
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-sm text-slate-600 mt-6">
          No products found in this category.
        </p>
      )}
    </div>
  );
}

export default Products;
