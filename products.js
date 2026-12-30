/* EDL CONTENT. This is the file you edit. Guide: README.md */

// Contact details and services. Empty means "coming soon".
const CONFIG = {
  "social": {
    "Instagram": "",
    "TikTok": "",
    "YouTube": ""
  },
  "email": {
    "General": "",
    "Collaboration": "",
    "Distribution": ""
  },
  "newsletterEndpoint": "",
  "checkoutUrl": "",
  "heroImage": ""
};

// key: [name, description]
const COLLECTIONS = {
  potential: ["Potential Energy","Stored energy. Readiness, and possibilities yet to be activated."],
  kinetic: ["Kinetic Energy","Movement, action and expression. Energy in motion."],
  electrical: ["Electrical Energy","Transmission and connection. Energy moving between points."],
  badenergy: ["BADENERGY","The premium, expressive line. Presence at full volume."],
  deficient: ["ENERGY DEFICIENT","Insufficient, depleted or unavailable. The state where output drops and absence becomes visible. A creative concept, not a scientific energy type."]
};

// Home and Collections chapters, in order: [collection key, colour style, products shown on Home]
const CHAPTERS = [
  ["potential","char",["potential-hoodie","hoodie-tee-hybrid"]],
  ["kinetic","yellow",["motion-tee","output-tee","kinetic-tee"]],
  ["electrical","white",["electrical-cap","herringbone-cap","solar-cap"]],
  ["badenergy","red",["badenergy-tracksuit"]],
  ["deficient","",["deficient-concept"]]
];

// One block per product. The first image is the main one.
const PRODUCTS = [
{
  id: "potential-hoodie",
  collection: "potential",
  name: "Potential Energy Hoodie",
  description: "A quiet, heavyweight-direction hoodie with deliberate type. Energy held in reserve.",
  price: null,
  availability: null,
  colours: ["Washed grey-black"],
  sizes: ["Size 1","Size 2","Size 3"],
  details: "Heavy cotton, matte washed.",
  images: ["hoodie-back.webp","hoodie-front.webp","hoodie-side.webp"]
},
{
  id: "kinetic-tee",
  collection: "kinetic",
  name: "Kinetic Energy T-shirt",
  description: "Experimental typography for energy that has left storage.",
  price: null,
  availability: null,
  colours: ["Black"],
  sizes: ["Size 1","Size 2","Size 3"],
  details: "",
  images: ["graffiti-tee-back.webp"]
},
{
  id: "motion-tee",
  collection: "kinetic",
  name: "Controlled Motion T-shirt",
  description: "A graphic study of movement with direction.",
  price: null,
  availability: null,
  colours: ["Red","Black"],
  sizes: ["Size 1","Size 2","Size 3"],
  details: "",
  images: ["wavy-red-back.webp","wavy-red-front.webp","wavy-black-back.webp","wavy-black-front.webp","wavy-black-worn.webp","wavy-print.webp"]
},
{
  id: "output-tee",
  collection: "kinetic",
  name: "Maximum Output T-shirt",
  description: "A louder typographic expression of energy fully spent on purpose.",
  price: null,
  availability: null,
  colours: ["Black"],
  sizes: ["Size 1","Size 2","Size 3"],
  details: "Heavyweight cotton, about 250 GSM, washed finish.",
  images: ["block-back.webp","block-front.webp","block-worn-front.webp","block-worn-back.webp","block-label.webp"]
},
{
  id: "electrical-cap",
  collection: "electrical",
  name: "Electrical Energy Cap",
  description: "A compact point of distribution, worn above eye level.",
  price: null,
  availability: null,
  colours: ["Pink tweed","Cream beige","Sky blue","Olive green","Charcoal"],
  sizes: ["Size 1","Size 2","Size 3"],
  details: "Tweed / wool blend, cotton lining, adjustable strap.",
  images: ["tweed-front.webp","tweed-back.webp","tweed-side.webp","tweed-detail.webp","tweed-colourways.webp"]
},
{
  id: "grid-garment",
  collection: "electrical",
  name: "Transmission Garment (name to be confirmed)",
  description: "A concept drawn from power lines and interconnection.",
  price: null,
  availability: null,
  colours: ["Colour A","Colour B"],
  sizes: ["Size 1","Size 2","Size 3"],
  details: "",
  images: []
},
{
  id: "badenergy-tracksuit",
  collection: "badenergy",
  name: "BADENERGY Tracksuit",
  description: "An elevated two-piece with an unmistakable identity. Shown as a concept illustration, not the final design.",
  price: null,
  availability: null,
  colours: ["Colour A","Colour B"],
  sizes: ["Size 1","Size 2","Size 3"],
  details: "",
  images: ["badenergy-concept.svg"]
},
{
  id: "deficient-concept",
  collection: "deficient",
  name: "ENERGY DEFICIENT Concept Garment",
  description: "A study of the low signal: faded presence, interrupted lines and space left empty on purpose. Garment type to be confirmed. Shown as a concept illustration, not the final design.",
  price: null,
  availability: null,
  colours: ["Colour A","Colour B"],
  sizes: ["Size 1","Size 2","Size 3"],
  details: "",
  images: ["deficient-concept.svg"]
},
{
  id: "hoodie-tee-hybrid",
  collection: "potential",
  name: "Hoodie / Tee Hybrid",
  description: "A hoodie with a T-shirt layer stitched on top. Clean front, bold back.",
  price: null,
  availability: null,
  colours: ["Washed black"],
  sizes: ["Size 1","Size 2","Size 3"],
  details: "Heavyweight cotton blend, oversized fit, kangaroo pocket.",
  images: ["hybrid-back.webp","hybrid-front.webp","hybrid-worn-front.webp","hybrid-worn-back.webp","hybrid-layer.webp"]
},
{
  id: "herringbone-cap",
  collection: "electrical",
  name: "EE Cap, Herringbone",
  description: "Script EDL embroidery, a woven power-line motif and a yellow energy line.",
  price: null,
  availability: null,
  colours: ["As pictured"],
  sizes: ["Size 1","Size 2","Size 3"],
  details: "",
  images: ["herring-front.webp","herring-back.webp","herring-logo.webp","herring-label.webp"]
},
{
  id: "solar-cap",
  collection: "electrical",
  name: "Solar Cap",
  description: "A cap with a fold-out shade, side switch and chin strap.",
  price: null,
  availability: null,
  colours: ["Pink","Olive","Black","Beige"],
  sizes: ["Size 1","Size 2","Size 3"],
  details: "Ripstop shell, aluminium alloy frame, mesh lining.",
  images: ["solar-front.webp","solar-side.webp","solar-back.webp","solar-switch.webp","solar-colourways.webp"]
}
];
