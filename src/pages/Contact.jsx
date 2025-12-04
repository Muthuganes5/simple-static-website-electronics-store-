import React, { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // For now just log. Integrate backend/email later.
    console.log("Contact form submitted:", form);
    alert("Thank you! We have received your enquiry.");
    setForm({ name: "", phone: "", email: "", message: "" });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-semibold mb-4">Contact Us</h1>
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4 text-sm text-slate-700">
          <div>
            <h2 className="font-semibold mb-1">Call / WhatsApp</h2>
            <p>
              Phone: <a href="tel:+911234567890">+91 12345 67890</a>
              <br />
              WhatsApp: <a href="https://wa.me/911234567890" target="_blank" rel="noreferrer">
                Chat on WhatsApp
              </a>
            </p>
          </div>
          <div>
            <h2 className="font-semibold mb-1">Email</h2>
            <p>
              <a href="mailto:info@gadgetworld.in">info@gadgetworld.in</a>
            </p>
          </div>
          <div>
            <h2 className="font-semibold mb-1">Store Location</h2>
            <p>
              1st Floor, Main Market Road,
              <br />
              Your City, Your State – 000000
            </p>
          </div>
          <div>
            <h2 className="font-semibold mb-1">Google Map</h2>
            <div className="aspect-video rounded-2xl overflow-hidden border border-slate-200">
              {/* Replace src with your actual Google Maps embed link */}
              <iframe
                title="Store Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.086353177791!2d144.9556512155202!3d-37.81720974251365!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDQ5JzAyLjAiUyAxNDTCsDU3JzI2LjAiRQ!5e0!3m2!1sen!2sin!4v1690000000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>

        {/* Contact form */}
        <div className="bg-white border rounded-2xl p-6 shadow-sm">
          <h2 className="font-semibold text-slate-900 mb-3 text-sm">
            Send us an enquiry
          </h2>
          <form onSubmit={handleSubmit} className="space-y-3 text-sm">
            <div>
              <label className="block text-slate-700 mb-1">Name</label>
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-slate-700 mb-1">Phone</label>
              <input
                type="tel"
                name="phone"
                required
                value={form.phone}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-slate-700 mb-1">Email (optional)</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-slate-700 mb-1">Message</label>
              <textarea
                name="message"
                required
                value={form.message}
                onChange={handleChange}
                rows={4}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <button type="submit" className="btn-primary w-full">
              Submit Enquiry
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
