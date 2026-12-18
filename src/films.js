export const films = [
  [
    "",
    "Wedding Films",
    37045023,
    "From the bride’s preparations to the first kiss, five small moments from wedding days.",
    [
      [
        4446328,
        "Through the veil",
        "Gold catches the light as the bride looks up from beneath her red veil.",
      ],
      [
        5226,
        "The final fitting",
        "A pair of hands fastens the bride’s gown. She stands still for the last few adjustments.",
      ],
      [
        5223,
        "Before the aisle",
        "The bride holds her bouquet close, fingers wrapped around the stems.",
      ],
      [
        5218,
        "Two rings",
        "Light moves over two wedding bands, resting together before the exchange.",
      ],
      [
        8503121,
        "An open-air vow",
        "Surrounded by friends in a mountain meadow, the newlyweds lean in for a kiss.",
      ],
    ],
  ],
  [
    "/pre-wedding",
    "Pre-Wedding Films",
    1415131,
    "Five portraits of couples before the ceremony, from the shoreline to the last light of dusk.",
    [
      [
        9121275,
        "The long way home",
        "Two hats and a darkening sky. The couple walk shoulder to shoulder through the last light.",
      ],
      [
        4918181,
        "By the lifeguard tower",
        "A walk along the beach turns into a shared laugh, hands still joined.",
      ],
      [
        5677249,
        "A little closer",
        "The couple fall into step along the water, glancing at each other as they walk.",
      ],
      [
        6028850,
        "At the water’s edge",
        "An arm around a shoulder, a pause to watch the waves, then a few more steps together.",
      ],
      [
        7892815,
        "Incoming tide",
        "The water rushes around the rocks as the couple cross the shallows hand in hand.",
      ],
    ],
  ],
  [
    "/post-wedding",
    "Post-Wedding Films",
    2253870,
    "Quiet portraits of newlyweds after the ceremony, from a garden walk to sunset.",
    [
      [
        5181950,
        "Forehead to forehead",
        "A white flower rests in the bride’s hair as the newlyweds draw close.",
      ],
      [
        40584,
        "A garden walk",
        "The bride and groom stroll under the trees, turning towards each other as they go.",
      ],
      [
        40601,
        "Under the branches",
        "The groom stands behind the bride as sunlight filters through the leaves.",
      ],
      [
        40627,
        "Across the lawn",
        "The camera steps back to take in the garden and the couple together in the shade.",
      ],
      [
        4664,
        "Afterglow",
        "Two silhouettes meet against the amber sky as daylight fades.",
      ],
    ],
  ],
].map(([suffix, title, photo, description, clips]) => ({
  path: "/wedding-films" + suffix,
  title,
  photos: [photo],
  description,
  clips,
}));
