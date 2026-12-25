/* ASHWOOD — site behaviour: header, reveal, carousels, galleries, forms, pagination */
(function(){
  "use strict";
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  /* ---------- rel links: data-href values are site-root paths ---------- */
  $$("[data-href-root]").forEach(function(el){
    el.setAttribute("href", el.getAttribute("data-href-root"));
  });

  /* ---------- mobile nav ---------- */
  var burger=$(".burger"), mnav=$(".mnav");
  if(burger&&mnav){ burger.addEventListener("click",function(){ mnav.classList.toggle("open"); }); }

  /* ---------- reveal on scroll ---------- */
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){ if(e.isIntersecting){e.target.classList.add("in"); io.unobserve(e.target);} });},{threshold:.12});
    $$(".reveal").forEach(function(el){io.observe(el)});
  } else { $$(".reveal").forEach(function(el){el.classList.add("in")}); }

  /* ---------- toast ---------- */
  var toast=document.createElement("div"); toast.className="toast"; toast.setAttribute("role","status");
  toast.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M20 6L9 17l-5-5"/></svg><span></span>';
  document.body.appendChild(toast);
  var toastTimer=null;
  window.ashToast=function(msg){
    toast.querySelector("span").textContent=msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer=setTimeout(function(){toast.classList.remove("show")},3400);
  };

  /* ---------- carousels ----------
     Buttons live in the heading row, OUTSIDE .car-wrap, so pair each
     track with the nearest prev/next buttons in its section. */
  $$("[data-car]").forEach(function(car){
    var section=car.closest("section")||document;
    var prev=$("[data-car-prev]",section), next=$("[data-car-next]",section);
    if(!prev) prev=$("[data-car-prev]");
    if(!next) next=$("[data-car-next]");
    function step(dir){
      var card=car.children[0];
      var w=card?card.getBoundingClientRect().width+24:320;
      car.scrollBy({left:dir*w,behavior:"smooth"});
    }
    if(prev) prev.addEventListener("click",function(){step(-1)});
    if(next) next.addEventListener("click",function(){step(1)});

    /* drag-to-scroll (mouse) + touch-action already handles swipe */
    var down=false,startX=0,startScroll=0,moved=false;
    car.addEventListener("pointerdown",function(e){
      down=true; moved=false; startX=e.clientX; startScroll=car.scrollLeft;
    });
    car.addEventListener("pointermove",function(e){
      if(!down) return;
      var dx=e.clientX-startX;
      if(Math.abs(dx)>4) moved=true;
      car.scrollLeft=startScroll-dx;
    });
    ["pointerup","pointerleave","pointercancel"].forEach(function(ev){
      car.addEventListener(ev,function(){ down=false; });
    });
    /* stop drag from triggering tile links */
    car.addEventListener("click",function(e){
      if(moved){ e.preventDefault(); e.stopPropagation(); moved=false; }
    },true);

    /* shift-wheel / horizontal wheel scrolls the track */
    car.addEventListener("wheel",function(e){
      if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){
        var max=car.scrollWidth-car.clientWidth;
        if((e.deltaY>0&&car.scrollLeft<max)||(e.deltaY<0&&car.scrollLeft>0)){
          e.preventDefault();
          car.scrollLeft+=e.deltaY;
        }
      }
    },{passive:false});
  });

  /* ---------- search tabs (Buy/Rent) ---------- */
  $$("[data-bus-tabs]").forEach(function(group){
    var btns=$$("button",group);
    btns.forEach(function(b){ b.addEventListener("click",function(){
      btns.forEach(function(x){x.classList.remove("on")}); b.classList.add("on");
      var target=b.getAttribute("data-goto");
      if(target) window.ashToast((b.textContent.trim()==="Rent"?"Showing rental listings":"Showing properties for sale")+" — opening results below.");
      var res=$("#results-anchor"); if(res) res.scrollIntoView({behavior:"smooth",block:"start"});
    });});
  });

  /* ---------- luxury tabs ---------- */
  var luxData=null;
  function loadLux(cb){
    if(luxData) return cb(luxData);
    fetch("/demo/ashwood/assets/js/data.json").then(function(r){return r.json()}).then(function(d){luxData=d;cb(d)}).catch(function(){cb(null)});
  }
  $$("[data-lux-tabs]").forEach(function(group){
    var btns=$$("button",group), grid=$("[data-lux-grid]");
    if(!grid) return;
    function render(tab){
      loadLux(function(d){
        if(!d) return;
        var list=(d.properties||[]).filter(function(p){return p.tab===tab && p.status==="buy"}).slice(0,6);
        grid.innerHTML=list.map(window.ashPropertyCard).join("");
        $$(".reveal",grid).forEach(function(el){el.classList.add("in")});
      });
    }
    btns.forEach(function(b){ b.addEventListener("click",function(){
      btns.forEach(function(x){x.classList.remove("on")}); b.classList.add("on");
      render(b.getAttribute("data-tab"));
    });});
    render("Penthouses");
  });

  /* ---------- listing filters + pagination ---------- */
  var listing=$("#listing-app");
  if(listing){
    var mode=listing.getAttribute("data-mode")||"buy";
    var perPage=parseInt(listing.getAttribute("data-per-page")||"12",10);
    var page=1, filtered=[];
    var grid=$("#prop-grid",listing), pag=$("#pagination",listing), countEl=$("#result-count",listing);
    var emptyEl=$("#listing-empty",listing);
    var sortSel=$("#sort-sel",listing);
    function priceOf(p){ return parseFloat((p.price||"").replace(/[^0-9.]/g,""))||0; }
    function applyFilters(){
      var q=($("#f-q")?$("#f-q").value:"").trim().toLowerCase();
      var type=$("#f-type")?$("#f-type").value:"";
      var beds=$("#f-beds")?$("#f-beds").value:"";
      var minP=parseFloat($("#f-min")?$("#f-min").value:"")||0;
      var maxP=parseFloat($("#f-max")?$("#f-max").value:"")||Infinity;
      var amens=$$(".amen-chips input:checked",listing).map(function(i){return i.value});
      fetch(listing.getAttribute("data-data")).then(function(r){return r.json()}).then(function(d){
        filtered=(d.properties||[]).filter(function(p){
          if(p.status!==mode) return false;
          if(q && (p.title+" "+p.area+" "+p.type).toLowerCase().indexOf(q)<0) return false;
          if(type && p.type!==type) return false;
          if(beds && String(p.beds)!==beds && !(beds==="5"&&p.beds>=5)) return false;
          var pr=priceOf(p); if(pr<minP||pr>maxP) return false;
          for(var i=0;i<amens.length;i++){ if((p.amenities||[]).indexOf(amens[i])<0) return false; }
          return true;
        });
        var s=sortSel?sortSel.value:"";
        if(s==="price-asc") filtered.sort(function(a,b){return priceOf(a)-priceOf(b)});
        if(s==="price-desc") filtered.sort(function(a,b){return priceOf(b)-priceOf(a)});
        if(s==="area-desc") filtered.sort(function(a,b){return (b.sqft||0)-(a.sqft||0)});
        page=1; render();
      }).catch(function(){ grid.innerHTML=""; });
    }
    function render(){
      var total=filtered.length, pages=Math.max(1,Math.ceil(total/perPage));
      if(page>pages) page=pages;
      var slice=filtered.slice((page-1)*perPage, page*perPage);
      grid.innerHTML=slice.map(window.ashPropertyCard).join("");
      if(emptyEl) emptyEl.classList.toggle("hidden", total>0);
      if(countEl) countEl.innerHTML="<b>"+total+"</b> propert"+(total===1?"y":"ies")+" found";
      var html='<button type="button" data-page="prev" '+(page<=1?"disabled":"")+' aria-label="Previous page">←</button>';
      for(var i=1;i<=pages;i++){ html+='<button type="button" data-page="'+i+'" class="'+(i===page?"on":"")+'">'+i+'</button>'; }
      html+='<button type="button" data-page="next" '+(page>=pages?"disabled":"")+'>→</button>';
      pag.innerHTML=html;
      $$("[data-page]",pag).forEach(function(b){ b.addEventListener("click",function(){
        var v=b.getAttribute("data-page");
        if(v==="prev") page=Math.max(1,page-1); else if(v==="next") page=Math.min(pages,page+1); else page=parseInt(v,10);
        render(); window.scrollTo({top:listing.offsetTop-120,behavior:"smooth"});
      });});
    }
    ["#f-q","#f-type","#f-beds","#f-min","#f-max"].forEach(function(sel){
      var el=$(sel,listing); if(el){ el.addEventListener("input",applyFilters); el.addEventListener("change",applyFilters); }
    });
    $$(".amen-chips input",listing).forEach(function(i){ i.addEventListener("change",applyFilters); });
    if(sortSel) sortSel.addEventListener("change",applyFilters);
    var btns=$$("[data-filter-act]",listing);
    btns.forEach(function(b){ b.addEventListener("click",function(){
      var act=b.getAttribute("data-filter-act");
      if(act==="reset"){
        ["#f-q","#f-min","#f-max"].forEach(function(sel){var el=$(sel,listing); if(el) el.value=""});
        ["#f-type","#f-beds"].forEach(function(sel){var el=$(sel,listing); if(el) el.selectedIndex=0});
        $$(".amen-chips input:checked",listing).forEach(function(i){i.checked=false});
        applyFilters(); window.ashToast("Filters reset");
      }
      if(act==="search"){ applyFilters(); window.scrollTo({top:listing.offsetTop-120,behavior:"smooth"}); }
    });});
    applyFilters();
  }

  /* ---------- generic pagination (blog / agents / reviews) ---------- */
  $$("[data-pager]").forEach(function(pager){
    var targetId=pager.getAttribute("data-pager");
    var grid=document.getElementById(targetId); if(!grid) return;
    var items=$$("[data-page-item]",grid);
    var per=parseInt(pager.getAttribute("data-per")||"9",10);
    var cur=1, pages=Math.max(1,Math.ceil(items.length/per));
    function render(){
      items.forEach(function(it,i){ it.classList.toggle("hidden", i<(cur-1)*per || i>=cur*per); });
      var html='<button type="button" data-pg="prev" '+(cur<=1?"disabled":"")+'>←</button>';
      for(var i=1;i<=pages;i++) html+='<button type="button" data-pg="'+i+'" class="'+(i===cur?"on":"")+'">'+i+'</button>';
      html+='<button type="button" data-pg="next" '+(cur>=pages?"disabled":"")+'>→</button>';
      pager.innerHTML=html;
      $$("[data-pg]",pager).forEach(function(b){ b.addEventListener("click",function(){
        var v=b.getAttribute("data-pg");
        if(v==="prev") cur=Math.max(1,cur-1); else if(v==="next") cur=Math.min(pages,cur+1); else cur=parseInt(v,10);
        render(); grid.scrollIntoView({behavior:"smooth",block:"start"});
      });});
    }
    render();
    var filterSel=document.querySelector("[data-filter-for='"+targetId+"']");
    if(filterSel){
      filterSel.addEventListener("change",function(){
        var v=filterSel.value.toLowerCase();
        items.forEach(function(it){
          var hay=(it.getAttribute("data-search")||"").toLowerCase();
          it.setAttribute("data-hide", (v && hay.indexOf(v)<0) ? "1":"0");
        });
        /* simpler: hide non-matching entirely, re-page visible */
        var vis=items.filter(function(it){return it.getAttribute("data-hide")!=="1"});
        items.forEach(function(it,i){
          var idx=vis.indexOf(it);
          it.classList.toggle("hidden", idx<0 || idx<(cur-1)*per || idx>=cur*per);
        });
        window.ashToast(filterSel.value ? "Filtered by: "+filterSel.value : "Showing all");
      });
    }
  });

  /* ---------- gallery ---------- */
  $$("[data-gallery]").forEach(function(gal){
    var main=$("img",gal), thumbs=$$("[data-thumb]",gal);
    thumbs.forEach(function(t){ t.addEventListener("click",function(){
      thumbs.forEach(function(x){x.classList.remove("on")}); t.classList.add("on");
      var src=t.getAttribute("data-thumb");
      if(main){ main.style.opacity=0; setTimeout(function(){ main.src=src; main.onload=function(){main.style.opacity=1}; setTimeout(function(){main.style.opacity=1},350); },180); }
    });});
  });

  /* ---------- seo read more ---------- */
  $$("[data-seo-toggle]").forEach(function(b){ b.addEventListener("click",function(){
    var box=b.closest(".seo"); if(box) box.classList.add("open");
  });});

  /* ---------- share ---------- */
  $$("[data-share]").forEach(function(b){ b.addEventListener("click",function(){
    var url=location.href;
    if(navigator.share){ navigator.share({title:document.title,url:url}).catch(function(){}); }
    else if(navigator.clipboard){ navigator.clipboard.writeText(url).then(function(){window.ashToast("Link copied to clipboard")}); }
    else window.ashToast("Copy this link: "+url);
  });});

  /* ---------- forms ---------- */
  $$("form[data-ash-form]").forEach(function(form){
    form.addEventListener("submit",function(e){
      e.preventDefault();
      var name=$('[name="name"]',form), phone=$('[name="phone"]',form), msg=$('[name="message"]',form);
      if(name && !name.value.trim()){ name.focus(); window.ashToast("Please enter your name"); return; }
      if(phone && !phone.value.trim()){ phone.focus(); window.ashToast("Please enter your phone number"); return; }
      if(form.getAttribute("data-ash-form")==="review" && msg && !msg.value.trim()){ msg.focus(); window.ashToast("Please write your review"); return; }
      var ok=$(".form-ok",form.closest(".lead")||form.parentNode);
      if(ok) ok.classList.add("show");
      form.reset();
      window.ashToast(form.getAttribute("data-ok")||"Thank you — our team will contact you shortly.");
    });
  });
  $$("[data-wa]").forEach(function(b){ b.addEventListener("click",function(){
    window.ashToast("Opening WhatsApp… (+971 4 000 0000)");
  });});

  /* ---------- language switcher ---------- */
  $$(".lang").forEach(function(b){ b.addEventListener("click",function(){
    window.ashToast("Language switcher — English / Русский (demo)");
  });});

  /* agents language filter */
  var langSel=document.querySelector("[data-lang-filter]");
  if(langSel){
    langSel.addEventListener("change",function(){
      var v=langSel.value;
      var grid=document.getElementById("agents-grid"); if(!grid) return;
      $$("[data-page-item]",grid).forEach(function(it){
        var hay=it.getAttribute("data-search")||"";
        it.setAttribute("data-hide", (v && hay.indexOf(v)<0) ? "1":"0");
        it.classList.remove("hidden");
      });
      window.ashToast(v ? "Agents speaking: "+v : "Showing all agents");
    });
  }

})();
