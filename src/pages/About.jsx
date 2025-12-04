import React from "react";

function About() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold mb-4">About Us</h1>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-3 text-sm text-slate-700">
          <p>
            Gadget World is a multi-brand gadget store specializing in mobiles,
            laptops and accessories. We focus on original products, transparent
            billing and reliable after-sales support.
          </p>
          <p>
            With <strong>5+ years of experience</strong> in the gadget retail
            business, we understand what customers actually need – honest
            guidance, fair pricing and prompt support.
          </p>
          <p>
            <strong>Physical Store Address</strong> (sample):
            <br />
            1st Floor, Main Market Road,
            <br />
            Your City, Your State – 000000
          </p>
          <p>
            <strong>GST No.:</strong> 12ABCDE3456F1Z0 (replace with actual if
            applicable)
          </p>
        </div>
        <div className="space-y-3 text-sm text-slate-700">
          <h2 className="font-semibold text-slate-900">Why Choose Us</h2>
          <ul className="list-disc list-inside space-y-1">
            <li>100% original products with bill & GST (if applicable).</li>
            <li>Multi-brand options: mobiles, laptops and accessories.</li>
            <li>Honest suggestions based on your requirement & budget.</li>
            <li>Warranty and service support coordination.</li>
            <li>Quick WhatsApp & phone support for enquiries.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default About;
