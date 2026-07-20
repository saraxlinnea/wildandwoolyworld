// Wild & Wooly World — Birgitta Bower
// Single source of truth for all works.
// Edit this file to update the site. Fields:
//   title, section, dimensions (inches), price (number or null), status ("available"|"sold"),
//   image (primary filename), images (optional array — lightbox carousel; first should match image),
//   description, location (optional {lat,lng} for Places map)

const IMG_DIR = 'images/';

const WORKS = [

  // ─── COASTSIDE ────────────────────────────────────────────────────────────
  {
    title: "Whaler's Cove",
    section: "coastside",
    dimensions: "26 × 49",
    price: 7200,
    status: "available",
    image: "bbower-wahlers-cove-26x49_orig.jpeg",
    images: [
      "bbower-wahlers-cove-26x49_orig.jpeg",
      "img-4193_orig.jpeg"
    ],
    description: "Whaler's Cove with Prisoner Rock. Looking south, Pigeon Point Lighthouse is right behind you.",
    location: { lat: 37.2200, lng: -122.4100 }
  },
  {
    title: "Point Bonita",
    section: "coastside",
    dimensions: "11 × 22",
    price: 2400,
    status: "available",
    image: "bbower-point-bonita-11x22.jpeg",
    description: "Seen from Lands End, San Francisco.",
    location: { lat: 37.8020, lng: -122.6590 }
  },
  {
    title: "Mile Rock Beach, San Francisco",
    section: "coastside",
    dimensions: "16 × 16",
    price: 1900,
    status: "sold",
    image: "bbower-one-mile-beach-sf-16x16_orig.jpeg",
    description: "Descend the steps from Land's End Trail for a view of the Golden Gate looking east and the setting sun in the west. Needle-felted on linen. Romney wool, alpaca, silk thread, embroidery thread.",
    location: { lat: 37.7880, lng: -122.5100 }
  },
  {
    title: "Time Suspended",
    section: "coastside",
    dimensions: "23 × 48",
    price: 7200,
    status: "available",
    image: "bbower-time-suspended-23x48_orig.jpeg",
    description: "Surfers Beach with surfers and sandpipers. Needle-felted on linen, hung from dowel. Romney wool, alpaca, yarn, embroidery thread.",
    location: { lat: 37.5041, lng: -122.4774 }
  },
  {
    title: "Pescadero Coast",
    section: "coastside",
    dimensions: "19 × 54",
    price: 7800,
    status: "available",
    image: "bbower-pescadero-coast-19x54_orig.jpeg",
    description: "This part of the coast is low and the craggy rocks are pounded by the ocean. Needle-felted on linen, hung from dowel. Romney sheep wool, alpaca, yarn and embroidery thread; sky is fabric with fabric paint.",
    location: { lat: 37.2700, lng: -122.4100 }
  },
  {
    title: "Blue Skies",
    section: "coastside",
    dimensions: "22 × 24",
    price: 2900,
    status: "available",
    image: "bbower-blue-skies-22x24_orig.jpeg",
    images: [
      "bbower-blue-skies-22x24_orig.jpeg",
      "img-7398_orig.jpeg",
      "img-7399_orig.jpeg"
    ],
    description: "The Half Moon Bay curve with clouds and birds.",
    location: { lat: 37.4636, lng: -122.4286 }
  },
  {
    title: "Devil's Slide",
    section: "coastside",
    dimensions: "49 × 32",
    price: 7200,
    status: "sold",
    image: "bbower-devil-s-slide-2019-fiber-49x32-6000-copy.jpeg",
    description: "The dramatic coastal cliffs of Devil's Slide along Highway 1. Wool, art yarn, embroidery thread.",
    location: { lat: 37.5635, lng: -122.5163 }
  },
  {
    title: "Devil's Slide Curves",
    section: "coastside",
    dimensions: "18 × 20",
    price: 3400,
    status: "sold",
    image: "bbower-devil-s-slide-curves-18x20_orig.jpeg",
    images: [
      "bbower-devil-s-slide-curves-18x20_orig.jpeg",
      "581a0111-7801-4b00-8355-82cf4a0564fd_orig.jpeg",
      "605b0136-3254-4b09-a2d8-d2ca6f53ddc8_orig.jpeg"
    ],
    description: "Highway 1 towards Devil's Slide. Needle-felt on linen. Wool, embroidery thread.",
    location: { lat: 37.5635, lng: -122.5163 }
  },
  {
    title: "Surfers Beach",
    section: "coastside",
    dimensions: "33 × 46",
    price: 7200,
    status: "sold",
    image: "bbower-surfers-beach-2019-fiber-33x46-6000_orig.jpeg",
    description: "Waves formed by the jetty enjoyed by surfers. Miramar sits right on the bluff.",
    location: { lat: 37.5041, lng: -122.4774 }
  },
  {
    title: "Pillar Point Sunset",
    section: "coastside",
    dimensions: "25.5 × 49",
    price: 7200,
    status: "available",
    image: "bbower-pillar-point-sunset-25-5x49_orig.jpeg",
    images: [
      "bbower-pillar-point-sunset-25-5x49_orig.jpeg",
      "139fea99-ebcd-4ec7-a430-a674d6247d13_orig.jpeg",
      "e227feca-8a61-4802-b7ab-584508d2ea96_orig.jpeg",
      "d8484b29-dfe8-4922-b445-c4f1426712f0_orig.jpeg"
    ],
    description: "Pillar Point Harbor at sunset, with fishing boats and the radar dome silhouetted. Needle-felted wool, art yarn, beads, embroidery thread.",
    location: { lat: 37.4963, lng: -122.4997 }
  },
  {
    title: "Sail Rock from Maverick's Beach",
    section: "coastside",
    dimensions: "38 × 44",
    price: 7200,
    status: "available",
    image: "bbower-sail-rock-from-maverick-s-beach-38x44_orig.jpeg",
    images: [
      "bbower-sail-rock-from-maverick-s-beach-38x44_orig.jpeg",
      "img-5610_orig.jpeg"
    ],
    description: "Looking out from Maverick's Beach toward Sail Rock. Yarns, shells, small pieces of driftwood. Hangs on a driftwood root.",
    location: { lat: 37.4940, lng: -122.5009 }
  },
  {
    title: "Pigeon Point Lighthouse",
    section: "coastside",
    dimensions: "26 × 31",
    price: 3000,
    status: "available",
    image: "bbower-pigeon-point-2018-fiber-2500_orig.jpeg",
    description: "Pigeon Point Lighthouse with wildflowers and a monarch butterfly in the foreground. A favorite subject — often depicted with mustard and radish blooms.",
    location: { lat: 37.1813, lng: -122.3958 }
  },
  {
    title: "Wavecrest and Redondo Beach",
    section: "coastside",
    dimensions: "29 × 37",
    price: 4200,
    status: "available",
    image: "bbower-wavecrest-and-redondo-beach-2018-fiber-3500_orig.jpeg",
    description: "Coastal bluff with ice plants. From Wavecrest towards the Ritz, coastal fog moving in.",
    location: { lat: 37.4617, lng: -122.4488 }
  },
  {
    title: "Pacifica Beach",
    section: "coastside",
    dimensions: "16.5 × 20",
    price: 1700,
    status: "available",
    image: "bbower-pacifica-beach-16-5x20_orig.jpeg",
    description: "Pacifica State Beach at sunset. Mori Point and Pedro Point in the distance.",
    location: { lat: 37.6035, lng: -122.4930 }
  },
  {
    title: "Flower Power at Ross Cove",
    section: "coastside",
    dimensions: "30 × 37",
    price: 4800,
    status: "available",
    image: "bbower-flower-power-at-ross-cove-30x37_orig.jpeg",
    description: "Part of the Fitzgerald Marine Reserve with seals lounging on the rocks. Wool, yarn, dyed silk string, fabric.",
    location: { lat: 37.4980, lng: -122.5020 }
  },
  {
    title: "Bluff and Bay",
    section: "coastside",
    dimensions: "29 × 37.5",
    price: 3000,
    status: "available",
    image: "bluff-and-bay_orig.jpeg",
    description: "Half Moon Bay from Francis Beach. Ice plants on the bluff, wild mustard, and the communities of Miramar, El Granada and Princeton in the distance.",
    location: { lat: 37.4800, lng: -122.4600 }
  },
  {
    title: "Crab Season",
    section: "coastside",
    dimensions: "24 × 25",
    price: 2200,
    status: "available",
    image: "bbower-crab-season-2017-fiber-1800.jpeg",
    description: "Pillar Point Harbor during crab season. Boats, crab pots, and the working waterfront.",
    location: { lat: 37.4963, lng: -122.4820 }
  },
  {
    title: "Fort Funston No. 2",
    section: "coastside",
    dimensions: "24 × 33",
    price: 4200,
    status: "available",
    image: "fort-funston-number-2_orig.jpeg",
    description: "The beach view of Fort Funston. Houses in Daly City on the hill, Pacifica in the distance. Paragliders in the sky.",
    location: { lat: 37.7100, lng: -122.5050 }
  },
  {
    title: "Fort Funston",
    section: "coastside",
    dimensions: "31.5 × 31.5",
    price: 4200,
    status: "sold",
    image: "bbower-fort-funston1-2019-fiber-beads-3000.jpeg",
    description: "Dog heaven — the premier dog location on the coast. Romney wool, alpaca, beads, and embroidery thread.",
    location: { lat: 37.7100, lng: -122.5050 }
  },
  {
    title: "Mori Point: Looking North",
    section: "coastside",
    dimensions: "19 × 19",
    price: 3400,
    status: "sold",
    image: "bbower-mori-point-looking-north-19x19_orig.jpeg",
    description: "Restoration resulted in springtime super bloom. Pacifica pier and Daly City in the distance. Tidy tips and goldfields.",
    location: { lat: 37.5940, lng: -122.5080 }
  },
  {
    title: "Mori Point: Looking South",
    section: "coastside",
    dimensions: "19 × 19",
    price: 3400,
    status: "sold",
    image: "img-3245_orig.jpeg",
    description: "Pedro Point and Lindamar in the distance. Tidy tips, goldfield and some lupines.",
    location: { lat: 37.5940, lng: -122.5080 }
  },
  {
    title: "Martin's Beach",
    section: "coastside",
    dimensions: "34.5 × 41",
    price: 7200,
    status: "available",
    image: "bbower-martin-s-beach-2018-fiber-beads-6000_orig.jpeg",
    description: "Pelicans on the rock and surfers on the waves. Wool, embroidery thread, and beads.",
    location: { lat: 37.4710, lng: -122.4010 }
  },
  {
    title: "Pines of El Granada",
    section: "coastside",
    dimensions: "15 × 10",
    price: 700,
    status: "sold",
    image: "bbower-pines-of-el-granada-2023-fiber-15x10-600_orig.jpeg",
    description: "Part of the view from my studio. Monterey pines silhouetted against the evening sky, Princeton Harbor and the reefs of Maverick's beyond.",
    location: { lat: 37.5041, lng: -122.4686 }
  },
  {
    title: "Tide Pool",
    section: "coastside",
    dimensions: "35.5 × 20",
    price: 3000,
    status: "available",
    image: "bbower-tide-pool-2017-fiber-shells-beads-2500_orig.jpeg",
    description: "Sea urchins, shells, mussels, hermit crab, starfish, and octopus — the cornucopia of the ocean. Heavily embellished with beads, yarns, dyed silk, and real shells.",
    location: { lat: 37.4963, lng: -122.5009 }
  },
  {
    title: "Seashore Birds",
    section: "coastside",
    dimensions: "18 × 20",
    price: 1900,
    status: "available",
    image: "bbower-seashore-birds-1-i18x20_orig.jpeg",
    description: "Seagulls, sanderlings and willet working the tideline.",
    location: { lat: 37.4636, lng: -122.4488 }
  },
  {
    title: "City by the Bay",
    section: "coastside",
    dimensions: "21 × 19",
    price: 2900,
    status: "available",
    image: "bbower-city-by-the-bay-21x19_orig.jpeg",
    description: "San Francisco seen from the Marin Headlands on a clear January day. Bay Bridge, Alcatraz and the Golden Gate in the distant blue.",
    location: { lat: 37.8324, lng: -122.4795 }
  },
  {
    title: "Ocean Living",
    section: "coastside",
    dimensions: "9.5 × 8.5",
    price: 1200,
    status: "sold",
    image: "fullsizeoutput-145.jpeg",
    description: "Humpback seals, grey pelicans and harbor seals — Coastside neighbors. Sprinkled beads. Wool locks.",
    location: { lat: 37.5000, lng: -122.5200 }
  },

  // ─── LANDSCAPE ────────────────────────────────────────────────────────────
  {
    title: "Wavecrest",
    section: "landscape",
    dimensions: "22 × 23",
    price: 4200,
    status: "available",
    image: "bbower-wavecrest-22x23_orig.jpeg",
    description: "Wavecrest Reserve on the Half Moon Bay coast.",
    location: { lat: 37.4617, lng: -122.4488 }
  },
  {
    title: "Trail with Ocean View",
    section: "landscape",
    dimensions: "25 × 31",
    price: 3000,
    status: "available",
    image: "trail-with-ocean-view_orig.jpeg",
    description: "St Vincent Trail, Montara. Dry coyote bush, two riders passing through with dog. Wool, with some silk fiber.",
    location: { lat: 37.5500, lng: -122.5100 }
  },
  {
    title: "Morning Fog and Dew",
    section: "landscape",
    dimensions: "25 × 28",
    price: 3600,
    status: "available",
    image: "morning-fog-and-dew_orig.jpeg",
    description: "A foggy coastside morning. Dew on spider webs, a sparrow, hikers in the mist. Wool, yarn, thread, glass beads.",
    location: { lat: 37.5200, lng: -122.5000 }
  },
  {
    title: "Coastside Gold",
    section: "landscape",
    dimensions: "12 × 24",
    price: 1400,
    status: "sold",
    image: "bbower-coastside-gold-2023-fiber-1200-2_orig.jpeg",
    description: "Golden mustard fields along the coast near Half Moon Bay.",
    location: { lat: 37.4636, lng: -122.4286 }
  },
  {
    title: "San Pedro Valley",
    section: "landscape",
    dimensions: "31 × 32",
    price: 4800,
    status: "available",
    image: "bbower-san-pedro-valley-31x32_orig.jpeg",
    description: "So green. Native mule deer here are Columbian black-tailed deer. Needle-felted wool, yarn, embroidery thread.",
    location: { lat: 37.6100, lng: -122.4600 }
  },
  {
    title: "California Hills",
    section: "landscape",
    dimensions: "17 × 19",
    price: 2900,
    status: "available",
    image: "bbower-california-hills-17x19_orig.jpeg",
    description: "Golden summer hills with oak trees and grazing cattle under a California sky.",
    location: null
  },
  {
    title: "Coastal Farm 1",
    section: "landscape",
    dimensions: "26.5 × 26",
    price: 3600,
    status: "sold",
    image: "bbower-coastal-farm-1-26-5x26_orig.jpeg",
    description: "A red barn and farmhouse on the Half Moon Bay flatlands, tractor in the foreground.",
    location: { lat: 37.4636, lng: -122.4286 }
  },
  {
    title: "Coastal Farm 2",
    section: "landscape",
    dimensions: "25 × 30",
    price: 3800,
    status: "sold",
    image: "bbower-coastal-farm-2-25x30_orig.jpeg",
    description: "Hay bales stretching across a coastside field at harvest.",
    location: { lat: 37.4636, lng: -122.4286 }
  },
  {
    title: "Coastside Gold & White Barn",
    section: "landscape",
    dimensions: "8 × 24",
    price: 1200,
    status: "available",
    image: "bbower-coastside-gold-white-barn-8x24.jpeg",
    description: "The White Barn south of Half Moon Bay sits in fields of yellow oxalis and wild mustard. Very Instagram-worthy in spring.",
    location: { lat: 37.4500, lng: -122.4200 }
  },
  {
    title: "Bob's Pumpkin Patch",
    section: "landscape",
    dimensions: "29 × 31",
    price: 3400,
    status: "available",
    image: "bobs-pumpkin-patch_orig.jpeg",
    description: "Bob's Pumpkin Farm in Half Moon Bay. Needle-felted wool, yarn, embroidery thread, sewing thread, wool locks, wet-felted flowers.",
    location: { lat: 37.4300, lng: -122.4100 }
  },
  {
    title: "California Timeless",
    section: "landscape",
    dimensions: "26 × 20.5",
    price: 3000,
    status: "sold",
    image: "bowercaliforniatimeless_orig.jpg",
    description: "The rolling hills of California near Pillar Point and Sweeny Ridge. Wool, yarn, embroidery thread.",
    location: null
  },
  {
    title: "Montara Mountain",
    section: "landscape",
    dimensions: "18 × 55",
    price: 7200,
    status: "available",
    image: "bbower-montara-hills-2024-fiber-18x55-4000_orig.jpeg",
    description: "Montara Mountain and the Coastside hills above Montara. Wool, yarn, thread.",
    location: { lat: 37.5420, lng: -122.5160 }
  },
  {
    title: "Mt Tam from Loma Alta",
    section: "landscape",
    dimensions: "24 × 57",
    price: 7200,
    status: "sold",
    image: "bbower-mt-tam-from-loma-alta-2023-fiber-24x57-6000_orig.jpeg",
    images: [
      "bbower-mt-tam-from-loma-alta-2023-fiber-24x57-6000_orig.jpeg",
      "img-7403_orig.jpeg",
      "img-7402_orig.jpeg",
      "img-7400_orig.jpeg"
    ],
    description: "Mount Tamalpais on a late October overcast day, from a hill above Fairfax in Marin. Hand-dyed wool needle-felted on linen.",
    location: { lat: 37.9230, lng: -122.6250 }
  },
  {
    title: "Evening Glow",
    section: "landscape",
    dimensions: "19 × 15",
    price: 2200,
    status: "available",
    image: "bbower-evening-glow-19x15_orig.jpeg",
    description: "Sunset through pines. Wool, silk, yarn, embroidery floss. From my window in El Granada.",
    location: { lat: 37.5041, lng: -122.4686 }
  },
  {
    title: "Golden Hour on Haleakala",
    section: "landscape",
    dimensions: "27.5 × 35",
    price: 3600,
    status: "available",
    image: "bbower-golden-hour-on-haleakala-2019-fiber-3000_orig.jpeg",
    description: "Haleakala, Maui — from 10,000 feet down to the ocean. Cows grazing accompanied by egrets as the sun descends.",
    location: null
  },
  {
    title: "Coastal Sunset Stroll",
    section: "landscape",
    dimensions: "8.5 × 10",
    price: 1200,
    status: "sold",
    image: "bbower-coastal-sunset-stroll-8-5x10.jpeg",
    description: "Coastside sunset stroll. Wool, yarn, thread, fabric.",
    location: { lat: 37.5041, lng: -122.4774 }
  },

  // ─── FOREST ───────────────────────────────────────────────────────────────
  {
    title: "Looking for Gold",
    section: "forest",
    dimensions: "34 × 24",
    price: 5400,
    status: "available",
    image: "bbower-looking-for-gold-34x24.jpeg",
    description: "Alder trees. Inspired by a trip along Highway 395 in the eastern Sierras.",
    location: null
  },
  {
    title: "Falling Water",
    section: "forest",
    dimensions: "36.5 × 24",
    price: 5400,
    status: "available",
    image: "bbower-falling-water36-5x24_orig.jpeg",
    images: [
      "bbower-falling-water36-5x24_orig.jpeg",
      "095e265d-ca3b-4f3a-b4cb-6469bdfc2c36_orig.jpeg",
      "c0dd6da5-8c78-4812-b191-587ff90663f7_orig.jpeg",
      "ed0d8f02-df7e-4820-9a5e-0ef495ced26f_orig.jpeg",
      "19678dbf-9c89-4dbd-ae0d-9e19567ea03e_orig.jpeg",
      "bcc851cd-17d5-442b-b17f-cdac939bf33e_orig.jpeg",
      "51c5c8ea-b706-48e3-8f8f-e7c8e7aec5a2_orig.jpeg",
      "7264ec58-ac5c-48c3-9332-5fda8445a233_orig.jpeg",
      "14b47025-2d18-4ba8-aaf8-4e323c752f3e_orig.jpeg",
      "25390c12-b5e7-41aa-802f-bcd9bb0409cf_orig.jpeg"
    ],
    description: "A waterfall cascading over mossy rocks deep in a coastal redwood forest.",
    location: { lat: 37.2700, lng: -122.2400 }
  },
  {
    title: "Pescadero Creek",
    section: "forest",
    dimensions: "53 × 25",
    price: 7800,
    status: "available",
    image: "bbower-pescaderocreek-53x25.jpeg",
    description: "Memorial County Park. Wool, yarn, embroidery thread, and embellishments.",
    location: { lat: 37.2554, lng: -122.2270 }
  },
  {
    title: "Cathedral Trees at Mt Madonna",
    section: "forest",
    dimensions: "30 × 27.5",
    price: 4800,
    status: "available",
    image: "cathedraltrees_orig.jpeg",
    description: "Redwood trunks rising like columns at Mt Madonna County Park, a single figure on the trail below. Sheep wool, alpaca, silk, yarn and thread.",
    location: { lat: 37.2700, lng: -122.2400 }
  },
  {
    title: "Redwood Fairy Ring",
    section: "forest",
    dimensions: "21 × 15",
    price: 2600,
    status: "sold",
    image: "img-6848_orig.jpeg",
    images: [
      "img-6848_orig.jpeg",
      "img-6860_orig.jpeg",
      "img-6859_orig.jpeg",
      "img-6858_orig.jpeg",
      "img-6856_orig.jpeg",
      "img-6854_orig.jpeg",
      "img-6853_orig.jpeg",
      "img-6851_orig.jpeg",
      "img-6849_orig.jpeg",
      "img-6847_orig.jpeg"
    ],
    description: "Hand-dyed wool needle-felted on linen with yarn and thread stitching. Hand-dyed silk fiber and reclaimed sari silk thread as border.",
    location: null
  },
  {
    title: "Storybook Forest",
    section: "forest",
    dimensions: "21 × 28",
    price: 4600,
    status: "available",
    image: "bbower-storybook-forest-21x28_orig.jpeg",
    description: "A forest floor alive with fox, newt, snail, mushrooms, and a watching owl. Wool, embroidery thread.",
    location: null
  },
  {
    title: "Troll Skog",
    section: "forest",
    dimensions: "20 × 20",
    price: 2600,
    status: "available",
    image: "troll-skog_orig.jpeg",
    description: "Forest troll peering from mossy boulders. Wool, beads, embroidery thread. Hung from a wood stick.",
    location: null
  },
  {
    title: "Vitsippor",
    section: "forest",
    dimensions: "12 × 22",
    price: null,
    status: "sold",
    image: "img-1285_orig.jpeg",
    description: "Wood anemones (Anemone nemorosa). Swedish forest piece.",
    location: null
  },
  {
    title: "Midsommarnatten",
    section: "forest",
    dimensions: "15 × 20",
    price: null,
    status: "sold",
    image: "img-6857_orig.jpeg",
    description: "Midsummer Night — from a Swedish folk song about picking seven flowers on Midsummer Eve. Klöver, timotej, karibacka, ängsull och förgätmigej, blåklockor och violer.",
    location: null
  },

  // ─── BIRDS ────────────────────────────────────────────────────────────────
  {
    title: "Herons at Mavericks",
    section: "birds",
    dimensions: "42 × 26",
    price: 7200,
    status: "available",
    image: "bbower-herons-at-mavericks-42x26_orig.jpeg",
    description: "Lots of texture and 3D. Needle-felting and stitching on burlap. Romney wool, alpaca, silk, yarn, thread. Crocheted lichen lace. Cypress cones. Wire-supported wing.",
    location: { lat: 37.4940, lng: -122.5009 }
  },
  {
    title: "Seashore Birds No. 2",
    section: "birds",
    dimensions: "17 × 28",
    price: 2300,
    status: "available",
    image: "bbower-seashore-birds-2-17x28_orig.jpeg",
    description: "Sheep and alpaca wools are all natural colors, not dyed. Pelicans embroidered in yarn; snowy egret feet in embroidery thread.",
    location: { lat: 37.4636, lng: -122.4488 }
  },
  {
    title: "Whales and Pelican",
    section: "birds",
    dimensions: "18 × 18",
    price: 2900,
    status: "available",
    image: "fullsizeoutput-145.jpeg",
    description: "Gray whales breaching alongside a pelican. An early work capturing the marine life of the Coastside.",
    location: { lat: 37.5000, lng: -122.5200 }
  },

  // ─── NEIGHBORHOOD ─────────────────────────────────────────────────────────
  {
    title: "Oxalis Season on the Medians, El Granada",
    section: "neighborhood",
    dimensions: "27.5 × 29",
    price: 4800,
    status: "sold",
    image: "bbower-oxalis-el-granada-27-5x29.jpeg",
    description: "Oxalis is yellow, cheery and very invasive. This scene is El Granada at Portola and The Alameda. The raven has a Fimo clay beak and glass bead eyes.",
    location: { lat: 37.5020, lng: -122.4690 }
  },
  {
    title: "Newt and Nasturtiums",
    section: "forest",
    dimensions: "12 × 12",
    price: 1200,
    status: "available",
    image: "bbower-newt-and-nasturtiums-12x12_orig.jpeg",
    description: "A more 3D piece where the parts are made and then felted onto the background. Wool.",
    location: null
  },
];

// Size classification (inches, larger dimension)
function getSize(dimensions) {
  if (!dimensions) return "unknown";
  const nums = dimensions.split("×").map(s => parseFloat(s.trim()));
  const max = Math.max(...nums);
  if (max < 20) return "small";
  if (max <= 35) return "medium";
  return "large";
}

WORKS.forEach(w => {
  w.size = getSize(w.dimensions);
  w.images = (w.images && w.images.length) ? w.images : (w.image ? [w.image] : []);
  if (w.image) {
    w.imageUrl = IMG_DIR + w.image;
    w.imageUrls = w.images.map(f => IMG_DIR + f);
  }
});
