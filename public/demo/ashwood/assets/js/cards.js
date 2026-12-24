/* Shared card templates — used by homepage luxury tabs and listing grids */
(function(){
  var bed='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 18v-6a2 2 0 012-2h14a2 2 0 012 2v6M3 18h18M3 18v2M21 18v2M6 10V8a2 2 0 012-2h8a2 2 0 012 2v2"/></svg>';
  var bath='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12h16v2a5 5 0 01-5 5H9a5 5 0 01-5-5v-2zM6 12V6a2 2 0 014 0M7 21l-1 1M17 21l1 1"/></svg>';
  var area='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>';
  var pin='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-7-5.6-7-11a7 7 0 0114 0c0 5.4-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>';
  window.ashPropertyCard=function(p){
    var href = p.status==="rent" ? "/demo/ashwood/rent/"+p.id : "/demo/ashwood/buy/"+p.id;
    var badge = p.status==="rent" ? "For rent" : "For sale";
    return '<article class="pcard reveal in">'
      +'<div class="ph"><span class="badge">'+badge+'</span><a href="'+href+'"><img loading="lazy" src="'+p.img+'" alt="'+p.title+'"></a></div>'
      +'<div class="pb"><div class="area">'+pin+p.area+'</div>'
      +'<h3><a href="'+href+'">'+p.title+'</a></h3><div class="type">'+p.type+'</div>'
      +'<div class="facts"><span>'+bed+p.beds+' bd</span><span>'+bath+p.baths+' ba</span><span>'+area+Number(p.sqft).toLocaleString('en-US')+' sq.ft</span></div>'
      +'<div class="pf"><div class="price">'+p.price+'</div><a class="text-link" href="'+href+'">View <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></div>'
      +'</div></article>';
  };
})();
