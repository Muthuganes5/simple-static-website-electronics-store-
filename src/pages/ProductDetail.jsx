import React from "react";
import { useParams, Link } from "react-router-dom";
import { PRODUCTS } from "../data/products";

function ProductDetail() {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-10">
        <p className="text-sm text-slate-600 mb-4">
          Product not found or may be unavailable.
        </p>
        <Link to="/products" className="btn-primary text-sm">
          Back to Products
        </Link>
      </div>
    );
  }

  const whatsappUrl = `https://wa.me/911234567890?text=${encodeURIComponent(
    `Hi, I want to enquire about ${product.name}.`
  )}`;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="mb-4 text-sm">
        <Link to="/products" className="text-slate-600">
          ← Back to Products
        </Link>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {/* Images */}
        <div>
          <div className="aspect-[4/3] bg-slate-100 rounded-2xl overflow-hidden mb-3">
            {product.images?.[0] && (
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            )}
          </div>
          {product.images?.length > 1 && (
            <div className="flex gap-3">
              {product.images.slice(1).map((img, idx) => (
                <div
                  key={idx}
                  className="w-20 h-20 rounded-xl overflow-hidden bg-slate-100"
                >
                  <img
                    src={img}
                    alt={`${product.name} ${idx + 2}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 mb-1">
            {product.name}
          </h1>
          <p className="text-xs text-slate-500 mb-2">{product.category}</p>
          {product.price && (
            <p className="text-xl font-semibold text-primary mb-4">
              {product.price}
            </p>
          )}

          <p className="text-sm text-slate-700 mb-3">{product.shortSpecs}</p>

          {/* Key features */}
          {product.keyFeatures?.length > 0 && (
            <div className="mb-4">
              <h2 className="font-semibold text-sm mb-1">Key Features</h2>
              <ul className="list-disc list-inside text-sm text-slate-700 space-y-1">
                {product.keyFeatures.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Full specs */}
          {product.fullSpecs && (
            <div className="mb-4">
              <h2 className="font-semibold text-sm mb-1">Full Specifications</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-sm text-slate-700">
                {Object.entries(product.fullSpecs).map(([key, value]) => (
                  <div key={key} className="flex">
                    <span className="w-28 capitalize text-slate-500">
                      {key.replace(/([A-Z])/g, " $1")}
                    </span>
                    <span className="flex-1">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Warranty */}
          {product.warranty && (
            <div className="mb-5">
              <h2 className="font-semibold text-sm mb-1">Warranty Information</h2>
              <p className="text-sm text-slate-700">{product.warranty}</p>
            </div>
          )}

          {/* Enquiry buttons */}
          <div className="flex flex-wrap gap-3">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary text-sm">
              Enquire on WhatsApp
            </a>
            <a href="tel:+911234567890" className="btn-outline text-sm">
              Call Store
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
