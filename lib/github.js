export const repoImageKeywords = {
  fraud: "finance,security,technology",
  customer: "analytics,charts,business",
  fake: "ai,verification,technology",
  deepfake: "ai,neural,technology",
  sales: "dashboard,growth,analytics",
  sql: "database,code,server",
  power: "charts,data,analytics",
  ml: "machine-learning,ai,neural",
  analysis: "data,statistics,report",
  segmentation: "analytics,clustering,data",
  detection: "security,ai,technology",
  prediction: "forecasting,data,analytics",
  nlp: "text,language,ai",
  vision: "computer-vision,ai,image",
};

export function getRepoImage(name) {
  const n = name.toLowerCase();
  const matched = Object.keys(repoImageKeywords).find((k) => n.includes(k));
  const keywords = matched
    ? repoImageKeywords[matched]
    : "technology,data,analytics";
  // Use picsum with a deterministic seed based on repo name for consistent images
  const seed = Array.from(name).reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return `https://picsum.photos/seed/${seed}/600/340`;
}

export function getFallbackImage(name) {
  const initials = name
    .replace(/[-_]/g, " ")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
  return `https://placehold.co/600x340/1F2A3C/4F8EF7?text=${encodeURIComponent(
    initials
  )}`;
}

export function prettifyRepoName(name) {
  return name
    .replace(/[-_]/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function timeAgo(dateStr) {
  const d = new Date(dateStr);
  const now = new Date();
  const months = Math.floor((now - d) / (1000 * 60 * 60 * 24 * 30));
  if (months < 1) return "Recently";
  if (months < 12) return `${months}mo ago`;
  return `${Math.floor(months / 12)}y ago`;
}
