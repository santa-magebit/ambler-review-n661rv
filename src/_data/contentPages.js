// Global data `contentPages` ("content" is reserved by Eleventy).
// Content for the "content" pages (Home, About, Repair Services, Sterilization,
// Contact). Copy comes from the Figma frames: Landing Page (34141:37897),
// CMS - About Ambler Surgical (34974:1141) and Repair Services (34799:68554).
// Texts the layer dump cuts off were read from the frame renders.
import catalog from "./catalog.js";
import plp from "./plp.js";
import images from "./images.js";

/**
 * Gradients measured from the Figma renders (the dumps only say GRADIENT_LINEAR).
 * heroFade: navy over the Landing Page and Repair Services hero photos.
 * heroFadePhone: the same on phones (mobile 34141:38087, 34897:7756), solid navy to 30%, then fading out across the photo.
 * aboutFade: About hero, solid navy to 14%, clear at 64%.
 * whyFade: About "Why Us" band, clear at 12%, solid navy from 50%.
 * titleLine: 2px line under hero titles, orange with a white highlight and clear ends.
 * valueFade: Free Lifetime Repair value band (35122:1354), Figma's solid navy from 50% and clear at 12%, but solid at
 *   least over the last 950px, so the 886px text column sits on navy (from 1280px), and fading over 500px or more.
 *   Eased like microFade, measured from the right edge (270deg), as a short straight fade showed a hard line.
 * microFade: Micro Instrument hero (35098:39058), solid navy to 38.9%, clear at 94.5%, but solid at least to the end of
 *   the 593px text column (625px, or 50% - 175px once the container is centred) and fading over 300px or more.
 *   Past 1920px it stays where it is at 1920 relative to the centre (clear at 50% + 854px), like the hero photo.
 *   The fade eases in and out (smoothstep), as a straight fade showed a line where the solid navy ends.
 * cryoFade: Cryosurgical Handpiece hero (35098:39317, a 1272px fade in the 1600px frame), solid navy to 31.9%,
 *   #0e5593 at 90% at 45.7% and clear #1c63b1 at 75.1%, but solid at least to the end of the 593px text column
 *   (625px, or 50% - 175px once the container is centred) and fading over 300px or more; past 1600px it is clear
 *   at 50% + 402px, where it is at 1600. The middle stop keeps Figma's place between the ends (32%).
 * termsFade: Conditions of Sale hero (35098:39775), measured from the photo's left edge P (57.5% of the 1600px frame,
 *   50% + 120px once the container is centred, never left of the 625px text column): solid navy to P + 61px, then
 *   eased (like microFade) to Figma's 10% #1c63b1 at P + 593px, or at the screen's edge when that comes first.
 */
/** Navy from solid at `from` to clear at `to` (CSS lengths along `deg`), eased in and out over 11 stops. */
function easedFade(from, to, deg = 90) {
  const stops = Array.from({ length: 11 }, (_, i) => {
    const t = i / 10;
    const alpha = Math.round((1 - t * t * (3 - 2 * t)) * 1000) / 1000;
    return `rgba(0, 71, 118, ${alpha}) calc(${from} + (${to} - ${from}) * ${t})`;
  });
  return `linear-gradient(${deg}deg, ${stops.join(", ")})`;
}

/** cryoFade (see above): Figma's three stops between a solid `from` and a clear `to`. */
function cryoFade(from, to) {
  return `linear-gradient(90deg, #004776 ${from}, rgba(14, 85, 147, 0.9) calc(${from} + (${to} - ${from}) * 0.32), rgba(28, 99, 177, 0) ${to})`;
}

/** termsFade (see above): navy at `from`, eased to 10% #1c63b1 at `to`, over 11 stops. */
function termsFade(from, to) {
  const stops = Array.from({ length: 11 }, (_, i) => {
    const t = i / 10;
    const e = t * t * (3 - 2 * t);
    const mix = (a, b) => Math.round(a + (b - a) * e);
    return `rgba(${mix(0, 28)}, ${mix(71, 99)}, ${mix(118, 177)}, ${Math.round((1 - 0.9 * e) * 1000) / 1000}) calc(${from} + (${to} - ${from}) * ${t})`;
  });
  return `linear-gradient(90deg, ${stops.join(", ")})`;
}

const gradients = {
  heroFade: "linear-gradient(90deg, #004776 0%, rgba(0, 71, 118, 0) 59%)",
  heroFadePhone: "linear-gradient(90deg, #004776 30%, rgba(0, 71, 118, 0) 100%)",
  aboutFade: "linear-gradient(90deg, #004776 14%, rgba(0, 71, 118, 0) 64%)",
  whyFade: "linear-gradient(90deg, rgba(0, 71, 118, 0) 12%, #004776 50%)",
  valueFade: easedFade("max(50%, 950px)", "max(88%, 1450px)", 270),
  microFade: easedFade("max(38.9%, 625px, 50% - 175px)", "max(min(94.5%, 50% + 854px), 925px)"),
  cryoFade: cryoFade("max(31.9%, 625px, 50% - 175px)", "max(min(75.1%, 50% + 402px), 925px)"),
  // Meeting Schedule hero (35504:25543): navy to 46.7%, 10% #1c63b1 at 94.5% of the 1600px frame.
  meetingFade: termsFade("max(46.7%, 625px)", "max(94.5%, 925px)"),
  termsFade: termsFade("max(686px, 50% + 181px)", "max(686px + 240px, min(50% + 713px, 100%))"),
  titleLine:
    "linear-gradient(90deg, rgba(245, 130, 32, 0) 0%, #f58220 16%, #f58220 30%, #ffffff 50%, #f58220 70%, #f58220 84%, rgba(245, 130, 32, 0) 100%)",
};

/** "why us?" band (Landing Page 34141:38022, Repair Services 34799:68578). */
const trust = [
  { icon: "award", title: "Specialists Since 1997", text: "Providing high-quality surgical instruments for over 25 years." },
  { icon: "truck-delivery", title: "Fast, Reliable Shipping", text: "Orders ship quickly and arrive on time." },
  { icon: "headphones", title: "Dedicated Customer Support", text: "Real people. Quick answers. Expert guidance." },
  { icon: "shield-check", title: "Free Lifetime Repair", text: "Included with most Ambler ophthalmic instruments." },
];

// ---------------------------------------------------------------------------
// Home

/** Logo sizes in the "Featured Brands" boxes (34141:38042); the files are 2x exports. */
const logoSize = {
  "ambler-surgical": [165, 42],
  "duckworth-and-kent": [67, 48],
  "ocular-instruments": [151, 48],
  surgistar: [134, 38],
  "volk-optical": [141, 44],
  "aspen-surgical": [174, 22],
  "ellman-international": [117, 44],
  epsilon: [135, 36],
  "mastel-precision": [147, 40],
  geuder: [141, 42],
  rumex: [162, 38],
  "oculo-plastik": [175, 44],
};

const home = {
  /** Figma crops of the Ophthalmology category photos (34141:37913): Disposables is drawn flipped. */
  categoryImage: { instruments: "object-top", disposables: "-scale-y-100" },
  /** Repair band cards (34141:38033). Diamond Knives and Surgical Lenses open their repair service page; imgClass = Figma crop.
      The lens holder is turned to the diagonal like the other long instruments on category cards. */
  repairCards: [
    { title: "Instruments", image: images["1907881e"], href: "/repair-services/", figma: "34141:38034", imgClass: "object-top" },
    { title: "Specialty", image: images["a76c7e54"], href: "/repair-services/", figma: "34141:38035", imgClass: "!object-contain px-5" },
    { title: "Diamond Knives", image: images["c565e376"], href: "/repair-services/diamond-knife-repair/", figma: "34141:38036" },
    {
      title: "Surgical Lenses",
      image: images["3e4a0b96"],
      href: "/repair-services/ambler-surgical-lens-repair-service/",
      figma: "34141:38037",
      style: plp.turnStyle(plp.turn(6, -10, 26, "1.6, -1.6")),
    },
  ],
  logos: catalog.productLines
    .filter((l) => l.logo)
    .slice(0, 12)
    .map((l) => ({ ...l, width: (logoSize[l.slug] || [160, 40])[0], height: (logoSize[l.slug] || [160, 40])[1] })),
};

