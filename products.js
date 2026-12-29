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
