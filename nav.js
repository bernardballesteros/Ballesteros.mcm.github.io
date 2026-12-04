document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll(".section");
    const navLinks = document.querySelectorAll(".nav-link");
    const toggle = document.querySelector(".menu-toggle");
    const sidebar = document.querySelector(".sidebar");
    const backdrop = document.querySelector(".sidebar-backdrop");
    const desktopQuery = window.matchMedia("(min-width: 801px)");
  
    function isDesktop() {
      return desktopQuery.matches;
    }
  
    function setSidebar(open) {
      document.body.classList.toggle("sidebar-open", open);
      document.body.classList.toggle("nav-open", open && !isDesktop());
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      backdrop.hidden = !open || isDesktop();
      backdrop.classList.toggle("is-visible", open && !isDesktop());
    }
  
    setSidebar(isDesktop());
  
    toggle.addEventListener("click", () => {
      setSidebar(!document.body.classList.contains("sidebar-open"));
    });
  
    backdrop.addEventListener("click", () => setSidebar(false));
  
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (!isDesktop()) setSidebar(false);
      });
    });
  
    desktopQuery.addEventListener("change", () => {
      setSidebar(isDesktop());
    });
  
    window.addEventListener("scroll", () => {
      let currentSectionId = "";
  
      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 120;
        if (window.scrollY >= sectionTop) {
          currentSectionId = section.getAttribute("id");
        }
      });
  
      navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${currentSectionId}`) {
          link.classList.add("active");
        }
      });
    });
  
    // Lightbox Image Popup
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxClose = document.getElementById("lightbox-close");
  
    function openLightbox(img) {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.hidden = false;
      document.body.classList.add("nav-open");
    }
  
    document.querySelectorAll(".project-media").forEach((link) => {
      link.addEventListener("click", (e) => {
        const img = link.querySelector("img");
        if (!img) return;
  
        e.preventDefault();
        openLightbox(img);
      });
    });
  
    document.querySelectorAll(".cert-item img").forEach((img) => {
      img.addEventListener("click", () => openLightbox(img));
    });
  
    function closeLightbox() {
      lightbox.hidden = true;
      lightboxImg.src = "";
      if (isDesktop() || !document.body.classList.contains("sidebar-open")) {
        document.body.classList.remove("nav-open");
      }
    }
  
    lightboxClose.addEventListener("click", closeLightbox);
  
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
    });
  });