// lib/data.js — static demo content. Replace with API/DB data when backend is added.

// Palettes — ids must match the [data-theme="..."] blocks in globals.css
export const THEMES = [
   { id: "avakaya", label: "Avakaya" }, // chilli red + ghee cream + curry-leaf green
   { id: "gongura", label: "Gongura" }, // maroon + magenta + mustard (dark)
   { id: "indigo", label: "Indigo" }, // indigo dye + turmeric + chalk
];

// `img` lives in /public/images/products (missing file = pattern fallback shows).
// `fab` picks one of the CSS fabric patterns (.fab-0 … .fab-3). Swap for real photos later.
export const PRODUCTS = [
   {
      id: 1,
      name: "Gongura Lehenga Set",
      img: "/images/products/gongura-lehenga-set.jpg",
      te: "గోంగూర",
      price: 14800,
      fab: 0,
   },
   {
      id: 2,
      name: "Pesarattu Kurta",
      img: "/images/products/pesarattu-kurta.jpg",
      te: "పెసరట్టు",
      price: 6200,
      fab: 1,
   },
   {
      id: 3,
      name: "Kalamkari Bomber",
      img: "/images/products/kalamkari-bomber.jpg",
      te: "కలంకారి",
      price: 9400,
      fab: 2,
   },
   {
      id: 4,
      name: "Ponduru Khadi Shirt",
      img: "/images/products/ponduru-khadi-shirt.jpg",
      te: "పొందూరు",
      price: 4800,
      fab: 3,
   },
   {
      id: 5,
      name: "Bandar Ikat Co-ord",
      img: "/images/products/bandar-ikat-coord.jpg",
      te: "ఇకత్",
      price: 11200,
      fab: 0,
   },
   {
      id: 6,
      name: "Pickle-Jar Saree",
      img: "/images/products/pickle-jar-saree.jpg",
      te: "ఊరగాయ",
      price: 17900,
      fab: 1,
   },
];

export const LOOKS = [
   { title: "Sunday at Paatti's", img: "/images/lookbook/look-01.jpg" },
   { title: "Charminar monsoon", img: "/images/lookbook/look-02.jpg" },
   { title: "Godavari ferry", img: "/images/lookbook/look-03.jpg" },
   { title: "Vizag, 1994", img: "/images/lookbook/look-04.jpg" },
   { title: "Toast, ghee, repeat", img: "/images/lookbook/look-05.jpg" },
];

export const NAV = [
   { id: "shop", label: "Collection" },
   { id: "lookbook", label: "Lookbook" },
   { id: "contact", label: "Contact" },
];

// Hero "new_drop.exe" window image
export const HERO_IMG = "/images/hero/new-drop.jpg";
