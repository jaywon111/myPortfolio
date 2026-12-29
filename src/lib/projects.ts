export const projects = [
  {
    slug: "azure-horizon",
    image: "/projects/azure-horizon.svg",
    accent: "#3e7cb1",
    accentInk: "#2c5f8a",
    title: "Azure Horizon",
    year: "2026",
    role: "Design & Development",
    description:
      "A quiet-luxury hotel site for a fictional twelve-suite house above the Pacific in Malibu, built around one idea: the horizon is the architecture.",
    tags: ["Next.js", "TypeScript", "Editorial Design", "Live Weather"],
    link: "https://azure-horizon-two.vercel.app",
    github: "https://github.com/jaywon111/Azure-Horizon",
    problem:
      "Most hotel sites shout. Stock luxury, fake press quotes, stale availability, and a pile of gimmicks between the guest and the room. This one had to feel like the house it sells: calm, exact, and easy to use on a phone.",
    solution:
      "One immersive page split by a horizon line, with a rotating hero, live Malibu clock and weather, suite detail modals with floor plans and reviews, a journal reader, a concierge chat that pins above the mobile keyboard, and a currency selector that actually converts prices. No hidden cursor, no blocking preloader, no invented awards.",
    result:
      "A design showpiece that stays honest: the hotel is fictional, the reserve form says plainly that it sends nothing and takes no payment, and the layout holds with zero clipping at small phone widths.",
  },
  {
    slug: "dead-drop",
    image: "/projects/dead-drop.svg",
    accent: "#2e8b74",
    accentInk: "#1f6b57",
    title: "Dead-Drop",
    year: "2026",
    role: "Fullstack & Smart Contract",
    description:
      "Escrow on Stellar where every invoice gets a fresh payment address, so sellers stop leaking their client list and revenue to anyone watching one reused address.",
    tags: ["Stellar", "Soroban", "Rust", "TypeScript", "CAP-0084"],
    link: "https://dead-drop-delta.vercel.app",
    github: "https://github.com/jaywon111/dead-drop",
    problem:
      "Freelancers, OTC traders, and cross-border sellers who take crypto payments usually give every client the same address. That one address becomes a public record of their clients, volume, and income. Deploying a new escrow contract per deal fixes the leak but burns fees and storage every time.",
    solution:
      "One Soroban escrow vault issues a fresh muxed payment address per invoice using CAP-0084. The seller copies one message with a payment link and a release link. The buyer pays the exact amount, releases after delivery, or refunds before the deadline if nothing arrives. Silence past the deadline pays the seller, so a ghosting buyer cannot take the goods and the money. Digital files can be delivered encrypted, with the refund closing once the buyer confirms the download.",
    result:
      "A working end-to-end demo on Stellar testnet, with contract, CLI, and relayer test suites passing. It is testnet only and amounts and timing stay public, so it gives settlement privacy, not anonymity. That limit is stated plainly in the product.",
  },
  {
    slug: "chit",
    image: "/projects/chit.svg",
    accent: "#8b7fb8",
    accentInk: "#5f5296",
    title: "Chit",
    year: "2026",
    role: "Fullstack Developer",
    description:
      "Medical receipt integrity with zero patient data: a receipt is hashed in the browser and the fingerprint is anchored on QoreChain with post-quantum hybrid signing.",
    tags: ["React", "TypeScript", "QoreChain", "SHA-256", "Post-Quantum"],
    link: "https://chit-pink.vercel.app",
    github: "https://github.com/jaywon111/Chit",
    problem:
      "Duplicate medical imaging wastes money and time, but proving a diagnostic receipt is genuine usually means storing or sharing patient details. Clinics need a way to prove a receipt has not been altered without putting names, diagnoses, or images anywhere near a blockchain.",
    solution:
      "Chit builds a non-identifying receipt from generic fields, computes its SHA-256 fingerprint locally in the browser, and anchors only that fingerprint on-chain in one hybrid-signed transaction, classical plus ML-DSA-87 post-quantum. Anyone can verify a receipt from a QR link with no wallet, and a tamper simulator shows exactly what changes when a field is altered. There is no backend database and no smart contract to trust.",
    result:
      "A live mobile-first tool on the QoreChain Diana testnet with issue, verify, and tamper-detection flows working end to end. Patient data never enters the app, so there is nothing sensitive to leak.",
  },
  {
    slug: "hearthold",
    image: "/projects/hearthold.svg",
    accent: "#c96f4a",
    accentInk: "#9c4f2c",
    title: "Hearthold",
    year: "2026",
    role: "Fullstack & Smart Contract",
    description:
      "Rental and property-sale escrow for Nigeria on NEAR, with a renter-to-renter handover marketplace for the furniture people sell when they move out.",
    tags: ["NEAR", "Rust", "React", "TypeScript", "Escrow"],
    link: "https://hearthold-one.vercel.app",
    github: "https://github.com/jaywon111/hearthold",
    problem:
      "Securing housing in Nigeria runs on trust that often is not there. Renters fear fake landlords and houses that do not match the photos. Landlords fear tenants who squat or refuse to pay. Even selling a fridge to the incoming tenant is an unsecured cash handover waiting to become a scam.",
    solution:
      "Hearthold locks rental money in a NEAR escrow contract and releases it only when the renter confirms move-in. Property sales use dual confirmation, handover of documents and keys on one side, receipt on the other. Outgoing renters list furniture for the incoming renter inside the same system, and disputes freeze the escrow for review instead of letting either side grab the money.",
    result:
      "A working demo on NEAR testnet with the escrow contract deployed, wallet connection, and the full rental, sale, and handover flows clickable end to end. Payments use a test token that simulates stablecoin settlement, so no real money moves yet.",
  },
  {
    slug: "lastkey",
    image: "/projects/lastkey.svg",
    accent: "#c9a45c",
    accentInk: "#85651f",
    title: "LastKey",
    year: "2026",
    role: "Fullstack & Smart Contract",
    description:
      "A crypto inheritance vault with a dead-man switch: check in while you are alive, and if you stop, your beneficiaries claim with a passphrase instead of your seed phrase.",
    tags: ["Solidity", "EVM", "Hardhat", "Shamir Secret Sharing"],
    link: "https://lastkey-dapp.vercel.app",
    github: "https://github.com/jaywon111/portaldot-hackathon-2026-lastkey-jaywon",
    problem:
      "Crypto is lost forever when owners die without sharing their seed phrase, but sharing that phrase while alive hands anyone holding it the power to drain the wallet instantly. A normal will does nothing for self-custodial wallets.",
    solution:
      "LastKey lets an owner create a vault, assign beneficiaries with percentage splits, and share a memorable passphrase instead of the seed. Regular check-ins keep the timer reset. If check-ins stop and the timer expires, beneficiaries claim their share with the passphrase. Passphrases can be split with Shamir Secret Sharing so no single person holds the whole secret, and a cross-chain receiver mirrors claims to a second chain.",
    result:
      "A live demo with the vault contract deployed on the Portaldot testnet and the full create, check-in, and claim flow working. Mainnet deployment is deliberately parked until it can be funded and launched properly, so nothing here holds real assets yet.",
  },
  {
    slug: "pulse402",
    image: "/projects/pulse402.svg",
    accent: "#5da85d",
    accentInk: "#357035",
    title: "Pulse402",
    year: "2026",
    role: "Fullstack Developer",
    description:
      "A metered bandwidth and compute gateway paid over HTTP 402, built for both people buying a session and AI agents paying per request.",
    tags: ["HTTP 402", "Solidity", "React", "Express", "Agent Payments"],
    link: "https://pulse402-ten.vercel.app",
    github: "https://github.com/jaywon111/Pulse402",
    problem:
      "Metered access still runs on accounts, cards, and subscriptions, which fits neither a person who wants one capped session nor an AI agent that needs to pay for a single burst of compute and move on. The web already has a status code for this, 402 Payment Required. Almost nobody uses it.",
    solution:
      "Pulse402 sells metered sessions two ways. Human Mode opens a capped workspace session with a deposit, bills the time used, and refunds the rest, with a kill switch for a full refund. Agent Mode makes a real request, reads the 402 quote, authorizes a bounded payment, and retries for the gated result, showing the actual headers and settlement receipt in an inspector.",
    result:
      "A working gateway with real testnet settlement receipts you can open on the explorer, deposit, charge, and refund all public. Dry-run mode keeps signatures and timing real without moving tokens, so the flow can be tested safely.",
  },
];
