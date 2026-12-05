/**
 * Knowledge base for the Parakh chatbot. Every fact here comes from the landing page, CLAUDE.md or the pricing
 * engine, so the bot never invents features, prices or contact details. Edit this file, then run `npm run kb:ingest`
 * to push the changes to Pinecone.
 */
export type KbEntry = { id: string; category: string; title: string; text: string };

export const KNOWLEDGE: KbEntry[] = [
  /* ---------- What Parakh is ---------- */
  {
    id: "what-is-parakh",
    category: "about",
    title: "What is Parakh?",
    text: "Parakh turns WhatsApp jewellery enquiries into trusted quotes. A jeweller pastes the customer's message and Parakh produces a full price breakup, the jeweller's gold rate next to the IBJA benchmark, and written rate-lock terms, all shared as one mobile-friendly link. Tagline: Fair prices. Happy customers. A quote takes under 2 minutes.",
  },
  {
    id: "who-is-it-for",
    category: "about",
    title: "Who is Parakh for?",
    text: "Parakh is built for small jewellery shops, especially in Mumbai, that quote custom orders on WhatsApp every day. Jewellers and their staff use it to create quotes. Their customers open the quote link on any phone. Custom orders are where trust is won or lost, so Parakh gives the price proper paperwork.",
  },
  {
    id: "why-customers-come",
    category: "about",
    title: "Why would someone use Parakh? Common enquiries",
    text: "Jewellers come to Parakh to quote faster with no manual calculation, to build customer trust with a clear line-by-line breakup, and to reduce risk with written rate-lock terms. Customers receiving a quote want to know what they are paying for, whether the gold rate is fair compared with IBJA, how long the price is held, and how much advance to pay.",
  },

  /* ---------- How it works ---------- */
  {
    id: "how-it-works",
    category: "how-it-works",
    title: "How does Parakh work? The four steps",
    text: "Four steps, about 90 seconds in total. 1) Paste the enquiry (20 sec): drop in the customer's WhatsApp message and photo; Parakh picks out weight, purity and type of piece for you to check. 2) Pick the design (30 sec): choose from your catalogue, then confirm weight range, making charges, wastage and stones. 3) Review the price (30 sec): every line is priced from today's rate - gold, making, stones and GST - with your rate beside IBJA. 4) Send the link (10 sec): copy the link or open WhatsApp with a ready-written message; the customer opens it on any phone.",
  },
  {
    id: "reads-enquiries",
    category: "how-it-works",
    title: "Can Parakh read real WhatsApp messages? Hinglish, Hindi, Marathi",
    text: "Yes. Parakh understands messages like '22 kt anguthi 5 gram' or 'jhumka 8 gm' in English or Hinglish, and also reads Hindi and Marathi. It extracts the type of piece (ring, necklace, earrings, bangle, chain, pendant), the purity and the weight. It never guesses: anything unclear is left blank and flagged, and the jeweller confirms every field before the quote is made. 916 is understood as 22K, 750 as 18K and 999 as 24K.",
  },
  {
    id: "designs-supported",
    category: "how-it-works",
    title: "Which pieces can I quote?",
    text: "Ring, necklace, earring and bracelet designs are in the catalogue, plus custom pieces. You can choose a design from your catalogue or describe a custom one. Catalogue images are original illustrations or the jeweller's own photos.",
  },
  {
    id: "weight-range",
    category: "how-it-works",
    title: "Can I quote a weight range instead of one weight?",
    text: "Yes. A quote can be for a single weight or a weight range, because custom pieces often vary a little. The price is worked out at the minimum and the maximum weight. If the minimum and maximum are the same, the customer sees one estimate.",
  },
  {
    id: "whatsapp-sharing",
    category: "how-it-works",
    title: "How do I send the quote on WhatsApp?",
    text: "Copy the quote link, or let Parakh open WhatsApp with a ready-written message. The message is drafted in the customer's own language and style; all numbers (rate, weight, total, lock terms) are filled in by Parakh from the saved quote. You read and edit it, then send it from your own WhatsApp. The customer opens the link on any phone and can also download a PDF.",
  },

  /* ---------- Pricing of a quote ---------- */
  {
    id: "price-breakup",
    category: "pricing",
    title: "What is in the price breakup?",
    text: "Gold, making charges, wastage, stones and GST each appear on a separate line, for a single weight or a weight range. Gold = rate per 10 g divided by 10, times the weight. Making = gold times the making percentage. Wastage = gold times the wastage percentage. Subtotal = gold + making + wastage + stones. GST = subtotal times GST percentage (3% is typical for jewellery). Total = subtotal + GST. Each line is rounded to the rupee and the total is the sum of the rounded lines.",
  },
  {
    id: "worked-example",
    category: "pricing",
    title: "Example calculation of a quote",
    text: "Example: gold rate Rs 1,34,300 per 10 g, 5 g piece, making 9%, wastage 0%, stones Rs 4,000, GST 3%. Gold = Rs 67,150. Making = Rs 6,044. Stones = Rs 4,000. GST = Rs 2,316. Total = Rs 79,510.",
  },
  {
    id: "ai-never-calculates",
    category: "pricing",
    title: "Does AI calculate the price?",
    text: "No. The AI only reads the enquiry and helps word the message. Every number on a quote comes from Parakh's fixed pricing calculation, and the server recomputes the breakdown itself instead of trusting numbers from the browser. The jeweller confirms every field before a quote goes out.",
  },
  {
    id: "purity-rates",
    category: "pricing",
    title: "How are 24K, 22K and 18K rates worked out?",
    text: "The jeweller enters the 22K rate per 10 g. By default 24K = 22K rate x 24/22 and 18K = 22K rate x 18/22. These can be overridden in Rate Settings if the shop uses different rates.",
  },
  {
    id: "making-wastage",
    category: "pricing",
    title: "What are making charges and wastage?",
    text: "Making charges are the jeweller's craftsmanship charge, shown as a percentage of the gold value. Wastage is the allowance for gold lost while crafting, also shown as a percentage of the gold value (it can be 0%). Parakh shows both as separate lines so the customer can see exactly what they are paying for.",
  },
  {
    id: "gst",
    category: "pricing",
    title: "Is GST included?",
    text: "Yes. GST is its own line on the quote, calculated on the subtotal (gold + making + wastage + stones). The percentage is set by the jeweller; 3% is the usual figure for jewellery. The 'Total Estimate' includes GST.",
  },
  {
    id: "advance",
    category: "pricing",
    title: "How much advance does the customer pay?",
    text: "The jeweller sets the advance percentage. The advance is that percentage of the total at the maximum weight. For example a quote can read: 'Rate locked for 7 days on 25% advance'. The advance and lock period are written on the quote.",
  },

  /* ---------- Trust ---------- */
  {
    id: "ibja",
    category: "trust",
    title: "What is IBJA and why does the quote compare with it?",
    text: "IBJA is the India Bullion and Jewellers Association, whose published gold rate is widely used as the market benchmark. Each Parakh quote shows the jeweller's gold rate beside the IBJA rate with the difference in rupees, shown neutrally (for example +Rs 100), so nothing is hidden and the customer can check the rate is fair.",
  },
  {
    id: "rate-source",
    category: "trust",
    title: "Where does the gold rate come from?",
    text: "The jeweller enters today's rate and the IBJA benchmark themselves. Parakh shows both on the quote and warns if they are far apart. Suggested rates from live market data are planned for Parakh Pro and are not available yet.",
  },
  {
    id: "rate-lock",
    category: "trust",
    title: "What is a rate lock?",
    text: "Rate-lock terms are written on every quote: how many days the rate is held, the advance needed to lock it, and the exact date the lock ends. Gold prices move daily, so this protects the customer from a rise and the jeweller from disputes.",
  },
  {
    id: "price-cannot-change",
    category: "trust",
    title: "Can the price change after a quote is sent?",
    text: "No. The gold rate, the IBJA rate and every line are saved with the quote when the link is created. After sending, only the status (Sent, Viewed) can change. To change anything, create a new quote.",
  },
  {
    id: "safety-checks",
    category: "trust",
    title: "What rate safety checks does Parakh run?",
    text: "Before a quote can be saved Parakh checks: a rate under Rs 30,000 per 10 g is flagged as probably a per-gram rate ('Enter the rate per 10 g'); a rate more than 10% away from IBJA is flagged ('Check it before quoting'); a rate older than 3 days shows a warning.",
  },
  {
    id: "know-when-opened",
    category: "trust",
    title: "Can I tell when my customer has opened the quote?",
    text: "Yes. Each quote moves from Sent to Viewed when the customer opens the link, so the jeweller knows when to follow up.",
  },

  /* ---------- Customer view / privacy ---------- */
  {
    id: "customer-sees",
    category: "customer",
    title: "What does my customer see?",
    text: "The customer sees their design, the weight, every price line, the jeweller's rate beside IBJA, and the rate-lock terms. They open it on any phone from WhatsApp, with nothing to install, and can download it as a PDF.",
  },
  {
    id: "no-install",
    category: "customer",
    title: "Does the customer need to install an app?",
    text: "No. The quote opens in any phone browser straight from WhatsApp. The customer can download it as a PDF.",
  },
  {
    id: "privacy",
    category: "customer",
    title: "Is customer data private?",
    text: "Each quote link has a random, hard-to-guess 8-character code. The customer's name and phone number are never put in the link and the phone number is never shown on the quote page. They are stored only in the quote record.",
  },

  /* ---------- Plans and getting started ---------- */
  {
    id: "cost",
    category: "plans",
    title: "What does Parakh cost?",
    text: "Parakh is free (Rs 0) during early access, with no card needed. It includes unlimited quotes and quote links, full price breakup with IBJA comparison, written rate-lock terms with expiry date, WhatsApp sharing and PDF download, and ring, necklace, earring and bracelet designs plus custom pieces. If paid plans are introduced, you will be told the price before anything is charged.",
  },
  {
    id: "pro-plan",
    category: "plans",
    title: "What is Parakh Pro?",
    text: "Parakh Pro is coming soon and has no price yet; pricing will be shared before anything is charged. Planned: suggested gold rate from live market data, collecting advances by UPI from the quote page, separate logins for staff, and customer history with rate-lock reminders. Early-access shops will hear about Pro first. These Pro features are not available yet.",
  },
  {
    id: "get-started",
    category: "plans",
    title: "How do I get started?",
    text: "Click 'Get Started Free' on the website (it takes you to the dashboard), enter today's gold rate and IBJA rate in Rate Settings, then create your first quote by pasting a WhatsApp enquiry. No card is needed.",
  },
  {
    id: "not-available-yet",
    category: "plans",
    title: "What is not available yet?",
    text: "Not available yet: live gold rate suggestions, UPI advance collection, separate staff logins, customer history and rate-lock reminders (these are planned for Parakh Pro). Parakh does not currently process payments inside the quote page.",
  },
];
