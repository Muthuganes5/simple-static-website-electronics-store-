import React from "react";

const faqs = [
  {
    q: "Do you provide GST bill?",
    a: "Yes, we provide GST bill for eligible purchases where applicable.",
  },
  {
    q: "Do you offer EMI options?",
    a: "EMI availability depends on bank / card offers at the time of purchase. Please check at store.",
  },
  {
    q: "Do you sell used or refurbished products?",
    a: "By default, we focus on brand new, sealed products. Any pre-owned deals will be clearly mentioned.",
  },
];

function FAQ() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold mb-4">Frequently Asked Questions</h1>
      <div className="space-y-4">
        {faqs.map((item, idx) => (
          <div
            key={idx}
            className="bg-white border rounded-2xl p-4 shadow-sm"
          >
            <h2 className="font-semibold text-slate-900 mb-1">{item.q}</h2>
            <p className="text-sm text-slate-700">{item.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FAQ;
