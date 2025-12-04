// src/pages/WarrantyPolicy.jsx
import React from "react";

function WarrantyPolicy() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10 text-sm text-slate-700">
      <h1 className="text-2xl font-semibold mb-4">Warranty Policy</h1>
      <p className="mb-3">
        Warranty on products is provided as per the respective brand's official
        policy along with our store-level support wherever applicable.
      </p>

      <h2 className="font-semibold mt-4 mb-2">Brand Warranty</h2>
      <ul className="list-disc list-inside space-y-1">
        <li>
          Mobiles, laptops and accessories typically carry 6–24 months brand
          warranty (varies by product).
        </li>
        <li>
          Warranty is valid only with original invoice and within the specified
          period from the date of purchase.
        </li>
        <li>
          Any physical or liquid damage is generally not covered under standard
          brand warranty.
        </li>
      </ul>

      <h2 className="font-semibold mt-4 mb-2">Store Support</h2>
      <ul className="list-disc list-inside space-y-1">
        <li>
          We assist in coordinating with brand service centers for warranty
          claims.
        </li>
        <li>
          For minor issues, our team may provide basic troubleshooting or
          guidance.
        </li>
      </ul>

      <h2 className="font-semibold mt-4 mb-2">Important Note</h2>
      <p>
        Please read the warranty terms provided with the product box / invoice
        for exact coverage details. Final decision on warranty approval rests
        with the brand's authorized service center.
      </p>
    </div>
  );
}

export default WarrantyPolicy;

