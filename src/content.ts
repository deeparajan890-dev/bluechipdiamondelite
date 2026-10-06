import logoAsset from "@/assets/bluechip-logo-trimmed.jpg.asset.json";
import portraitAsset from "@/assets/deepa-portrait.png.asset.json";
import launchImage from "@/assets/stage-launch.jpg";
import earnImage from "@/assets/stage-earn.jpg";
import scaleImage from "@/assets/stage-scale.jpg";
import impactImage from "@/assets/stage-impact.jpg";

export const stageImages = {
  LAUNCH: { src: launchImage, alt: "Mapping a career roadmap with a notebook and compass" },
  EARN: { src: earnImage, alt: "Professionals applying their skills to a new project" },
  SCALE: { src: scaleImage, alt: "Professionals building relationships through conversation" },
  IMPACT: { src: impactImage, alt: "An experienced leader mentoring the next generation" },
};

export const brand = {
  logoUrl: logoAsset.url,
  logoAlt: "BlueChipCareer",
  portraitUrl: portraitAsset.url,
  portraitAlt: "Deepa Rajan seated at her desk",
};

export const settings = {
  videoUrl: "",
  formWebhookUrl: "",
  pixelId: "",
  whatsappUrl: "",
  showcaseDate: "",
  showcaseTime: "",
  zoomUrl: "",
  showcaseWhatsappGroupUrl: "",
  seatCount: "",
  voucherNote: "A complimentary invitation to the next Diamond Elite Showcase, subject to qualification.",
  privacyUrl: "",
  termsUrl: "",
  refundUrl: "",
  contactEmail: "",
};

export const engines = [
  ["Career stagnation", "Career direction", "Career Growth Engine"],
  ["Skill obsolescence", "New-era skills", "Skill Leverage Engine"],
  ["AI fear", "AI leverage", "AI Leverage Engine"],
  ["Single-income dependency", "Opportunity creation", "Income Opportunity Engine"],
  ["Invisible expert", "Authority and visibility", "Authority Engine"],
  ["Confidence gap", "Structured execution", "Leadership Engine"],
  ["Network gap", "Strategic relationships", "Opportunity Network Engine"],
  ["Information overload", "Implementation", "Implementation Engine"],
  ["Money gap", "Wealth thinking", "Wealth Engine"],
  ["Life imbalance", "Life design", "Life OS"],
] as const;

export const stages = [
  { name: "LAUNCH", label: "Getting clarity", description: "Get clarity and build the freedom roadmap.", finish: "Your 1-year and 3-year direction is defined, with the next career or income path chosen.", engines: "Career Growth · Checkup · Council" },
  { name: "EARN", label: "Creating income opportunities", description: "Create income opportunities from existing and new-era skills.", finish: "At least one clear monetisable pathway or opportunity pipeline is active.", engines: "Skill Leverage · AI Leverage · Income Opportunity" },
  { name: "SCALE", label: "Growing visibility and network", description: "Expand visibility, network and opportunity flow.", finish: "Consistent visibility, stronger relationships and higher-quality opportunities.", engines: "Authority · Opportunity Network · Leadership" },
  { name: "IMPACT", label: "Building wealth and contribution", description: "Build long-term wealth, freedom and contribution.", finish: "Growth supported by wealth habits, life design and leadership impact.", engines: "Wealth · Life OS · Marketplace" },
] as const;

export const outcomes = [
  ["Direction + Career Growth", "1 and 3-year vision, Career Growth Engine, Checkup, Council."],
  ["AI + Skill Leverage", "Job Automation Mastery, Gen AI Bootcamps, AI Codexes, Speed Learning."],
  ["Income + Authority", "Income Opportunity Engine, Authority Engine, thought leadership, marketplace."],
  ["Execution + Accountability", "Control Center, points, challenges, habits, clusters, checkups."],
  ["Network + Opportunity", "Community, Captains and Commanders, Coffee Clubs, industry leaders, Connect."],
  ["Wealth + Life + Recognition", "Wealth Engine, Life OS, certification, awards, service and contribution."],
] as const;

export const results = [
  { name: "Harshvardhan Patel", result: "225% hike in 32 days", quote: "" },
  { name: "Abhinay Shanmukh", result: "103% hike in 45 days", quote: "Oracle to JP Morgan" },
  { name: "Jignesh Lukka", result: "56% hike and a Director promotion", quote: "" },
  { name: "Manogna Prizzy", result: "3 interviews in 2 weeks", quote: "" },
] as const;

export const faqs = [
  ["What is the Diamond voucher?", settings.voucherNote],
  ["What happens in the Showcase?", "A 75-minute live session. You map your goal, locate your stage, see the ten problems and engines, and experience the full environment. Then you decide."],
  ["Do I have to buy anything?", "No. Join live and decide after you see the full picture."],
  ["Who qualifies?", "Experienced professionals who are ready to implement consistently and build their next career and income chapter with a system and a tribe."],
  ["Can I join while working full time?", "Yes. Diamond is designed for working professionals and focuses on consistent implementation alongside your current role."],
  ["What is CareerOS?", "CareerOS is the operating system that helps organise your goals, actions, checkups and progress in one place."],
  ["Is Diamond a placement or recruitment service?", "No. It is coaching, tools and community."],
  ["Are results guaranteed?", "No. Outcomes depend on your effort, profile, experience and market conditions."],
] as const;