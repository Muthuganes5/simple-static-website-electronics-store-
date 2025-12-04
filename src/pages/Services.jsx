import React from "react";

const services = [
  {
    title: "Mobile & Laptop Repair",
    desc: "Basic hardware and software level service for supported devices.",
  },
  {
    title: "Accessories & Add-ons",
    desc: "Covers, screen guards, chargers, earphones and more.",
  },
  {
    title: "AMC (Annual Maintenance Contract)",
    desc: "Custom AMC plans for offices, shops and institutions.",
  },
];

function Services() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold mb-4">Our Services</h1>
      <div className="grid gap-4 md:grid-cols-3">
        {services.map((s) => (
          <div
            key={s.title}
            className="bg-white border rounded-2xl p-4 shadow-sm"
          >
            <h2 className="font-semibold text-slate-900 mb-2">{s.title}</h2>
            <p className="text-sm text-slate-700 mb-3">{s.desc}</p>
            <p className="text-xs text-slate-500">
              For details, please call or WhatsApp us.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;
