import React from "react";

const WHATSAPP_NUMBER = "911234567890"; // change to your number without '+'

function WhatsAppButton() {
  const message = encodeURIComponent("Hi, I want to enquire about gadgets.");
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 z-40 rounded-full shadow-lg bg-green-500 text-white px-4 py-3 flex items-center gap-2 text-sm font-semibold hover:bg-green-600"
    >
      <span>WhatsApp</span>
    </a>
  );
}

export default WhatsAppButton;
