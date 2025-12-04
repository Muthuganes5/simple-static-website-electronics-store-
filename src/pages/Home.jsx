import React from "react";
import { Link } from "react-router-dom";
import { CATEGORIES, PRODUCTS } from "../data/products";

function Home() {
  const featured = PRODUCTS.slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 py-20 grid gap-10 md:grid-cols-2 items-center">
          <div>
            <p className="text-sm uppercase tracking-widest text-blue-300 mb-2">
              Multi-Brand Gadget Store
            </p>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Premium Mobiles, Laptops & Accessories at One Place
            </h1>
            <p className="text-slate-200 mb-6">
              100% original products with warranty, bill and expert support.
              Visit our store or enquire online for the best deals.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/products" className="btn-primary">
                Browse Products
              </Link>
              <Link to="/contact" className="btn-outline bg-white/5 text-white border-white/30">
                Visit / Contact Store
              </Link>
            </div>
            <div className="mt-6 flex flex-wrap gap-4 text-xs text-slate-200">
              <span className="inline-flex items-center gap-2">
                ✅ GST Bill
              </span>
              <span className="inline-flex items-center gap-2">
                ✅ Store Warranty Support
              </span>
              <span className="inline-flex items-center gap-2">
                ✅ WhatsApp Enquiry
              </span>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl bg-slate-800/80 border border-slate-700 shadow-xl p-4 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-slate-700 flex items-center justify-center text-xs">
                Mobiles
              </div>
              <div className="rounded-2xl bg-slate-700 flex items-center justify-center text-xs">
                Laptops
              </div>
              <div className="rounded-2xl bg-slate-700 flex items-center justify-center text-xs">
                Smart Accessories
              </div>
              <div className="rounded-2xl bg-slate-700 flex items-center justify-center text-xs">
                Repairs & AMC
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-xl font-semibold mb-4">Product Categories</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat}
              to={`/products?category=${encodeURIComponent(cat)}`}
              className="border rounded-2xl bg-white p-4 hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">{cat}</h3>
                <p className="text-sm text-slate-600">
                  Explore latest {cat.toLowerCase()} from top brands.
                </p>
              </div>
              <span className="mt-3 text-xs font-medium text-primary">
                View {cat}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Highlights */}
      <section className="bg-white border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-8 grid gap-4 md:grid-cols-3">
          <div className="flex gap-3">
            <div className="mt-1 text-primary text-xl">🛡️</div>
            <div>
              <h3 className="font-semibold text-slate-900">Warranty Support</h3>
              <p className="text-sm text-slate-600">
                Brand + store warranty assistance for hassle-free service.
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="mt-1 text-primary text-xl">✅</div>
            <div>
              <h3 className="font-semibold text-slate-900">100% Original</h3>
              <p className="text-sm text-slate-600">
                Genuine products with bill, serial number & GST (if applicable).
              </p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="mt-1 text-primary text-xl">☎️</div>
            <div>
              <h3 className="font-semibold text-slate-900">After-Sales Support</h3>
              <p className="text-sm text-slate-600">
                Friendly guidance over phone, WhatsApp & in-store.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Featured Products</h2>
          <Link to="/products" className="text-sm text-primary">
            View all products →
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {featured.map((p) => (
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
                <p className="text-sm text-slate-600 mb-2">{p.shortSpecs}</p>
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
                    href={`https://wa.me/911234567890?text=${encodeURIComponent(
                      `Hi, I want to enquire about ${p.name}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline text-xs"
                  >
                    Enquiry on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
