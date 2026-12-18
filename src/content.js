import { films } from "./films.js";
export const services = [
  [
    "pre-wedding",
    "Pre-Wedding",
    "A walk, a favourite stretch of coastline and a little time to forget the camera.",
    "Soft morning light or the last hour of sun leaves room for movement and wide, open compositions.",
    [1415131, 36683116, 37439314, 37380246, 36213027, 36683129, 37380257],
  ],
  [
    "post-wedding",
    "Post-Wedding",
    "Once the celebrations settle, there’s time for a portrait of just the two of you.",
    "Bring your wedding clothes or something familiar. We’ll look for quiet corners and soft, directional light.",
    [2253870, 39926358, 30458562, 948185, 36967368, 36248942, 33608797],
  ],
  [
    "maternity",
    "Maternity Photoshoot",
    "The curve of a silk sari, hands painted with mehndi and the sound of bangles as family gathers around you.",
    "For a valaikappu or godh bharai, tell us about your family’s customs so we can make time for blessings and quiet portraits together.",
    [35441685, 14742280, 35441688, 41086900, 36852349, 34985370, 37153685],
  ],
  [
    "baby",
    "Baby Photoshoot",
    "Tiny fingers, sleepy stretches and the way a baby fits against a shoulder.",
    "We take our cues from your little one, making space for feeding, cuddles and rest.",
    [19314798, 3875218, 18649613, 16381745, 34330839, 36753627, 18649626],
  ],
  [
    "product",
    "Product Photoshoot",
    "Light traces the edge of a stone and picks out the texture of the setting.",
    "For a product enquiry, share the number of pieces, preferred backgrounds and where the images will appear.",
    [265730, 35689271, 22839359, 13037597, 29013500, 5830198, 28347080],
  ],
].map(([slug, name, description, detail, photos]) => ({
  path: "/services/" + slug,
  title: name,
  description,
  detail,
  photos,
}));
export const stories = [
  [
    "jasmine-and-gold",
    "Jasmine and Gold",
    "Wedding",
    "A string of jasmine, a glance over a shoulder, then laughter beneath the trees.",
    [33608789, 33608800, 33608794, 33608793, 33608802, 33608797, 33608795],
  ],
  [
    "the-last-light",
    "The Last Light",
    "Pre-Wedding",
    "A walk along the water as the sun slips below the horizon.",
    [1024984, 1024971, 1024970, 1024960, 1024982, 1024975, 1024968],
  ],
  [
    "under-the-lights",
    "Under the Lights",
    "Wedding",
    "From the flowered stage to a few minutes together under the lights.",
    [36248917, 36248919, 36248938, 36248921, 36248942, 36248941],
  ],
].map(([slug, title, category, description, photos]) => ({
  path: "/stories/" + slug,
  title,
  category,
  description,
  photos,
}));
export const slides = [33608789, 1024986, 5759215];
export const pages = [
  {
    path: "/",
    title: "Wedding Photography and Films",
    description:
      "Indian weddings, family portraits and cinematic films from SPECTACLE FOCUZ Photography. Explore the stories behind the photographs.",
    photos: slides,
  },
  {
    path: "/about",
    title: "About",
    description:
      "Get to know the way we photograph people, from the quiet of a portrait to the rush of a wedding.",
    photos: [26990489],
  },
  {
    path: "/services",
    title: "Services",
    description:
      "Browse pre-wedding and post-wedding portraits, maternity, baby and product photoshoots.",
    photos: [2959192],
  },
  {
    ...films[0],
  },
  {
    path: "/stories",
    title: "Stories",
    description:
      "Browse intimate wedding portraits and seaside couple sessions, one photo essay at a time.",
    photos: [33608789],
  },
  {
    path: "/contact",
    title: "Contact",
    description:
      "Reach SPECTACLE FOCUZ Photography for coverage, packages and date enquiries.",
    photos: [1024968],
  },
];
export const routes = [...pages, ...films.slice(1), ...services, ...stories];
export const faq = [
  [
    "What do you photograph?",
    "We offer pre-wedding and post-wedding photography, maternity photoshoots, baby photoshoots and product photography.",
  ],
  [
    "How are packages put together?",
    "Coverage time, locations, team size and the photographs or films you’d like shape the quote.",
  ],
  [
    "Can we use more than one location?",
    "Share your preferred locations and dates so the studio can check travel time and availability.",
  ],
  [
    "When will we receive our photographs?",
    "Editing time varies with the size of the celebration and the collection. Ask for an estimated timeline with your quote.",
  ],
  [
    "Do you travel for weddings?",
    "Send your venue and dates so the team can check travel arrangements and costs.",
  ],
  [
    "Can we include a cinematic film?",
    "Yes, ask about film coverage alongside photography and mention any speeches or rituals you want recorded.",
  ],
  [
    "How do we get in touch?",
    "Choose Contact the studio in the footer to open the photography assistant.",
  ],
];
export const reviews = [];
