/* data.js — Gintrest reference data.
 *
 * The flavour profiles below are editorial estimates on a 0–10 scale, written
 * for this prototype from published botanical lists and common tasting notes.
 * Treat them as a starting point to be reviewed by a gin specialist before
 * launch. ABVs vary by market; the figure here is the most common UK/EU one.
 *
 * Bottle art is generated (see bottle.js) from the `bottle` hints, so no brand
 * photography is bundled. When an affiliate feed or Open Food Facts supplies a
 * real image, set `image` and it is used instead.
 */

export const AXES = [
  { id: "juniper", label: "Juniper", color: "#8c97ff", blurb: "Piney, resinous, the backbone of every gin." },
  { id: "citrus",  label: "Citrus",  color: "#ffc857", blurb: "Lemon, orange, grapefruit, lime and yuzu peel." },
  { id: "floral",  label: "Floral",  color: "#f4a6c6", blurb: "Rose, lavender, elderflower, chamomile, cherry blossom." },
  { id: "herbal",  label: "Herbal",  color: "#7fd6a2", blurb: "Green herbs, tea, heather, fir and garden leaves." },
  { id: "spice",   label: "Spice",   color: "#ff8a5b", blurb: "Cardamom, cubeb, cassia, pepper, ginger." },
  { id: "earthy",  label: "Earthy",  color: "#c9a06e", blurb: "Angelica and orris root, liquorice, malt, wood." },
  { id: "fruit",   label: "Fruit",   color: "#e8677f", blurb: "Berries, apple, pear, sloe, grape." },
  { id: "savoury", label: "Savoury", color: "#6ec8d9", blurb: "Olive, seaweed, cucumber, sea air, umami." },
];

export const STYLES = {
  "London Dry":    "A production rule, not a place: all flavour comes from botanicals redistilled together, with nothing added after except water. Expect juniper first, crisp and dry.",
  "Contemporary":  "Also called New Western. Juniper is still there but shares the stage with a signature botanical: cucumber, cherry blossom, olive, seaweed.",
  "Plymouth":      "A protected style from one distillery in Plymouth. Softer and earthier than London Dry, with more root and less piney bite.",
  "Old Tom":       "The lightly sweetened gin of the 1800s, the missing link between genever and London Dry. Rounder, made for Tom Collins and Martinez.",
  "Navy Strength": "Bottled at 57% or above. Bigger, oilier and more intense; botanicals survive dilution, so it shines in a Gimlet.",
  "Genever":       "The Dutch ancestor of gin. A malt-wine base gives it a bready, whisky-like body. Sip it chilled.",
  "Flavoured":     "Gin with fruit or a dominant flavour added after distillation. Often sweeter and lower in ABV. Pink gins live here.",
  "Sloe":          "Gin steeped with sloe berries and sugar. Technically a liqueur at around 26–30%; rich, tart and plummy.",
};

export const TONICS = {
  "Indian":        { blurb: "The classic: quinine bitterness with some sweetness. Stands up to big juniper.", sweet: 6 },
  "Light":         { blurb: "Lower sugar and gentler quinine, so delicate botanicals aren't drowned out.", sweet: 3 },
  "Mediterranean": { blurb: "Herbal and floral (often rosemary, thyme, lemon verbena), with a softer bitter edge.", sweet: 4 },
  "Elderflower":   { blurb: "Floral and sweeter. Pairs with fruit and floral gins; can smother dry ones.", sweet: 7 },
  "Aromatic":      { blurb: "Bitters-led and pink, with clove and cardamom notes. Good with spiced gins.", sweet: 5 },
  "Half & half":   { blurb: "Half tonic, half soda. Lets a strong gin speak with less sugar and bitterness.", sweet: 2 },
  "Soda":          { blurb: "No quinine, no sugar. A gin highball or Collins base.", sweet: 0 },
  "Ginger ale":    { blurb: "Sweet and warming. Works with spiced and rhubarb gins.", sweet: 7 },
  "None":          { blurb: "Better neat, chilled, or stirred into a cocktail.", sweet: 0 },
};

