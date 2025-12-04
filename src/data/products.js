export const CATEGORIES = ["Mobiles", "Laptops", "Accessories"];

export const PRODUCTS = [
  {
    id: "mobile-iphone-14",
    name: "Apple iPhone 14",
    category: "Mobiles",
    price: "₹79,999",
    shortSpecs: "128GB · 6.1\" Super Retina XDR · A15 Bionic",
    images: [
      "https://via.placeholder.com/600x400?text=iPhone+14+Front",
      "https://via.placeholder.com/600x400?text=iPhone+14+Back",
    ],
    warranty: "1 Year Apple India Warranty + Store Support",
    keyFeatures: [
      "6.1-inch Super Retina XDR display",
      "Advanced dual-camera system",
      "A15 Bionic chip",
      "5G enabled",
    ],
    fullSpecs: {
      brand: "Apple",
      model: "iPhone 14",
      storage: "128GB",
      display: "6.1\" OLED",
      battery: "Up to 20 hours video playback",
      os: "iOS",
    },
  },
  {
    id: "laptop-dell-inspiron",
    name: "Dell Inspiron 15",
    category: "Laptops",
    price: "₹54,999",
    shortSpecs: "Intel i5 · 8GB RAM · 512GB SSD · 15.6\" FHD",
    images: [
      "https://via.placeholder.com/600x400?text=Dell+Inspiron+15",
    ],
    warranty: "1 Year Onsite Dell Warranty",
    keyFeatures: [
      "11th Gen Intel Core i5",
      "Backlit keyboard",
      "Fast SSD storage",
      "Preloaded Windows 11",
    ],
    fullSpecs: {
      brand: "Dell",
      model: "Inspiron 15",
      processor: "Intel Core i5",
      ram: "8GB",
      storage: "512GB SSD",
      display: "15.6\" FHD",
      os: "Windows 11",
    },
  },
  {
    id: "accessory-boat-airdopes",
    name: "boAt Airdopes 441",
    category: "Accessories",
    price: "₹1,999",
    shortSpecs: "TWS Earbuds · IPX7 · Up to 5H playback",
    images: [
      "https://via.placeholder.com/600x400?text=boAt+Airdopes+441",
    ],
    warranty: "1 Year Manufacturer Warranty",
    keyFeatures: [
      "True wireless earbuds",
      "Instant wake N' pair",
      "IPX7 water resistance",
      "Touch controls",
    ],
    fullSpecs: {
      brand: "boAt",
      model: "Airdopes 441",
      connectivity: "Bluetooth 5.0",
      battery: "Up to 5H per charge",
      resistance: "IPX7",
    },
  },
];
