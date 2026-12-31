export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const NAME = "Johnpaul Nwokocha";
export const ROLE = "AI Automation Engineer & Workflow Architect";
export const CONTACT = {
  email: "chukwudubemnwokocha@gmail.com",
  linkedin: "https://www.linkedin.com/in/johnpaul-nwokocha67",
  github: "https://github.com/Denzeljnr",
};
