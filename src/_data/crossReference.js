// Cross-Reference System page (/cross-reference-system/). No Figma frame: the live page
// amblersurgical.com/cross-reference-system (2026-12-03) built with the redesign's blocks. Copy is the live page's;
// the changes: "Hu_Friedy" spelled Hu-Friedy, and the trademark note sits above the list in an info box that says what
// the (unlinked) names are for (note), so the names drop the "*" that tied each of them to it.
import plp from "./plp.js";
import catalog from "./catalog.js";

const { slugify } = catalog;

const lines = plp.productLinePage.all;
const line = (slug) => lines.find((b) => b.slug === slug);

/** Logos of lines the prototype has no page for: the brands' own (2026-12-03, docs/brand-logos.md). */
const ownLogos = {
  "advanced-medical-designs": "png", "beaver-visitec": "png", "buxton-biomedical": "svg", elmed: "png", "impex-surgical": "svg",
  iridex: "png", "marina-medical": "png", microvision: "png", "ophtec-usa": "svg", "stephens-instruments": "png", "wexler-surgical": "png",
};

/** Live "Featured Distributed Product Lines", in its order: logo tiles linking to their Product Lines pages. */
const featured = ["duckworth-and-kent", "ocular-instruments", "mastel-precision", "pst-trays", "surgistar", "volk-optical"].map(line);

/**
 * Live "Distributed Product Lines", in its order and spelling, as Product Lines tiles (plp logoTile: the logo where
 * the catalog has one, else the name). slug: the prototype's Product Lines page; the others link to a search or a
 * page on the live site and are not part of the prototype (data-proto).
 */
const distributed = [
  ["Advanced Medical Designs"], ["Aspen Surgical", "aspen-surgical"], ["Beaver-Visitec"], ["Bovie Medical", "bovie-medical"],
  ["Branson Ultrasonics", "branson-ultrasonic"], ["Buxton Biomedical"], ["Electro-Matic"], ["Ellman International", "ellman-international"],
  ["Elmed"], ["Epsilon USA", "epsilon"], ["Eye Shield Technology", "eye-shield-technology"], ["Fiegert-Endotech", "fiegert-endotech"],
  ["Geuder", "geuder"], ["Gulden Ophthalmics", "gulden-ophthalmics"], ["Hurricane Medical", "hurricane-medical"], ["Impex Surgical"],
  ["Iridex"], ["Lacrivera", "lacrivera"], ["Magnetool"], ["Marina Medical"], ["Medin Trays", "medin-trays"],
  ["Micro-Scientific Industries", "micro-scientific"], ["MicroVision"], ["Mr. Phaco"], ["Oculo-Plastik", "oculo-plastik"],
  ["Odyssey Medical", "odyssey-medical"], ["Ophtec USA"], ["Padgett/Miltex", "padgett-miltex"], ["Peregrine Surgical", "peregrine-surgical"],
  ["Polarware Trays", "polarware-trays"], ["Riley Medical"], ["Rumex", "rumex"], ["Stephens Instruments"], ["Sterimedix", "sterimedix"],
  ["SteriPack Trays", "steripack-trays"], ["The Alger Company", "the-alger-company"], ["The Lebanon Corp", "the-lebanon-corp"],
  ["Titan Surgical"], ["Wexler Surgical"],
].map(([name, slug]) => {
  if (slug && line(slug)) return { ...line(slug), name };
  const own = ownLogos[slugify(name)];
  return { name, slug: slugify(name), url: "#", logo: own ? `/img/brands/${slugify(name)}.${own}` : null, proto: true };
});

/** Live "Listing of competitor company product numbers currently in our cross-reference database", A to Z by letter
 *  for plp/macros.njk azList. */
const competitorNames = [
  "Alcon", "Allergan (AMO)", "Anodyne Surgical", "AOI", "Arthrex", "ASICO", "ASSI", "Aurora Surgical", "BD Beaver", "BD Visitec",
  "Black & Black", "Boss Instruments", "Buxton Biomedical", "Codman", "Conmed", "Cooper Surgical", "D.O.R.C.", "DePuy", "Derron",
  "Diamatrix", "Dufner", "Eagle Vision", "ExplorENT", "FCI Ophthalmics", "Fine Science Tools", "Fischer Surgical", "Fortrad",
  "George Tiemann", "GSource", "Gyrus", "Harper", "Harvey Precision", "Hu-Friedy", "Hurricane Medical", "Icon Surgical",
  "Impex Surgical", "Innomed", "Invotec", "Jarit", "Jedmed", "JW Surgical", "Karl Storz", "Katalyst", "Katena", "Key Surgical",
  "Kirwan", "KLS Martin", "KMedic", "KMI", "Life Instruments", "Link Surgical", "Marina Medical", "Medetz", "Medicon", "Medline",
  "Micrins", "Millennium", "Moria Surgical", "MSI Precision", "MST", "Oasis Medical", "Pelion Surgical", "Pilling", "Redmond",
  "Rhein Medical", "Richards", "Ruggles", "S&T", "Sabermed", "Scanlan", "Sharpoint", "Sklar", "Snowden Pencer", "Solan", "Solos",
  "Sontec Instruments", "Sparta", "Spectrum Surgical", "SSI", "Stephens Instruments", "Stille", "Storz (B&L)", "Stryker",
  "Superior Surgical", "Surgimed MLB", "Synergetics", "Synthes", "Teleflex Medical", "Unique Technologies", "V. Mueller",
  "Vollrath", "W. Lorenz", "Walcott Rx", "Weck", "Wexler Surgical", "Wilson Ophthalmic", "Wolf", "Xomed", "Zimmer", "Zinnanti",
];
const competitors = Object.entries(
  competitorNames.reduce((acc, name) => {
    (acc[name[0].toUpperCase()] ||= []).push(name);
    return acc;
  }, {}),
).map(([letter, names]) => ({ letter, items: names.map((name) => ({ name })) }));

export default {
  title: "Ophthalmic Catalog # Cross-Reference",
  intro:
    "Ambler Surgical has developed a cross-reference system unmatched by anyone in our industry. You can quickly access over 110,000 catalog numbers from over 125 instrument companies!",
  featured,
  distributed,
  competitors,
  note: {
    title: "These companies are listed for reference only.",
    text: "To find the matching Ambler instrument, enter their catalog number in the search at the top of the page.",
  },
  disclaimer:
    "The companies listed are registered trademarks of the respective owners. Ambler Surgical has no affiliation whatsoever with the companies, nor do we distribute their products.",
};