// ---------------------------------------------------------------------------
// About Ambler Surgical

const about = {
  /** Sticky sub-navigation anchors (34974:1155), in page order. */
  sections: [
    { id: "about-us", label: "About Us" },
    { id: "why-us", label: "Why Us" },
    { id: "executive-board", label: "Executive Board" },
    { id: "societies-affiliations", label: "Societies & Affiliations" },
    { id: "customer-testimonials", label: "Customer Testimonials" },
  ],
  intro:
    "Founded in 1997, Ambler Surgical set out to give surgical facilities a reliable, efficient source for specialty instruments — without compromising on quality. Nearly three decades later, that's still the job: integrity, quality, value, expertise, and service, backed by the most advanced online catalog in the industry.",
  whoWeAre:
    "Our catalog is shaped by the people who use it. We work directly with nurse managers and expert advisors, gather feedback from every order, and invest continuously in new e-commerce technology — so the improvements customers ask for actually show up on the site.",
  recentAdditions: [
    [
      "Cleaning & sterilization documents for every item",
      "Downloadable product flyers",
      "Simplified return policy",
      "Improved related and cross-sell suggestions",
      "Fully responsive design, on any device",
    ],
    [
      "Instant, reliable, seamless navigation",
      "Attribute-based product browsing",
      "Latest contract pricing",
      "High-resolution product images, including close-ups",
      "Expansive cross-reference database",
    ],
  ],
  whyLead: {
    title: "Uncompromising quality.",
    text: "Only German- and U.S.-made instruments, across Ophthalmology, ENT, Hand Surgery, Plastic Surgery, Neuro/Spinal, Cardiovascular, OB/GYN, Orthopedic, General Surgery, and Repair Services.",
  },
  /** Bullets; `link` renders an underlined link at the end of the text. */
  why: [
    { title: "21,000+ instruments, hand-selected.", text: "Every instrument is chosen and stood behind by our team for its craftsmanship." },
    { title: "Honest, published pricing.", text: "See real pricing upfront — no calls needed to get the \"real price.\"" },
    { title: "Expert, dedicated sales support.", text: "Our team is trained across surgical specialties, industry trends, and competitive options." },
    { title: "Risk-free evaluation.", text: "Unsatisfied with a purchase? Return it within 30 days for full credit (before sterilization)." },
    {
      title: "Lifetime repair on Ambler brand ophthalmic instruments.",
      text: "* Sharpening, finishing, and aligning — free of charge. *Most instruments qualify —",
      link: { label: "see details", href: "/free-lifetime-repair/" },
      after: ".",
    },
    { title: "Service beyond the sale.", text: "Timely updates on cleaning, sterilization, and industry trends through our email program and society partnerships." },
    {
      title: "Broad contract participation.",
      text: "Contracted supplier for HealthTrust, SCA, MAGNET, USPI, Surgery Partners, AmSurg, and GSA. Not on one of these?",
      link: { label: "Ambler Alliance", href: "/ambler-alliance/" },
      after: " offers similar savings.",
    },
  ],
  board: [
    {
      initials: "MA",
      name: "Marty Anthony",
      role: "President & Founder",
      email: "MAnthony@AmblerSurgical.com",
      figma: "34974:1260",
      bio: "Marty Anthony founded Ambler Surgical in 1997, after years in sales and sales management across healthcare publishing and surgical instrument companies. His vision was a customer-driven company built on integrity, expertise, and value — one that competed on quality and affordability rather than trying to be everything to everyone. That focus paid off: by concentrating on a select set of surgical specialties, Ambler Surgical built an industry-leading position and what's now the largest, most advanced online catalog of specialty instruments in the field. Marty lives in Conshohocken, PA with his two sons, and enjoys golfing, cycling, and fishing when he's away from the office.",
    },
    {
      initials: "TK",
      name: "Tony Kroboth",
      role: "Vice President of Operations",
      email: "TKroboth@AmblerSurgical.com",
      figma: "34974:1270",
      bio: "Tony Kroboth joined Ambler Surgical in 2003 as VP of Operations, following a background in retail sales and membership services. He runs the day-to-day of the business — vendor relations, group purchasing contracts, product pricing, and the online catalog and website — and has been central to the company's growth ever since. Despite the scope of his role, Tony still personally works with many long-term clients on their instrument needs. He holds a BA in Business Administration and a BS in Information Computer Science from DeSales University, and lives in Chester County, PA with his wife and three kids, where he spends his free time golfing and playing basketball.",
    },
  ],
  societiesText:
    "Our customers turn to us because in addition to supplying the highest quality instruments at affordable prices, we do our best to provide additional guidance when it comes to new products, cleaning and sterilization, and trends in our industry. Our industry affiliations and partnerships allow us to provide valuable service and information about membership opportunities, webinars, continuing education and useful documents for your ophthalmic O.R.",
  /** Logo boxes (34974:1283): an image, or the name set as text where Figma has no logo (phones: mobile 34974:121015 sizes). */
  societies: [
    { name: "American Academy of Ophthalmology", image: images["11463f33"] },
    { name: "American Society of Cataract and Refractive Surgery", image: images["e239b139"] },
    { name: "American Society of Ophthalmic Administrators", image: images["272be983"] },
    { name: "Outpatient Surgery Magazine", image: images["0f5459fa"] },
    { name: "EyeCare Market", size: "text-lg md:text-h4" },
    { name: "American Society of Ophthalmic Registered Nurses (ASORN)", size: "text-xs md:text-sm md:leading-[18px]" },
  ],
  testimonials: [
    {
      figma: "34974:1296",
      quote:
        "Ambler Surgical's Free Lifetime Repair Program has helped me save $100's of dollars every month on my routine surgical instrument repair costs. The best part is that this comes with most Ambler instruments at no cost! Repairs are completed and normally returned within 48 hours.",
      name: "Carlina Smith",
      place: "NovaMed Eye Surgery Center · Denver, CO",
    },
    {
      figma: "34974:1314",
      quote:
        "We switched our ophthalmic instruments to Ambler two years ago and haven't looked back. The quality matches the big brands, the prices are honest, and the free lifetime repair has made a real difference to our yearly budget.",
      name: "David Chen",
      place: "Lakeview Eye Institute · Columbus, OH",
    },
    {
      figma: "34974:1305",
      quote:
        "Ordering from Ambler is the easiest part of my week. Pricing is right there on the site, the cross-reference tool finds the exact match for what we already use, and orders arrive fast. Their team always follows up to make sure we have what we need.",
      name: "Jennifer Morales",
      place: "Riverside Ambulatory Surgery Center · Austin, TX",
    },
    // The rest of amblersurgical.com/customer-testimonials (Carlina Smith above is its first), word for word.
    {
      quote:
        "Ambler Surgical is our first choice for all of our Eye Instruments and Ophthalmic needs. Their Quality and Value have been proven time and time again.",
      name: "Dana Spender, Materials Manager",
      place: "McGee Eye Surgery Center · Oklahoma City, OK",
    },
    {
      quote:
        "We've used Ambler Surgical for our surgical instrument needs and diamond knife repair for several years and are always pleased with the service, pricing and quality time and time again.",
      name: "Colette Smith, R.N.",
      place: "Mullis Eye Institute · Panama City, FL",
    },
    {
      quote:
        "Ambler Surgical has been a money-saving source for us for all our Ophthalmic Instruments. Many of these items are not covered under our contract, and I know that I can always look to Ambler as a cost-effective alternative. In addition, their customer service is second to none.",
      name: "Lynn Reyes, Materials Manager",
      place: "Gramercy Outpatient Surgery Center · Houston, TX",
    },
    {
      quote:
        "Ambler Surgical's instrument line and repair services have saved us time and money without sacrificing quality. Plus, Ambler's 30-day instrument evaluation guarantees our satisfaction.",
      name: "Michael Giardina, Surgical Tech.",
      place: "Constitution Eye Surgery Center · Newington, CT",
    },
    {
      quote:
        "We compare and save with Ambler Surgical for our ophthalmic disposable needs and consistently find the pricing, quality and delivery to be excellent.",
      name: "Jeanne Koppinger",
      place: "Cheyenne Eye Surgery · Cheyenne, WY",
    },
  ],
  /** "More from Ambler" cards (34974:1332). action: proto = not designed, search = focus the header search. */
  ctas: [
    {
      figma: "34974:1333",
      icon: "calendar-search",
      title: "Upcoming Meeting Schedule",
      text: "Upcoming industry conferences, trade shows and opportunities to earn educational credits",
      button: "View Schedule",
      href: "/meeting-schedule/",
    },
    {
      figma: "34974:1339",
      image: images["c905e951"],
      title: "Ambler Alliance",
      text: "Partner with Ambler Surgical and form an Alliance!",
      button: "Learn More",
      href: "/ambler-alliance/",
    },
    {
      figma: "34974:1345",
      icon: "device-imac-search",
      title: "Cross Reference System",
      text: "Ambler Surgical has developed a cross-reference system unmatched by anyone in our industry. You can quickly access over 110,000 catalog numbers from over 125 instrument companies!",
      button: "Learn More",
      href: "/cross-reference-system/",
    },
  ],
};

