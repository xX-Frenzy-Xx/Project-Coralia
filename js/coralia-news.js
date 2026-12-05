(()=>{"use strict";
 const byId=id=>document.getElementById(id);
 const make=(tag,className,value)=>{const el=document.createElement(tag);if(className)el.className=className;if(value!==undefined)el.textContent=value;return el;};
 function card(post,ui,full){
   const article=make("article","news-card"),meta=make("div","news-meta");
   meta.append(make("span","news-category",ui[post.type]||String(post.type||"").toUpperCase()));
   const time=make("time","",post.date);time.dateTime=post.date;meta.append(time);
   if(post.status)meta.append(make("span","news-status",ui[post.status]||post.status));
   article.append(meta,make("h3","",post.title),make("p","",post.excerpt));
   if(full&&Array.isArray(post.body)){const body=make("div","news-body");post.body.forEach(p=>body.append(make("p","",p)));article.append(body);}
   return article;
 }
 function render(){
   const lang=document.documentElement.lang==="en"?"en":"es";
   fetch("news/"+lang+".json",{cache:"no-cache"}).then(r=>{if(!r.ok)throw Error("HTTP "+r.status);return r.json();}).then(data=>{
     const ui=data.ui||{},posts=Array.isArray(data.posts)?data.posts.slice():[];
     posts.sort((a,b)=>String(b.date).localeCompare(String(a.date)));
     document.querySelectorAll("[data-news-i18n]").forEach(node=>{const value=ui[node.dataset.newsI18n];if(value)node.textContent=value;});
     const home=byId("homeNewsList"),list=byId("newsList");
     if(home){home.replaceChildren();posts.slice(0,2).forEach(p=>home.append(card(p,ui,false)));if(!posts.length)home.append(make("div","news-empty",ui.empty||""));}
     if(list){list.replaceChildren();posts.forEach(p=>list.append(card(p,ui,true)));if(!posts.length)list.append(make("div","news-empty",ui.empty||""));}
   }).catch(error=>{
     console.error("Coralia news could not be loaded:",error);
     const message=lang==="en"?"News could not be loaded.":"No se pudieron cargar las noticias.";
     ["homeNewsList","newsList"].forEach(id=>{const node=byId(id);if(node)node.replaceChildren(make("div","news-empty",message));});
   });
 }
 document.addEventListener("coralia:locale-ready",render);
 if(window.CORALIA_LANGUAGE||window.CORALIA_LOCALE)render();
})();