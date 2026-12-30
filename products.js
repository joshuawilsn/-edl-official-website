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
    "Distribution": "",
    "Partnerships": ""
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
  story: "Lettering arcs across shoulders and sleeves: energy gathered and held before release.",
  colourNote: "Washed charcoal suggests something stored and worn in. Pale paint reads as the first sign of release.",
  collection: "potential",
  name: "Potential Energy Hoodie",
  description: "A quiet, heavyweight-direction hoodie with deliberate type. Energy held in reserve.",
  price: null,
  availability: null,
  colours: ["Washed grey-black"],
  sizes: ["To be confirmed"],
  details: "Heavy cotton, matte washed.",
  images: ["hoodie-back.webp","hoodie-front.webp","hoodie-side.webp"]
},
{
  id: "kinetic-tee",
  story: "Hand-written lettering keeps the speed of the hand that made it.",
  colourNote: "White on black reads like a mark left in motion.",
  collection: "kinetic",
  name: "Kinetic Energy T-shirt",
  description: "Experimental typography for energy that has left storage.",
  price: null,
  availability: null,
  colours: ["Black"],
  sizes: ["To be confirmed"],
  details: "",
  images: ["graffiti-tee-back.webp"]
},
{
  id: "motion-tee",
  story: "Letters bend like a wave but stay legible: movement under control.",
  colourNote: "Yellow signals against red (surge) or black (restraint).",
  collection: "kinetic",
  name: "Controlled Motion T-shirt",
  description: "A graphic study of movement with direction.",
  price: null,
  availability: null,
  colours: ["Red","Black"],
  sizes: ["To be confirmed"],
  details: "",
  images: ["wavy-red-back.webp","wavy-red-front.webp","wavy-black-back.webp","wavy-black-front.webp","wavy-black-worn.webp","wavy-print.webp"]
},
{
  id: "output-tee",
  story: "Stacked block type states itself at full volume, placed only on the back.",
  colourNote: "Yellow on washed black gives maximum contrast.",
  collection: "kinetic",
  name: "Maximum Output T-shirt",
  description: "A louder typographic expression of energy fully spent on purpose.",
  price: null,
  availability: null,
  colours: ["Black"],
  sizes: ["To be confirmed"],
  details: "Heavyweight cotton, about 250 GSM, washed finish.",
  images: ["block-back.webp","block-front.webp","block-worn-front.webp","block-worn-back.webp","block-label.webp"]
},
{
  id: "electrical-cap",
  story: "Embroidered pylons and lines trace how energy connects distant points.",
  colourNote: "Woven colour mixes many threads, like many circuits in one network.",
  collection: "electrical",
  name: "Electrical Energy Cap",
  description: "A compact point of distribution, worn above eye level.",
  price: null,
  availability: null,
  colours: ["Pink tweed","Cream beige","Sky blue","Olive green","Charcoal"],
  sizes: ["To be confirmed"],
  details: "Tweed / wool blend, cotton lining, adjustable strap.",
  images: ["tweed-front.webp","tweed-back.webp","tweed-side.webp","tweed-detail.webp","tweed-colourways.webp"]
},
{
  id: "grid-garment",
  story: "Reserved for a study of transmission and interconnection.",
  colourNote: "To be decided.",
  collection: "electrical",
  name: "Transmission Garment (name to be confirmed)",
  description: "A concept drawn from power lines and interconnection.",
  price: null,
  availability: null,
  colours: ["To be confirmed"],
  sizes: ["To be confirmed"],
  details: "",
  images: []
},
{
  id: "badenergy-tracksuit",
  story: "The expressive chapter: presence that does not ask permission. Design still in development.",
  colourNote: "Black and yellow in the concept drawing only; final colour to be decided.",
  collection: "badenergy",
  name: "BADENERGY Tracksuit",
  description: "An elevated two-piece with an unmistakable identity. Shown as a concept illustration, not the final design.",
  price: null,
  availability: null,
  colours: ["To be confirmed"],
  sizes: ["To be confirmed"],
  details: "",
  images: ["badenergy-concept.svg"]
},
{
  id: "deficient-concept",
  story: "A study of low signal: interrupted lines and deliberate absence. Concept only.",
  colourNote: "Faded grey in the concept drawing suggests depleted intensity.",
  collection: "deficient",
  name: "ENERGY DEFICIENT Concept Garment",
  description: "A study of the low signal: faded presence, interrupted lines and space left empty on purpose. Garment type to be confirmed. Shown as a concept illustration, not the final design.",
  price: null,
  availability: null,
  colours: ["To be confirmed"],
  sizes: ["To be confirmed"],
  details: "",
  images: ["deficient-concept.svg"]
},
{
  id: "hoodie-tee-hybrid",
  story: "Two layers in one piece: a reserve beneath what is shown.",
  colourNote: "Washed black holds the energy; yellow releases it from the back.",
  collection: "potential",
  name: "Hoodie / Tee Hybrid",
  description: "A hoodie with a T-shirt layer stitched on top. Clean front, bold back.",
  price: null,
  availability: null,
  colours: ["Washed black"],
  sizes: ["To be confirmed"],
  details: "Heavyweight cotton blend, oversized fit, kangaroo pocket.",
  images: ["hybrid-back.webp","hybrid-front.webp","hybrid-worn-front.webp","hybrid-worn-back.webp","hybrid-layer.webp"]
},
{
  id: "herringbone-cap",
  story: "A woven line motif and one yellow run: the signal moving through a structure.",
  colourNote: "A dark weave lets the single yellow line carry the message.",
  collection: "electrical",
  name: "EE Cap, Herringbone",
  description: "Script EDL embroidery, a woven power-line motif and a yellow energy line.",
  price: null,
  availability: null,
  colours: ["As pictured"],
  sizes: ["To be confirmed"],
  details: "",
  images: ["herring-front.webp","herring-back.webp","herring-logo.webp","herring-label.webp"]
},
{
  id: "solar-cap",
  story: "A fold-out shade: the wearer decides how much light arrives.",
  colourNote: "The pictured pink softens a technical object.",
  collection: "electrical",
  name: "Solar Cap",
  description: "A cap with a fold-out shade, side switch and chin strap.",
  price: null,
  availability: null,
  colours: ["Pink","Olive","Black","Beige"],
  sizes: ["To be confirmed"],
  details: "Ripstop shell, aluminium alloy frame, mesh lining.",
  images: ["solar-front.webp","solar-side.webp","solar-back.webp","solar-switch.webp","solar-colourways.webp"]
}
];
