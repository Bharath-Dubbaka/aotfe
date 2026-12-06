// lib/data.js — static demo content. Replace with API/DB data when backend is added.

// Palettes — ids must match the [data-theme="..."] blocks in globals.css
export const THEMES = [
   { id: "steel", label: "Steel" }, // sleek greys + whites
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
      te: "గోంగూర",
      price: 14800,
      cat: "Women",
      tag: "New",
      fab: 0,
      img: "/images/products/gongura-lehenga-set.jpg",
      fabric: "Handloom cotton-silk",
      care: "Dry clean only",
      desc: "A tangy magenta lehenga with a block-printed border and a cropped blouse that sits just right.",
   },
   {
      id: 2,
      name: "Pesarattu Kurta",
      te: "పెసరట్టు",
      price: 6200,
      cat: "Men",
      tag: "Bestseller",
      fab: 1,
      img: "/images/products/pesarattu-kurta.jpg",
      fabric: "Organic cotton",
      care: "Machine wash cold",
      desc: "Green-gram green, a straight cut and a mandarin collar. Wears like a Sunday breakfast.",
   },
   {
      id: 3,
      name: "Kalamkari Bomber",
      te: "కలంకారి",
      price: 9400,
      cat: "Unisex",
      tag: "New",
      fab: 2,
      img: "/images/products/kalamkari-bomber.jpg",
      fabric: "Kalamkari-printed twill",
      care: "Spot clean",
      desc: "Hand-drawn kalamkari motifs on a 90s bomber silhouette. Rib cuffs, quilted lining.",
   },
   {
      id: 4,
      name: "Ponduru Khadi Shirt",
      te: "పొందూరు",
      price: 4800,
      cat: "Men",
      tag: "",
      fab: 3,
      img: "/images/products/ponduru-khadi-shirt.jpg",
      fabric: "Ponduru khadi",
      care: "Hand wash",
      desc: "Featherlight hand-spun khadi from Ponduru, cut boxy and worn open over a tee.",
   },
   {
      id: 5,
      name: "Bandar Ikat Co-ord",
      te: "ఇకత్",
      price: 11200,
      cat: "Women",
      tag: "Bestseller",
      fab: 0,
      img: "/images/products/bandar-ikat-coord.jpg",
      fabric: "Double ikat cotton",
      care: "Dry clean only",
      desc: "Matching ikat shirt and wide-leg trouser. Wear together, or split them up.",
   },
   {
      id: 6,
      name: "Pickle-Jar Saree",
      te: "ఊరగాయ",
      price: 17900,
      cat: "Women",
      tag: "",
      fab: 1,
      img: "/images/products/pickle-jar-saree.jpg",
      fabric: "Handwoven mulberry silk",
      care: "Dry clean only",
      desc: "Deep chilli red with a mustard zari border. Ships with a stitched blouse piece.",
   },
];

export const SIZES = ["XS", "S", "M", "L", "XL"];
export const FREE_SHIP = 5000; // free shipping above this (₹)

export const LOOKS = [
   { title: "Sunday at Paatti's", img: "/images/lookbook/look-01.jpg" },
   { title: "Charminar monsoon", img: "/images/lookbook/look-02.jpg" },
   { title: "Godavari ferry", img: "/images/lookbook/look-03.jpg" },
   { title: "Vizag, 1994", img: "/images/lookbook/look-04.jpg" },
   { title: "Toast, ghee, repeat", img: "/images/lookbook/look-05.jpg" },
];

export const NAV = [
   { href: "/shop", label: "Shop" },
   { href: "/lookbook", label: "Lookbook" },
   { href: "/about", label: "Our story" },
   { href: "/contact", label: "Contact" },
];

// Hero "new_drop.exe" window image
export const HERO_IMG = "/images/hero/new-drop.jpg";

export const HERO_COVER = "/images/products/pickle-jar-saree.jpg";
export const ANNOUNCE =
   "FREE SHIPPING OVER ₹5,000 ★ HANDWOVEN IN ANDHRA & TELANGANA ★ MONSOON '26 IS LIVE ★ ";

export const CRAFT = [
   {
      t: "Spin",
      d: "Cotton and silk are hand-spun by weaver families in Ponduru and Pochampally.",
   },
   {
      t: "Weave & dye",
      d: "Ikat, kalamkari and khadi, dyed in small lots with natural and azo-free colour.",
   },
   {
      t: "Cut",
      d: "Our designers cut every pattern in Hyderabad, trained on couture and streetwear.",
   },
   {
      t: "Finish",
      d: "Hand-finished, pressed, and packed with a pinch of mango pickle spice. Almost.",
   },
];

export const REVIEWS = [
   {
      q: "The kalamkari bomber got stopped three times in one evening. Fits like it was made for me.",
      n: "Sravya, Hyderabad",
   },
   {
      q: "Finally a brand that treats khadi like fashion and not like a uniform.",
      n: "Karthik, Bengaluru",
   },
   {
      q: "My paatti approved the saree. That has never happened before.",
      n: "Meghana, Vijayawada",
   },
];
