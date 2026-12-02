// Cloudflare Worker: authenticated GitHub-backed guide content API.
// Deployment is intentionally deferred until the Cloudflare go-live step.
const GH_API = "https://api.github.com";
function headersFor(request, env) {
  const headers = { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "vary": "Origin" };
  const origin = request.headers.get("Origin");
  const allowedOrigins = (env.CMS_ALLOWED_ORIGIN || "").split(",").map(value => value.trim()).filter(Boolean);
  if (origin && allowedOrigins.includes(origin)) {
    headers["access-control-allow-origin"] = origin;
    headers["access-control-allow-methods"] = "GET, PUT, OPTIONS";
    headers["access-control-allow-headers"] = "Content-Type, If-Match, Cf-Access-Jwt-Assertion";
  }
  return headers;
}

function json(data, status = 200, request, env) {
  return new Response(JSON.stringify(data), { status, headers: headersFor(request, env) });
}

function b64urlToBytes(value) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized + "=".repeat((4 - normalized.length % 4) % 4);
  return Uint8Array.from(atob(padded), c => c.charCodeAt(0));
}

async function verifyAccess(request, env) {
  const token = request.headers.get("Cf-Access-Jwt-Assertion");
  if (!token || !env.ACCESS_TEAM_DOMAIN || !env.ACCESS_AUD) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  let header, claims;
  try {
    header = JSON.parse(new TextDecoder().decode(b64urlToBytes(parts[0])));
    claims = JSON.parse(new TextDecoder().decode(b64urlToBytes(parts[1])));
  } catch { return false; }
  if (header.alg !== "RS256" || !(Array.isArray(claims.aud) ? claims.aud.includes(env.ACCESS_AUD) : claims.aud === env.ACCESS_AUD)) return false;
  const now = Math.floor(Date.now() / 1000);
  if (typeof claims.exp !== "number" || claims.exp <= now) return false;
  if (claims.nbf !== undefined && (typeof claims.nbf !== "number" || claims.nbf > now)) return false;
  const issuer = `https://${env.ACCESS_TEAM_DOMAIN}`;
  if (claims.iss !== issuer) return false;

  let jwks;
  try {
    const response = await fetch(`${issuer}/cdn-cgi/access/certs`);
    if (!response.ok) return false;
    jwks = await response.json();
  } catch { return false; }
  const jwk = jwks.keys?.find(key => key.kid === header.kid && key.alg === "RS256");
  if (!jwk) return false;
  try {
    const publicKey = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
    const data = new TextEncoder().encode(`${parts[0]}.${parts[1]}`);
    return await crypto.subtle.verify("RSASSA-PKCS1-v1_5", publicKey, b64urlToBytes(parts[2]), data);
  } catch { return false; }
}

function validId(id) { return /^[a-z0-9-]{3,80}$/.test(id || ""); }
function contentPath(id) { return `content/guides/${id}.json`; }

export function publishedSlugChangeError(current, next) {
  if (!current || current.slug === next.slug) return false;
  return current.status === "published" || current.status === "archived" || Boolean(current.publishedAt);
}
export function validGuide(g) {
  const str = (v, min, max) => typeof v === "string" && v.length >= min && v.length <= max;
  const dateTime = v => typeof v === "string" && v.length <= 40 && !Number.isNaN(Date.parse(v));
  const localPath = v => typeof v === "string" && v.startsWith("/") && !v.startsWith("//") && !v.includes("\\") && v.length <= 300;
  const uri = v => {
    if (typeof v !== "string") return false;
    try { const parsed = new URL(v); return ["http:", "https:"].includes(parsed.protocol); }
    catch { return false; }
  };
  const allowed = new Set(["id", "slug", "status", "title", "h1", "description", "excerpt", "category", "parent", "body", "author", "canonicalUrl", "ogImage", "related", "publishedAt", "createdAt", "updatedAt"]);
  if (!g || typeof g !== "object" || Array.isArray(g) || Object.keys(g).some(key => !allowed.has(key))) return false;
  return validId(g.id) &&
    ["draft", "published", "archived"].includes(g.status) &&
    typeof g.slug === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(g.slug) &&
    str(g.title, 10, 70) && str(g.h1, 5, 100) && str(g.description, 50, 160) &&
    str(g.body, 1, 200000) &&
    (!("excerpt" in g) || str(g.excerpt, 0, 300)) &&
    (!("category" in g) || str(g.category, 0, 80)) &&
    (!("parent" in g) || localPath(g.parent)) &&
    (!("author" in g) || str(g.author, 0, 100)) &&
    (!("canonicalUrl" in g) || uri(g.canonicalUrl)) &&
    (!("ogImage" in g) || uri(g.ogImage)) &&
    (!("publishedAt" in g) || dateTime(g.publishedAt)) &&
    (!("related" in g) || (Array.isArray(g.related) && g.related.length <= 30 && g.related.every(localPath))) &&
    dateTime(g.createdAt) && dateTime(g.updatedAt);
}
function bytesToBase64(bytes) {
  let binary = "";
  for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(binary);
}

async function githubRequest(env, path, init = {}) {
  const response = await fetch(`${GH_API}/repos/${env.GITHUB_OWNER}/${env.GITHUB_REPO}/contents/${path}`, {
    ...init,
    headers: {
      accept: "application/vnd.github+json",
      authorization: `Bearer ${env.GITHUB_TOKEN}`,
      "x-github-api-version": "2022-11-28",
      "content-type": "application/json",
      ...(init.headers || {})
    }
  });
  return response;
}

