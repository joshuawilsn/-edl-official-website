/* EDIT ME: all brand details and products live here. */
const CONFIG = {
  social: { Instagram: "", TikTok: "", YouTube: "" },   // paste full URLs
  email: { General: "", Collaboration: "", Distribution: "" },
  newsletterEndpoint: "",  // form POST URL from your email provider
  checkoutUrl: "",         // hosted checkout page from your payment provider
  heroImage: ""            // e.g. "images/hero.jpg"
};
const COLLECTIONS = {
  potential: ["Potential Energy", "Stored energy. Readiness, and possibilities yet to be activated."],
  kinetic: ["Kinetic Energy", "Movement, action and expression. Energy in motion."],
  electrical: ["Electrical Energy", "Transmission and connection. Energy moving between points."],
  badenergy: ["BADENERGY", "The premium, expressive line. Presence at full volume."],
  deficient: ["ENERGY DEFICIENT", "Insufficient, depleted or unavailable. The state where output drops and absence becomes visible. A creative concept, not a scientific energy type."]
};
// [id, collection, name, description]
const PRODUCTS = [
  ["potential-hoodie", "potential", "Potential Energy Hoodie", "A quiet, heavyweight-direction hoodie with deliberate type. Energy held in reserve."],
  ["kinetic-tee", "kinetic", "Kinetic Energy T-shirt", "Experimental typography for energy that has left storage."],
  ["motion-tee", "kinetic", "Controlled Motion T-shirt", "A graphic study of movement with direction."],
  ["output-tee", "kinetic", "Maximum Output T-shirt", "A louder typographic expression of energy fully spent on purpose."],
  ["electrical-cap", "electrical", "Electrical Energy Cap", "A compact point of distribution, worn above eye level."],
  ["grid-garment", "electrical", "Transmission Garment (name to be confirmed)", "A concept drawn from power lines and interconnection."],
  ["badenergy-tracksuit", "badenergy", "BADENERGY Tracksuit", "An elevated two-piece with an unmistakable identity."],
  ["deficient-concept", "deficient", "ENERGY DEFICIENT Concept Garment", "A study of the low signal: faded presence, interrupted lines and space left empty on purpose. Garment type to be confirmed."]
].map(([id, collection, name, description]) => ({
  id, collection, name, description,
  price: null,                  // e.g. "GHS 000"
  availability: null,           // e.g. "In stock"
  colours: ["Colour A", "Colour B"],       // placeholders
  sizes: ["Size 1", "Size 2", "Size 3"],   // placeholders; caps may use ["One size"]
  images: []                    // e.g. ["images/hoodie-front.jpg", "images/hoodie-back.jpg"]
}));

/* Designs added from supplied sheets */
[["hoodie-tee-hybrid","potential","Hoodie / Tee Hybrid","A hoodie with a T-shirt layer stitched on top. Clean front, bold back."],
 ["herringbone-cap","electrical","EE Cap, Herringbone","Script EDL embroidery, a woven power-line motif and a yellow energy line."],
 ["solar-cap","electrical","Solar Cap","A cap with a fold-out shade, side switch and chin strap."]
].forEach(([id,collection,name,description])=>PRODUCTS.push({id,collection,name,description,price:null,availability:null,sizes:["Size 1","Size 2","Size 3"]}));
const PHOTOS = {
 "potential-hoodie": [
  "images/hoodie-back.webp",
  "images/hoodie-front.webp",
  "images/hoodie-side.webp"
 ],
 "hoodie-tee-hybrid": [
  "images/hybrid-back.webp",
  "images/hybrid-front.webp",
  "images/hybrid-worn-front.webp",
  "images/hybrid-worn-back.webp",
  "images/hybrid-layer.webp"
 ],
 "kinetic-tee": [
  "images/graffiti-tee-back.webp"
 ],
 "motion-tee": [
  "images/wavy-red-back.webp",
  "images/wavy-red-front.webp",
  "images/wavy-black-back.webp",
  "images/wavy-black-front.webp",
  "images/wavy-black-worn.webp",
  "images/wavy-print.webp"
 ],
 "output-tee": [
  "images/block-back.webp",
  "images/block-front.webp",
  "images/block-worn-front.webp",
  "images/block-worn-back.webp",
  "images/block-label.webp"
 ],
 "electrical-cap": [
  "images/tweed-front.webp",
  "images/tweed-back.webp",
  "images/tweed-side.webp",
  "images/tweed-detail.webp",
  "images/tweed-colourways.webp"
 ],
 "herringbone-cap": [
  "images/herring-front.webp",
  "images/herring-back.webp",
  "images/herring-logo.webp",
  "images/herring-label.webp"
 ],
 "solar-cap": [
  "images/solar-front.webp",
  "images/solar-side.webp",
  "images/solar-back.webp",
  "images/solar-switch.webp",
  "images/solar-colourways.webp"
 ]
};
const INFO = { // [colours, details]
 "potential-hoodie":[["Washed grey-black"],"Heavy cotton, matte washed."],
 "hoodie-tee-hybrid":[["Washed black"],"Heavyweight cotton blend, oversized fit, kangaroo pocket."],
 "kinetic-tee":[["Black"]],
 "motion-tee":[["Red","Black"]],
 "output-tee":[["Black"],"Heavyweight cotton, about 250 GSM, washed finish."],
 "electrical-cap":[["Pink tweed","Cream beige","Sky blue","Olive green","Charcoal"],"Tweed / wool blend, cotton lining, adjustable strap."],
 "herringbone-cap":[["As pictured"]],
 "solar-cap":[["Pink","Olive","Black","Beige"],"Ripstop shell, aluminium alloy frame, mesh lining."]
};
PRODUCTS.forEach(p=>{p.images=PHOTOS[p.id]||[];const i=INFO[p.id];if(i){p.colours=i[0];p.details=i[1]}});
