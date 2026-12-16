export type Product = {
  id: string;
  name: string;
  type: string;
  size: string;
  price: number;
  copy: string;
  ritual: string;
  shades?: Record<string, string>;
};
export const products: Product[] = [
  {
    id: "second-skin",
    name: "Second Skin",
    type: "Serum",
    size: "30 ml",
    price: 1850,
    copy: "A weightless veil of serum with a dewy finish. The quiet middle step between cleansing and cream.",
    ritual:
      "Press a few drops into freshly cleansed skin, then follow with your evening cream.",
  },
  {
    id: "first-light",
    name: "First Light",
    type: "Cleanser Bar",
    size: "85 g",
    price: 690,
    copy: "An ivory cleansing bar that turns to a soft, fine lather in the palm of your hand.",
    ritual:
      "Work the bar between wet palms. Massage the lather onto your face, rinse and let the bar dry.",
  },
  {
    id: "night-fall",
    name: "Night Fall",
    type: "Barrier Repair Night Cream",
    size: "50 g",
    price: 2150,
    copy: "A rich evening face cream with a soft satin finish. The final layer of the AFTER ALL barrier care ritual.",
    ritual:
      "In the evening, smooth a small amount over your face and neck after serum.",
  },
  {
    id: "glass-veil",
    name: "Glass Veil",
    type: "Skin Tint",
    size: "30 ml",
    price: 1950,
    copy: "A sheer wash of colour that lets the texture of skin show through.",
    ritual: "Blend from the centre of the face outwards with fingertips.",
    shades: {
      Sand: "#e6b68f",
      Honey: "#bf815a",
      Sienna: "#995c3f",
      Espresso: "#613927",
    },
  },
  {
    id: "midnight-muse",
    name: "Midnight Muse",
    type: "Lip Colour",
    size: "3.5 g",
    price: 1450,
    copy: "A sculpted lip colour in shades drawn from the last light of the day.",
    ritual: "Trace the lip line with the tip, then fill in with the flat side.",
    shades: { Oxblood: "#69071a", Poppy: "#bc211b", Rosewood: "#a55256" },
  },
  {
    id: "soft-focus",
    name: "Soft Focus",
    type: "Finishing Powder",
    size: "10 g",
    price: 1650,
    copy: "A whisper of powder to take the shine down where you choose.",
    ritual:
      "Pick up a little powder on a brush and sweep lightly across the T-zone.",
    shades: { Pearl: "#ecd5bc", Amber: "#c28c6c", Cocoa: "#814831" },
  },
  {
    id: "liquid-light",
    name: "Liquid Light",
    type: "Illuminator",
    size: "20 ml",
    price: 1750,
    copy: "Fine pearlescent pigment that catches the light as you turn.",
    ritual:
      "Tap onto cheekbones and the bridge of the nose, then soften the edges.",
    shades: { Champagne: "#f1cfa2", Quartz: "#e9b19d", Bronze: "#b36b40" },
  },
];
export const money = (n: number) => "₹" + n.toLocaleString("en-IN");
export const path = (p: Product) => "/product/" + p.id;
export const note =
  "Collection preview. Prices, sizes, shades and product claims are illustrative.";
