// News ticker data. Reads headlines from Strapi (content type "news-item") when STRAPI_URL is set,
// and falls back to the sample headlines below when it is not set or Strapi cannot be reached.

// Sample headlines only. They are placeholders: the bank in them is fictional and none of them reports a real event.
export const SAMPLE_NEWS = [
  {
    id: "s1",
    source: "Sample",
    publishedOn: "2026-12-24",
    title: "Example Bank discloses breach of customer records, investigation under way",
    url: "",
  },
  {
    id: "s2",
    source: "Sample",
    publishedOn: "2026-12-23",
    title: "Researchers warn that encrypted bank traffic can be stored now and decrypted later",
    url: "",
  },
  {
    id: "s3",
    source: "Sample",
    publishedOn: "2026-12-22",
    title: "Payment processor patches weak RSA-1024 keys found in a legacy login service",
    url: "",
  },
  {
    id: "s4",
    source: "Sample",
    publishedOn: "2026-12-21",
    title: "Example Credit Union pauses online banking after suspected ransomware attack",
    url: "",
  },
  {
    id: "s5",
    source: "Sample",
    publishedOn: "2026-12-20",
    title: "Authorities urge financial firms to start a cryptography inventory",
    url: "",
  },
  {
    id: "s6",
    source: "Sample",
    publishedOn: "2026-12-19",
    title: "What banks need to change first to meet the NIST post-quantum standards",
    url: "",
  },
];

// Strapi v5 returns flat items; v4 nests them under "attributes". Accept both.
function normalise(item) {
  const a = item.attributes || item;
  if (!a || !a.title) return null;
  return {
    id: String(item.documentId || item.id),
    title: String(a.title),
    source: a.source ? String(a.source) : "",
    publishedOn: a.publishedOn ? String(a.publishedOn) : "",
    url: typeof a.url === "string" && /^https?:\/\//i.test(a.url) ? a.url : "",
  };
}

export async function getNews() {
  const base = process.env.STRAPI_URL;
  if (!base) return SAMPLE_NEWS;
  try {
    const qs = "sort=publishedOn:desc&filters[visible][$eq]=true&pagination[pageSize]=12";
    const res = await fetch(`${base.replace(/\/$/, "")}/api/news-items?${qs}`, {
      headers: process.env.STRAPI_API_TOKEN ? { Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}` } : {},
      next: { revalidate: 300, tags: ["news"] },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) throw new Error(`Strapi responded ${res.status}`);
    const json = await res.json();
    const items = (json.data || []).map(normalise).filter(Boolean);
    return items.length ? items : SAMPLE_NEWS;
  } catch (err) {
    console.error("News ticker: using sample headlines.", err.message);
    return SAMPLE_NEWS;
  }
}
