let spots = [];
let map, markerLayer;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const unique = key => [...new Set(spots.map(s=>s[key]).filter(Boolean))].sort((a,b)=>a.localeCompare(b,"ja"));
function fillSelect(id, values){ const el=$(id); values.forEach(v=>{const o=document.createElement("option");o.value=v;o.textContent=v;el.appendChild(o);}); }
function initMap(){
  map=L.map("map").setView([35.6812,139.7671],10);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
  markerLayer=L.layerGroup().addTo(map);
}
function filtered(){
  const ward=$("ward").value, genre=$("genre").value, status=$("status").value, kw=$("keyword").value.trim().toLowerCase();
  return spots.filter(s=>(!ward||s.ward===ward)&&(!genre||s.genre===genre)&&(!status||s.status===status)&&(!kw||[s.name,s.address,s.notes,s.ward,s.genre].join(" ").toLowerCase().includes(kw)));
}
function card(s){
  return `<article class="spot-card" data-id="${esc(s.id)}" tabindex="0" role="button" aria-label="${esc(s.name)}の詳細を見る">
    <div class="spot-meta"><span class="chip">${esc(s.ward)}</span><span class="chip">${esc(s.genre)}</span><span class="chip status">${esc(s.status)}</span></div>
    <h3>${esc(s.name)}</h3><p class="spot-address">${esc(s.address)}</p><p class="spot-hours">開館目安：${esc(s.hours)}</p>
    <div class="card-bottom"><span>詳細を見る →</span>${s.url?`<a href="${esc(s.url)}" target="_blank" rel="noopener" onclick="event.stopPropagation()">公式サイト ↗</a>`:""}</div>
  </article>`;
}
function render(){
  const rows=filtered();
  $("result-count").textContent=`${rows.length}件のスポット`;
  $("cards").innerHTML=rows.map(card).join("");
  $("empty").classList.toggle("hidden",rows.length!==0);
  $("cards").querySelectorAll(".spot-card").forEach(el=>{
    const open=()=>showDetail(spots.find(s=>s.id===el.dataset.id));
    el.addEventListener("click",open);el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open();}});
  });
  markerLayer.clearLayers();
  let plotted=0;
  rows.filter(s=>s.lat!==null&&s.lng!==null&&s.lat!==""&&s.lng!==""&&Number.isFinite(Number(s.lat))&&Number.isFinite(Number(s.lng))).forEach(s=>{
    plotted++;
    const m=L.marker([Number(s.lat),Number(s.lng)]).addTo(markerLayer);
    m.bindPopup(`<strong>${esc(s.name)}</strong><br>${esc(s.ward)}<br><a href="#" class="popup-detail" data-id="${esc(s.id)}">詳細を見る</a>`);
    m.on("popupopen",()=>{document.querySelectorAll(".popup-detail").forEach(a=>a.onclick=e=>{e.preventDefault();showDetail(spots.find(x=>x.id===a.dataset.id));});});
  });
  $("map-note").textContent=plotted?`地図に${plotted}施設を表示中。ピンを選ぶと詳細を確認できます。`:"地図のピンは位置情報（緯度・経度）を登録した施設から表示されます。現在、座標確認・登録作業中です。";
}
function showDetail(s){
  if(!s)return;
  $("detail-content").innerHTML=`<div class="spot-meta"><span class="chip">${esc(s.ward)}</span><span class="chip">${esc(s.genre)}</span><span class="chip status">${esc(s.status)}</span></div>
  <h2>${esc(s.name)}</h2><dl>
  <dt>所在地</dt><dd>${esc(s.address)}</dd><dt>開館時間</dt><dd>${esc(s.hours)}</dd><dt>休館日・条件</dt><dd>${esc(s.closed)}</dd><dt>補足</dt><dd>${esc(s.notes)}</dd><dt>情報確認日</dt><dd>${esc(s.checked)}</dd>
  </dl>${s.url?`<a class="official" href="${esc(s.url)}" target="_blank" rel="noopener">公式情報を確認する ↗</a>`:""}`;
  $("detail-dialog").showModal();
}
function setView(view){
  document.querySelectorAll(".view-button").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
  $("results-panel").classList.toggle("hidden",view==="map");
  $("map-panel").classList.toggle("hidden",view==="list");
  if(view==="map")setTimeout(()=>map.invalidateSize(),100);
}
async function start(){
  try{
    const res=await fetch("data/spots.json");
    if(!res.ok)throw new Error("データを読み込めません");
    spots=await res.json();
    fillSelect("ward",unique("ward"));fillSelect("genre",unique("genre"));fillSelect("status",unique("status"));
    initMap();["ward","genre","status","keyword"].forEach(id=>$(id).addEventListener(id==="keyword"?"input":"change",render));
    $("reset").addEventListener("click",()=>{["ward","genre","status","keyword"].forEach(id=>$(id).value="");render();});
    document.querySelectorAll(".view-button").forEach(b=>b.addEventListener("click",()=>setView(b.dataset.view)));
    $("dialog-close").addEventListener("click",()=>$("detail-dialog").close());
    $("detail-dialog").addEventListener("click",e=>{if(e.target===$("detail-dialog"))$("detail-dialog").close();});
    render();setView("list");
  }catch(e){$("result-count").textContent="データ読み込みエラー";$("cards").innerHTML=`<p class="empty">${esc(e.message)}。index.htmlをローカルサーバーまたはGitHub Pagesで開いてください。</p>`;}
}
start();
