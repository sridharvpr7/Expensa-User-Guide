// Expensa User Guide - interactions
(function(){
  "use strict";
  var searchInput = document.getElementById("guideSearch");
  var sections = Array.prototype.slice.call(document.querySelectorAll("section.feat"));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll("aside.side nav a[data-target]"));

  // Search / filter features
  function filter(){
    var q = (searchInput && searchInput.value || "").trim().toLowerCase();
    var anyVisible = false;
    sections.forEach(function(sec){
      var match = !q || sec.textContent.toLowerCase().indexOf(q) !== -1;
      sec.classList.toggle("hide", !match);
      if(match) anyVisible = true;
    });
    navLinks.forEach(function(a){
      var target = document.getElementById(a.getAttribute("data-target"));
      if(target){ target.closest("section.feat") || target; }
    });
    var empty = document.getElementById("noResults");
    if(empty){ empty.classList.toggle("hide", anyVisible); }
  }
  if(searchInput){ searchInput.addEventListener("input", filter); }

  // Active nav highlight on scroll
  var observer = null;
  if("IntersectionObserver" in window){
    observer = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){
          var id = e.target.id;
          navLinks.forEach(function(a){
            a.classList.toggle("active", a.getAttribute("data-target") === id);
          });
        }
      });
    }, {rootMargin:"-45% 0px -50% 0px"});
    sections.forEach(function(s){ observer.observe(s); });
  }

  // Back to top
  var toTop = document.getElementById("toTop");
  window.addEventListener("scroll", function(){
    if(toTop){ toTop.style.display = window.scrollY > 600 ? "grid" : "none"; }
  });
  if(toTop){ toTop.addEventListener("click", function(){ window.scrollTo({top:0,behavior:"smooth"}); }); }

  // Current year in footer
  var yr = document.getElementById("year");
  if(yr){ yr.textContent = new Date().getFullYear(); }
})();
