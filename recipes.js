/*
 * Spark Alchemy — element data and combining logic.
 * Shared between the browser game and the test suite, so it must work
 * in both a <script> tag and Node's module system.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.SparkAlchemy = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  // Every element: its display name and a little glyph.
  const ELEMENTS = {
    spark: { name: "Spark", emoji: "✨" },
    water: { name: "Water", emoji: "💧" },
    air: { name: "Air", emoji: "🌬️" },
    dust: { name: "Dust", emoji: "🌑" },

    fire: { name: "Fire", emoji: "🔥" },
    lightning: { name: "Lightning", emoji: "⚡" },
    steam: { name: "Steam", emoji: "♨️" },
    star: { name: "Star", emoji: "⭐" },
    pond: { name: "Pond", emoji: "🏞️" },
    cloud: { name: "Cloud", emoji: "☁️" },
    mud: { name: "Mud", emoji: "🟤" },
    wind: { name: "Wind", emoji: "🌀" },
    sand: { name: "Sand", emoji: "🏖️" },
    stone: { name: "Stone", emoji: "🪨" },

    galaxy: { name: "Galaxy", emoji: "🌌" },
    planet: { name: "Planet", emoji: "🪐" },
    sun: { name: "Sun", emoji: "🌞" },
    lava: { name: "Lava", emoji: "🌋" },
    glass: { name: "Glass", emoji: "🫙" },
    storm: { name: "Storm", emoji: "⛈️" },
    rain: { name: "Rain", emoji: "🌧️" },
    brick: { name: "Brick", emoji: "🧱" },
    desert: { name: "Desert", emoji: "🏜️" },

    plant: { name: "Plant", emoji: "🌱" },
    tree: { name: "Tree", emoji: "🌳" },
    flower: { name: "Flower", emoji: "🌸" },
    rainbow: { name: "Rainbow", emoji: "🌈" },
    moss: { name: "Moss", emoji: "🍀" },
    life: { name: "Life", emoji: "🧬" },
    universe: { name: "Universe", emoji: "🌠" },
    moon: { name: "Moon", emoji: "🌙" },
    wave: { name: "Wave", emoji: "🌊" },
    leaf: { name: "Leaf", emoji: "🍃" },
  };

  // The four sparks you always begin with.
  const STARTERS = ["spark", "water", "air", "dust"];

  // Recipes are order-independent: the two ingredient ids are joined with "+"
  // after sorting, so spark+water and water+spark hit the same entry.
  const RAW_RECIPES = [
    ["spark", "spark", "fire"],
    ["spark", "air", "lightning"],
    ["spark", "water", "steam"],
    ["spark", "dust", "star"],
    ["water", "water", "pond"],
    ["air", "water", "cloud"],
    ["dust", "water", "mud"],
    ["air", "air", "wind"],
    ["air", "dust", "sand"],
    ["dust", "dust", "stone"],

    ["star", "star", "galaxy"],
    ["dust", "star", "planet"],
    ["fire", "star", "sun"],
    ["fire", "stone", "lava"],
    ["fire", "sand", "glass"],
    ["cloud", "lightning", "storm"],
    ["cloud", "water", "rain"],
    ["fire", "mud", "brick"],
    ["sand", "sand", "desert"],

    ["dust", "rain", "plant"],
    ["plant", "plant", "tree"],
    ["star", "plant", "flower"],
    ["rain", "sun", "rainbow"],
    ["rain", "stone", "moss"],
    ["planet", "plant", "life"],
    ["galaxy", "galaxy", "universe"],
    ["planet", "stone", "moon"],
    ["pond", "wind", "wave"],
    ["tree", "wind", "leaf"],
  ];

  function key(a, b) {
    return [a, b].sort().join("+");
  }

  const RECIPES = {};
  for (const [a, b, result] of RAW_RECIPES) {
    RECIPES[key(a, b)] = result;
  }

  // Returns the resulting element id, or null if the pair makes nothing.
  function combine(a, b) {
    return RECIPES[key(a, b)] || null;
  }

  return { ELEMENTS, STARTERS, RECIPES, combine, key };
});
