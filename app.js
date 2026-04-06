/* Zeus Theme JS — Lightweight, zero-dependency */
(function(){
  "use strict";

  /* --- Dark/Light Mode --- */
  var html=document.documentElement;
  var stored=localStorage.getItem("zeus-theme");
  if(stored){html.setAttribute("data-theme",stored)}
  else if(!html.getAttribute("data-theme")){html.setAttribute("data-theme","dark")}

  document.addEventListener("DOMContentLoaded",function(){
    var toggles=document.querySelectorAll(".theme-toggle");
    toggles.forEach(function(btn){
      btn.addEventListener("click",function(){
        var current=html.getAttribute("data-theme");
        var next=current==="dark"?"light":"dark";
        html.setAttribute("data-theme",next);
        localStorage.setItem("zeus-theme",next);
      });
    });

    /* --- Layout Toggle (Grid/List) --- */
    var container=document.getElementById("posts-container");
    var gridBtn=document.getElementById("btn-grid");
    var listBtn=document.getElementById("btn-list");
    if(container&&gridBtn&&listBtn){
      var savedLayout=localStorage.getItem("zeus-layout")||"grid";
      applyLayout(savedLayout);
      gridBtn.addEventListener("click",function(){applyLayout("grid")});
      listBtn.addEventListener("click",function(){applyLayout("list")});
    }
    function isMobile(){return window.innerWidth<=768;}
    function applyLayout(mode){
      if(!container)return;
      var m=isMobile()?"grid":mode;
      container.classList.remove("posts-grid","posts-list");
      container.classList.add(m==="list"?"posts-list":"posts-grid");
      if(gridBtn)gridBtn.classList.toggle("active",m==="grid");
      if(listBtn)listBtn.classList.toggle("active",m==="list");
      if(!isMobile())localStorage.setItem("zeus-layout",mode);
    }
    /* Hide toggle on mobile */
    function checkMobileLayout(){
      var toggle=document.querySelector(".layout-toggle");
      if(toggle)toggle.style.display=isMobile()?"none":"flex";
      if(isMobile())applyLayout("grid");
    }
    checkMobileLayout();
    window.addEventListener("resize",checkMobileLayout,{passive:true});

    /* --- Mobile Menu --- */
    var mobileBtn=document.getElementById("mobile-toggle");
    var mobileNav=document.getElementById("mobile-nav");
    if(mobileBtn&&mobileNav){
      mobileBtn.addEventListener("click",function(){
        mobileNav.classList.toggle("open");
      });
    }

    /* --- Back to Top --- */
    var topBtn=document.getElementById("back-top");
    if(topBtn){
      window.addEventListener("scroll",function(){
        topBtn.classList.toggle("visible",window.scrollY>400);
      },{passive:true});
      topBtn.addEventListener("click",function(){window.scrollTo({top:0})});
    }

    /* --- FAQ Accordion --- */
    var faqItems=document.querySelectorAll(".faq-item");
    faqItems.forEach(function(item){
      var q=item.querySelector(".faq-question");
      if(q){q.addEventListener("click",function(){
        faqItems.forEach(function(o){if(o!==item&&o.classList.contains("active"))o.classList.remove("active")});
        item.classList.toggle("active");
      })}
    });

    /* --- Share Buttons --- */
    var url=encodeURIComponent(window.location.href);
    var title=encodeURIComponent(document.title);
    var shareMap={
      "share-twitter":"https://twitter.com/intent/tweet?url="+url+"&text="+title,
      "share-facebook":"https://www.facebook.com/sharer/sharer.php?u="+url,
      "share-telegram":"https://t.me/share/url?url="+url+"&text="+title,
      "share-whatsapp":"https://wa.me/?text="+title+"%20"+url,
      "share-pinterest":"https://pinterest.com/pin/create/button/?url="+url+"&description="+title
    };
    Object.keys(shareMap).forEach(function(id){
      var el=document.getElementById(id);
      if(el){el.addEventListener("click",function(){window.open(shareMap[id],"_blank","noopener,width=600,height=400")})}
    });

    /* --- Search Form --- */
    document.querySelectorAll("form[data-search]").forEach(function(form){
      form.addEventListener("submit",function(e){
        e.preventDefault();
        var input=form.querySelector("input");
        if(input&&input.value.trim()){
          window.location.href="https://"+window.location.hostname+"/?query="+encodeURIComponent(input.value.trim());
        }
      });
    });

    /* --- Auto TOC --- */
    var toc=document.getElementById("zeus-toc-list");
    var content=document.querySelector(".entry-content");
    if(toc&&content){
      var headings=content.querySelectorAll("h2,h3");
      if(headings.length>0){
        headings.forEach(function(h,i){
          var id="s-"+i;
          h.id=id;
          var li=document.createElement("li");
          if(h.tagName==="H3")li.style.marginLeft="1rem";
          var a=document.createElement("a");
          a.href="#"+id;
          a.textContent=h.textContent;
          li.appendChild(a);
          toc.appendChild(li);
        });
        var tocWrap=document.getElementById("zeus-toc");
        if(tocWrap)tocWrap.classList.remove("hidden");
      }
    }
  });

  function slugify(t){
    return t.toString().normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim().replace(/\s+/g,"-").replace(/[^\w-]+/g,"").replace(/--+/g,"-");
  }
})();