// ---------------------------------------------------------------------------
// Repair Services

/**
 * Figma card title and image per catalog repair service (34799:68570, 34799:68574), in Figma order.
 * imgClass approximates the Figma crop of each photo; style: the instruments' 45° turn (plp.turn), angle = 45° minus the
 * instrument's tilt in its photo (phaco -14°, general instrument 1°).
 */
const repairCards = [
  ["micro-instrument", "Micro Instruments", "d61fe469", "34799:68571", ""],
  ["diamond-knife", "Diamond Knife Rehoning Service", "c565e376", "34799:68572", ""],
  ["phaco-handpiece", "Phaco Handpiece", "d76b9f33", "34799:68573", "!object-contain", plp.turnStyle(plp.turn(18, -60, 59, 1.1))],
  ["cryosurgical-handpiece", "Cryosurgical Handpiece", "db601ef3", "34799:68575", "!object-contain", plp.turnStyle(plp.turn(6, -20, 45, 1.15))],
  ["general-instrument", "General Surgical Instrument", "31a47e5d", "34799:68576", "!object-contain", plp.turnStyle(plp.turn(8, -25, 44, 0.9))],
  ["surgical-diagnostic-lenses", "Surgical/Diagnostic Lens", "cef4ff5f", "34799:68577", "!object-contain scale-[1.22]"],
].map(([slug, title, image, figma, imgClass, style]) => {
  const service = catalog.repairServices.find((s) => s.slug === slug);
  if (!service) throw new Error(`Unknown repair service "${slug}"`);
  // A service with its own page links there; the card keeps its id for old /repair-services/#<slug> links.
  const href = service.href.startsWith("/repair-services/#") ? "" : service.href;
  return { slug, title, image: images[image], figma, imgClass, style, href };
});

const repair = {
  // Figma's line first, then the old site's promise (2-4 lines, like the other heroes).
  intro:
    "Ambler Surgical is your single-source solution for expert surgical instrument repair. We keep phaco handpieces, diamond knives, micro and general instruments and lenses at peak performance.",
  services: repairCards,
  whyChoose: [
    {
      figma: "34799:68590",
      title: "Precision Over Convenience",
      text: "Mobile vans lack the stability and heavy machinery of a dedicated lab. We provide deep-cleaning, gold-plating, and microscopic alignment that on-site services cannot match.",
    },
    {
      figma: "34799:68595",
      title: "Expert Microsurgical Techs",
      text: "We handle repairs others decline, performing complex needle holder retipping and high-magnification scissor sharpening with unmatched precision.",
    },
    {
      figma: "34799:68601",
      title: "FDA Registered Facility",
      text: "All work is performed in our regulated facility under strict quality controls, ensuring every instrument meets safety standards before returning to the OR.",
    },
    {
      figma: "34799:68606",
      title: "Free Lifetime Repair",
      text: "We were the first company to offer FREE lifetime sharpening, alignment, and adjustment for qualifying Ambler-brand ophthalmic instruments. Learn more about our",
      link: "Free Lifetime Repair Program",
      href: "/free-lifetime-repair/",
    },
  ],
  everyNeed: [
    "After extended use, even the highest quality surgical instruments lose their edge or alignment. Instead of discarding valuable assets, Ambler Surgical offers a surgical instrument repair service designed to restore your equipment to original manufacturer specifications. Our capabilities cover the entire spectrum of the operating room.",
    "Our FDA-registered lab is staffed by some of the most experienced technicians in the industry. Unlike general repair shops, we assign each repair to a surgical instrument repair specialist trained in that specific device. With us, you don't need to call for an RMA number. Simply download a repair form, ship your instruments, and we handle the rest.",
  ],
  /** FAQ (34799:68632): the same questions as the PLP FAQ, answered from the old site (see plp.js). */
  faq: plp.faq.general.map((f, i) => ({ id: ["sterilize", "cataract-tray", "materials", "repair-services"][i], ...f })),
};

// ---------------------------------------------------------------------------
// Free Lifetime Repair

/**
 * Free Lifetime Repair - Adjusted (Figma 35122:1207). Copy from the frame and the client's version (35098:38806); the
 * FAQ answers Figma leaves empty come from amblersurgical.com/free-lifetime-repair and /repair-services.
 */
const lifetime = {
  // The hero adds the "*" as a link to the restrictions.
  intro:
    "Every instrument company guarantees its instruments against manufacturing defects. Ambler Surgical was the first instrument company to repair ophthalmic instruments free of charge, forever.",
  confidence: {
    title: "Confidence in Your Instruments. Support for a Lifetime.",
    text: "At Ambler Surgical, we stand behind the quality of our ophthalmic instruments. That's why we offer Free Lifetime Repair on qualifying Ambler brand ophthalmic instruments, helping you extend the life of your instruments and reduce replacement costs.",
  },
  /** Who qualifies (35126:1378), as trust badges in a band under the hero; icon: the badge's glyph. */
  eligibility: [
    { figma: "35126:1379", icon: "shield-check", title: "Ambler brand instruments", text: 'Product codes ending in "E" or "T"' },
    { figma: "35126:1386", icon: "calendar-search", title: "Purchased after July 1, 2007", text: "From AmblerSurgical.com" },
    { figma: "35126:1393", icon: "tool", title: "Up to 50 free repairs", text: "Per customer, per fiscal year" },
  ],
  /** What's Included cards (35122:1317), photo by Figma image hash. Figma's forceps photo is a cropped close-up, so the
      card shows the site's forceps photo (the Forceps category card's) with that card's turn, as the cards share its
      366x310 box; the flat needle holder and hook photos get the category cards' 45° turn (plp.diagonal). */
  included: [
    { figma: "35122:1318", title: "Scissor Sharpening", image: images["1907881e"] },
    { figma: "35122:1323", title: "Forceps Alignment", image: images[plp.typePhotos.forceps], style: plp.turnFor("forceps", plp.typePhotos.forceps).style },
    { figma: "35122:1328", title: "Needle Holder Re-Setting", image: images["393cbe8d"], style: plp.diagonal },
    { figma: "35122:1333", title: "Hook Straightening", image: images["a9a5e53d"], style: plp.diagonal },
  ],
  /** "SEO Section" band (35122:1354). */
  value: {
    title: "Quality Instruments.",
    accent: "Long-Term Value.",
    text: "Choosing Ambler means more than purchasing quality ophthalmic instruments. Our Free Lifetime Repair Program helps keep your instruments performing as intended while reducing long-term maintenance expenses.",
  },
  /** FAQ (35122:1384). Figma answers the third question; the others restate the program terms below. */
  faq: [
    {
      id: "qualify",
      q: "What instruments qualify for a free repair?",
      a: [
        'Ambler brand ophthalmic instruments bought on AmblerSurgical.com after July 1, 2007. Their product codes end in "E" or "T". That includes scissors, forceps, needle holders, manipulators and hooks.',
        "The program covers up to 50 free repairs per customer per fiscal year (January 1 to December 31).",
      ],
    },
    {
      id: "request",
      q: "How do I request a free repair?",
      a: ["No RMA number needed. Download the repair form, fill it out and put it in the box with your sterilized instruments. Ship the box to our Exton, PA facility and we will notify you once your shipment arrives."],
    },
    {
      id: "cost",
      q: "Is there any cost to me if my instrument qualifies for a free repair?",
      a: ["No. Qualifying repairs are done free of charge. You only cover the shipping to and from Ambler's instrument repair service center."],
    },
    {
      id: "excluded",
      q: "What's excluded from the free lifetime repair program?",
      a: [
        "Instruments that were misused, improperly sterilized, mishandled or intentionally damaged, and some instrument types, such as diamond knives, phaco and cryosurgical handpieces, disposables and lenses. Parts replacement, laser welding and re-insulation are quoted at standard repair charges.",
        "If an Ambler instrument is beyond repair, we quote a replacement at 20% off the published price.",
      ],
      link: { label: "See all restrictions & exclusions", href: "#restrictions" },
    },
  ],
  /** Restrictions & Exclusions (35122:1416), word for word from the old site. */
  restrictions: [
    {
      label: "Program Limitations:",
      text: `Offer valid only on Ambler brand ophthalmic instruments purchased after July 1st, 2007 and found on www.AmblerSurgical.com. Ophthalmic instruments have unique product codes that end in "E" or "T". Ambler's Free Lifetime Repair Program is limited to fifty (50) Ambler brand ophthalmic instrument repairs per customer per fiscal year (Jan 1st - Dec 31st). Any Ambler brand ophthalmic instruments received that are found to be misused, improperly sterilized, mishandled or intentionally damaged will not be covered under this repair program and will be quoted at standard repair charges. Customers are responsible for all shipping charges to and from Ambler's instrument repair service center. Ambler instruments that are deemed to be beyond repair will be quoted for replacement at 20% off the published price.`,
    },
    {
      label: "Instruments Excluded:",
      text: "Aaron burr handpiece and/or tips, Algerbrush handpiece and/or tips, Beehler dilators, bipolar cords, Busin forceps, cannulae, cautery tips, Ceramic-Coated instruments, cryosurgical handpieces, demagnetizers, diamond knives, disposable products, eye shields, Honan Balloon, iris retractors, irrigation/aspiration handpieces and/or tips, IOL injectors, jewelers forceps, lacrimal probes, laser-coated instruments, MICS instruments, wire lid speculae, Ocular Lenses, Volk Lenses, phaco handpieces, phaco tip wrenches, pulse-ox probes, Rare Earth Magnet, sterilization trays, tonometers, ultrasonic cleaners, vitreoretinal instruments.",
    },
    {
      label: "Repairs Excluded:",
      text: "Replacement of micro teeth on forceps, any parts replacement including spring or slide-locks on needle holders and/or forceps, any instrument requiring laser welding or re-insulation, any bipolar-type forceps requiring re-insulation or replacement of connector. These repairs will be quoted at our standard repair charges listed on our",
      link: { label: "Repair Pricing Page", href: "/repair-services/" },
      after: ".",
    },
  ],
};

