export const pizzas = [
  {
    name: "Margherita",
    ingredients: ["Tomatsas", "Mozarella", "Basilika"],
    emoji: "🍕",
    vibes: ["🍅", "🧀", "🌿", "🇮🇹", "❤️", "😌", "🫶", "💚", "🤌", "🍃"],
    tagline: "A MARGHERITA for senior or seniorita!",
    description: "Den klassiska. Enkel. Perfekt.",
  },
  {
    name: "Pepperoni",
    ingredients: ["Tomatsas", "Mozarella", "Pepperoni"],
    emoji: "🔥",
    vibes: ["🔥", "🌶️", "💪", "😈", "🥵", "💥", "⚡", "🤘", "👊", "😎"],
    tagline: "A PEPPERONI hot and spicy!",
    description: "For dig som gillar lite hetta.",
  },
  {
    name: "Hawaii",
    ingredients: ["Tomatsas", "Mozarella", "Skinka", "Ananas"],
    emoji: "🏝️",
    vibes: ["🏖️", "🌴", "🍍", "☀️", "🏝️", "🌊", "🐚", "🥥", "😎", "🌺"],
    tagline: "A HAWAII with a tropical twist!",
    description: "Tropisk semester pa en pizza.",
  },
  {
    name: "Jagare",
    ingredients: ["Tomatsas", "Mozarella", "Skinka", "Champinjoner"],
    emoji: "🌲",
    vibes: ["🍄", "🌲", "🦌", "🏕️", "🌳", "🐻", "🪵", "🍂", "🌧️", "🏔️"],
    tagline: "A JAGARE straight from the forest!",
    description: "Skogens smaker i varje tugga.",
  },
  {
    name: "Vegopizza",
    ingredients: ["Tomatsas", "Mozarella", "Paprika", "Lok", "Oliver", "Champinjoner"],
    emoji: "🥬",
    vibes: ["🥗", "🥦", "🌱", "🥬", "💚", "🌻", "🧘", "✨", "🌈", "🦋"],
    tagline: "A VEGOPIZZA fresh from the garden!",
    description: "Fran tradgarden, direkt till ugnen.",
  },
  {
    name: "Kebabpizza",
    ingredients: ["Tomatsas", "Mozarella", "Kebabkott", "Lok", "Kebabsas"],
    emoji: "🥙",
    vibes: ["🥙", "🌙", "🎉", "🍖", "🥳", "🌃", "💃", "🕺", "🎶", "😋"],
    tagline: "A KEBABPIZZA the Swedish classic!",
    description: "Sveriges nationalratt. Pa riktigt.",
  },
  {
    name: "Quattro Stagioni",
    ingredients: ["Tomatsas", "Mozarella", "Skinka", "Kronartskocka", "Champinjoner", "Oliver"],
    emoji: "🎭",
    vibes: ["🎭", "🎨", "🌍", "👑", "🍷", "🎩", "✨", "💎", "🏛️", "🌟"],
    tagline: "A QUATTRO STAGIONI four seasons of flavor!",
    description: "Fyra arstider. En pizza. Magi.",
  },
];

export function matchPizza(emojis) {
  const scores = pizzas.map((pizza) => {
    let score = 0;
    for (const emoji of emojis) {
      if (pizza.vibes.includes(emoji)) {
        score += 2;
      }
    }
    return { pizza, score };
  });

  scores.sort((a, b) => b.score - a.score);

  // If no match at all, pick a random pizza
  if (scores[0].score === 0) {
    return pizzas[Math.floor(Math.random() * pizzas.length)];
  }

  return scores[0].pizza;
}