/* ============================================
   ZEUS THEME — Image Gallery + Lightbox
   ============================================ */
(function(){
  "use strict";

  document.addEventListener("DOMContentLoaded", function(){

    /* --- Lightbox --- */
    var overlay = document.getElementById("zeus-lightbox");
    var lightImg = document.getElementById("zeus-lightbox-img");
    var closeBtn = document.getElementById("zeus-lightbox-close");

    function openLightbox(src, alt) {
      if (!overlay || !lightImg) return;
      lightImg.src = src;
      lightImg.alt = alt || "";
      overlay.classList.add("open");
      document.body.style.overflow = "hidden";
    }
    function closeLightbox() {
      if (!overlay) return;
      overlay.classList.remove("open");
      document.body.style.overflow = "";
    }
    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (overlay) overlay.addEventListener("click", function(e){ if(e.target===overlay) closeLightbox(); });
    document.addEventListener("keydown", function(e){ if(e.key==="Escape") closeLightbox(); });

    /* Gallery items are <a> links - navigation handled natively */

    /* Hero image zoom (image page) */
    var heroViewer = document.getElementById("zeus-image-viewer");
    var heroImg = document.getElementById("zeus-hero-img");
    var zoomBtn = document.getElementById("zeus-zoom-btn");
    if (heroViewer && heroImg) {
      heroViewer.addEventListener("click", function(e){
        if (e.target === zoomBtn || e.target.closest("#zeus-zoom-btn")) return;
        openLightbox(heroImg.src, heroImg.alt);
      });
    }
    if (zoomBtn && heroImg) {
      zoomBtn.addEventListener("click", function(){ openLightbox(heroImg.src, heroImg.alt); });
    }

    /* --- Image Page Share --- */
    var pageUrl = encodeURIComponent(window.location.href);
    var pageTitle = encodeURIComponent(document.title);
    var imgShareMap = {
      "img-share-twitter": "https://twitter.com/intent/tweet?url="+pageUrl+"&text="+pageTitle,
      "img-share-facebook": "https://www.facebook.com/sharer/sharer.php?u="+pageUrl,
      "img-share-whatsapp": "https://wa.me/?text="+pageTitle+"%20"+pageUrl,
      "img-share-pinterest": "https://pinterest.com/pin/create/button/?url="+pageUrl+"&description="+pageTitle,
      "img-share-copy": null
    };
    Object.keys(imgShareMap).forEach(function(id){
      var el = document.getElementById(id);
      if (!el) return;
      if (id === "img-share-copy") {
        el.addEventListener("click", function(){
          navigator.clipboard && navigator.clipboard.writeText(window.location.href).then(function(){
            var orig = el.innerHTML;
            el.innerHTML = "Copied!";
            setTimeout(function(){ el.innerHTML = orig; }, 1800);
          });
        });
      } else {
        el.addEventListener("click", function(){
          window.open(imgShareMap[id], "_blank", "noopener,width=600,height=400");
        });
      }
    });

    /* Lazy img fallback */
    document.querySelectorAll("img[loading='lazy']").forEach(function(img){
      img.addEventListener("error", function(){
        if (!img.dataset.errored) {
          img.dataset.errored = "1";
          img.src = "https://tse1.mm.bing.net/th?q=" + encodeURIComponent(img.alt || "image");
        }
      });
    });

  });
})();

