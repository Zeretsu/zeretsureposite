// ZERETSU SETTINGS. This is the only file you need to edit day to day.
// Save it, re-upload to Cloudflare Pages, and the whole site updates.
window.ZERETSU = {

  // Shown in the footer, contact page and policies. Required by UK law for online sellers.
  business: {
    name: "Zeretsu",
    email: "zeretsuco@gmail.com",
    companyNo: "",          // leave blank if you're not a limited company
    vat: "",                // leave blank if you're not VAT registered
    replyTime: "We reply within 2 working days."
  },

  // Strip across the top of every page. Leave "" to hide it.
  announcement: "Opening soon. Join the waitlist for the first drop.",

  // Waitlist and contact forms. Make a free form at formspree.io and paste its URL here
  // (looks like https://formspree.io/f/abcdwxyz). Until then, the forms open the visitor's email app instead.
  waitlistEndpoint: "",
  contactEndpoint: "",

  // One entry per scent. PRICES AND "BUY NOW" COME FROM YOUR STRIPE PRODUCTS AUTOMATICALLY (name a Stripe product
  // after the scent, e.g. "Prism Hours", or give it metadata slug = the key below). Leave price and link as "".
  //   price / link: not needed any more
  //   ingredients: full ingredient + allergen list from your safety report (needed before selling)
  //   batch / batchSize: optional, show only where true. e.g. batch: "001", batchSize: "60"
  products: {
    "prism-hours-eau-de-parfum":            { price: "", link: "", ingredients: "", batch: "", batchSize: "" },
    "open-all-night-eau-de-parfum":         { price: "", link: "", ingredients: "", batch: "", batchSize: "" },
    "startup-chime-eau-de-parfum":          { price: "", link: "", ingredients: "", batch: "", batchSize: "" },
    "closed-for-the-night-eau-de-parfum":   { price: "", link: "", ingredients: "", batch: "", batchSize: "" },
    "velvet-monologue-eau-de-parfum":       { price: "", link: "", ingredients: "", batch: "", batchSize: "" },
    "pale-hunger-eau-de-parfum":            { price: "", link: "", ingredients: "", batch: "", batchSize: "" },
    "the-turning-eau-de-parfum":            { price: "", link: "", ingredients: "", batch: "", batchSize: "" },
    "gold-hour-at-delphi-eau-de-parfum":    { price: "", link: "", ingredients: "", batch: "", batchSize: "" },
    "wine-dark-revel-eau-de-parfum":        { price: "", link: "", ingredients: "", batch: "", batchSize: "" }
  },

  // Used on the Shipping, Returns and FAQ pages. Change these to match what you actually do.
  // The delivery price you list here must match the shipping rate you set in your Stripe Payment Links.
  shipping: {
    regions: "the United Kingdom",
    dispatch: "3",                         // working days to make and pack an order
    service: "Royal Mail Tracked 48",
    price: "£3.95",
    time: "2 to 3 working days"
  },
  returns: {
    pays: "You",                           // who pays return postage: "You" or "We"
    faultyDays: "30"                       // days to report a faulty item
  },

  // Text in the Shipping and Returns drop-downs on product pages (full policies are on their own pages).
  shippingSummary: "Delivery areas, times and costs are on our shipping page.",
  returnsSummary: "Unopened bottles can be returned within 14 days of delivery. Opened bottles can’t be returned unless faulty."
};
