// Developer styleguide (/styleguide/): the tokens of the Figma "Styleguide" section (14714:56317)
// with the class the prototype actually uses for each. `cls` is the Tailwind class to write;
// `note` marks where the prototype has no token (arbitrary value) or differs from Figma.

const FIGMA_FILE = "https://www.figma.com/design/FvFlH4soZCoGDujoQWErsf/?node-id=";

export default {
  figmaFile: FIGMA_FILE,

  nav: [
    { id: "pages", label: "All pages" },
    { id: "colors", label: "Colors" },
    { id: "typography", label: "Typography" },
    { id: "layout", label: "Layout & spacing" },
    { id: "shadows", label: "Shadows & radius" },
    { id: "buttons", label: "Buttons" },
    { id: "links", label: "Links & breadcrumbs" },
    { id: "inputs", label: "Inputs" },
    { id: "selection", label: "Checkbox & radio" },
    { id: "elements", label: "Elements" },
    { id: "alerts", label: "Alerts & toasts" },
    { id: "empty", label: "Empty states" },
    { id: "cards", label: "Cards" },
    { id: "filters", label: "Filters" },
    { id: "search", label: "Search" },
    { id: "header-footer", label: "Header & footer" },
    { id: "icons", label: "Icons" },
  ],

  colors: [
    {
      title: "Primary",
      figma: "14714:56325",
      items: [
        { name: "primary-50", hex: "#eff7fd", cls: "bg-[#eff7fd]", v: "colors/brand/primary/primary-50", note: "No token: arbitrary value (filter chips, tinted bands)" },
        { name: "primary-100", hex: "#269fed", cls: "primary-100", v: "colors/brand/primary/primary-100" },
        { name: "primary-200", hex: "#0b86d5", cls: "primary-200", v: "colors/brand/primary/primary-200", use: "Focus ring" },
        { name: "primary-300", hex: "#005d99", cls: "primary-300", v: "colors/brand/primary/primary-300" },
        { name: "primary-400", hex: "#005085", cls: "primary-400", v: "colors/brand/primary/primary-400" },
        { name: "primary-500", hex: "#004776", cls: "primary-500 · primary", v: "colors/brand/primary/primary-500", use: "Brand, buttons, links" },
        { name: "primary-600", hex: "#003b61", cls: "primary-600", v: "colors/brand/primary/primary-600" },
        { name: "primary-700", hex: "#003152", cls: "primary-700 · ink", v: "colors/brand/primary/primary-700", use: "Button hover, dark text" },
        { name: "primary-800", hex: "#00253d", cls: "primary-800", v: "colors/brand/primary/primary-800" },
        { name: "primary-900", hex: "#001c2e", cls: "primary-900", v: "colors/brand/primary/primary-900", use: "Pressed, loading" },
      ],
    },
    {
      title: "Accent (Figma “primary-2”)",
      figma: "34753:75323",
      items: [
        { name: "accent", hex: "#f58220", cls: "accent", v: "colors/brand/primary/primary-2", use: "Cart, search button, nav hover" },
        { name: "accent-dark", hex: "#b95f13", cls: "accent-dark", v: "colors/brand/primary/primary-2 2", use: "Accent hover" },
        { name: "accent pressed", hex: "#9a6232", cls: "bg-[#9a6232]", v: "colors/brand/primary/primary-2 3", use: "Orange button pressed", note: "No token: arbitrary value" },
      ],
    },
    {
      title: "Secondary",
      figma: "14714:56368",
      items: [
        { name: "secondary-50", hex: "#f5f7fa", cls: "bg-[#f5f7fa]", v: "colors/brand/secondary/secondary-50", note: "No token: arbitrary value (active filter row)" },
        { name: "secondary-100", hex: "#f1f5f8", cls: "secondary-100", v: "colors/brand/secondary/secondary-100", use: "Light bands, card strips" },
        { name: "secondary-150", hex: "#e4ecf1", cls: "—", v: "colors/brand/secondary/secondary-150", note: "Not used in the prototype" },
        { name: "secondary-200", hex: "#dee7ed", cls: "secondary-200", v: "colors/brand/secondary/secondary-200", use: "Input and button borders" },
        { name: "secondary-300", hex: "#97a2b4", cls: "secondary-300", v: "colors/brand/secondary/secondary-300", use: "Disabled text" },
        { name: "secondary-400", hex: "#4e6284", cls: "secondary-400 · body", v: "colors/brand/secondary/secondary-400", use: "Body text" },
        { name: "secondary-500", hex: "#3d556f", cls: "secondary-500", v: "colors/brand/secondary/secondary-500" },
        { name: "secondary-600", hex: "#2b3746", cls: "secondary-600", v: "colors/brand/secondary/secondary-600" },
        { name: "secondary-700", hex: "#0c2a4b", cls: "secondary-700 · heading", v: "colors/brand/secondary/secondary-700", use: "Headings, overlays" },
        { name: "secondary-800", hex: "#19222e", cls: "secondary-800", v: "colors/brand/secondary/secondary-800" },
        { name: "secondary-900", hex: "#0f141c", cls: "secondary-900", v: "colors/brand/secondary/secondary-900" },
      ],
    },
    {
      title: "Grayscale",
      figma: "14714:56415",
      items: [
        { name: "white", hex: "#ffffff", cls: "white", v: "colors/brand/grayscale/white" },
        { name: "grayscale-50", hex: "#f7f7f7", cls: "grayscale-50", v: "colors/brand/grayscale/grayscale-50" },
        { name: "grayscale-100", hex: "#f5f5f5", cls: "bg-[#f5f5f5]", v: "colors/brand/grayscale/grayscale-100", note: "No token: arbitrary value (secondary button and menu hover)" },
        { name: "grayscale-200", hex: "#f0f0f0", cls: "grayscale-200", v: "colors/brand/grayscale/grayscale-200" },
        { name: "grayscale-300", hex: "#dedede", cls: "grayscale-300", v: "colors/brand/grayscale/grayscale-300", use: "Disabled input" },
        { name: "grayscale-400", hex: "#d1d1d1", cls: "grayscale-400", v: "colors/brand/grayscale/grayscale-400", use: "Input hover border" },
        { name: "grayscale-500", hex: "#b8b8b8", cls: "grayscale-500", v: "colors/brand/grayscale/grayscale-500" },
        { name: "grayscale-600", hex: "#9e9e9e", cls: "grayscale-600", v: "colors/brand/grayscale/grayscale-600" },
        { name: "grayscale-700", hex: "#858585", cls: "grayscale-700", v: "colors/brand/grayscale/grayscale-700" },
        { name: "grayscale-800", hex: "#6b6b6b", cls: "grayscale-800", v: "colors/brand/grayscale/grayscale-800" },
        { name: "grayscale-900", hex: "#525252", cls: "grayscale-900", v: "colors/brand/grayscale/grayscale-900" },
        { name: "black", hex: "#000000", cls: "black", v: "colors/brand/grayscale/black" },
      ],
    },
    {
      title: "States & others",
      figma: "14714:56466",
      items: [
        { name: "success", hex: "#00700b", cls: "success", v: "colors/brand/states/success" },
        { name: "success-light", hex: "#b8e5bc", cls: "success-light", v: "colors/brand/states/light-success" },
        { name: "success-extra-light", hex: "#edfaef", cls: "—", v: "colors/brand/states/success-extra-light", note: "Not used in the prototype" },
        { name: "info", hex: "#1d4ed8", cls: "info", v: "colors/brand/states/info" },
        { name: "info-light", hex: "#b8c4e5", cls: "info-light", v: "colors/brand/states/light-info" },
        { name: "info-extra-light", hex: "#edf1fa", cls: "—", v: "colors/brand/states/info-extra-light", note: "Not used in the prototype" },
        { name: "warning", hex: "#c69b00", cls: "warning", v: "colors/brand/states/warning" },
        { name: "warning-light", hex: "#e5dbb8", cls: "warning-light", v: "colors/brand/states/light-warning" },
        { name: "warning-extra-light", hex: "#faf7ed", cls: "—", v: "colors/brand/states/warning-extra-light", note: "Not used in the prototype" },
        { name: "error", hex: "#8e0000", cls: "error", v: "colors/brand/states/error", use: "Errors, required asterisk" },
        { name: "error-light", hex: "#e5b8b8", cls: "error-light", v: "colors/brand/states/light-erorr" },
        { name: "error-extra-light", hex: "#faeded", cls: "—", v: "colors/brand/states/error-extra-light", note: "Not used in the prototype" },
        { name: "sale", hex: "#c41800", cls: "sale", v: "colors/brand/states/sale", use: "Discount price" },
        { name: "star-rating", hex: "#f7c332", cls: "—", v: "colors/brand/states/star-rating", note: "Not used: no ratings in the design" },
        { name: "mandatory-input", hex: "#c41800", cls: "text-error", v: "colors/brand/states/mandatory-input", note: "Prototype draws the * in error #8e0000, not #c41800" },
      ],
    },
    {
      title: "Overlays",
      figma: "14714:56525",
      items: [
        { name: "popup background", hex: "#0c2a4b33", swatch: "rgba(12,42,75,0.2)", cls: "bg-secondary-700/20", v: "colors/elements/backgrounds/popup background", use: "20%" },
        { name: "overlay", hex: "#0c2a4b99", swatch: "rgba(12,42,75,0.6)", cls: "bg-secondary-700/60", v: "colors/elements/backgrounds/overlay", use: "60%: modals, mini cart, tooltip" },
      ],
    },
    {
      title: "Element aliases",
      figma: "14714:56318",
      items: [
        { name: "heading", hex: "#0c2a4b", cls: "heading", v: "colors/elements/headings/black", use: "h1–h4 default" },
        { name: "body", hex: "#4e6284", cls: "body", v: "colors/elements/body/gray", use: "Default text colour" },
        { name: "ink", hex: "#003152", cls: "ink", v: "colors/elements/body/dark", use: "Input text, labels" },
        { name: "outline", hex: "#dde7ee", cls: "outline", v: "colors/elements/backgrounds/gray-outline", use: "Dividers, panel borders" },
        { name: "card", hex: "#3a526d", cls: "card", v: "colors/elements/backgrounds/dark-outline", use: "Product and logo card border" },
        { name: "menu", hex: "#f5f8fa", cls: "menu", v: "—", note: "Prototype token for the mega menu and tinted bands (Figma frames, no variable)" },
      ],
    },
  ],

  // Figma text styles → Tailwind. Figma calls 16px "lg"; Tailwind calls it "base".
  headings: {
    web: [
      { tag: "H1", figma: "web/heading/h1", spec: "Bold 40/48", cls: "text-h1 font-bold" },
      { tag: "H2", figma: "web/heading/h2", spec: "Bold 32/40", cls: "text-h2 font-bold" },
      { tag: "H3", figma: "web/heading/h3", spec: "Medium 24/32", cls: "text-h3 font-medium" },
      { tag: "H4", figma: "web/heading/h4", spec: "Medium 20/28", cls: "text-h4 font-medium" },
      { tag: "H5", figma: "web/heading/h5", spec: "Medium 16/24", cls: "text-h5 font-medium" },
      { tag: "H6", figma: "web/heading/h6", spec: "Medium 14/20", cls: "text-h6 font-medium" },
    ],
    titles: [
      { tag: "XXL", figma: "web/title/xxl", spec: "Medium 40/48, −2%", cls: "text-h1 font-medium tracking-title" },
      { tag: "XL", figma: "web/title/xl", spec: "Medium 32/40, −2%", cls: "text-h2 font-medium tracking-title" },
      { tag: "L", figma: "web/title/l", spec: "Medium 24/32, −2%", cls: "text-h3 font-medium tracking-title" },
      { tag: "M", figma: "web/title/m", spec: "Medium 20/28, −2%", cls: "text-h4 font-medium tracking-title" },
      { tag: "S", figma: "web/title/s", spec: "Medium 16/24, −2%", cls: "text-h5 font-medium tracking-title" },
      { tag: "XS", figma: "web/title/xs", spec: "Medium 14/20, −2%", cls: "text-h6 font-medium tracking-title" },
      { tag: "XXS", figma: "web/title/xxs", spec: "Medium 12/16, −2%", cls: "text-xs font-medium tracking-title" },
    ],
    mobile: [
      { tag: "H1", figma: "mobile/heading/h1", spec: "Medium 28/36, −2%", cls: "text-mobile-h1 font-medium tracking-title" },
      { tag: "H2", figma: "mobile/heading/h2", spec: "Medium 24/32, −2%", cls: "text-h3 font-medium tracking-title" },
      { tag: "H3", figma: "mobile/heading/h3", spec: "Medium 20/28, −2%", cls: "text-h4 font-medium tracking-title" },
      { tag: "H4", figma: "mobile/heading/h4", spec: "Medium 18/28, −2%", cls: "text-lg font-medium tracking-title" },
      { tag: "H5", figma: "mobile/heading/h5", spec: "Medium 16/24, −2%", cls: "text-h5 font-medium tracking-title" },
      { tag: "H6", figma: "mobile/heading/h6", spec: "Medium 14/20, −2%", cls: "text-h6 font-medium tracking-title" },
    ],
  },

  text: [
    { size: "xl", px: "18/28", tw: "text-lg", styles: [["regular", "font-normal"], ["medium", "font-medium"], ["bold", "font-bold"], ["regular.underline", "underline"]], use: "Default body size on web (set on <body>)" },
    { size: "lg", px: "16/24", tw: "text-base", styles: [["regular", "font-normal"], ["medium", "font-medium"], ["bold", "font-bold"], ["regular.underline", "underline"]], use: "Body on phones, labels, inline links" },
    { size: "md", px: "14/20", tw: "text-sm", styles: [["regular", "font-normal"], ["medium", "font-medium"], ["bold", "font-bold"], ["regular.strikethrough", "line-through"]], use: "Count labels, old prices, small print" },
    { size: "sm", px: "12/16", tw: "text-xs", styles: [["regular", "font-normal"], ["medium", "font-medium"], ["bold", "font-bold"]], use: "Status badges, hints" },
  ],

  spacing: [0, 2, 4, 8, 10, 12, 14, 16, 18, 20, 24, 30, 32, 40, 60],

  breakpoints: [
    { name: "Phones & tablets", range: "≤ 768px", note: "Mobile frames (390px). Write the mobile layout unprefixed." },
    { name: "Web", range: "md: ≥ 768px", note: "Web layout starts at 769px in Figma; most sections switch with md:. The footer uses min-[769px]:." },
    { name: "Wide grids", range: "lg: ≥ 1024px · xl: ≥ 1280px", note: "Card grids step 2 → 3 → 4 columns. The header switches to its web bar at xl (its nav needs the width)." },
    { name: "Content width", range: "1536px", note: ".container-page: max 1600px with 32px sides (1536 content, the 1920 frames' 192px margins); 20px sides on phones." },
  ],

  readingWidths: [
    { w: "593px", cls: "max-w-[593px]", use: "Hero copy" },
    { w: "756px", cls: "max-w-[756px]", use: "Intros and text on white" },
    { w: "886px", cls: "max-w-[886px]", use: "Text columns on navy bands" },
    { w: "908px", cls: "max-w-[908px]", use: "Feature bullet lists" },
  ],

  shadows: [
    { name: "shadow-100", cls: "shadow-100", spec: "0 5 10 · #1f2937 10%", use: "Sticky header" },
    { name: "shadow-200", cls: "shadow-200", spec: "0 10 20 · #1f2937 10%", use: "Card hover (.card-hover)" },
    { name: "shadow-300", cls: "shadow-300", spec: "0 15 30 · #1f2937 10%", use: "Toasts" },
    { name: "shadow-400", cls: "shadow-400", spec: "0 20 40 · #1f2937 15%", use: "Drawers, modals" },
    { name: "Product bar", cls: "shadow-bar", spec: "0 −5 10 · #1f2937 10%", use: "Sticky add-to-cart bar" },
    { name: "Dropdown", cls: "shadow-[0_8px_24px_0_rgba(13,48,84,0.12)]", spec: "0 8 24 · #0d3054 12%", use: "Quick Select, Sort By, search panel", note: "From the screens, not the styleguide" },
  ],

  statuses: ["Pending", "Processing", "Completed", "Cancelled"],
};