// ---------------------------------------------------------------------------
// Micro Instrument Repair

/**
 * Repair - Micro Instrument (Figma 35098:38988, the client's 1600px frame). Copy from the frame; the FAQ answers Figma
 * leaves out are word for word from amblersurgical.com/repair-services/micro-instrument-repair.
 */
const micro = {
  // The frame's intro trimmed for the hero (77 to 63 words, 6 lines in the 593px column): the same services, keywords
  // and claims, fewer fillers.
  intro:
    "Restore your delicate microsurgical instruments to original manufacturer specifications with Ambler Surgical. Our lab-based technicians align forceps, sharpen scissors, and retip needle holders with a precision that mobile vans cannot match. From rust removal and parts replacement to microscopic tip alignment, we extend instrument life for a fraction of the replacement cost. See our flat-rate pricing and fill in the repair form below.",
  /** Highlights band under the hero (c.highlights), from the frame's copy and the Repair Services "Why Choose" cards. */
  highlights: [
    { icon: "report-money", title: "Flat-rate pricing", text: "Published below, per instrument" },
    { icon: "files", title: "No RMA number", text: "Download the form and ship" },
    { icon: "shield-check", title: "FDA registered lab", text: "Precision a mobile van can't match" },
    { icon: "award", title: "Free Lifetime Repair", text: "On qualifying Ambler instruments" },
  ],
  /** Typical Repair Charges (Box 1-4, 35098:39070 / 39098 / 39111 / 39134): [repair, price in USD]. */
  charges: [
    {
      figma: "35098:39070",
      name: "Forceps",
      work: "Realign, Adjust, Refurbish",
      rows: [
        ["Tying/Suturing/Capsulorhexis", 44],
        ["Castroviejo Suturing, Replace Teeth", 107],
        ["Jeweler's/Tissue/Dressing", 16],
        ["IOL - Inserters/Folders", 46],
        ["Bipolar, Repot, Test", 137],
      ],
    },
    {
      figma: "35098:39098",
      name: "Scissors",
      work: "Sharpen, Adjust, Refurbish",
      rows: [
        ["Vannas/Westcott/Corneal - Spring Handle", 44],
        ["Iris/Tenotomy/Strabismus - Ring Handle", 14],
      ],
    },
    {
      figma: "35098:39111",
      name: "Needle Holders",
      work: "Realign, Adjust, Refurbish",
      rows: [
        ["Castroviejo/Barraquer", 44],
        ["Castroviejo/Barraquer, Replace Parts", 116],
        ["Webster/Halsey/Mayo", 23],
        ["Webster/Halsey/Mayo, Replace TC Inserts", 65],
      ],
    },
    {
      figma: "35098:39134",
      name: "Others",
      work: "Repair, Realign, Refurbish",
      rows: [
        ["Manipulators/Rotators/Choppers", 22],
        ["LRI, Toric, O-Z Markers", 25],
        ["Castroviejo Caliper", 37],
        ["Lieberman Wire Lid Retractor", 26],
        ["Lieberman Wire Lid Retractor, Laser-weld Parts", 56],
        ["I/A Tips, Remove Occlusion", 159],
      ],
    },
  ],
  /** "SEO Text" (35098:39176), in the shape of the PLP features list (plp_ui.features). */
  seo: {
    figma: "35098:39176",
    title: "Micro and Ophthalmic Instrument Repair Services for Every Need",
    intro: "Our repair capabilities cover the full spectrum of microsurgical items found in your trays.",
    items: [
      ["Forceps", "We realign and refurbish tying, suturing, capsulorhexis, and jeweler's forceps. We also service IOL inserters, replace teeth on Castroviejo suturing forceps, and repot and test bipolar forceps."],
      ["Scissors", "We sharpen and adjust spring handle scissors (Vannas, Westcott, corneal) and ring handle models (iris, tenotomy, strabismus) to restore precision cutting."],
      ["Needle Holders", "We repair Castroviejo and Barraquer holders, including parts replacement. We also refurbish Webster, Halsey, and Mayo holders by realigning jaws and replacing worn TC inserts."],
      ["Others", "We service manipulators, rotators, choppers, LRI/toric markers, and Castroviejo calipers. We also laser-weld Lieberman lid retractors and remove occlusions from I/A tips."],
    ],
  },
  /** FAQ (35098:39182), in the live site's order (Figma's rows read left to right). */
  faq: [
    {
      id: "needle-holder",
      q: "How do I know if my needle holder needs repair?",
      a: ['If you experience "needle rotation" (the needle twists when locked) or if the ratchet springs pop open unexpectedly, the instrument is compromised. We typically replace the Tungsten Carbide inserts to restore a non-slip grip.'],
    },
    {
      id: "send",
      q: "How do I send my instruments in for repair?",
      a: ["The process is simple and requires no RMA number. Just download the Micro Instrument Repair Form, fill it out, and include it in the box with your sterilized instruments. Ship the package to our facility, and we will contact you."],
    },
    {
      id: "titanium",
      q: "Do you repair titanium instruments?",
      a: ["Yes, we service both stainless steel and titanium microsurgical instruments. Titanium requires specific handling during sharpening to prevent material fatigue, and our technicians are trained for it."],
    },
    {
      id: "lab",
      q: "Why do you recommend lab repair over mobile vans?",
      a: ['Microsurgical repair requires stability and high magnification that is difficult to achieve in a mobile van. Our dedicated lab environment allows for microscopic alignment and passivation that ensures the instrument is truly restored, not just "touched up."'],
    },
  ],
};

// ---------------------------------------------------------------------------
// Cryosurgical Handpiece Repair