async function readGuide(env, id) {
  const response = await githubRequest(env, contentPath(id), { headers: { "cache-control": "no-cache" } });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`GitHub read failed: ${response.status}`);
  const file = await response.json();
  const raw = atob(file.content.replace(/\n/g, ""));
  const bytes = Uint8Array.from(raw, c => c.charCodeAt(0));
  return { guide: JSON.parse(new TextDecoder().decode(bytes)), sha: file.sha };
}

async function writeGuide(env, guide, sha, request) {
  const encoded = bytesToBase64(new TextEncoder().encode(JSON.stringify(guide, null, 2) + "\n"));
  const response = await githubRequest(env, contentPath(guide.id), {
    method: "PUT",
    body: JSON.stringify({
      message: `cms: ${guide.status === "published" ? "publish" : "save"} guide ${guide.slug}`,
      content: encoded,
      branch: env.GITHUB_BRANCH || "main",
      ...(sha ? { sha } : {})
    })
  });
  if (response.status === 409 || response.status === 422) return json({ error: "Content changed in GitHub. Refresh before saving." }, 409, request, env);
  if (!response.ok) throw new Error(`GitHub write failed: ${response.status}`);
  const result = await response.json();
  return json({ ok: true, commit: result.commit?.sha, sha: result.content?.sha, guide }, 200, request, env);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: headersFor(request, env) });
    const origin = request.headers.get("Origin");
    if (origin && !(env.CMS_ALLOWED_ORIGIN || "").split(",").map(value => value.trim()).includes(origin)) return json({ error: "Origin not allowed" }, 403, request, env);
    if (!["GET", "PUT"].includes(request.method)) return json({ error: "Method not allowed" }, 405, request, env);
    if (!(await verifyAccess(request, env))) return json({ error: "Authentication required" }, 401, request, env);
    if (!env.GITHUB_TOKEN || !env.GITHUB_OWNER || !env.GITHUB_REPO) return json({ error: "CMS is not configured" }, 503, request, env);

    const match = url.pathname.match(/(?:^|\/)api\/guides(?:\/([a-z0-9-]{3,80}))?\/?$/);
    if (!match) return json({ error: "Not found" }, 404, request, env);
    const id = match[1];
    try {
      if (request.method === "GET" && !id) {
        const response = await githubRequest(env, "content/guides", { headers: { "cache-control": "no-cache" } });
        if (response.status === 404) return json({ guides: [] }, 200, request, env);
        if (!response.ok) throw new Error(`GitHub list failed: ${response.status}`);
        const files = await response.json();
        const guides = [];
        for (const file of files.filter(x => x.type === "file" && x.name.endsWith(".json"))) {
          const item = await readGuide(env, file.name.slice(0, -5));
          if (item) guides.push({ ...item.guide, sha: item.sha });
        }
        guides.sort((a, b) => a.title.localeCompare(b.title));
        return json({ guides }, 200, request, env);
      }
      if (request.method === "GET" && id) {
        const item = await readGuide(env, id);
        return item ? json({ ...item.guide, sha: item.sha }, 200, request, env) : json({ error: "Guide not found" }, 404, request, env);
      }
      if (request.method === "PUT" && id) {
        let guide;
        try { guide = await request.json(); } catch { return json({ error: "Invalid JSON" }, 400, request, env); }
        if (!validGuide(guide) || guide.id !== id) return json({ error: "Invalid guide data or ID mismatch" }, 400, request, env);
        const current = await readGuide(env, id);
        const suppliedSha = request.headers.get("If-Match");
        if (current && (!suppliedSha || suppliedSha !== current.sha)) return json({ error: "Content changed or missing version. Refresh before saving." }, 409, request, env);
        if (current?.guide.status === "archived" && guide.status !== "archived") return json({ error: "Archived guides cannot be reactivated here. Create a new draft instead." }, 409, request, env);
        if (publishedSlugChangeError(current?.guide, guide)) return json({ error: "A published guide URL cannot be changed here. Keep the existing slug to avoid breaking its public URL; redirect support is not yet implemented." }, 409, request, env);
        if (!current && suppliedSha) return json({ error: "Guide no longer exists. Refresh before saving." }, 409, request, env);
        const listResponse = await githubRequest(env, "content/guides", { headers: { "cache-control": "no-cache" } });
        if (listResponse.ok) {
          const files = await listResponse.json();
          for (const file of files.filter(x => x.type === "file" && x.name.endsWith(".json") && fileIdFromName(x.name) !== id)) {
            const other = await readGuide(env, fileIdFromName(file.name));
            if (other?.guide.slug === guide.slug) return json({ error: "That slug is already in use." }, 409, request, env);
          }
        } else if (listResponse.status !== 404) throw new Error(`GitHub list failed: ${listResponse.status}`);
        return await writeGuide(env, guide, current?.sha, request);
      }
      return json({ error: "Method not allowed" }, 405, request, env);
    } catch (error) {
      return json({ error: error.message || "CMS request failed" }, 502, request, env);
    }
  }
};
function fileIdFromName(name) { return name.endsWith(".json") ? name.slice(0, -5) : ""; }
