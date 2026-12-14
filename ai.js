window.CivicAI = (() => {
  const RULES = [
    {
      category: "Electrical",
      keywords: ["wire", "cable", "power", "electric", "light", "lamp", "socket", "outage", "spark", "blackout"]
    },
    {
      category: "Plumbing",
      keywords: ["water", "pipe", "leak", "flood", "tap", "toilet", "drain", "sewage", "sink"]
    },
    {
      category: "Sanitation",
      keywords: ["trash", "garbage", "waste", "bin", "smell", "dirty", "clean", "litter", "hygiene"]
    },
    {
      category: "Safety",
      keywords: ["fire", "hazard", "broken glass", "dark", "security", "gate", "fence", "danger", "slip"]
    }
  ];

  function classifyComplaint(title = "", description = "") {
    const text = `${title} ${description}`.toLowerCase();

    let category = "Infrastructure";
    for (const rule of RULES) {
      if (rule.keywords.some((kw) => text.includes(kw))) {
        category = rule.category;
        break;
      }
    }

    let urgency = "Low";
    if (/(exposed|fire|spark|flood|collapse|danger|emergency|shock)/.test(text)) {
      urgency = "Critical";
    } else if (/(broken|leak|outage|blocked|overflow|no water|no power)/.test(text)) {
      urgency = "High";
    } else if (/(damaged|cracked|slow|dirty|smell|flicker)/.test(text)) {
      urgency = "Medium";
    }

    return { category, urgency };
  }

  return { classifyComplaint };
})();
