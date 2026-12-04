// Catalogue for the prototype (Eleventy global data: `catalog` in templates,
// window.CATALOG in the browser). Names, item numbers, descriptions, prices and
// images come from the Figma file "Ambler design - Venta - 2026" (PLP, PDP,
// Cart and Search pages). Specialty descriptions and mega-menu groups come from
// the Landing Page and Mega Menu frames.
import images from "./images.js";

function slugify(s) {
  return String(s)
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

// ---------------------------------------------------------------------------
// Specialties (Browse by Specialty). `groups` = mega menu columns.

const specialtyList = [
  {
    name: "Ophthalmology",
    slug: "ophthalmology",
    description: "High-quality tools for cataracts, corneal transplants, and retinal surgeries",
    viewAllLabel: "View All Ophthalmology",
    groups: [
      { title: "Cutting and Dissection", items: ["Choppers", "Knives", "Knife Handles", "Punches", "Scissors", "Trephines"] },
      { title: "Gripping and Suturing", items: ["Clamps", "Forceps", "Needle Holders", "Serrefines"] },
      { title: "Retraction and Access", items: ["Depressors", "Hooks", "Lid Plates", "Retractors", "Speculum"] },
      { title: "Measuring and Diagnostic", items: ["Calipers", "Gauges", "Markers", "Probes", "Rulers"] },
    ],
  },
  {
    name: "Plastic Surgery",
    slug: "plastic-surgery",
    description: "Plastic surgery tools for facelifts, breast reconstruction, and liposuction",
    viewAllLabel: "View All Plastic Surgery",
    groups: [
      { title: "Cutting and Dissection", items: ["Curettes", "Dissectors", "Electrodes & Coagulators", "Knife Handles", "Knives", "Scissors"] },
      { title: "Gripping and Suturing", items: ["Clamps", "Forceps", "Needle Holders"] },
      { title: "Bone and Cartilage", items: ["Chisels", "Gouges", "Mallets", "Osteotomes", "Rasps", "Rongeurs"] },
      { title: "Retracting and Measuring", items: ["Calipers", "Elevators", "Hooks", "Markers", "Probes", "Retractors"] },
    ],
  },
  {
    name: "ENT",
    slug: "ent",
    description: "ENT tools for tonsillectomy, sinus surgery, and laryngoscopy",
    viewAllLabel: "View All ENT Instruments",
    groups: [
      { title: "Sinus and Nasal", items: ["Chisels", "Curettes", "Elevators", "Forceps", "Hooks", "Knives", "Seekers", "Septum Needles", "Suction Tubes"] },
      { title: "Ear", items: ["Calipers", "Curettes", "Dissectors", "Ear Loops", "Elevators", "Forceps", "Hooks", "Retractors", "Suction Irrigators"] },
      { title: "Throat and Laryngeal", items: ["Adenotomes", "Curettes", "Depressors", "Elevators", "Forceps", "Gags", "Mirrors", "Retractors"] },
      { title: "Disposables", items: ["Blades", "Electrodes", "Knives"] },
    ],
  },
  {
    name: "Hand Surgery",
    slug: "hand-surgery",
    description: "Hand surgery tools for tendon repairs, fracture fixation, and arthroplasty",
    viewAllLabel: "View All Hand Surgery Instruments",
    groups: [
      { title: "Cutting and Dissection", items: ["Dissectors", "Knife Handles", "Knives", "Scissors", "Strippers", "Suction Tubes"] },
      { title: "Gripping and Suturing", items: ["Clamps", "Forceps", "Needle Holders", "Wire Twisters"] },
      { title: "Bone and Fixation", items: ["Gouges", "Hand Fixation", "Mallets", "Osteotomes", "Rasps", "Rongeurs"] },
      { title: "Retracting and Measuring", items: ["Calipers", "Goniometers", "Hooks", "Retractors", "Rulers", "Spreaders"] },
    ],
  },
  {
    name: "Orthopedic",
    slug: "orthopedic",
    description: "Orthopedic tools for joint replacement, fracture management, and arthroscopy",
    viewAllLabel: "View All Orthopedic Surgery Instruments",
    groups: [
      { title: "Bone Cutting", items: ["Chisels", "Curettes", "Gouges", "Osteotomes", "Mallets", "Rasps"] },
      { title: "Fixation and Hardware", items: ["Bending Tools", "Drill Bits", "K-Wires", "Screwdrivers", "Steinmann Pins"] },
      { title: "Grasping and Cutting", items: ["Clamps", "Cutters", "Forceps", "Needle Holders", "Pliers", "Scissors"] },
      { title: "Exposure and Access", items: ["Elevators", "Hooks", "Retractors", "Suction Tubes"] },
    ],
  },
  {
    name: "OB/GYN",
    slug: "ob-gyn",
    description: "OB/GYN tools for deliveries, hysterectomies, and laparoscopy",
    viewAllLabel: "View All OB/GYN Surgery Instruments",
    groups: [
      { title: "Examination and Access", items: ["Hooks", "Probes", "Retractors", "Speculums"] },
      { title: "Uterine and Cervical", items: ["Curettes", "Dilators", "Manipulators", "Stents"] },
      { title: "Grasping and Cutting", items: ["Clamps", "Forceps", "Scissors"] },
    ],
  },
  {
    name: "Cardiovascular",
    slug: "cardiovascular",
    description: "Cardiovascular tools for bypass grafts, stent placements, and valve repairs",
    viewAllLabel: "View All Cardiovascular Surgery Instruments",
    groups: [
      { title: "Cutting and Dissection", items: ["Cutters", "Dissectors", "Raspatories", "Rongeurs", "Scissors", "Shears"] },
      { title: "Clamping and Grasping", items: ["Clamps", "Forceps", "Needle Holders", "Wire Twisters"] },
      { title: "Exposure and Access", items: ["Elevators", "Hooks", "Retractors", "Spreaders"] },
      { title: "Vessel and Specialty", items: ["Cannulas", "Dilators", "Ligature Carriers", "Loops", "Needles", "Trocars"] },
    ],
  },
  {
    name: "Neuro/Spinal",
    slug: "neuro-spinal",
    description: "Neuro/spinal tools for craniotomies, spinal fusion, and shunt placements",
    viewAllLabel: "View All Neuro/Spinal Surgery Instruments",
    groups: [
      { title: "Cutting and Bone Work", items: ["Curettes", "Gouges", "Impactors", "Mallets", "Osteotomes", "Scissors"] },
      { title: "Grasping and Suturing", items: ["Clamps", "Forceps", "Needle Holders"] },
      { title: "Exposure and Access", items: ["Dissectors", "Distractors", "Elevators", "Hooks", "Retractors", "Spreaders"] },
      { title: "Suction and Specialized", items: ["Cannulas", "Probes", "Separators", "Spatulas", "Speculum", "Suction Tubes"] },
    ],
  },
  {
    name: "General Surgery",
    slug: "general-surgery",
    description: "General Surgery tools for appendectomies, hernia repairs, and gastrointestinal surgeries",
    viewAllLabel: "View All General Surgery Instruments",
    groups: [
      { title: "Cutting and Dissection", items: ["Blades", "Cutters", "Dissectors", "Knife Handles", "Scissors"] },
      { title: "Grasping and Suturing", items: ["Clamps", "Forceps", "Needle Holders", "Pliers", "Wire Cutters"] },
      { title: "Bone and Tissue", items: ["Chisels", "Curettes", "Gouges", "Mallets", "Osteotomes", "Rasps", "Rongeurs"] },
      { title: "Exposure and Access", items: ["Elevators", "Hooks", "Light Cords", "Probes", "Retractors", "Spatulas", "Suction Tubes"] },
    ],
  },
];

/**
 * Second-level categories under Ophthalmology (Landing Page card). items: the category's sub-categories in the
 * live amblersurgical.com menu, for the "Select a Category" dropdowns (Instruments lists its instrument types instead).
 */
const ophthalmologyCategories = [
  { name: "Instruments", slug: "instruments", image: images["1907881e"] },
  {
    name: "Specialty",
    slug: "specialty",
    image: images["a76c7e54"],
    items: [
      "Aaron Burr II", "Algerbrush II", "Bipolar Cords", "Bipolar Pencils", "Demagnetizers", "Electrodes", "Eye Compresses",
      "Eye Models", "Eye Shields", "Honan Balloon", "I-A Handpieces", "Intraocular Magnets", "Iris Retractors", "Lenses",
      "Occluders", "Orbital Sizers", "Phaco Handpieces", "Phaco Flushers", "Phaco Tip Wrenches", "Reinverters",
      "Symblepharon Rings", "Trocar Systems",
    ],
  },
  {
    name: "Diamond Knives",
    slug: "diamond-knives",
    image: images["c565e376"],
    items: ["Clear-Cornea", "Crescent", "Keratome", "LRI", "Trapezoid", "Paracentesis", "Step/Micrometer"],
  },
  {
    name: "Disposables",
    slug: "disposables",
    image: images["050f5724"],
    items: [
      "Bipolar Cords", "Bipolar Pencils", "Calipers", "Cannulas", "Capsular Tension Rings", "Cautery Tips", "Choppers",
      "Conformers", "Curettes", "Depressors", "Dilators", "Eye Bubbles", "Eye Spheres", "Fluid Filters", "Forceps",
      "Glide Sheets", "Handpieces", "Headbands", "Hooks", "I-A Handpieces", "Iris Retractors", "Knives", "Knob Covers",
      "Laser Probes", "Manipulators", "Markers", "Marking Pads", "Membrane Scrapers", "Needle Holders", "Orbital Sizers",
      "Probes", "Punctum Plugs", "Pupil Expanders", "Rotators", "Scissors", "Spatulas", "Speculum", "Sponges", "Spuds",
      "Trephine Blades", "Trephine Punches", "Wipes",
    ],
  },
];

const specialties = specialtyList.map((s) => ({
  ...s,
  url: `/browse-by-specialty/${s.slug}/`,
  types: [...new Set(s.groups.flatMap((g) => g.items))].map((name) => ({ name, slug: slugify(name) })),
}));

/** Every instrument type across the specialties' menu groups, A to Z. */
const instrumentTypes = Array.from(
  new Map(specialties.flatMap((s) => s.types).map((t) => [t.slug, t])).values(),
).sort((a, b) => a.name.localeCompare(b.name));

// ---------------------------------------------------------------------------
// Product lines (brands). Logos: true = exported from the Figma Landing Page (PNG); "png"/"svg" = the brand's own
// logo from its website (2026-12-03, sources in docs/brand-logos.md).

const logo = (slug, ext = "png") => `/img/brands/${slug}.${ext}`;
const productLines = [
  ["Ambler Surgical", true], ["Duckworth & Kent", true], ["Ocular Instruments", true], ["Surgistar", true],
  ["Volk Optical", true], ["Aspen Surgical", true], ["Ellman International", true], ["Epsilon", true],
  ["Mastel Precision", true], ["Geuder", true], ["Rumex", true], ["Oculo-Plastik", true],
  ["Bovie Medical"], ["Branson Ultrasonic", "svg"], ["Eye Shield Technology", "png"], ["Fiegert Endotech"], ["gSource"],
  ["Gulden Ophthalmics", "png"], ["Hurricane Medical", "png"], ["Lacrivera", "png"], ["Medin Trays"], ["Micro Scientific", "svg"],
  ["Odyssey Medical", "png"], ["Padgett-Miltex"], ["Peregrine Surgical"], ["Polarware Trays", "png"], ["PST Trays"],
  ["SteriMedix", "png"], ["SteriPack Trays"], ["The Alger Company", "png"], ["The Lebanon Corp"],
].map(([name, hasLogo]) => {
  const slug = slugify(name);
  return { name, slug, url: `/product-lines/${slug}/`, logo: hasLogo ? logo(slug, hasLogo === true ? "png" : hasLogo) : null };
});

// Sterilization and repair lists come from the live amblersurgical.com menu.
// href: the category's page, not part of the prototype (links to it carry data-proto).
const sterilization = [
  "Basins", "Bowls", "Buckets", "Cautery Tip Cleaners", "Cleaning Brushes", "Cups", "Diamond Knives",
  "Disinfectant Solutions", "Graduated Measures", "I.D. Roll Tape", "Instrument Guards", "Instrument Stringers",
  "Jars", "Trays", "Ultrasonic Cleaners",
].map((name) => {
  const slug = slugify(name);
  return { name, slug, href: `/sterilization-cleaning/${slug}/` };
});

// href: the service's own page; the others link to their card on /repair-services/#<slug>.
const repairPages = {
  "cryosurgical-handpiece": "/repair-services/cryosurgical-handpiece-repair/",
  "diamond-knife": "/repair-services/diamond-knife-repair/",
  "general-instrument": "/repair-services/general-instrument-repair/",
  "micro-instrument": "/repair-services/micro-instrument-repair/",
  "phaco-handpiece": "/repair-services/phaco-handpiece-repair/",
  "surgical-diagnostic-lenses": "/repair-services/ambler-surgical-lens-repair-service/",
};
const repairServices = [
  "Cryosurgical Handpiece", "Diamond Knife", "General Instrument", "Micro Instrument", "Phaco Handpiece", "Surgical/Diagnostic Lenses",
].map((name) => {
  const slug = slugify(name);
  return { name, slug, href: repairPages[slug] || `/repair-services/#${slug}` };
});

// ---------------------------------------------------------------------------
// Products: [itemNumber, name, description, price, imageHash8, typeSlug, productLineSlug?, extra?]

/** Sterilization products: outside the Ophthalmology listings; their pages sit under Sterilization Products. */
const sterile = { listed: false, specialties: [], section: "sterilization" };
/** Browse by Type products: listed on their type's Browse by Type page only; their pages sit under Browse by Type. */
const byType = { listed: false, specialties: [], section: "browse-by-type" };

const rows = [
  // Ambler Surgical, from PLP "Product Type Page" and the product card in the styleguide.
  ["1044E", "Bishop-Harmon irrigating cannula set", "Includes 19 gauge cannula, adapter and silicone bulb (1045E, 1046E, 1047E)", 84, "c19e9704", "cannulas"],
  ["2100E", "Braunstein fixed caliper", "2 3/4'', aphakic: 3.5mm, phakic: 4.0mm", 69, "55dde4bd", "calipers"],
  ["2252E", "Castroviejo suturing forceps", "4 3/8'', straight shafts, 0.12mm 1x2 teeth, 5.5mm tying platforms, wide serrated flat handle", 284, "583abbc0", "forceps"],
  ["7974E", "Lieberman lid speculum", "3'', adult size, 15.0mm open K-wire blades, nasal approach, adjustable thumb-screw tension", 284, "ae00e760", "speculum"],
  ["93-272", "Microsurgical plastic instrument sterilization tray", "6'' W x 10'' L x 1 1/2'' H, deep base, lid, and silicone finger mat, accommodates 12-15 instruments", 95, "9f2fcfc0", "trays"],
  ["G-37400", "Braunstein fixed caliper", "1 3/4'', 3.5mm posterior", 121, "4029d43e", "calipers"],
  ["5616E", "Westcott tenotomy scissors", "4 1/2'', curved right 19.0mm blades, blunt tips, flat handle", 309, "77eae7ac", "scissors"],
  // Duckworth & Kent, from PLP "Brand Page - Duckworth & Kent".
  ["9-692", "D&K Braunstein fixed caliper", "3 3/4'', double-ended, measures 3.5mm and 4.0mm, round handle, titanium", 314, "0d9fa3de", "calipers", "duckworth-and-kent"],
  ["2-100E", "D&K Pierse fixation forceps", '3 1/2", straight shafts, 0.25 notched tips, 6.0mm tying platforms, flat handle', 352, "d1f02355", "forceps", "duckworth-and-kent"],
  ["2-716G-8RE", "D&K Calladine-Inamura capsulorhexis forceps", 'For scleral tunnel incision, 4 1/2", vaulted shafts, angled tips', 607, "94431948", "forceps", "duckworth-and-kent"],
  ["2-716G-9RE", "D&K Calladine-Inamura capsulorhexis forceps", 'For corneal incision, 4 3/4", vaulted shafts, tips angled 45º', 607, "2c1b3551", "forceps", "duckworth-and-kent"],
  ["3-205", "D&K micro needle holder", '4 1/4", delicate, curved, 7.0mm smooth jaws, round handle, without lock, titanium', 458, "829c90fd", "needle-holders", "duckworth-and-kent"],
  ["6-085-6", "D&K Barrett nucleus divider & chopper", '4 3/4", double-ended, angled 45º shafts, 14.0mm from bend to tips', 470, "e1b2ee1e", "choppers", "duckworth-and-kent"],
  ["6-250", "D&K Sinskey hook", '4 3/4", angled shaft, 10.0mm from bend to tip, 0.18mm tip, round handle, titanium', 189, "cbbed58c", "hooks", "duckworth-and-kent"],
  ["8-602", "D&K Mackool hydrodissection cannula", "23 gauge, 30º angled, 8.0mm from bend to tip", 286, "3b70fc23", "cannulas", "duckworth-and-kent"],
  ["8-652", "D&K irrigation handpiece", '4 1/4", 23 gauge, 0.4mm irrigation ports, curved', 319, "74c4bce9", "handpieces", "duckworth-and-kent"],
  ["8-730", "D&K screw-in I/A tip", "22 gauge, 90º angled tip, 0.25mm aspiration port, titanium", 234, "47ab7959", "handpieces", "duckworth-and-kent"],
  ["8-731", "D&K screw-in I/A tip", "22 gauge, 90º angled tip, 0.3mm aspiration port, titanium", 234, "7711e2f5", "handpieces", "duckworth-and-kent"],
  ["8-731-1", "D&K screw-in I/A tip", "22 gauge, angled 45º tip, 0.3mm aspiration port, titanium", 234, "aa309b56", "handpieces", "duckworth-and-kent"],
  ["8-731-3", "D&K screw-in I/A tip", "22 gauge, straight tip, 0.3mm aspiration port, titanium", 234, "64181590", "handpieces", "duckworth-and-kent"],
  ["9-510", "D&K Fine-Thornton swivel fixation ring", '4 3/8", C-shaped 13.0mm ring', 381, "630c4e4c", "fixation-rings", "duckworth-and-kent"],
  ["9-598-2", "D&K Koch-Cionni lid speculum", "Adult size, 13.5mm open wire blades, temporal", 451, "209da060", "speculum", "duckworth-and-kent"],
  ["9-599", "D&K Shepard reversible lid speculum", "Adult size, 14.0mm solid blades, nasal", 499, "93209bbc", "speculum", "duckworth-and-kent"],
  ["9-840", "D&K Cionni Toric reference marker", '4 7/8", 70º angled shaft, 3 blades', 624, "473743f3", "markers", "duckworth-and-kent"],
  ["9-841", "D&K Cionni Toric axis marker", '4 1/2", 45º curved shaft, 2 rotating blades', 841, "7bf386ed", "markers", "duckworth-and-kent"],
  ["1-110", "D&K Vannas scissors", '3 3/4", straight blades, sharp tips, flat handle, titanium', 458, "930848f8", "scissors", "duckworth-and-kent"],
  ["1-111", "D&K Vannas scissors", '3 3/4", curved blades, sharp tips, flat handle, titanium', 458, "698c2272", "scissors", "duckworth-and-kent"],
  ["1-111B", "D&K Vannas scissors", '3 3/4", curved blades, blunt tips, flat handle, titanium', 458, "7dfa7272", "scissors", "duckworth-and-kent"],
  // Browse by Type > Scissors, from amblersurgical.com/browse-by-type/scissors and its type and name pages (2026-12-03):
  // name and description as the live listing splits its title, price, "Popular" label and photo. Only on that page
  // (and search and their own product pages), not in the Ophthalmology listings.
  ["5614E", "Westcott tenotomy scissors", '4 5/8", medium, curved 15.0mm blades, blunt tips, flat 3-hole handle', 456, "bd561b8b", "scissors", "ambler-surgical", byType],
  ["5615E", "Westcott tenotomy scissors", '4 1/2", curved left 19.0mm blades, blunt tips, flat handle', 366, "ce577053", "scissors", "ambler-surgical", byType],
  ["5617E", "Shepard-Westcott tenotomy scissors", '4 5/8", curved right 21.0mm blades, upper blade serrated, blunt tips, flat handle', 337, "a4cbde5a", "scissors", "ambler-surgical", byType],
  ["5623E", "Stevens tenotomy scissors", '3 3/4", heavy model, curved 19.0mm blades, blunt tips, ribbon handle', 128, "5d4b1531", "scissors", "ambler-surgical", byType],
  ["5629E", "Stevens tenotomy scissors", '3 3/4", light model, curved 19.0mm blades, blunt tips, ribbon handle', 122, "87f604fb", "scissors", "ambler-surgical", byType],
  ["5635E", "Knapp iris/utility scissors", '4", straight 30.0mm blades, sharp tips, ring handle', 109, "ac258e3e", "scissors", "ambler-surgical", byType],
  ["5636E", "Knapp iris/utility scissors", '4", curved 30.0mm blades, sharp tips, ring handle', 126, "db2c1a9f", "scissors", "ambler-surgical", byType],
  ["78-165", "Iris scissors", '4 1/8", straight blades, sharp tips, ring handle', 75, "87a58bb3", "scissors", "ambler-surgical", byType],
  ["54-501", "Olsen-Hegar needle holder/suture scissors", '4 3/4", delicate, straight, serrated TC jaws, gold ring handle', 200, "d0e80d37", "scissors", "ambler-surgical", byType],
  ["77-256", "Brophy gum and suture scissors", '5 1/2", curved blades, sharp tips, ring handle', 184, "f30aa98e", "scissors", "ambler-surgical", byType],
  ["5698E", "Littler suture/dissecting scissors", '4 3/4", slightly curved 27.0mm blades with suture holes, blunt tips, ring handle', 196, "6c17e2d3", "scissors", "ambler-surgical", byType],
  ["78-790", "Littler suture scissors", '4 5/8", curved Superior-Cut blades, micro serrated lower blade, blunt tips with suture hole, black ring handle', 207, "6d23101f", "scissors", "ambler-surgical", byType],
  ["78-780", "Littauer suture scissors", '5 1/2", straight blades, notched bottom blade, ring handle', 107, "cc5bae4c", "scissors", "ambler-surgical", byType],
  ["78-761", "Lister bandage scissors", '5 1/2", angled Superior-Cut blades, probe point tip, black ring handle', 132, "a9f8c143", "scissors", "ambler-surgical", byType],
  ["78-770", "Lister bandage scissors", '8", angled blades, probe point tip, ring handle', 103, "59d6c8d5", "scissors", "ambler-surgical", byType],
  ["80-392", "Universal bandage scissors", '7", heavy-duty angled blades, blunt tips, black plastic handle', 25, "0b4f5cc0", "scissors", "ambler-surgical", byType],
  ["77-641", "Dissecting scissors", '4 3/4", curved Superior-Cut blades, micro serrated lower blade, blunt tips, frosted ring handle', 169, "19ccdffb", "scissors", "ambler-surgical", byType],
  ["78-531", "Kaye fine dissecting scissors", '4 1/2", curved beveled blades, micro serrated lower blade, blunt tips, ribbon handle', 132, "c1d1bc4e", "scissors", "ambler-surgical", byType],
  ["78-610", "Knapp dissecting scissors", '4 3/4", straight blades, sharp tips, ring handle', 118, "df623d71", "scissors", "ambler-surgical", byType],
  ["78-862", "Mayo dissecting scissors", '6 3/4", straight Superior-Cut beveled blades, blunt tips, black ring handle', 166, "73fdaa38", "scissors", "ambler-surgical", byType],
  ["78-900", "Mayo dissecting scissors", '9", straight beveled blades, blunt tips, ring handle', 133, "c160197e", "scissors", "ambler-surgical", byType],
  ["79-231", "Mayo-Stille dissecting scissors", '6 3/4", straight TC rounded blades, micro serrated lower blade, blunt tips, gold ring handle', 345, "1e998947", "scissors", "ambler-surgical", byType],
  ["78-872", "Mayo dissecting scissors", '6 3/4", curved Superior-Cut beveled blades, blunt tips, black ring handle', 181, "ae89e41a", "scissors", "ambler-surgical", byType],
  ["78-912", "Mayo dissecting scissors", '9", curved Superior-Cut beveled blades, blunt tips, black ring handle', 324, "37f8fda6", "scissors", "ambler-surgical", byType],
  ["79-333", "Metzenbaum dissecting scissors", '4 1/2", curved Superior-Cut blades, blunt tips, black ring handle', 205, "c82d95c9", "scissors", "ambler-surgical", byType],
  ["79-352", "Metzenbaum dissecting scissors", '5 3/4", curved Superior-Cut blades, blunt tips, black ring handle', 192, "009e6722", "scissors", "ambler-surgical", byType],
  ["79-414", "Metzenbaum dissecting scissors", '7", curved Superior-Cut blades, blunt tips, black ring handle', 209, "49441610", "scissors", "ambler-surgical", byType],
  ["79-480", "Metzenbaum dissecting scissors", '8", delicate, curved blades, blunt tips, ring handle', 132, "0cc39f8d", "scissors", "ambler-surgical", byType],
  ["78-422", "Jorgenson dissecting scissors", '14", strongly curved beveled TC blades, blunt tips, ring handle', 869, "a3c3e464", "scissors", "ambler-surgical", byType],
  ["77-846", "Gradle stitch scissors", '4 3/8", slightly curved 13.0mm blades, sharp tips, ring handle', 141, "79ef820e", "scissors", "ambler-surgical", byType],
  ["77-847", "Gradle stitch scissors", '4", slightly curved 13.0mm blades, sharp tips, ribbon handle', 122, "49397ed7", "scissors", "ambler-surgical", byType],
  ["5676E", "Vannas capsulotomy scissors", '3 3/8", straight 6.0mm blades, sharp tips, flat handle', 295, "db5e4afd", "scissors", "ambler-surgical", byType],
  ["5677E", "Vannas capsulotomy scissors", '3 3/8", curved 6.0mm blades, sharp tips, flat handle', 305, "8bd4f6c7", "scissors", "ambler-surgical", byType],
  ["5645E", "McPherson-Vannas iris scissors", '3 3/8", delicate, curved 11.0mm blades, sharp tips, flat handle', 409, "f3a626bd", "scissors", "ambler-surgical", byType],
  ["16-2500", "Potts-Smith scissors", '7 1/2", delicate, angled 25º Superior-Cut blades, sharp tips, black ring handle', 182, "b5169840", "scissors", "ambler-surgical", byType],
  ["79-909", "Potts-Smith dissecting scissors", '5 1/2", curved blades, blunt tips, ring handle', 198, "e26f25d1", "scissors", "ambler-surgical", byType],
  // Cart and mini cart lines.
  ["14205", "Orange polycarbonate eye shields", "Universal, non-sterile, packaged 100 per box", 218, "3971ee67", "eye-shields", "ambler-surgical", { badge: null }],
  ["BCD-10", "Bipolar cord, 12'", "Straight connector, packaged individually sterile, disposable, box of 10", 120, "41a72661", "bipolar-cords", "ambler-surgical", { badge: null }],
  ["2084E", "Camellin style LASIK alcohol well", "Size Variant: 6.5mm", 324, "d08f4688", "alcohol-wells", "ambler-surgical", { badge: null, variant: "Size Variant: 6.5mm" }],
  // Search dropdown examples (no item numbers in the design).
  [undefined, "Castroviejo Needle Holder", "Curved jaws with lock", 145, "cc6f6b46", "needle-holders", "ambler-surgical", { badge: null }],
  [undefined, "Westcott Tenotomy Scissors", "Curved blades, blunt tips", 89.5, "7623cce9", "scissors", "ambler-surgical", { badge: null, oldPrice: 105 }],
  [undefined, "Derf Needle Holder", "Smooth jaws with lock", 112, "aadc3c4a", "needle-holders", "ambler-surgical", { badge: null }],
  // Sterilization Products "Popular Products" (with 93-272 above), from amblersurgical.com/sterilization-cleaning
  // (2026-10-28): name and description as the product page splits its title, manufacturer, price and photo.
  // Not in the Ophthalmology listings.
  ["092001BBG", "Instrument guards", "Size 1, clear, 1.6mm x 19.0mm, non-vented, latex-free, single use, non-sterile, pack of 100", 31, "6790e919", "instrument-guards", "aspen-surgical", sterile],
  ["093007BBG", "Instrument guards", "Size 7, tinted orange, 2.0mm x 9.0mm x 25.0mm, non-vented, latex-free, single use, non-sterile, pack of 100", 27, "af4f19f0", "instrument-guards", "aspen-surgical", sterile],
  ["243001BBG", "Toothbrush-style instrument cleaning brush", "7 1/4'' length, 13.0mm Nylon head diameter, 1.5'' bristle length, latex-free, pack of 2", 19, "622363e5", "cleaning-brushes", "aspen-surgical", sterile],
  ["93-200", "Diamond knife plastic sterilization tray", "2 1/2'' W x 6'' L x 3/4'' H, base, lid, and 2 bars with 1 slot", 33, "446ebfcc", "trays", "pst-trays", sterile],
  ["93-230", "Mini plastic instrument sterilization tray", "1 1/2'' W x 2 3/4'' L x 3/4'' H, base, lid, and silicone finger mat", 17, "fc756c22", "trays", "pst-trays", sterile],
  ["100-410-160", "Bransonic® perforated tray", "For use with M1800, M1800H, CPX1800 and CPX1800H models", 178, "c79a0d00", "ultrasonic-cleaners", "branson-ultrasonic", sterile],
  ["151004EEA", "Identification roll tape", "1/4'' x 300'', solid red color, approved for autoclave and gas sterilization, 1 roll per box", 28, "d6ea96a7", "i-d-roll-tape", "aspen-surgical", sterile],
];

/**
 * Products amblersurgical.com shows without the "Popular" label (the Duckworth & Kent line page, sorted by
 * popularity, 2026-10-28). Every Ambler Surgical item on its own line page is labelled, so the Ambler rows stay
 * Popular. A product without the label keeps the card's label slot empty, as on the live site.
 * The Scissors rows follow the live scissors listings.
 */
const notPopular = new Set(["2-100E", "9-692", "1-110", "1-111", "1-111B", "78-790", "78-780", "78-422", "16-2500", "79-909"]);

const products = rows.map(([sku, name, description, price, image, type, brand = "ambler-surgical", extra = {}]) => {
  const slug = slugify(sku ? `${name} ${sku}` : name);
  return {
    slug,
    url: `/product/${slug}/`,
    sku: sku ?? null,
    name,
    description,
    price,
    oldPrice: null,
    image: images[image],
    imageKey: image,
    brand,
    brandName: productLines.find((b) => b.slug === brand)?.name ?? brand,
    specialties: ["ophthalmology"],
    type,
    typeName:
      [...instrumentTypes, ...sterilization].find((t) => t.slug === type)?.name ??
      type.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
    badge: notPopular.has(sku) ? null : "Popular",
    // The rows with `badge: null` are products Figma draws outside the listings (search, cart, account);
    // the sterilization rows set `listed: false` themselves.
    listed: extra.badge !== null,
    variant: null,
    ...extra,
  };
});

/** The 28 products drawn as ITEM# cards on the Figma listing pages. */
const listingProducts = products.filter((p) => p.listed);

export default {
  specialties,
  ophthalmologyCategories,
  instrumentTypes,
  productLines,
  sterilization,
  repairServices,
  products,
  listingProducts,
  slugify,
};
