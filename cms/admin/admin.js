const API = new URL("../../api/guides", window.location.href).pathname;
const $ = (id) => document.getElementById(id);
let records = [];
let currentSha = null;

function notice(message, error = false) {
  $("notice").textContent = message;
  $("notice").style.color = error ? "#a12626" : "";
}
async function request(url, options = {}) {
  const response = await fetch(url, { ...options, headers: { "content-type": "application/json", ...(options.headers || {}) } });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || `Request failed (${response.status})`);
  return data;
}
function renderList() {
  const query = $("search").value.trim().toLowerCase();
  const status = $("filter").value;
  const visible = records.filter(g => (status === "all" || g.status === status) && `${g.title} ${g.h1} ${g.slug}`.toLowerCase().includes(query));
  const list = $("guide-list");
  list.replaceChildren();
  if (!visible.length) { const li=document.createElement("li");li.textContent="No matching guides.";list.append(li);return; }
  for (const guide of visible) {
    const li=document.createElement("li"), button=document.createElement("button"), title=document.createElement("strong"), meta=document.createElement("small");
    title.textContent=guide.h1 || guide.title || guide.id;
    meta.textContent=`${guide.status} · /${guide.slug}/`;
    button.append(title,meta);button.type="button";button.addEventListener("click",()=>fill(guide));li.append(button);list.append(li);
  }
}
function fill(g = {}) {
  currentSha = g.sha || null;
  for (const key of ["id","slug","status","category","title","h1","description","parent","author","excerpt","body","canonicalUrl","ogImage"]) $(key).value = g[key] || (key === "status" ? "draft" : key === "parent" ? "/insurance-guides/" : "");
  $("related").value = (g.related || []).join("\n");\n  $("publishedAt").value = g.publishedAt ? new Date(g.publishedAt).toISOString().slice(0,16) : "";
  $("preview-frame").hidden = true;
  $("editor-heading").textContent = g.id ? `Edit: ${g.h1 || g.id}` : "New guide";
}
function collect() {
  return {
    id:$("id").value.trim(),slug:$("slug").value.trim(),status:$("status").value,
    category:$("category").value.trim(),title:$("title").value.trim(),h1:$("h1").value.trim(),
    description:$("description").value.trim(),parent:$("parent").value.trim() || "/insurance-guides/",
    author:$("author").value.trim(),excerpt:$("excerpt").value.trim(),body:$("body").value,
    related:$("related").value.split("\n").map(s=>s.trim()).filter(Boolean),
    createdAt:records.find(g=>g.id===$("id").value)?.createdAt || new Date().toISOString(),
    updatedAt:new Date().toISOString()
  };
}
async function load() {
  try { const data=await request(API);records=data.guides||[];renderList();notice(`Loaded ${records.length} guide(s).`); }
  catch(error){notice(error.message,true);$("guide-list").replaceChildren(Object.assign(document.createElement("li"),{textContent:"Could not load guides. Confirm you are signed in through the configured access gateway."}));}
}
$("guide-form").addEventListener("submit",async event=>{
  event.preventDefault();const guide=collect();const button=$("save");button.disabled=true;
  try {
    const result=await request(`${API}/${encodeURIComponent(guide.id)}`,{method:"PUT",headers:currentSha?{"If-Match":currentSha}:{},body:JSON.stringify(guide)});
    currentSha=result.sha||null;notice("Saved to GitHub. The static site updates only after its build/deploy workflow runs.");
    await load();
  } catch(error){notice(error.message,true);} finally{button.disabled=false;}
});
$("new-guide").addEventListener("click",()=>fill());
$("reset").addEventListener("click",()=>fill());
$("search").addEventListener("input",renderList);$("filter").addEventListener("change",renderList);
$("preview").addEventListener("click",()=>{
  const g=collect(), frame=$("preview-frame");
  const safe=s=>String(s||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const body=safe(g.body).replace(/^### (.+)$/gm,"<h3>$1</h3>").replace(/^## (.+)$/gm,"<h2>$1</h2>").replace(/^# (.+)$/gm,"<h1>$1</h1>").replace(/\n\n+/g,"</p><p>").replace(/\n/g,"<br>");
  frame.srcdoc=`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>body{font:17px/1.7 system-ui;max-width:760px;margin:2rem auto;padding:0 1rem;color:#222}h1,h2,h3{line-height:1.2}</style><h1>${safe(g.h1)}</h1><p>${body}</p>`;
  frame.hidden=false;
});
load();