export const BOTANICALS = [
  { id: "juniper", name: "Juniper", axis: "juniper", taste: "Pine, resin, a faint lavender-pepper edge.", why: "Legally required. Without it, it isn't gin." },
  { id: "coriander", name: "Coriander seed", axis: "citrus", taste: "Warm, lemony, slightly spicy (nothing like the leaf).", why: "The second most common botanical; it brightens juniper." },
  { id: "angelica", name: "Angelica root", axis: "earthy", taste: "Musky, earthy, dry.", why: "Binds the other flavours together and gives length." },
  { id: "orris", name: "Orris root", axis: "earthy", taste: "Powdery violet, faintly sweet.", why: "A fixative: it helps aromas hold in the glass." },
  { id: "liquorice", name: "Liquorice root", axis: "earthy", taste: "Woody sweetness, soft anise.", why: "Adds roundness and mouthfeel to dry gins." },
  { id: "cassia", name: "Cassia & cinnamon", axis: "spice", taste: "Warm bark, sweet spice.", why: "Gives warmth to the finish." },
  { id: "cardamom", name: "Cardamom", axis: "spice", taste: "Eucalyptus, camphor, citrus-spice.", why: "Lifts the nose and lengthens the finish." },
  { id: "cubeb", name: "Cubeb & grains of paradise", axis: "spice", taste: "Peppery heat with citrus and pine.", why: "Builds a spicy tingle without ginger's sweetness." },
  { id: "citrus-peel", name: "Citrus peel", axis: "citrus", taste: "Lemon, Seville orange, grapefruit oils.", why: "The freshness in almost every London Dry." },
  { id: "yuzu", name: "Yuzu", axis: "citrus", taste: "Between grapefruit and mandarin, very aromatic.", why: "Signature of most Japanese gins." },
  { id: "cucumber", name: "Cucumber", axis: "savoury", taste: "Cool, green, watery freshness.", why: "Made famous by Hendrick's; softens juniper." },
  { id: "rose", name: "Rose petal", axis: "floral", taste: "Perfumed, Turkish-delight floral.", why: "Adds a soft floral top note." },
  { id: "lavender", name: "Lavender", axis: "floral", taste: "Herbal floral, slightly soapy if overdone.", why: "Common in contemporary and Cotswold-style gins." },
  { id: "chamomile", name: "Chamomile & elderflower", axis: "floral", taste: "Honeyed hay, apple blossom.", why: "Gentle florals for softer gins." },
  { id: "tea", name: "Green tea & sakura", axis: "herbal", taste: "Grassy, umami, delicately floral.", why: "Defines Japanese and tea-led gins." },
  { id: "herbs", name: "Rosemary, thyme & basil", axis: "herbal", taste: "Savoury garden herbs.", why: "The heart of Mediterranean-style gins." },
  { id: "foraged", name: "Foraged heathland herbs", axis: "herbal", taste: "Heather, bog myrtle, mint, meadowsweet.", why: "Gives Scottish and Nordic gins their sense of place." },
  { id: "conifer", name: "Fir, spruce & bay", axis: "herbal", taste: "Forest floor, Christmas tree, eucalyptus.", why: "Pushes the pine character further than juniper alone." },
  { id: "olive", name: "Olive", axis: "savoury", taste: "Briny, oily, savoury.", why: "Signature of Gin Mare and coastal Mediterranean gins." },
  { id: "seaweed", name: "Sugar kelp & seaweed", axis: "savoury", taste: "Sea spray, iodine, gentle salinity.", why: "Coastal gins use it for a maritime finish." },
  { id: "berries", name: "Berries & sloe", axis: "fruit", taste: "Jammy, tart, sometimes sweet.", why: "Leads flavoured and pink gins." },
  { id: "malt", name: "Malt wine", axis: "earthy", taste: "Bread, cereal, light whisky.", why: "The base of genever, gin's Dutch ancestor." },
];

// Profile order matches AXES: juniper, citrus, floral, herbal, spice, earthy, fruit, savoury
const P = (j, c, fl, h, sp, e, fr, sa) => ({ juniper: j, citrus: c, floral: fl, herbal: h, spice: sp, earthy: e, fruit: fr, savoury: sa });

