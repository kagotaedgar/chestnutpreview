const API = new URL("../../api/guides", window.location.href).pathname;
const $ = (id) => document.getElementById(id);
let records = [];
let currentSha = null;
let originalStatus = null;
let activeStatus = "all";
let sortMode = "newest";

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
function showDashboard() {
  document.querySelector(".app-shell").hidden = false;
  $("dashboard").hidden = false;
  $("editor-shell").hidden = true;
  $("preview-frame").hidden = true;
}
function showEditor() {
  $(".app-shell").hidden = true;
  $("editor-shell").hidden = false;
  window.scrollTo(0, 0);
}
function renderStats() {
  const count = status => records.filter(g => g.status === status).length;
  $("total-count").textContent = records.length;
  $("published-count").textContent = count("published");
  $("draft-count").textContent = count("draft");
  $("archived-count").textContent = count("archived");
  $("all-tab-count").textContent = `(${records.length})`;
  $("published-tab-count").textContent = `(${count("published")})`;
  $("draft-tab-count").textContent = `(${count("draft")})`;
  $("archived-tab-count").textContent = `(${count("archived")})`;
}
function renderList() {
  const query = $("search").value.trim().toLowerCase();
  const visible = records.filter(g => (activeStatus === "all" || g.status === activeStatus) && `${g.title || ""} ${g.h1 || ""} ${g.slug || ""} ${g.category || ""}`.toLowerCase().includes(query));
  visible.sort((a,b) => sortMode === "title" ? (a.h1 || a.title || "").localeCompare(b.h1 || b.title || "") : sortMode === "oldest" ? new Date(a.updatedAt || a.createdAt || 0)-new Date(b.updatedAt || b.createdAt || 0) : new Date(b.updatedAt || b.createdAt || 0)-new Date(a.updatedAt || a.createdAt || 0));
  const list = $("guide-list");
  list.replaceChildren();
  if (!visible.length) {
    const row=document.createElement("tr"), cell=document.createElement("td");
    cell.colSpan=6;cell.className="empty-state";
    cell.textContent=records.length ? "No guides match this view." : "No guide records are available. Connect the guide service to load and manage content.";
    row.append(cell);list.append(row);return;
  }
  for (const guide of visible) {
    const row=document.createElement("tr");
    const selectCell=document.createElement("td"), checkbox=document.createElement("input");
    checkbox.type="checkbox";checkbox.setAttribute("aria-label",`Select ${guide.h1 || guide.title || guide.id}`);selectCell.append(checkbox);
    const titleCell=document.createElement("td"), titleWrap=document.createElement("div"), title=document.createElement("strong"), slug=document.createElement("small");
    titleWrap.className="guide-title";title.textContent=guide.h1 || guide.title || guide.id;slug.textContent=`/guides/${guide.slug || ""}`;titleWrap.append(title,slug);titleCell.append(titleWrap);
    const categoryCell=document.createElement("td"), category=document.createElement("span");category.className="category-pill";category.textContent=guide.category || "Uncategorised";categoryCell.append(category);
    const statusCell=document.createElement("td"), status=document.createElement("span");status.className=`status-pill ${guide.status || "draft"}`;status.textContent=(guide.status || "draft").replace(/^./,s=>s.toUpperCase());statusCell.append(status);
    const updatedCell=document.createElement("td");const date=guide.updatedAt || guide.createdAt;
    updatedCell.textContent=date ? new Date(date).toLocaleString(undefined,{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"}) : "—";
    const actions=document.createElement("td"), actionWrap=document.createElement("div");actionWrap.className="row-actions";
    const edit=document.createElement("button");edit.type="button";edit.className="row-action";edit.textContent="✎ Edit";edit.addEventListener("click",()=>{fill(guide);showEditor();});
    const preview=document.createElement("button");preview.type="button";preview.className="row-action";preview.textContent="↗ Preview";preview.addEventListener("click",()=>{fill(guide);showEditor();$("preview").click();});
    const more=document.createElement("button");more.type="button";more.className="row-action more-action";more.textContent="•••";more.setAttribute("aria-label","More actions");more.addEventListener("click",()=>notice("Additional guide actions will be available when the guide service is connected."));
    actionWrap.append(edit,preview,more);actions.append(actionWrap);
    row.append(selectCell,titleCell,categoryCell,statusCell,updatedCell,actions);list.append(row);
  }
}
function fill(g = {}) {
  currentSha = g.sha || null;
  originalStatus = g.status || null;
  for (const key of ["id","slug","status","category","title","h1","description","parent","author","excerpt","body","canonicalUrl","ogImage"]) $(key).value = g[key] || (key === "status" ? "draft" : key === "parent" ? "/insurance-guides/" : "");
  $("related").value = (g.related || []).join("\n");
  $("publishedAt").value = g.publishedAt ? new Date(g.publishedAt).toISOString().slice(0,16) : "";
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
    updatedAt:new Date().toISOString(),
    ...($("canonicalUrl").value.trim() ? {canonicalUrl:$("canonicalUrl").value.trim()} : {}),
    ...($("ogImage").value.trim() ? {ogImage:$("ogImage").value.trim()} : {}),
    ...($("publishedAt").value ? {publishedAt:new Date($("publishedAt").value).toISOString()} : {})
  };
}
async function load() {
  try { const data=await request(API);records=data.guides||[];renderStats();renderList();notice(`Loaded ${records.length} guide(s).`); }
  catch(error){records=[];renderStats();renderList();notice(`${error.message} — guide service is not connected yet.`,true);}
}
$("guide-form").addEventListener("submit",async event=>{
  event.preventDefault();if(!$("guide-form").reportValidity())return;const guide=collect();if(guide.status==="published" && originalStatus!=="published" && !window.confirm("Publish this guide? It will become publicly visible after the site build and deployment."))return;const button=$("save");button.disabled=true;
  try {
    const result=await request(`${API}/${encodeURIComponent(guide.id)}`,{method:"PUT",headers:currentSha?{"If-Match":currentSha}:{},body:JSON.stringify(guide)});
    currentSha=result.sha||null;await load();showDashboard();
  } catch(error){notice(error.message,true);} finally{button.disabled=false;}
});
$("new-guide").addEventListener("click",()=>{fill();showEditor();});
$("back-dashboard").addEventListener("click",showDashboard);
$("reset").addEventListener("click",()=>fill());
$("search").addEventListener("input",renderList);
$("sort").addEventListener("change",()=>{sortMode=$("sort").value;renderList();});
$("sort-updated").addEventListener("click",()=>{sortMode=sortMode==="newest"?"oldest":"newest";$("sort").value=sortMode;renderList();});
document.querySelectorAll(".status-tab").forEach(tab=>tab.addEventListener("click",()=>{activeStatus=tab.dataset.status;document.querySelectorAll(".status-tab").forEach(item=>item.classList.toggle("active",item===tab));renderList();}));
$("nav-new-guide").addEventListener("click",()=>{$("new-guide").click();});
document.querySelectorAll("[data-section]").forEach(item=>item.addEventListener("click",()=>{document.querySelectorAll(".nav-item").forEach(nav=>nav.classList.toggle("active",nav===item));if(item.dataset.section!=="guides")notice(item.dataset.section[0].toUpperCase()+item.dataset.section.slice(1)+" management is not connected yet.");else notice("");}));
$("select-all").addEventListener("change",()=>document.querySelectorAll("#guide-list input[type=checkbox]").forEach(box=>box.checked=$("select-all").checked));
function escapeHtml(value) {
  return String(value).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
}
function inlineMarkdown(value) {
  let text = escapeHtml(value);
  text = text.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" rel="noopener noreferrer">$1</a>');
  text = text.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/\*([^*]+)\*/g, "<em>$1</em>");
  return text;
}
function renderMarkdown(markdown) {
  const lines = markdown.replace(/\r\n?/g, "\n").split("\n");
  const output = [];
  let paragraph = [], list = [];
  const flushParagraph = () => { if (paragraph.length) { output.push("<p>" + paragraph.map(inlineMarkdown).join(" ") + "</p>"); paragraph=[]; } };
  const flushList = () => { if (list.length) { output.push("<ul>" + list.map(item => "<li>"+inlineMarkdown(item)+"</li>").join("") + "</ul>"); list=[]; } };
  for (const line of lines) {
    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    const item = line.match(/^\s*[-*]\s+(.+)$/);
    if (!line.trim()) { flushParagraph(); flushList(); }
    else if (heading) { flushParagraph(); flushList(); const level=heading[1].length; output.push("<h"+level+">"+inlineMarkdown(heading[2])+"</h"+level+">"); }
    else if (item) { flushParagraph(); list.push(item[1]); }
    else { flushList(); paragraph.push(line.trim()); }
  }
  flushParagraph(); flushList();
  return output.join("\n");
}
$("preview").addEventListener("click",()=>{
  const g=collect(), frame=$("preview-frame");
  frame.srcdoc='<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'"><style>body{font:17px/1.7 system-ui;max-width:760px;margin:2rem auto;padding:0 1rem;color:#222}h1,h2,h3{line-height:1.2}a{color:#145b55}</style><h1>'+escapeHtml(g.h1)+'</h1>'+renderMarkdown(g.body);
  frame.hidden=false;
});
showDashboard();
load();
