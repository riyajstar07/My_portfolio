// The three projects: the short text on the cards and the full story on each project's own page.
export const projects = [
  {
    id: "wasteroute",
    name: "WasteRoute",
    shots: [
      { src: "/images/wasteroute-driver.webp", w: 508, h: 1100, alt: "WasteRoute driver screen: nearby points on a map with Reserve buttons" },
      { src: "/images/wasteroute-citizen.webp", w: 508, h: 1100, alt: "WasteRoute citizen screen in Hindi: take a photo and pick the type of waste" },
    ],
    peek: `DumpPoint p = points.lockById(pointId)…

double free = p.getCapacityTons()
  - p.getCurrentLoadTons()
  - pointService.reserved(p);

if (free < van.getCapacityTons()) {
  throw new ApiException(
    CONFLICT, "NO_SPACE", …);
}

Reservation r = new Reservation();
r.setPoint(p);
r.setVehicle(van);
r.setExpiresAt(now()
  .plusMinutes(props.holdMinutes()));`,
    lead: "Waste vans check how full a dumping point is before they drive to it.",
    card: "Drivers see live fill levels on a map, hold space for 30 minutes and check in with a QR code. Citizens report dumped waste with a photo. I built all of it alone, in Hindi and English.",
    stack: ["Spring Boot", "Java 21", "MySQL", "React", "Claude API"],
    live: "https://waste-route.vercel.app",
    code: "https://github.com/riyajstar07/WasteRoute",
    note: "The API sleeps when idle, so the first load can take a minute or two.",
    facts: [["My part", "Everything, solo"], ["Built", "December 2026"], ["Status", "Live, with demo data"]],
    cover: { src: "/images/wasteroute-admin.webp", w: 968, h: 606, alt: "WasteRoute admin dashboard with a map of points and the busiest points this week" },
    problem: [
      "A van that reaches a full dumping point has wasted the trip, and the load often ends up on the roadside.",
      "WasteRoute shows the driver which points have room before they leave, and lets them hold a space so nobody else takes it on the way.",
    ],
    features: [
      ["Drivers", "See nearby points on a map with their fill level, reserve space, and check in by scanning the QR code on the point's board."],
      ["Clearing trucks", "Get an alert when a point in their zone turns red at 80%, and again when it is full."],
      ["Citizens", "Send a photo of dumped waste. Claude reads the photo and fills in the complaint."],
      ["Societies and hotels", "Call a van to the gate, confirm the weights with a 4-digit code, and keep a monthly record with a QR receipt."],
      ["Admins", "See every point on one dashboard, with a 14-day chart, CSV export and a Hindi summary."],
      ["Sahayak", "A Hindi voice helper for drivers who find typing hard."],
    ],
    screens: [
      { src: "/images/wasteroute-driver.webp", w: 508, h: 1100, alt: "Driver screen: nearby points on a map with Reserve buttons", text: "Driver: find a point" },
      { src: "/images/wasteroute-citizen.webp", w: 508, h: 1100, alt: "Citizen screen in Hindi: take a photo and pick the type of waste", text: "Citizen: report waste, in Hindi" },
      { src: "/images/wasteroute-rewards.webp", w: 968, h: 606, alt: "Rewards page with points and shop coupons", text: "Driver: points and coupons" },
    ],
    decisions: [
      ["A row lock on each reservation", "Two drivers can ask for the last space at the same moment. Locking the point's row makes the second request wait, so it reads the space that is really left."],
      ["Holds that end by themselves", "A reservation lasts 30 minutes. A job runs every 30 seconds and frees the ones that ran out, so a no-show can't block a point."],
      ["AI that is optional", "The voice helper uses Claude to understand a request. Without an API key it falls back to keyword rules, so the app still works."],
    ],
    rules: [
      ["hold", "30 min", "a reserved space is kept"],
      ["expire", "every 30 s", "old holds are freed"],
      ["check-in", "within 200 m", "GPS and the QR code must match"],
      ["predict", "every 5 min", "when each point will be full"],
      ["escalate", "after 4 h", "red points reach the admin"],
    ],
    built: [
      ["Frontend", "React 19, Vite, Tailwind CSS, Leaflet, Recharts"],
      ["Backend", "Java 21, Spring Boot 4, Spring Security with JWT and 4 roles, Spring Data JPA"],
      ["Data", "MySQL"],
      ["AI", "Claude API for voice requests, photos and summaries"],
      ["Hosting", "Vercel, Render, Docker"],
    ],
  },
  {
    id: "aura",
    name: "AURA",
    shots: [{ src: "/images/aura-home.webp", w: 1100, h: 688, alt: "AURA home page: AI-Powered Financial Intelligence for India" }],
    peek: `const [intent, ragContext, marketData] =
  await Promise.all([
    this.analyzeIntent(message),
    ragService.getContextForQuery(message),
    marketDataService.getMarketOverview(),
  ]);

sharedContext.intent = intent;
sharedContext.ragContext = ragContext;
sharedContext.marketData = marketData;`,
    lead: "A personal-finance assistant where five AI agents work on the same question.",
    card: "Ask about your money and an orchestrator picks the right agents, lets them read each other's work and writes one answer. Built in a team of four, and a Google Cloud Agentic AI Day 2025 finalist.",
    stack: ["Node.js", "Azure OpenAI", "LangChain", "MongoDB", "MCP"],
    live: "https://aura-finance-ai-in.azurewebsites.net",
    demo: "https://www.youtube.com/watch?v=3q4uTliRNr8",
    code: "https://github.com/Aryanjstar/AURA---THE-FINANCE-AI",
    facts: [["My part", "Co-designed the system, team of four"], ["Result", "Finalist, Google Cloud Agentic AI Day 2025"], ["Status", "Live, with demo profiles"]],
    cover: { src: "/images/aura-home.webp", w: 1100, h: 688, alt: "AURA home page: AI-Powered Financial Intelligence for India" },
    problem: [
      "Your bank balance, funds, stocks, EPF and credit report sit in different places, so a simple question like “can I afford this?” needs all of them at once.",
      "AURA reads them together and answers in one chat, with separate agents for risk, numbers, strategy, action and explanation.",
    ],
    features: [
      ["One chat", "Ask in plain words and watch the progress while the agents work."],
      ["Five agents", "Risk, quant, strategy, action and communication each have one job."],
      ["Financial data tools", "An MCP server gives net worth, bank transactions, credit report, mutual funds, stocks and EPF, from demo profiles."],
      ["Knowledge search", "RAG finds the finance notes that fit the question and adds them to the prompt."],
      ["Dashboard", "Net worth, investments, credit score and recent transactions on one page."],
      ["Tracing", "LangSmith records the runs, so we could see what each agent was given and what it said."],
    ],
    decisions: [
      ["Not every question needs five agents", "The orchestrator first judges how complex the question is. A simple one gets two agents, a complex one gets all five."],
      ["Agents share one context", "Each agent writes its output to a shared context, and the next one reads it. The final answer builds on the earlier work instead of repeating it."],
      ["Prepare in parallel", "Intent, knowledge search and market data are fetched at the same time, before any agent starts."],
    ],
    built: [
      ["Backend", "Node.js, Express, Socket.IO"],
      ["AI", "Azure OpenAI (GPT-4.1), LangChain, LangSmith, RAG, MCP"],
      ["Data", "MongoDB"],
      ["Sign-in", "Firebase Authentication"],
      ["Hosting", "Azure App Service"],
    ],
  },
  {
    id: "trustlance",
    name: "TrustLance",
    shots: [{ src: "/images/trustlance-market.webp", w: 1100, h: 688, alt: "TrustLance marketplace listing escrow agreements and their locked value" }],
    peek: `oracle.on("ValidationRequested",
  async (requestId, jobId, …) => {
    const result =
      await analyzeCodeWithGroq(proofHash);

    const tx = await oracle.resolveValidation(
      requestId,
      result.isValid,
      result.rating,
    );
    await tx.wait();
  });`,
    lead: "A freelance marketplace that holds each milestone’s payment in escrow.",
    card: "The client's money is locked in a contract and released milestone by milestone. An AI validator reviews the work and a DAO votes on disputes. Built in a team of three, top 10 at SGU Hackathon 2.0.",
    stack: ["Next.js", "TypeScript", "Wagmi", "Ethers.js", "Groq"],
    live: "https://trustlance-nine.vercel.app",
    code: "https://github.com/riyajstar07/TrustLance",
    facts: [["My part", "The AI validator, team of three"], ["Result", "Top 10 of 200+ teams, SGU Hackathon 2.0"], ["Status", "Prototype on the Sepolia test network"]],
    cover: { src: "/images/trustlance-market.webp", w: 1100, h: 688, alt: "TrustLance marketplace listing escrow agreements and their locked value" },
    problem: [
      "Freelancers worry about not being paid, and clients worry about paying for work that never arrives.",
      "TrustLance puts the money in an escrow contract first. Both sides can see it, and it is tied to milestones instead of promises.",
    ],
    features: [
      ["Marketplace", "Browse the open escrow agreements, with their status and locked value."],
      ["Escrow page", "Each job has its own page, where the freelancer submits a milestone."],
      ["AI validator", "A bot listens for submitted milestones, asks a Groq model to review them and writes the result on chain."],
      ["Disputes", "Either side can raise one, and DAO members vote on it."],
      ["Staking and reputation", "Members stake tokens to join the group that votes on disputes, and freelancers have a reputation page."],
    ],
    decisions: [
      ["A fixed JSON answer", "The model must reply in JSON with a rating and a reason. A contract call needs exact values, not a paragraph."],
      ["A separate wallet for the bot", "The validator runs from its own wallet, and the script checks that this wallet holds the bot role on the oracle contract."],
      ["What is still a prototype", "In this hackathon version the model's rating is recorded, but it does not reject work yet."],
    ],
    built: [
      ["Frontend", "Next.js 16, TypeScript"],
      ["Web3", "Wagmi, viem, Ethers.js, Sepolia test network"],
      ["AI", "Groq, Llama 3.3 70B"],
      ["Hosting", "Vercel"],
    ],
  },
];