export const GINS = [
  { id: "hendricks", name: "Hendrick's", short: "HENDRICK'S", distillery: "William Grant & Sons", country: "Scotland", style: "Contemporary", abv: 41.4,
    botanicals: ["Juniper", "Coriander", "Orris root", "Angelica", "Chamomile", "Elderflower", "Yarrow", "Caraway", "Cubeb", "Lemon peel", "Orange peel", "Rose petal", "Cucumber"],
    profile: P(5,4,8,5,2,3,3,4), sweet: 3, note: "Rose and cucumber over soft juniper. The gentlest way into gin.",
    serve: { garnish: "Three thin cucumber slices", tonic: "Indian", glass: "Highball", ratio: "1 : 3" },
    bottle: { shape: "apothecary", glass: "#1c1a18", label: "#ece3cf", cap: "#2a2522", ink: "#1c1a18" } },

  { id: "tanqueray", name: "Tanqueray London Dry", short: "TANQUERAY", distillery: "Diageo", country: "Scotland", style: "London Dry", abv: 43.1,
    botanicals: ["Juniper", "Coriander", "Angelica", "Liquorice"],
    profile: P(9,3,1,3,3,5,1,1), sweet: 1, note: "Four botanicals, big piney juniper, bone dry. The benchmark.",
    serve: { garnish: "Lime wedge", tonic: "Indian", glass: "Highball", ratio: "1 : 3" },
    bottle: { shape: "shaker", glass: "#1f5b3b", label: "#f1ead8", cap: "#c8102e", ink: "#1f5b3b" } },

  { id: "tanqueray-ten", name: "Tanqueray No. TEN", short: "No. TEN", distillery: "Diageo", country: "Scotland", style: "London Dry", abv: 47.3,
    botanicals: ["Juniper", "Coriander", "Angelica", "Liquorice", "Fresh grapefruit", "Fresh orange", "Fresh lime", "Chamomile"],
    profile: P(6,9,4,2,2,3,2,1), sweet: 2, note: "Distilled with whole fresh citrus. Bright, zesty, a Martini classic.",
    serve: { garnish: "Pink grapefruit slice", tonic: "Light", glass: "Copa", ratio: "1 : 3" },
    bottle: { shape: "tall", glass: "#2f7d52", label: "#e6efe9", cap: "#c9b37e", ink: "#1d4d33" } },

  { id: "bombay-sapphire", name: "Bombay Sapphire", short: "BOMBAY", distillery: "Bacardi", country: "England", style: "London Dry", abv: 40,
    botanicals: ["Juniper", "Lemon peel", "Coriander", "Angelica", "Orris root", "Grains of paradise", "Cubeb", "Cassia", "Almond", "Liquorice"],
    profile: P(6,6,3,3,5,4,1,1), sweet: 2, note: "Vapour-infused, so it's lighter and more aromatic than most London Drys.",
    serve: { garnish: "Lime wedge", tonic: "Indian", glass: "Copa", ratio: "1 : 3" },
    bottle: { shape: "tall", glass: "#2a63c4", label: "#dfe9fb", cap: "#9fb6d9", ink: "#123a7a" } },

  { id: "beefeater", name: "Beefeater London Dry", short: "BEEFEATER", distillery: "Pernod Ricard", country: "England", style: "London Dry", abv: 40,
    botanicals: ["Juniper", "Seville orange peel", "Lemon peel", "Coriander", "Angelica root", "Angelica seed", "Liquorice", "Almond", "Orris root"],
    profile: P(8,7,1,2,3,4,1,1), sweet: 1, note: "Still made in London. Juniper and Seville orange, classic and punchy.",
    serve: { garnish: "Orange or lemon wedge", tonic: "Indian", glass: "Highball", ratio: "1 : 3" },
    bottle: { shape: "classic", glass: "#dfe8e4", label: "#c8102e", cap: "#c8102e", ink: "#ffffff" } },

  { id: "gordons", name: "Gordon's London Dry", short: "GORDON'S", distillery: "Diageo", country: "Scotland", style: "London Dry", abv: 37.5,
    botanicals: ["Juniper", "Coriander", "Angelica", "Liquorice", "Orris root", "Orange peel", "Lemon peel"],
    profile: P(8,4,1,2,2,3,1,1), sweet: 1, note: "Britain's everyday G&T. Juniper-forward, simple and dry.",
    serve: { garnish: "Lime wedge", tonic: "Indian", glass: "Highball", ratio: "1 : 3" },
    bottle: { shape: "classic", glass: "#2f6b3e", label: "#f3e8c9", cap: "#b31b1b", ink: "#7a1414" } },

  { id: "sipsmith", name: "Sipsmith London Dry", short: "SIPSMITH", distillery: "Sipsmith", country: "England", style: "London Dry", abv: 41.6,
    botanicals: ["Juniper", "Coriander", "Angelica", "Orris root", "Liquorice", "Cassia", "Cinnamon", "Almond", "Seville orange", "Lemon peel"],
    profile: P(7,6,2,3,3,4,1,1), sweet: 1, note: "Copper-pot London Dry with a soft, honeyed lemon finish.",
    serve: { garnish: "Lime or lemon wedge", tonic: "Indian", glass: "Highball", ratio: "1 : 3" },
    bottle: { shape: "classic", glass: "#e4ebe8", label: "#f2eee6", cap: "#b87333", ink: "#b87333" } },

  { id: "plymouth", name: "Plymouth Gin", short: "PLYMOUTH", distillery: "Plymouth Gin Distillery", country: "England", style: "Plymouth", abv: 41.2,
    botanicals: ["Juniper", "Coriander", "Orange peel", "Lemon peel", "Cardamom", "Angelica", "Orris root"],
    profile: P(6,5,2,3,4,6,1,1), sweet: 2, note: "Earthier and softer than London Dry. A bartender favourite for Martinis.",
    serve: { garnish: "Lemon or orange twist", tonic: "Indian", glass: "Highball", ratio: "1 : 3" },
    bottle: { shape: "classic", glass: "#e9eeee", label: "#f6f2ea", cap: "#20304a", ink: "#20304a" } },

  { id: "the-botanist", name: "The Botanist", short: "BOTANIST", distillery: "Bruichladdich", country: "Scotland", style: "Contemporary", abv: 46,
    botanicals: ["Juniper", "Apple mint", "Bog myrtle", "Heather", "Meadowsweet", "Sweet cicely", "Wild thyme", "Lemon balm", "Gorse", "Elderflower", "Coriander", "Orris root"],
    profile: P(5,4,6,9,2,4,1,3), sweet: 1, note: "22 Islay foraged botanicals. Herbal, meadowy and complex.",
    serve: { garnish: "Lemon peel and a thyme sprig", tonic: "Light", glass: "Copa", ratio: "1 : 3" },
    bottle: { shape: "tall", glass: "#e3ebe9", label: "#e3ebe9", cap: "#2a2a2a", ink: "#2a2a2a" } },

  { id: "monkey-47", name: "Monkey 47", short: "MONKEY 47", distillery: "Black Forest Distillers", country: "Germany", style: "Contemporary", abv: 47,
    botanicals: ["Juniper", "Lingonberry", "Spruce tips", "Cranberry", "Lavender", "Pomelo", "Acacia", "Allspice", "Pepper", "Bitter orange", "+ 37 more"],
    profile: P(7,6,5,7,6,5,5,2), sweet: 1, note: "Forty-seven botanicals from the Black Forest. Dense, layered, piney-fruity.",
    serve: { garnish: "Grapefruit or orange peel", tonic: "Light", glass: "Copa", ratio: "1 : 3" },
    bottle: { shape: "squat", glass: "#4a2e1a", label: "#e8dcc0", cap: "#2b1b10", ink: "#4a2e1a" } },

  { id: "roku", name: "Roku", short: "ROKU", distillery: "Suntory", country: "Japan", style: "Contemporary", abv: 43,
    botanicals: ["Sakura flower", "Sakura leaf", "Sencha tea", "Gyokuro tea", "Sansho pepper", "Yuzu peel", "Juniper", "Coriander", "Angelica", "Cardamom", "Cinnamon", "Orange peel"],
    profile: P(5,7,7,6,3,3,1,2), sweet: 2, note: "Six Japanese botanicals: cherry blossom, tea, yuzu, sansho. Delicate and layered.",
    serve: { garnish: "Six thin sticks of fresh ginger", tonic: "Indian", glass: "Highball", ratio: "1 : 3" },
    bottle: { shape: "hex", glass: "#e8eeec", label: "#f3ece3", cap: "#8a7a5a", ink: "#3a2f25" } },

  { id: "nikka-coffey", name: "Nikka Coffey Gin", short: "NIKKA", distillery: "Nikka", country: "Japan", style: "Contemporary", abv: 47,
    botanicals: ["Yuzu", "Kabosu", "Amanatsu", "Shikuwasa", "Apple", "Sansho pepper", "Juniper", "Coriander", "Angelica", "Lemon peel", "Orange peel"],
    profile: P(5,9,3,3,4,2,4,1), sweet: 2, note: "Coffey-still spirit with four Japanese citrus fruits. Juicy and peppery.",
    serve: { garnish: "Lemon or yuzu peel", tonic: "Light", glass: "Highball", ratio: "1 : 3" },
    bottle: { shape: "tall", glass: "#e6ece9", label: "#ece7dc", cap: "#1b1b1b", ink: "#1b1b1b" } },

  { id: "ki-no-bi", name: "Ki No Bi Kyoto Dry", short: "KI NO BI", distillery: "The Kyoto Distillery", country: "Japan", style: "Contemporary", abv: 45.7,
    botanicals: ["Yuzu", "Hinoki wood", "Gyokuro tea", "Sansho", "Red shiso", "Bamboo leaf", "Ginger", "Juniper", "Orris root", "Lemon"],
    profile: P(5,7,4,7,5,5,1,3), sweet: 1, note: "Rice-spirit base with hinoki wood and gyokuro. Woody, citrus, umami.",
    serve: { garnish: "Yuzu or lemon twist", tonic: "Half & half", glass: "Highball", ratio: "1 : 3" },
    bottle: { shape: "classic", glass: "#e8ecea", label: "#f4f0e8", cap: "#a33a2a", ink: "#a33a2a" } },

  { id: "gin-mare", name: "Gin Mare", short: "GIN MARE", distillery: "Destilerías Vantguard", country: "Spain", style: "Contemporary", abv: 42.7,
    botanicals: ["Arbequina olive", "Basil", "Thyme", "Rosemary", "Juniper", "Coriander", "Cardamom", "Sweet orange", "Bitter orange", "Lemon"],
    profile: P(5,5,2,9,3,3,1,9), sweet: 1, note: "Olive, basil and rosemary. Savoury Mediterranean gin for herb lovers.",
    serve: { garnish: "Rosemary sprig and a green olive", tonic: "Mediterranean", glass: "Copa", ratio: "1 : 3" },
    bottle: { shape: "classic", glass: "#d2e4ea", label: "#f2f0ea", cap: "#2a4d6e", ink: "#2a4d6e" } },

  { id: "malfy-limone", name: "Malfy Con Limone", short: "MALFY", distillery: "Torino Distillati", country: "Italy", style: "Flavoured", abv: 41,
    botanicals: ["Amalfi lemon", "Sicilian lemon", "Juniper", "Coriander", "Angelica", "Cassia", "Liquorice", "Orris root"],
    profile: P(4,10,2,2,1,2,2,1), sweet: 3, note: "Italian coastal lemon first, juniper second. Sunshine in a glass.",
    serve: { garnish: "Lemon wheel", tonic: "Light", glass: "Copa", ratio: "1 : 3" },
    bottle: { shape: "tall", glass: "#eef0e6", label: "#f6d84a", cap: "#c9a227", ink: "#1f3b6b" } },

  { id: "brockmans", name: "Brockmans", short: "BROCKMANS", distillery: "Brockmans", country: "England", style: "Contemporary", abv: 40,
    botanicals: ["Blueberry", "Blackberry", "Bulgarian coriander", "Orange peel", "Juniper", "Angelica", "Orris root", "Liquorice", "Cassia", "Almond"],
    profile: P(4,4,3,2,3,3,8,1), sweet: 4, note: "Blueberry and blackberry with bitter orange. Soft and fruity.",
    serve: { garnish: "Blueberries and pink grapefruit peel", tonic: "Indian", glass: "Copa", ratio: "1 : 3" },
    bottle: { shape: "tall", glass: "#1b1b24", label: "#1b1b24", cap: "#1b1b24", ink: "#d9d4e8" } },

  { id: "aviation", name: "Aviation American Gin", short: "AVIATION", distillery: "Aviation Gin", country: "USA", style: "Contemporary", abv: 42,
    botanicals: ["Juniper", "Cardamom", "Lavender", "Coriander", "Anise seed", "Sarsaparilla", "Orange peel"],
    profile: P(4,4,6,4,6,5,2,1), sweet: 2, note: "Rye-based New Western gin. Lavender and cardamom over a creamy body.",
    serve: { garnish: "Orange or grapefruit peel", tonic: "Light", glass: "Highball", ratio: "1 : 3" },
    bottle: { shape: "flask", glass: "#e6ecea", label: "#ebe6dc", cap: "#1e2a3a", ink: "#1e2a3a" } },

  { id: "haymans-old-tom", name: "Hayman's Old Tom", short: "OLD TOM", distillery: "Hayman's", country: "England", style: "Old Tom", abv: 41.4,
    botanicals: ["Juniper", "Coriander", "Orange peel", "Lemon peel", "Cinnamon", "Cassia", "Liquorice", "Angelica", "Orris root", "Nutmeg"],
    profile: P(6,5,2,2,5,4,2,1), sweet: 7, note: "A Victorian-style sweetened gin. Rounder and richer; built for a Tom Collins.",
    serve: { garnish: "Lemon wheel", tonic: "Soda", glass: "Collins", ratio: "1 : 3 with lemon & sugar" },
    bottle: { shape: "classic", glass: "#e6ece9", label: "#f0e4c8", cap: "#6b2b1a", ink: "#6b2b1a" } },

  { id: "ransom-old-tom", name: "Ransom Old Tom", short: "RANSOM", distillery: "Ransom Spirits", country: "USA", style: "Old Tom", abv: 44,
    botanicals: ["Juniper", "Orange peel", "Lemon peel", "Coriander", "Cardamom", "Angelica", "Malted barley"],
    profile: P(4,4,2,2,6,7,2,2), sweet: 5, note: "Barrel-aged and malty, closer to genever. Sip it or stir a Martinez.",
    serve: { garnish: "Orange twist", tonic: "None", glass: "Coupe", ratio: "Stirred in a Martinez" },
    bottle: { shape: "flask", glass: "#e6e2da", label: "#efe6d2", cap: "#3a2a1a", ink: "#3a2a1a", liquid: "#d39a4a" } },

  { id: "bulldog", name: "Bulldog", short: "BULLDOG", distillery: "Campari Group", country: "England", style: "London Dry", abv: 40,
    botanicals: ["Dragon eye", "Lotus leaves", "Poppy", "Lavender", "Juniper", "Coriander", "Lemon", "Almond", "Orris root", "Cassia", "Angelica", "Liquorice"],
    profile: P(5,5,5,3,3,3,3,1), sweet: 2, note: "Smooth London Dry with Asian florals: lotus, dragon eye, poppy.",
    serve: { garnish: "Grapefruit slice", tonic: "Indian", glass: "Highball", ratio: "1 : 3" },
    bottle: { shape: "tall", glass: "#3a3d42", label: "#3a3d42", cap: "#1d1f22", ink: "#e9e9e9" } },

  { id: "caorunn", name: "Caorunn", short: "CAORUNN", distillery: "Balmenach Distillery", country: "Scotland", style: "Contemporary", abv: 41.8,
    botanicals: ["Rowan berry", "Bog myrtle", "Heather", "Coul Blush apple", "Dandelion leaf", "Juniper", "Coriander", "Lemon peel", "Orange peel", "Angelica", "Cassia"],
    profile: P(5,4,5,6,2,4,5,1), sweet: 2, note: "Five Celtic botanicals. Crisp apple and heather.",
    serve: { garnish: "Red apple slices", tonic: "Indian", glass: "Highball", ratio: "1 : 3" },
    bottle: { shape: "classic", glass: "#e8eceb", label: "#f3f1ec", cap: "#b5202e", ink: "#b5202e" } },

  { id: "isle-of-harris", name: "Isle of Harris Gin", short: "HARRIS", distillery: "Isle of Harris Distillers", country: "Scotland", style: "Contemporary", abv: 45,
    botanicals: ["Sugar kelp", "Juniper", "Coriander", "Angelica", "Orris root", "Cassia", "Cubeb", "Bitter orange peel", "Liquorice"],
    profile: P(6,4,2,4,3,4,1,8), sweet: 1, note: "Hand-dived sugar kelp gives a soft, coastal salinity.",
    serve: { garnish: "Pink grapefruit slice", tonic: "Light", glass: "Copa", ratio: "1 : 3" },
    bottle: { shape: "ripple", glass: "#b9dcdc", label: "#b9dcdc", cap: "#2a3a44", ink: "#2a3a44" } },

  { id: "silent-pool", name: "Silent Pool", short: "SILENT POOL", distillery: "Silent Pool Distillers", country: "England", style: "Contemporary", abv: 43,
    botanicals: ["Kaffir lime leaf", "Chamomile", "Lavender", "Local honey", "Elderflower", "Pear", "Juniper", "Cubeb", "Orange peel"],
    profile: P(5,5,7,4,2,3,4,1), sweet: 3, note: "Surrey gin with chamomile, honey and kaffir lime. Floral and soft.",
    serve: { garnish: "Pear slice or orange peel", tonic: "Light", glass: "Copa", ratio: "1 : 3" },
    bottle: { shape: "classic", glass: "#2e8a86", label: "#2e8a86", cap: "#c4a46a", ink: "#f4efe2" } },

  { id: "st-george-terroir", name: "St. George Terroir", short: "TERROIR", distillery: "St. George Spirits", country: "USA", style: "Contemporary", abv: 45,
    botanicals: ["Douglas fir", "California bay laurel", "Coastal sage", "Juniper", "Coriander", "Fennel seed", "Orange peel"],
    profile: P(7,2,1,9,3,7,1,4), sweet: 1, note: "A walk through a Californian forest: fir, bay, sage. Wild and resinous.",
    serve: { garnish: "Sage sprig or grapefruit peel", tonic: "Light", glass: "Highball", ratio: "1 : 3" },
    bottle: { shape: "tall", glass: "#e4ebe8", label: "#e8e3d6", cap: "#2d3b2a", ink: "#2d3b2a" } },

  { id: "four-pillars-rare-dry", name: "Four Pillars Rare Dry", short: "FOUR PILLARS", distillery: "Four Pillars", country: "Australia", style: "Contemporary", abv: 41.8,
    botanicals: ["Whole oranges", "Tasmanian pepperberry", "Lemon myrtle", "Cinnamon", "Star anise", "Cardamom", "Juniper", "Coriander", "Lavender", "Angelica"],
    profile: P(5,8,3,4,6,3,3,1), sweet: 2, note: "Whole oranges and native Australian spice. Bright, warm finish.",
    serve: { garnish: "Orange slice", tonic: "Indian", glass: "Highball", ratio: "1 : 3" },
    bottle: { shape: "classic", glass: "#e7ecea", label: "#f2efe7", cap: "#1d1d1d", ink: "#1d1d1d" } },

  { id: "four-pillars-bloody-shiraz", name: "Four Pillars Bloody Shiraz", short: "BLOODY SHIRAZ", distillery: "Four Pillars", country: "Australia", style: "Flavoured", abv: 37.8,
    botanicals: ["Shiraz grapes", "Juniper", "Orange peel", "Cinnamon", "Lemon myrtle"],
    profile: P(3,4,2,2,4,2,9,1), sweet: 6, note: "Rare Dry steeped with Yarra Valley Shiraz grapes. Jammy and spiced.",
    serve: { garnish: "Orange slice", tonic: "Soda", glass: "Highball", ratio: "1 : 3" },
    bottle: { shape: "classic", glass: "#e7ecea", label: "#f2efe7", cap: "#7a1530", ink: "#7a1530", liquid: "#8a1838" } },

  { id: "no3", name: "No. 3 London Dry", short: "No. 3", distillery: "Berry Bros. & Rudd", country: "Netherlands", style: "London Dry", abv: 46,
    botanicals: ["Juniper", "Sweet orange peel", "Grapefruit peel", "Angelica root", "Coriander", "Cardamom"],
    profile: P(10,6,1,2,4,4,1,1), sweet: 1, note: "Six botanicals, three of them juniper-led. The juniper lover's Martini gin.",
    serve: { garnish: "Grapefruit peel", tonic: "Indian", glass: "Highball", ratio: "1 : 3" },
    bottle: { shape: "classic", glass: "#1f5a40", label: "#1f5a40", cap: "#c9a85a", ink: "#c9a85a" } },

  { id: "fords", name: "Fords Gin", short: "FORDS", distillery: "The 86 Co.", country: "England", style: "London Dry", abv: 45,
    botanicals: ["Juniper", "Coriander", "Bitter orange", "Lemon peel", "Grapefruit peel", "Jasmine", "Orris root", "Angelica", "Cassia"],
    profile: P(7,7,4,2,3,3,1,1), sweet: 1, note: "Built by bartenders for mixing. Grapefruit and jasmine lift.",
    serve: { garnish: "Grapefruit peel", tonic: "Indian", glass: "Highball", ratio: "1 : 3" },
    bottle: { shape: "classic", glass: "#e7ecea", label: "#ebe6da", cap: "#2b2b2b", ink: "#2b2b2b" } },

  { id: "sipsmith-vjop", name: "Sipsmith VJOP", short: "V.J.O.P.", distillery: "Sipsmith", country: "England", style: "Navy Strength", abv: 57.7,
    botanicals: ["Juniper (three ways)", "Coriander", "Angelica", "Orris root", "Liquorice", "Cassia", "Cinnamon", "Almond", "Seville orange", "Lemon peel"],
    profile: P(10,4,1,3,4,5,1,1), sweet: 1, note: "Very Junipery Over Proof. Juniper turned up to eleven.",
    serve: { garnish: "Lime wedge", tonic: "Indian", glass: "Highball", ratio: "1 : 4" },
    bottle: { shape: "classic", glass: "#e4ebe8", label: "#1e2a44", cap: "#b87333", ink: "#e8dcc0" } },

  { id: "plymouth-navy", name: "Plymouth Navy Strength", short: "NAVY", distillery: "Plymouth Gin Distillery", country: "England", style: "Navy Strength", abv: 57,
    botanicals: ["Juniper", "Coriander", "Orange peel", "Lemon peel", "Cardamom", "Angelica", "Orris root"],
    profile: P(7,5,2,3,5,6,1,1), sweet: 2, note: "Plymouth's earthy style at full Navy proof. The classic Gimlet gin.",
    serve: { garnish: "Lime wedge", tonic: "Indian", glass: "Highball", ratio: "1 : 4, or a Gimlet" },
    bottle: { shape: "classic", glass: "#e9eeee", label: "#20304a", cap: "#20304a", ink: "#f6f2ea" } },

  { id: "sipsmith-sloe", name: "Sipsmith Sloe Gin", short: "SLOE", distillery: "Sipsmith", country: "England", style: "Sloe", abv: 29,
    botanicals: ["Wild sloe berries", "London Dry gin base"],
    profile: P(3,2,1,1,3,2,9,1), sweet: 7, note: "Tart sloes, marzipan and plum. Winter in a glass.",
    serve: { garnish: "Lemon twist", tonic: "Light", glass: "Rocks", ratio: "Neat over ice, or 1 : 2" },
    bottle: { shape: "classic", glass: "#e4ebe8", label: "#f2eee6", cap: "#6b1a3a", ink: "#6b1a3a", liquid: "#6e1838" } },

  { id: "tanqueray-rangpur", name: "Tanqueray Rangpur", short: "RANGPUR", distillery: "Diageo", country: "Scotland", style: "Flavoured", abv: 41.3,
    botanicals: ["Rangpur lime", "Bay leaf", "Ginger", "Juniper", "Coriander"],
    profile: P(5,9,1,4,4,2,2,1), sweet: 3, note: "Rangpur lime, a mandarin–lime hybrid, with bay and ginger.",
    serve: { garnish: "Lime wedge", tonic: "Indian", glass: "Highball", ratio: "1 : 3" },
    bottle: { shape: "shaker", glass: "#3e7a3a", label: "#f1ead8", cap: "#3e7a3a", ink: "#3e7a3a" } },

  { id: "tanqueray-sevilla", name: "Tanqueray Flor de Sevilla", short: "SEVILLA", distillery: "Diageo", country: "Scotland", style: "Flavoured", abv: 41.3,
    botanicals: ["Seville orange", "Orange blossom", "Juniper", "Coriander", "Angelica", "Liquorice"],
    profile: P(4,9,4,1,2,2,4,1), sweet: 5, note: "Bittersweet Seville orange. Marmalade-bright.",
    serve: { garnish: "Orange slice", tonic: "Indian", glass: "Copa", ratio: "1 : 3" },
    bottle: { shape: "shaker", glass: "#efe6dc", label: "#f1ead8", cap: "#cf6a2a", ink: "#cf6a2a", liquid: "#f2b88a" } },

  { id: "empress-1908", name: "Empress 1908 Indigo", short: "EMPRESS", distillery: "Victoria Distillers", country: "Canada", style: "Contemporary", abv: 42.5,
    botanicals: ["Butterfly pea blossom", "Black tea", "Grapefruit peel", "Rose petal", "Juniper", "Coriander", "Cinnamon", "Ginger root"],
    profile: P(4,5,6,3,4,3,2,1), sweet: 2, note: "Indigo from butterfly pea flower. Add tonic and it turns pink.",
    serve: { garnish: "Grapefruit slice", tonic: "Light", glass: "Copa", ratio: "1 : 3" },
    bottle: { shape: "hex", glass: "#e8eaf2", label: "#e8eaf2", cap: "#1d1b3a", ink: "#1d1b3a", liquid: "#3a2f94" } },

  { id: "drumshanbo", name: "Drumshanbo Gunpowder Irish Gin", short: "GUNPOWDER", distillery: "The Shed Distillery", country: "Ireland", style: "Contemporary", abv: 43,
    botanicals: ["Gunpowder tea", "Oriental grapefruit", "Kaffir lime", "Lemon", "Star anise", "Cardamom", "Meadowsweet", "Juniper", "Coriander", "Orris root", "Caraway", "Angelica"],
    profile: P(5,7,3,5,5,3,1,2), sweet: 1, note: "Slow-dried gunpowder tea and Asian citrus. Crisp and grassy.",
    serve: { garnish: "Red grapefruit wedge", tonic: "Indian", glass: "Copa", ratio: "1 : 3" },
    bottle: { shape: "apothecary", glass: "#3f72ad", label: "#e8eef6", cap: "#1d3550", ink: "#1d3550" } },

  { id: "opihr", name: "Opihr Oriental Spiced", short: "OPIHR", distillery: "Quintessential Brands", country: "England", style: "Contemporary", abv: 40,
    botanicals: ["Cubeb", "Black pepper", "Cardamom", "Cumin", "Coriander", "Ginger", "Cassia", "Grapefruit", "Orange", "Juniper"],
    profile: P(4,5,1,2,10,4,2,2), sweet: 2, note: "Spice Route gin: cubeb, cumin and black pepper. Warm and exotic.",
    serve: { garnish: "Orange peel", tonic: "Indian", glass: "Highball", ratio: "1 : 3, or with ginger ale" },
    bottle: { shape: "squat", glass: "#8c2222", label: "#e2c48a", cap: "#c9a24a", ink: "#5a1414" } },

  { id: "bathtub", name: "Ableforth's Bathtub Gin", short: "BATHTUB", distillery: "Ableforth's", country: "England", style: "Contemporary", abv: 43.3,
    botanicals: ["Juniper", "Orange peel", "Coriander", "Cassia", "Cinnamon", "Cloves", "Cardamom"],
    profile: P(7,5,1,2,7,4,1,1), sweet: 2, note: "Cold-compounded, so it's oily and spiced. Superb in a Negroni.",
    serve: { garnish: "Orange twist", tonic: "Indian", glass: "Rocks", ratio: "1 : 3, or a Negroni" },
    bottle: { shape: "flask", glass: "#e6e8e2", label: "#c7a77a", cap: "#3a2a1a", ink: "#3a2a1a", liquid: "#efe3c4" } },

  { id: "cotswolds", name: "Cotswolds Dry Gin", short: "COTSWOLDS", distillery: "Cotswolds Distillery", country: "England", style: "London Dry", abv: 46,
    botanicals: ["Lavender", "Bay leaf", "Pink grapefruit", "Lime", "Black pepper", "Cardamom", "Coriander", "Angelica", "Juniper"],
    profile: P(6,7,5,5,4,3,1,1), sweet: 1, note: "Unfiltered and oily, it clouds when chilled. Lavender and grapefruit.",
    serve: { garnish: "Pink grapefruit and a bay leaf", tonic: "Indian", glass: "Copa", ratio: "1 : 3" },
    bottle: { shape: "classic", glass: "#e6ecea", label: "#ece8de", cap: "#7a6a8a", ink: "#3a3550" } },

  { id: "salcombe-start-point", name: "Salcombe Start Point", short: "SALCOMBE", distillery: "Salcombe Distilling Co.", country: "England", style: "London Dry", abv: 44,
    botanicals: ["Red grapefruit peel", "Lemon peel", "Lime peel", "Juniper", "Chamomile", "Cardamom", "Cubeb", "Liquorice"],
    profile: P(6,8,3,2,3,3,1,2), sweet: 1, note: "Coastal Devon gin built around red grapefruit. Fresh and zesty.",
    serve: { garnish: "Red grapefruit wedge", tonic: "Indian", glass: "Copa", ratio: "1 : 3" },
    bottle: { shape: "classic", glass: "#e7ecea", label: "#f0ede6", cap: "#c6463a", ink: "#1f3550" } },

  { id: "bols-genever", name: "Bols Genever Original", short: "BOLS", distillery: "Lucas Bols", country: "Netherlands", style: "Genever", abv: 42,
    botanicals: ["Malt wine", "Juniper", "Hops", "Coriander", "Clove", "Liquorice", "Ginger"],
    profile: P(4,2,1,3,4,7,1,4), sweet: 2, note: "Malty, bready, gently spiced. Gin's ancestor, best sipped cold.",
    serve: { garnish: "None, or an orange twist", tonic: "None", glass: "Tulip", ratio: "Neat and chilled, or an Old Fashioned" },
    bottle: { shape: "jug", glass: "#b98a5a", label: "#efe6d2", cap: "#2a1d12", ink: "#2a1d12" } },

  { id: "herno", name: "Hernö Gin", short: "HERNÖ", distillery: "Hernö Gin Distillery", country: "Sweden", style: "London Dry", abv: 40.5,
    botanicals: ["Juniper", "Coriander", "Lingonberry", "Meadowsweet", "Lemon peel", "Black pepper", "Cassia", "Vanilla"],
    profile: P(6,5,5,3,4,3,4,1), sweet: 2, note: "Swedish London Dry with lingonberry and meadowsweet. Soft and rounded.",
    serve: { garnish: "Lemon peel", tonic: "Light", glass: "Copa", ratio: "1 : 3" },
    bottle: { shape: "tall", glass: "#e6ecea", label: "#eeeae0", cap: "#1d2a3a", ink: "#1d2a3a" } },

  { id: "bluecoat", name: "Bluecoat American Dry", short: "BLUECOAT", distillery: "Philadelphia Distilling", country: "USA", style: "Contemporary", abv: 47,
    botanicals: ["Organic juniper", "Organic citrus peels", "Coriander", "Angelica"],
    profile: P(6,8,1,3,2,3,1,1), sweet: 1, note: "Organic citrus-forward American dry. Clean and zippy.",
    serve: { garnish: "Orange peel", tonic: "Indian", glass: "Highball", ratio: "1 : 3" },
    bottle: { shape: "tall", glass: "#2b5aa6", label: "#2b5aa6", cap: "#c0c4cc", ink: "#eef2f8" } },

  { id: "gordons-pink", name: "Gordon's Premium Pink", short: "PINK", distillery: "Diageo", country: "Scotland", style: "Flavoured", abv: 37.5,
    botanicals: ["Raspberry", "Strawberry", "Redcurrant", "Juniper", "Coriander"],
    profile: P(3,2,1,1,1,1,9,0), sweet: 7, note: "Raspberry and strawberry, sweet and easy. Pink gin at its simplest.",
    serve: { garnish: "Fresh strawberries", tonic: "Light", glass: "Copa", ratio: "1 : 3" },
    bottle: { shape: "classic", glass: "#f1d6dc", label: "#f5e8ea", cap: "#b31b1b", ink: "#7a1414", liquid: "#f2a1b3" } },

  { id: "bombay-bramble", name: "Bombay Bramble", short: "BRAMBLE", distillery: "Bacardi", country: "England", style: "Flavoured", abv: 37.5,
    botanicals: ["Blackberry", "Raspberry", "Juniper", "Lemon peel", "Coriander", "Angelica", "Orris root", "Cubeb", "Cassia"],
    profile: P(4,4,2,2,3,3,9,1), sweet: 4, note: "Bombay's botanicals with fresh-harvested blackberry and raspberry.",
    serve: { garnish: "Lemon wedge and blackberries", tonic: "Indian", glass: "Copa", ratio: "1 : 3" },
    bottle: { shape: "tall", glass: "#5a2a4a", label: "#efe4ea", cap: "#3a1a30", ink: "#5a2a4a", liquid: "#8b2a52" } },

  { id: "whitley-neill-rhubarb", name: "Whitley Neill Rhubarb & Ginger", short: "RHUBARB", distillery: "Halewood", country: "England", style: "Flavoured", abv: 43,
    botanicals: ["Rhubarb", "Ginger", "Juniper", "Cape gooseberry", "Baobab", "Coriander"],
    profile: P(3,3,1,2,5,2,7,1), sweet: 5, note: "Tart rhubarb and warming ginger. Crowd-pleasing and sweet.",
    serve: { garnish: "Orange slice", tonic: "Ginger ale", glass: "Copa", ratio: "1 : 3" },
    bottle: { shape: "classic", glass: "#f0dadc", label: "#f0dadc", cap: "#a52a3a", ink: "#a52a3a", liquid: "#f3b7bf" } },
];

/* One-time purchase and affiliate configuration.
 * The affiliate URLs are search links with a placeholder tag. Swap in the
 * product-level deep links and tracking IDs your partner programmes issue. */
export const CONFIG = {
  price: "£6.99",
  priceNote: "One payment. No subscription, no ads.",
  freeLimits: { shelf: 8, menuScans: 2 },
  affiliates: [
    { id: "amazon", label: "Amazon", url: "https://www.amazon.co.uk/s?k={q}&tag={tag}", tag: "gintrest-21" },
    { id: "masterofmalt", label: "Master of Malt", url: "https://www.masterofmalt.com/search/?q={q}", tag: "" },
    { id: "thewhisky", label: "The Whisky Exchange", url: "https://www.thewhiskyexchange.com/search?q={q}", tag: "" },
  ],
};