/**
 * Repair - Cryosurgical Handpiece (Figma 35098:39248, the client's 1600px frame). Copy from the frame; the FAQ answers
 * Figma leaves out are word for word from amblersurgical.com/repair-services/cryosurgical-handpiece-repair.
 */
const cryo = {
  // The frame's intro trimmed for the hero like the Micro Instrument one (78 to 64 words): the same claims, fewer
  // fillers, pointing to the Download Repair Form button under it.
  intro:
    "Restore your cryosurgical handpieces to peak performance with Ambler Surgical. Our technicians leverage over two decades of experience to stop leaks and restore critical freezing power for all major makes and models. We provide a transparent cost range for each of the three repair levels and quote every refurbishment for your approval before completing any work. Download the repair form below to get started.",
  /** Highlights band under the hero (c.highlights), from the frame's intro, warranty line and disclaimers. */
  highlights: [
    { icon: "shield-check", title: "90 day warranty", text: "Limited, on parts and labor" },
    { icon: "checks", title: "Quoted before any work", text: "Nothing done without your approval" },
    { icon: "tool", title: "All major makes", text: "Keeler, Frigitronics, MIRA, D.O.R.C." },
    { icon: "award", title: "20+ years experience", text: "Stopping leaks, restoring freezing power" },
  ],
  /** Typical Repair Charges (Level 1-3, 35098:39331 / 39336 / 39341). */
  levels: [
    {
      figma: "35098:39331",
      name: "Level I",
      price: "$300.00 - $395.00",
      text: "Initial evaluation and service. This includes visual inspection, leak test, flow test, operational check, freeze and defrost time, sound displayed temperature, de-oxidize boiler tip, de-oxidize thermocouple contacts, repair minor tip bends as well as the exhaust port, and perform thermocouple isolation test.",
    },
    {
      figma: "35098:39336",
      name: "Level II",
      price: "$500.00 - $950.00",
      text: "All of Level I repairs plus inspection of internal components, filter cleaning, replacement of outer tubing and service to connector.",
    },
    {
      figma: "35098:39341",
      name: "Level III",
      price: "$975.00 - $1,395.00",
      text: "Any or all of Level II repairs plus complete repair to all internal components, high-pressure valve service, thermocouple replacement, filter / housing assembly replacement, teflon delivery tube replacement.",
    },
  ],
  warranty: "All Repairs Come with a 90 Day Limited Warranty on Parts and Labor.",
  /** "SEO Text" (35098:39347), in the shape of the PLP features list (plp_ui.features). */
  seo: {
    figma: "35098:39347",
    title: "Cryosurgical Handpiece Repair Services for Every Need",
    intro: "Our repair capabilities are structured into three distinct tiers to address everything from basic maintenance to major component failure. This means you get the best value for your exact case.",
    items: [
      ["Evaluation & Maintenance", "We perform visual inspections, leak and flow tests, and operational checks. This includes verifying freeze and defrost times, de-oxidizing boiler tips and thermocouple contacts, and performing thermocouple isolation tests."],
      ["External & Tubing Repair", "For units with physical wear, we repair minor tip bends and exhaust ports. We also inspect internal components, clean filters, replace outer tubing, and service the connector to ensure a secure link to your gas source."],
      ["Major Component Replacement", "We can perform complete repairs on internal components. This includes high-pressure valve service and the replacement of thermocouples, filter/housing assemblies, and Teflon delivery tubes."],
    ],
  },
  /**
   * "Disclaimers" (35098:39351): the brands line as the title of a callout, the pricing line and the trademark
   * notice under it as fine print.
   */
  pricingNote: "Pricing shown is for Frigitronics Brand Ophthalmic Cryosurgical Probes. Pricing varies based on make and model of probe.",
  brands: "We repair all models of Keeler, Frigitronics, MIRA, and D.O.R.C. Cryosurgical Probes.",
  trademarks: "The above referenced companies are registered trademarks of the respective owners. Ambler Surgical has no affiliation whatsoever with the companies, nor do we distribute their products.",
  /** FAQ (35098:39355), in the live site's order (Figma's rows read left to right). */
  faq: [
    {
      id: "brands",
      q: "What brands of cryo handpieces do you repair?",
      a: ["Our technicians understand the inner workings of virtually every unique make and model. We can service units from major manufacturers like Keeler, MIRA, and Frigitronics."],
    },
    {
      id: "quote",
      q: "Do you quote the price before starting work?",
      a: ["Yes, we provide estimated cost ranges for Level I, II, and III repairs, but we will always provide a specific quote for your approval after evaluating the handpiece. We do not complete any work without your signed approval. Please note that pricing can vary based on the make and model of the probe."],
    },
    {
      id: "send",
      q: "How do I send my cryo unit in for repair?",
      a: ["Simply download the Cryosurgical Repair Form, fill it out, and include it in the box with your unit. Ship the package to our facility, and we will contact you with an evaluation."],
    },
    {
      id: "warranty",
      q: "What is included in the warranty?",
      a: ["All cryosurgical repairs come with a 90-day limited warranty on parts and labor, giving you peace of mind that the repair was done correctly."],
    },
  ],
};

// ---------------------------------------------------------------------------
// General Instrument, Phaco Handpiece and Lens Repair

/**
 * General Instrument Repair: no Figma frame; built on the Micro Instrument Repair template with the live page's copy
 * (amblersurgical.com/repair-services/general-instrument-repair, 2026-11-24). Spelling fixed: "Ronguers" → "Rongeurs",
 * "Arthoscopic" → "Arthroscopic".
 */
const general = {
  intro:
    "Ambler Surgical provides expert restoration for general surgical instruments from all major manufacturers. Our technicians are experts in refurbishment, handling everything from simple sharpening and alignment to complete set repairs with rust removal. We help you extend the life of your assets rather than replacing them. Review our flat-rate pricing and fill in the repair form below to get started.",
  /** Highlights band under the hero (c.highlights), from the live intro and FAQ. */
  highlights: [
    { icon: "report-money", title: "Flat-rate pricing", text: "Published below, per instrument" },
    { icon: "files", title: "No RMA number", text: "Download the form and ship" },
    { icon: "reload", title: "Rust removal", text: "Stains and surface oxidation" },
    { icon: "shield-check", title: "Patient safety first", text: "Told at once if it can't be repaired" },
  ],
  /** Typical Repair Charges, the live page's four tables in the Micro Instrument tables' shape. */
  charges: [
    {
      name: "Forceps",
      work: "Realign, Adjust, Refurbish",
      rows: [
        ["Ring Handle", 15],
        ["Thumb Forceps", 15],
        ["Thumb Forceps, Replace TC Inserts", 65],
        ["Arthroscopic/ENT", 53],
        ["Arthroscopic/ENT, Replace Parts", 144],
      ],
    },
    {
      name: "Scissors",
      work: "Sharpen, Adjust, Refurbish",
      rows: [
        ["Ring Handle", 14],
        ["Ring Handle, Replace Parts", 25],
        ["Ring Handle, Serrated Blade", 23],
        ["Ring Handle, Serrated Blade, Replace Parts", 40],
        ["TC - Ring Handle", 17],
        ["TC - Ring Handle, Replace Parts", 32],
        ["Arthroscopic/ENT", 48],
      ],
    },
    {
      name: "Needle Holders",
      work: "Realign, Adjust, Refurbish",
      rows: [
        ["Webster/Halsey/Mayo", 23],
        ["Webster/Halsey/Mayo, Replace TC Inserts", 65],
      ],
    },
    {
      name: "Others",
      work: "Repair, Sharpen, Realign, Refurbish",
      rows: [
        ["Self-Retaining Retractors", 27],
        ["Rongeurs", 53],
        ["Suction Tubes", 23],
        ["Arthroscopic/ENT Biter", 48],
        ["Arthroscopic/ENT Punches", 48],
        ["Orthopedic/ENT Curettes", 20],
        ["Orthopedic/ENT Elevators", 20],
        ["Bone/Skin Hooks", 17],
        ["Mouth Gag", 25],
        ["Osteotomes/Chisels", 21],
        ["Pin Cutters", 57],
      ],
    },
  ],
  seo: {
    title: "General Surgical Instrument Repair Services for Every Need",
    intro: "Our repair capabilities cover the full spectrum of general and specialty instrumentation found in your trays.",
    items: [
      ["Forceps", "We realign and adjust both ring handle and thumb forceps to ensure precise grasping. For advanced instruments, we replace Tungsten Carbide (TC) inserts and service complex arthroscopic and ENT forceps, including parts replacement when necessary."],
      ["Scissors", "We sharpen and adjust standard, serrated, and TC ring handle scissors to restore a clean cut. We also service specialty arthroscopic and ENT scissors, replacing parts to extend their working life."],
      ["Needle Holders", "We refurbish Webster, Halsey, and Mayo needle holders by realigning the jaws and replacing worn TC inserts, ensuring a secure hold on needles without rotation."],
      ["Specialty & Orthopedic", "Our technicians restore a wide variety of other items, including self-retaining retractors, rongeurs, pin cutters, and osteotomes. We also service suction tubes, curettes, elevators, bone hooks, and mouth gags, addressing alignment and sharpness."],
    ],
  },
  faq: [
    { id: "brands", q: "Do you repair brands other than Ambler?", a: ["Yes, for general instruments, our technicians are trained to restore a wide range of brands to working condition."] },
    { id: "rust", q: "Can you really remove rust from instruments?", a: ["Yes, in many cases, what looks like permanent damage is surface oxidation. We can remove rust and stains from your delicate surgical instruments, often returning them to a like-new appearance."] },
    { id: "send", q: "How do I send my instruments in for repair?", a: ["Simply download the General Instrument Repair Form, fill it out, and include it in the box with your sterilized instruments. Ship the package to our facility, and we will handle the rest."] },
    { id: "cannot-repair", q: "What if an instrument cannot be repaired?", a: ["If an instrument is cracked, has a broken box lock, or is beyond safe repair, we will notify you immediately. We never perform work that would compromise patient safety."] },
  ],
};

