import React from "react";

function PrivacyPolicy() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10 text-sm text-slate-700">
      <h1 className="text-2xl font-semibold mb-4">Privacy Policy</h1>
      <p className="mb-3">
        This Privacy Policy explains how we collect, use and protect your
        personal information when you use our website or contact us through
        forms, WhatsApp or phone.
      </p>
      <h2 className="font-semibold mt-4 mb-2">Information We Collect</h2>
      <ul className="list-disc list-inside space-y-1">
        <li>Name, phone number and email from contact / enquiry forms.</li>
        <li>Device & usage data via cookies and analytics tools (if enabled).</li>
        <li>Communication information when you contact us via WhatsApp or phone.</li>
      </ul>
      <h2 className="font-semibold mt-4 mb-2">How We Use Your Information</h2>
      <ul className="list-disc list-inside space-y-1">
        <li>To contact you regarding your enquiries and product requests.</li>
        <li>To improve our services and website experience.</li>
        <li>To share offers or important updates, if you consent.</li>
      </ul>
      <h2 className="font-semibold mt-4 mb-2">Data Sharing</h2>
      <p>
        We do not sell your personal data. Information may be shared only with
        trusted service providers (e.g., SMS, email, hosting, analytics)
        strictly for service-related purposes.
      </p>
      <h2 className="font-semibold mt-4 mb-2">Cookies & Analytics</h2>
      <p>
        If we use Google Analytics or similar tools, they may store cookies on
        your device to understand website usage. You can control cookies from
        your browser settings.
      </p>
      <h2 className="font-semibold mt-4 mb-2">Contact</h2>
      <p>
        For any privacy-related queries, please contact us at{" "}
        <a href="mailto:info@gadgetworld.in" className="text-primary">
          info@gadgetworld.in
        </a>
        .
      </p>
    </div>
  );
}

export default PrivacyPolicy;
