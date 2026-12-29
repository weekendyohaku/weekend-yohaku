const escBody=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const categoryMap={'無料スポット':'無料スポット・文化施設','美術・文化':'無料スポット・文化施設','街歩き・文化':'街歩き・日帰り旅行','お得なチケット・交通情報':'お得なチケット・交通'};
const categoryImage={'無料スポット・文化施設':'assets/images/free-spots-illustration.webp','街歩き・日帰り旅行':'assets/images/city-walk-illustration.webp','お得なチケット・交通':'assets/images/ticket-illustration.webp','お出かけのコツ':'assets/images/tips-illustration.webp','おすすめサービス・商品':'assets/images/goods-illustration.webp'};
function categoryName(c){return categoryMap[c]||c||'読みもの';}
function assetUrl(path){if(!path)return '';if(/^https?:\/\//i.test(path))return path;const siteRoot=new URL('../../',document.baseURI);return new URL(String(path).replace(/^\/+/,''),siteRoot).href;}
function renderReference(x){
 const internal=x.type==='internal';
 const href=escBody(x.url||'#');
 const label=escBody(x.label||'関連情報');
 return `<li><a class="${internal?'article-internal-link':'article-external-link'}" href="${href}"${internal?'':' target="_blank" rel="noopener noreferrer"'}>${label}${internal?'':' <span class="external-link-note">↗</span>'}</a></li>`;
}
async function loadArticle(){const slug=document.body.dataset.slug||'';try{const r=await fetch('../../data/articles.json?v=20');if(!r.ok)throw Error(`HTTP ${r.status}`);const data=await r.json();const a=data.find(x=>x.slug===slug&&x.published);if(!a)throw Error('記事が見つかりません');document.title=a.title+'｜週末の余白';const desc=a.description||a.summary||'週末をもっと豊かにするお出かけ情報。';const md=document.querySelector('meta[name="description"]');if(md)md.content=desc;const canonical=document.querySelector('link[rel="canonical"]');if(canonical)canonical.href='https://weekendyohaku.github.io/weekend-yohaku/articles/'+encodeURIComponent(slug)+'/';
document.getElementById('article-category').textContent=categoryName(a.category);document.getElementById('article-title').textContent=a.title;document.getElementById('article-date').textContent=`公開日：${a.date||''}　・　${a.readingTime||'約4分で読めます'}`;
const hero=assetUrl(a.thumbnail||categoryImage[categoryName(a.category)]||categoryImage['無料スポット・文化施設']);const heroCaption=a.thumbnailCredit?`<figcaption>${escBody(a.thumbnailCredit)}${a.thumbnailSource?` · <a href="${escBody(a.thumbnailSource)}" target="_blank" rel="noopener noreferrer">画像の出典・ライセンス</a>`:''}</figcaption>`:'';
document.getElementById('article-hero').innerHTML=`<figure class="article-hero-figure"><img src="${escBody(hero)}" alt="${escBody(a.thumbnailAlt||a.title+'のイメージ')}" fetchpriority="high">${heroCaption}</figure>`;
const sections=a.sections||[];const toc=sections.map((x,i)=>`<li><a href="#section-${i+1}">${escBody(x.heading)}</a></li>`).join('');
const references=a.references||[];
document.getElementById('article-body').innerHTML=`<section class="article-summary" aria-label="記事の概要"><p class="article-section-label">SUMMARY</p><p>${escBody(a.summary||a.description||'')}</p></section><nav class="article-toc" aria-label="目次"><h2>目次</h2><ol>${toc}</ol></nav>${sections.map((x,i)=>`<section id="section-${i+1}" class="article-section"><h2>${escBody(x.heading)}</h2>${x.image?`<figure class="article-inline-figure"><img src="${escBody(assetUrl(x.image))}" alt="${escBody(x.imageAlt||x.heading)}" loading="lazy">${x.imageCredit?`<figcaption>${escBody(x.imageCredit)}${x.imageSource?` · <a href="${escBody(x.imageSource)}" target="_blank" rel="noopener noreferrer">画像の出典・ライセンス</a>`:''}</figcaption>`:''}</figure>`:''}<p>${escBody(x.body)}</p></section>`).join('')}${references.length?`<section class="article-references"><h2>関連する施設・参考情報</h2><ul>${references.map(renderReference).join('')}</ul></section>`:''}`;
if(typeof createFeedbackWidget==='function')document.getElementById('article-body').after(createFeedbackWidget(a.title,location.href));
}catch(e){document.getElementById('article-title').textContent=e.message;document.getElementById('article-body').textContent='記事一覧から別の記事をご覧ください。';console.error(e)}}loadArticle();