/**
 * Phaco Handpiece Repair: no Figma frame; built on the Cryosurgical Handpiece Repair template with the live page's copy
 * (amblersurgical.com/repair-services/phaco-handpiece-repair, 2026-11-24). The per-brand price tables keep the live
 * columns (6 and 12 month warranty; null = not offered). "suite" → "suit"; "$1295.00" written like the other prices.
 */
const phaco = {
  intro:
    "At Ambler Surgical, our FDA-certified technicians possess over 25 years of specialized experience, processing more than 4,000 handpieces annually, which gives us unmatched data on the specific failure points of Alcon®, AMO®, and Bausch & Lomb/Storz® systems. Your handpiece will be returned in like-new condition. Every unit is rigorously tested before shipping. Download the repair form below to get started.",
  /** The live page's turnaround line and three points as trust badges (Free Lifetime Repair's "Who qualifies" band). */
  highlights: [
    { icon: "truck-delivery", title: "2 business days", text: "Typical repair time from approval" },
    { icon: "shield-check", title: "6 or 12 month warranty", text: "Options to suit your budget" },
    { icon: "report-money", title: "No surprises", text: "Complete refurbishment pricing below" },
    { icon: "checks", title: "Your written approval", text: "Before we complete any work" },
  ],
  /** Complete Refurbishment, one table per brand: [model, 6 month warranty, 12 month warranty]. */
  brands: [
    {
      name: "Alcon®",
      rows: [
        ["Active Sentry®", 2100, null],
        ["Centurion®", 1350, 1650],
        ["Ozil®", 1350, 1650],
        ["NeoSoniX®", 2395, null],
        ["Turbosonics®", 995, 1295],
        ["20,000® Legacy®", 995, 1295],
        ["Ultrasonic®", 995, 1295],
      ],
    },
    {
      name: "AMO®",
      rows: [
        ["Ellips FX®", 1350, 1650],
        ["Sovereign®", 995, 1295],
        ["Whitestar®", 995, 1295],
      ],
    },
    {
      name: "Storz®",
      rows: [
        ["Stellaris® Attune™", 995, 1295],
        ["Millennium™", 995, 1295],
      ],
    },
  ],
  trademarks: "The above referenced companies are registered trademarks of the respective owners. Ambler Surgical has no affiliation whatsoever with the companies, nor do we distribute their products.",
  faq: [
    { id: "refurbishment", q: "What is the difference between a repair and a refurbishment?", a: ["Unlike a standard repair that fixes only the broken part, our refurbishment is a complete preventative overhaul that replaces all wear components like crystals and O-rings. This ensures your handpiece is returned in like-new condition and prevents it from failing shortly after due to a different aging part."] },
    { id: "send", q: "How do I send my handpiece in for repair?", a: ["You do not need an RMA number; simply download the Phaco Repair Form from our website and include it in the box with your instrument. Once we receive your shipment, we will perform an evaluation and contact you for approval before beginning any work."] },
    { id: "oem", q: "Do you use original OEM parts?", a: ["Our technicians use parts that meet or exceed OEM specifications. We have extensive knowledge of original equipment engineering, allowing us to source and manufacture components (like strain reliefs and connectors) that match the durability and performance of the original manufacturer."] },
  ],
};

/**
 * Lens Repair: no Figma frame; built on the Cryosurgical Handpiece Repair template with the live page's copy
 * (amblersurgical.com/repair-services/ambler-surgical-lens-repair-service, 2026-11-24). No prices: the price band's
 * place holds the two brands repaired. "DAYES" → "days", "sterilized" → "sterilize".
 */
const lens = {
  intro:
    "Restore the optical clarity of your surgical and diagnostic lenses with Ambler Surgical. Our OEM technicians specialize in the evaluation and refurbishment of Ocular Instruments® and Volk Optical® products, using only new parts to return your equipment to \"like-new\" condition for a fraction of the replacement cost. Every lens undergoes final quality assurance testing to ensure safety and performance; if a unit cannot be safely repaired, we will advise you immediately and provide a transparent quote for replacement.",
  /** Highlights band under the hero (c.highlights), from the live intro, turnaround line and steps. */
  highlights: [
    { icon: "truck-delivery", title: "5-7 days", text: "Typical turnaround from approval" },
    { icon: "tool", title: "Only new parts", text: "Back to like-new condition" },
    { icon: "shield-check", title: "Quality assurance tested", text: "Every lens, before it ships" },
    { icon: "checks", title: "Your approval first", text: "We won't do any work without it" },
  ],
  /**
   * The two brands repaired (catalog product lines, with their logos), in the live intro's order, each with the
   * categories of its amblersurgical.com product line page ("Category" filter, 2026-11-24): [name, product count],
   * linking to /product-lines/<line>/<category>/ like the live filter (not in the prototype: data-proto). Volk's empty
   * "Miscellaneous" (0) is left out.
   */
  brands: [
    ["ocular-instruments", [["Lenses", 478], ["Reinverters", 3], ["Trays", 8]]],
    ["volk-optical", [["Lenses", 189], ["Reinverters", 41], ["Trays", 7]]],
  ].map(([slug, categories]) => {
    const line = catalog.productLines.find((b) => b.slug === slug);
    if (!line) throw new Error(`Unknown product line "${slug}"`);
    return { ...line, categories: categories.map(([name, count]) => ({ name, count, href: `${line.url}${name.toLowerCase()}/` })) };
  }),
  /** Get Started: [icon, step]; the icons from the Figma icon set (spray added for these). */
  steps: [
    ["download", "Download the lens repair form above."],
    ["checkup-list", "Answer a few questions about the repair."],
    ["spray", "Clean and/or sterilize the lens before shipment."],
    ["truck-delivery", "Ship securely to Ambler Surgical for evaluation."],
    ["box", "Return in original case for warranty and traceability reasons."],
    ["report-money", "A quote will be provided within 5-7 days of receipt."],
    ["check", "We won't do any work without your approval."],
  ],
  seo: {
    title: "Surgical Lens Repair Services for Every Need",
    intro: "Our repair capabilities address the physical and optical integrity of your lenses, ensuring they remain safe and effective for patient use.",
    items: [
      ["Optical Polishing", "We remove surface scratches, water stains, and pitting from the glass element. Our polishing process restores the optical path to its original clarity without altering the magnification or refractive properties."],
      ["Mechanical Repair", "We repair or replace damaged anodized rings and housing components that can make handling difficult."],
      ["Warranty & Traceability", "All repairs are performed by technicians familiar with OEM specifications. We request that you return lenses in their original cases to ensure proper warranty tracking and protection during transit."],
    ],
  },
  distributor: "Ambler Surgical is an authorized distributor for Ocular Instruments® and Volk Optical®.",
  faq: [
    { id: "brands", q: "What brands of lenses do you repair?", a: ["We are an authorized distributor and repair facilitator for Volk Optical® and Ocular Instruments®. Our technicians are specifically trained to handle these premium brands."] },
    { id: "send", q: "How do I send my lens in for repair?", a: ["Please clean and sterilize the lens before shipment. Download the Lens Repair Form, fill it out, and pack the lens securely (preferably in its original case). Ship it to our facility, and we will contact you with your evaluation quote."] },
    { id: "scratches", q: "Can you fix deep scratches on my lens?", a: ["It depends on the depth. We can typically polish out most surface scratches and pitting. However, if a scratch is too deep, polishing it out might alter the curvature (and thus the diopter/magnification) of the lens. In those cases, we will recommend a replacement."] },
    { id: "time", q: "How long does the repair take?", a: ["Once we receive your lens, we typically provide a quote within 5 to 7 business days. Repairs are completed shortly after your approval."] },
  ],
};

