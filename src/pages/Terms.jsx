import React from "react";

function Terms() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10 text-sm text-slate-700">
      <h1 className="text-2xl font-semibold mb-4">Terms &amp; Conditions</h1>
      <p className="mb-3">
        By using this website, you agree to the following terms and conditions.
      </p>
      <h2 className="font-semibold mt-4 mb-2">Website Usage</h2>
      <ul className="list-disc list-inside space-y-1">
        <li>
          All information on this site is for general information only and may
          change without notice.
        </li>
        <li>
          Product images and specifications are indicative. Actual products may
          vary slightly.
        </li>
        <li>
          Prices mentioned (if any) are approximate / subject to change and will
          be confirmed at the store or over phone.
        </li>
      </ul>
      <h2 className="font-semibold mt-4 mb-2">Enquiry & Orders</h2>
      <ul className="list-disc list-inside space-y-1">
        <li>
          Submitting an enquiry form or WhatsApp message does not guarantee
          booking until confirmed by us.
        </li>
        <li>
          Warranty is provided as per brand policy and store terms at the time
          of purchase.
        </li>
      </ul>
      <h2 className="font-semibold mt-4 mb-2">Limitation of Liability</h2>
      <p>
        We are not responsible for any direct or indirect loss arising from use
        of the website, delay in response or inaccuracy in information. Please
        confirm final details at the store before purchase.
      </p>
    </div>
  );
}

export default Terms;
