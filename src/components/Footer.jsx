import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 py-8 grid gap-6 md:grid-cols-4 text-sm">
        <div>
          <h3 className="font-semibold text-slate-900 mb-2">Gadget World</h3>
          <p className="text-slate-600">
            Multi-brand gadget store for mobiles, laptops & accessories.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-slate-900 mb-2">Quick Links</h4>
          <ul className="space-y-1 text-slate-600">
            <li><Link to="/products">Our Products</Link></li>
            <li><Link to="/brands">Brands We Deal With</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-slate-900 mb-2">Support</h4>
          <ul className="space-y-1 text-slate-600">
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/warranty-policy">Warranty Policy</Link></li>
            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
            <li><Link to="/terms">Terms &amp; Conditions</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-slate-900 mb-2">Contact</h4>
          <p className="text-slate-600">
            Phone: <a href="tel:+911234567890">+91 12345 67890</a><br />
            Email: <a href="mailto:info@gadgetworld.in">info@gadgetworld.in</a>
          </p>
        </div>
      </div>
      <div className="border-t border-slate-100 text-xs text-center text-slate-500 py-3">
        © {new Date().getFullYear()} Gadget World. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