// ---------------------------------------------------------------------------
// Meeting Schedule

/**
 * Meeting Schedule. The intro from Figma "Upcoming meetings" (35504:25494, a content reference); the meetings from the
 * live page (amblersurgical.com/upcoming-meetings-schedule, 2026-11-24): [dates, event, location, booth or "",
 * event website or ""]. Dates without the year (the year is the group's) and ordinals, with en dashes; "Booth #" as "#".
 * The live page still lists its September and October 2026 meetings as upcoming.
 */
const meetings = {
  intro: "Meet the Ambler team at conferences, trade shows and continuing-education events. See where we'll be next, and where we've been.",
  upcoming: [
    ["September 24–27", "Southern Eye Congress", "Gulf Shores, AL", "", "https://www.southerneyecongress.com/"],
    ["October 4–5", "PASA Annual Meeting", "Lancaster, PA", "", "https://www.pasa-asf.org/Annual-Meeting"],
    ["October 10–12", "AAO Annual Meeting", "New Orleans, LA", "#4211", "https://www.aao.org/annual-meeting"],
  ],
  past: [
    {
      year: "2026",
      rows: [
        ["June 12", "UAB Ophthalmology - Annual Symposium", "Birmingham, AL", "", "https://www.uab.edu/medicine/ophthalmology/news-events/events/annual-clinical-research-symposium"],
        ["April 10–13", "ASCRS Annual Meeting", "Washington, D.C.", "#341", "https://annualmeeting.ascrs.org/"],
        ["March 26–27", "Wills Eye Hospital Conference", "Philadelphia, PA", "", "https://www.willsconference.org/"],
      ],
    },
    {
      year: "2025",
      rows: [
        ["October 17–20", "AAO Annual Meeting", "Orlando, FL", "#3161", ""],
        ["October 5–6", "PASA Annual Meeting", "Lancaster, PA", "", ""],
        ["July 31–August 3", "Southern Eye Congress", "Gulf Shores, AL", "", ""],
        ["June 13", "UAB Ophthalmology - Annual Clinical and Research Symposium", "Birmingham, AL", "", ""],
        ["March 7–8", "Wills Eye Hospital Conference", "Philadelphia, PA", "", ""],
      ],
    },
    {
      year: "2024",
      rows: [
        ["October 19–21", "AAO Annual Meeting", "Chicago, IL", "#2336", ""],
        ["September 29–30", "PASA Annual Meeting", "Lancaster, PA", "", ""],
        ["July 18–21", "Southern Eye Congress", "Gulf Shores, AL", "", ""],
        ["March 7–9", "Wills Eye Hospital Conference", "Philadelphia, PA", "", ""],
      ],
    },
    {
      year: "2023",
      rows: [
        ["November 3–6", "AAO Annual Meeting", "San Francisco, CA", "#1655", ""],
        ["October 29–30", "PASA Annual Meeting", "Camp Hill, PA", "", ""],
        ["April 14", "UAB Ophthalmology - Annual Clinical and Research Symposium", "Birmingham, AL", "", ""],
        ["March 9–11", "Wills Eye Hospital Conference", "Philadelphia, PA", "", ""],
      ],
    },
    {
      year: "2022",
      rows: [
        ["November 7", "PASA Annual Meeting", "Hershey, PA", "", ""],
        ["September 30–October 3", "AAO Annual Meeting", "Chicago, IL", "#1644", ""],
        ["June 4", "UAB Ophthalmology - Annual Clinical and Research Symposium", "Mountain Brook, AL", "", ""],
        ["March 19–23", "AORN Surgical Conference & Expo", "New Orleans, LA", "", ""],
        ["March 10–12", "Wills Eye Hospital Conference", "Philadelphia, PA", "", ""],
      ],
    },
    {
      year: "2021",
      rows: [
        ["November 13–15", "AAO Annual Meeting", "New Orleans, LA", "#2721", ""],
        ["November 8", "PASA Annual Meeting", "Hershey, PA", "", ""],
        ["July 9–11", "Masters in Ophthalmology", "Palm Beach, FL", "", ""],
      ],
    },
    {
      year: "2020",
      rows: [
        ["March 5–7", "Wills Eye Annual Conference", "Philadelphia, PA", "", ""],
      ],
    },
    {
      year: "2019",
      rows: [
        ["October 12–15", "AAO Annual Meeting", "San Francisco, CA", "#5607", ""],
        ["October 3–5", "OR Excellence Meeting", "New Orleans, LA", "#619", ""],
        ["June 28–30", "Masters in Ophthalmology", "Orlando, FL", "", ""],
        ["May 31–June 1", "UAB Ophthalmology - Annual Clinical and Research Symposium", "Mountain Brook, AL", "", ""],
        ["March 7–9", "Wills Eye Annual Conference", "Philadelphia, PA", "", ""],
        ["February 6–10", "Telling It Like It Is", "Lake Buena Vista, FL", "", ""],
      ],
    },
    {
      year: "2018",
      rows: [
        ["October 27–30", "AAO Annual Meeting", "Chicago, IL", "#2147-2148", ""],
        ["October 26", "ASORN Annual Meeting", "Chicago, IL", "", ""],
        ["October 3–5", "O.R. Excellence", "Ft. Lauderdale, FL", "", ""],
        ["October 1", "PASA Annual Meeting", "Hershey, PA", "", ""],
        ["September 25–27", "AmSurg Leadership Conference", "San Antonio, TX", "", ""],
        ["June 8", "Masters in Ophthalmology", "Orlando, FL", "", ""],
        ["May 19–20", "UAB Ophthalmology - Annual Clinical and Research Symposium", "Birmingham, AL", "", ""],
        ["March 8–10", "Wills Eye Annual Conference", "Philadelphia, PA", "", ""],
      ],
    },
    {
      year: "2017",
      rows: [
        ["October 2", "PASA Annual Meeting", "Harrisburg, PA", "", ""],
        ["November 11–14", "AAO Annual Meeting", "New Orleans, LA", "#4813-4814", ""],
        ["June 2–4", "Masters in Ophthalmology", "Miami, FL", "", ""],
        ["May 19–20", "UAB Ophthalmology - Annual Clinical and Research Symposium", "Birmingham, AL", "", ""],
      ],
    },
    {
      year: "2016",
      rows: [
        ["September 26", "PASA Annual Meeting", "Bedford, PA", "", ""],
        ["June 10–11", "Masters in Ophthalmology", "Orlando, FL", "", ""],
        ["May 13–14", "UAB Ophthalmology - Annual Clinical and Research Symposium", "Birmingham, AL", "", ""],
        ["May 6–10", "ASCRS & ASOA Symposium and Congress", "New Orleans, LA", "#2226", ""],
        ["March 10–12", "Wills Eye Annual Conference", "Philadelphia, PA", "", ""],
      ],
    },
    {
      year: "2015",
      rows: [
        ["November 14–17", "AAO Annual Meeting", "Las Vegas, NV", "#1769-1770", ""],
        ["November 13–14", "ASORN Annual Meeting", "Las Vegas, NV", "", ""],
        ["October 21", "Northeast Regional Fall Meeting - New York Chapter", "Jericho, NY", "", ""],
        ["October 4–5", "PASA Annual Meeting", "Camphill, PA", "", ""],
        ["September 10–12", "Annual Meeting of the ASSH", "Seattle, WA", "", ""],
        ["May 29–30", "UAB Ophthalmology - Annual Clinical and Research Symposium", "Birmingham, AL", "", ""],
        ["April 17–21", "ASCRS & ASOA Symposium and Congress", "San Diego, CA", "#2953", ""],
        ["April 12", "Georgetown Anterior Segment Symposium", "Washington, DC", "", ""],
        ["March 5–7", "Wills Eye Annual Conference", "Philadelphia, PA", "", ""],
      ],
    },
    {
      year: "2014",
      rows: [
        ["October 18–21", "AAO Annual Meeting", "Chicago, IL", "#2301", ""],
        ["October 17–18", "ASORN Annual Meeting", "Chicago, IL", "", ""],
        ["October 6", "PASA Annual Meeting", "Camphill, PA", "", ""],
        ["October 1–3", "AmSurg Leadership Conference", "Nashville, TN", "", ""],
        ["June 20–22", "Masters in Ophthalmology", "Orlando, FL", "", ""],
        ["May 30–31", "UAB Ophthalmology - Annual Clinical and Research Symposium", "Birmingham, AL", "", ""],
        ["April 12", "Georgetown Anterior Segment Symposium", "Washington, DC", "", ""],
        ["March 16–17", "New Jersey Health Care Central Service Association", "Atlantic City, NJ", "", ""],
      ],
    },
    {
      year: "2013",
      rows: [
        ["November 23", "Northeast Regional Fall Meeting - New York Chapter", "Atlantic City, NJ", "", ""],
        ["November 16–19", "AAO Annual Meeting", "New Orleans, LA", "#2500", ""],
        ["November 15–17", "ASORN Annual Meeting", "New Orleans, LA", "", ""],
        ["October 2", "AmSurg Leadership Conference", "Atlanta, GA", "", ""],
        ["October 1", "PASA Annual Meeting", "Camphill, PA", "", ""],
        ["June 28", "Masters in Ophthalmology", "Palm Beach, FL", "", ""],
        ["March 7–9", "Wills Eye Annual Conference", "Philadelphia, PA", "", ""],
      ],
    },
  ],
};
/**
 * Each past year's line under its title (the user, 2026-11-24: "more storytelling" than the bare year): how many
 * meetings and where, the cities in date order without their state ("Washington, D.C." kept whole), at most four
 * named: "3 meetings in Philadelphia, Washington, D.C. and Birmingham", "8 meetings in Philadelphia, Birmingham,
 * Orlando and 4 more cities".
 */
for (const g of meetings.past) {
  const cities = [...new Set(g.rows.map((r) => r[2].replace(/, [A-Z]{2}$/, "")).reverse())];
  const named = cities.length > 4 ? [...cities.slice(0, 3), `${cities.length - 3} more cities`] : cities;
  const list = named.length > 1 ? `${named.slice(0, -1).join(", ")} and ${named[named.length - 1]}` : named[0];
  g.summary = `${g.rows.length} meeting${g.rows.length === 1 ? "" : "s"} in ${list}`;
}
/** What the past meetings search looks in (meetingSchedule in content.js): event and location, lower case. */
meetings.search = meetings.past.map((g) => ({
  year: g.year,
  rows: g.rows.map((r) => `${r[1]} ${r[2]}`.toLowerCase()),
}));

// ---------------------------------------------------------------------------
// Ambler Alliance

/**
 * Ambler Alliance - Adjusted (Figma 35418:11058, 1600px 35415:1166, phone 35420:1481), the client's frame 35406:1037
 * in the About and Repair Services components. Copy from the client's frame; the FAQ answers it leaves empty come from
 * amblersurgical.com/ambler-alliance (2026-11-13). The savings figures are the frame's.
 */
const alliance = {
  intro:
    "Ambler Alliance helps surgical practices and ambulatory surgery centers save on the instruments and supplies they use every day. Enjoy exclusive discounts, predictable pricing, and valuable purchasing benefits, all in one program.",
  /** Program Highlights (35418:11071): the frame's titles, on one line where they fit (the user, 2026-11-13). */
  highlights: [
    { figma: "35418:11077", title: "10% Off Ambler Instruments", text: "Save 10% on Ambler brand reusable surgical instruments." },
    { figma: "35418:11082", title: "5% Off Eligible Products", text: "Enjoy additional savings on select specialty instruments and surgical products." },
    { figma: "35418:11087", title: "Annual Price Locks*", text: "Gain greater budget predictability with locked-in discounts and pricing." },
    { figma: "35418:11092", title: "Free Ground Shipping Over $500", text: "Enjoy complimentary ground shipping on qualifying orders." },
  ],
  /** Simplify Surgical Purchasing band (35418:11097). */
  simplify: {
    intro: [
      "Ambler Alliance helps you control supply costs while making it easier to purchase the quality surgical instruments and products your facility needs.",
      "With Ambler Alliance, you can:",
    ],
    bullets: [
      "Reduce surgical instrument and supply costs.",
      "Access exclusive discounts on eligible products.",
      "Plan purchases with greater pricing predictability.",
      "Receive free ground shipping on qualifying orders.",
      "Work with knowledgeable surgical instrument specialists.",
    ],
  },
  /** Potential Savings (35418:11125): three example spends; total rows in Medium, the last row is the savings.
      examples: the column headings (the user asked for headings, 2026-11-13), on phones each card's heading. */
  savings: {
    intro: "Make the most of your surgical supply budget with exclusive Ambler Alliance discounts.",
    examples: ["Example 1", "Example 2", "Example 3"],
    rows: [
      { label: "Ambler Brand Instruments", values: ["$10,000", "$30,000", "$60,000"] },
      { label: "Other Products", values: ["$2,500", "$7,500", "$15,000"] },
      { label: "Shipping Fees", values: ["$500", "$1,500", "$3,000"] },
      { label: "Non-Alliance Total", values: ["$13,000", "$39,000", "$78,000"], total: true },
      { label: "Alliance Pricing", values: ["$11,375", "$34,125", "$68,250"], total: true },
      { label: "Potential Savings", values: ["$1,625", "$4,875", "$9,750"], savings: true },
    ],
  },
  /** FAQ (35418:11163): the frame's questions. Answers from the live page; it has none on combining discounts. */
  faq: [
    {
      id: "eligible",
      q: "Who is eligible for Ambler Alliance?",
      a: ["Ambler Alliance is available to qualifying customers. If your monthly orders average $750 or more, call Ambler Surgical and form an Alliance."],
    },
    {
      id: "products",
      q: "Which products are included?",
      a: [
        "All Ambler brand reusable instruments get 10% off. Distributed product lines, disposables, specialty ophthalmic instruments and cleaning / sterilization products get 5% off, for example Duckworth & Kent, Ocular Instruments, Miltex, Bovie Medical, Oculo-Plastik and PST Trays.",
        "Volk Optical and Mastel Surgical Instruments do not apply for any additional discount nor the price lock.",
      ],
    },
    {
      id: "enroll",
      q: "How do I enroll?",
      a: ["Call Ambler Surgical at 1-888-407-0006 and form an Alliance, for an annual $500 enrollment fee."],
      link: { label: "Contact Our Team", href: "/contact/" },
    },
    { id: "combine", q: "Can I combine Ambler Alliance with other discounts?", a: null },
  ],
  /** Contact card beside the FAQ (35418:11185): the frame's "Make Ambler Your Smarter Source" strip. */
  card: {
    title: "Make Ambler Your Smarter Source",
    text: "Discover how Ambler Alliance can help your surgical practice or ASC save money and simplify purchasing.",
  },
  /** Fine print under the FAQ (35418:11190), the frame's disclaimer. */
  note: "*Ambler Alliance is available to qualifying customers. Discounts apply to eligible products only. Volk Optical and Mastel Surgical Instruments do not apply for any additional discount nor the price lock. Program benefits, pricing, and terms are subject to change. Contact Ambler Surgical for complete details.",
};

export default { gradients, trust, home, about, repair, lifetime, micro, cryo, general, phaco, lens, meetings, alliance };
