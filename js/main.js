/**
 * ==========================================================================
 * LOGIKA INTERAKTIF WEBSITE — BUMI TIRTA KONSTRUKSI
 * ==========================================================================
 * Fitur:
 * 1. Responsive mobile navigation
 * 2. Smooth scrolling
 * 3. Navbar sticky & transisi tampilan saat scroll
 * 4. Portfolio filtering berdasarkan kategori
 * 5. Image lightbox dengan navigasi keyboard & tombol
 * 6. FAQ accordion
 * 7. Scroll reveal animation (IntersectionObserver)
 * 8. Inisialisasi link WhatsApp dinamis dari config.js
 * 9. Validasi & pengiriman form konsultasi ke WhatsApp
 * 10. Back to top button
 */

document.addEventListener("DOMContentLoaded", () => {
  initDynamicWhatsAppLinks();
  initNavbarScroll();
  initMobileMenu();
  initSmoothScroll();
  initPortfolioFilter();
  initLightbox();
  initFaqAccordion();
  initScrollReveal();
  initBackToTop();
  initContactForm();
});

/* --------------------------------------------------------------------------
   1. Inisialisasi Tombol WhatsApp Dinamis dari SITE_CONFIG
   -------------------------------------------------------------------------- */
function initDynamicWhatsAppLinks() {
  if (typeof buildWhatsAppUrl !== "function") return;

  const waLinks = document.querySelectorAll("[data-wa-service]");
  waLinks.forEach((link) => {
    const serviceKey = link.getAttribute("data-wa-service") || "general";
    link.setAttribute("href", buildWhatsAppUrl(serviceKey));
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
  });
}

/* --------------------------------------------------------------------------
   2. Navbar Sticky & Perubahan Tampilan Saat Scroll
   -------------------------------------------------------------------------- */
function initNavbarScroll() {
  const navbar = document.querySelector(".navbar");
  if (!navbar) return;

  const updateNavbarState = () => {
    if (window.scrollY > 40) {
      navbar.classList.add("is-scrolled");
    } else {
      navbar.classList.remove("is-scrolled");
    }
  };

  updateNavbarState();
  window.addEventListener("scroll", updateNavbarState, { passive: true });
}

/* --------------------------------------------------------------------------
   3. Responsive Mobile Navigation (Hamburger Drawer)
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const toggleBtn = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const brandName = document.querySelector(".brand__name");
  if (!toggleBtn || !navMenu) return;

  const closeMenu = () => {
    toggleBtn.classList.remove("is-open");
    navMenu.classList.remove("is-open");
    toggleBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    if (brandName) brandName.classList.remove("brand__name--open");
  };

  toggleBtn.addEventListener("click", () => {
    const isOpening = !navMenu.classList.contains("is-open");
    toggleBtn.classList.toggle("is-open", isOpening);
    navMenu.classList.toggle("is-open", isOpening);
    toggleBtn.setAttribute("aria-expanded", String(isOpening));
    document.body.style.overflow = isOpening ? "hidden" : "";
    if (brandName) brandName.classList.toggle("brand__name--open", isOpening);
  });

  // Tutup menu saat tautan di dalam drawer diklik
  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Tutup menu saat tombol Escape ditekan
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
      closeMenu();
    }
  });
}

/* --------------------------------------------------------------------------
   4. Smooth Scrolling untuk Anchor Links
   -------------------------------------------------------------------------- */
function initSmoothScroll() {
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  anchorLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      event.preventDefault();
      const navHeight = 84;
      const topPos =
        targetEl.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({
        top: Math.max(0, topPos),
        behavior: "smooth",
      });
    });
  });
}

/* --------------------------------------------------------------------------
   5. Portfolio Filtering Berdasarkan Kategori
   -------------------------------------------------------------------------- */
function initPortfolioFilter() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const portfolioItems = document.querySelectorAll(".portfolio-item");
  if (!filterButtons.length || !portfolioItems.length) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedCategory = btn.getAttribute("data-filter") || "all";

      // Perbarui status tombol aktif
      filterButtons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      // Tampilkan atau sembunyikan kartu portofolio
      portfolioItems.forEach((item) => {
        const itemCategory = item.getAttribute("data-category");
        const shouldShow =
          selectedCategory === "all" || itemCategory === selectedCategory;

        if (shouldShow) {
          item.classList.remove("is-hidden");
        } else {
          item.classList.add("is-hidden");
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   6. Image Lightbox Gallery
   -------------------------------------------------------------------------- */
function initLightbox() {
  const lightbox = document.getElementById("portfolio-lightbox");
  const galleryItems = Array.from(document.querySelectorAll(".portfolio-item"));
  if (!lightbox || !galleryItems.length) return;

  const imgEl = lightbox.querySelector(".lightbox__image");
  const catEl = lightbox.querySelector(".lightbox__cat");
  const titleEl = lightbox.querySelector(".lightbox__title");
  const metaEl = lightbox.querySelector(".lightbox__meta");
  const closeBtn = lightbox.querySelector(".lightbox__close");
  const prevBtn = lightbox.querySelector(".lightbox__prev");
  const nextBtn = lightbox.querySelector(".lightbox__next");

  let visibleItems = [];
  let currentIndex = 0;

  const updateLightboxContent = (index) => {
    const item = visibleItems[index];
    if (!item) return;

    const img = item.querySelector(".portfolio-item__img");
    const cat = item.querySelector(".portfolio-item__cat");
    const title = item.querySelector(".portfolio-item__title");
    const meta = item.querySelector(".portfolio-item__meta");

    imgEl.src = img ? img.getAttribute("src") : "";
    imgEl.alt = img ? img.getAttribute("alt") : "";
    catEl.textContent = cat ? cat.textContent : "";
    titleEl.textContent = title ? title.textContent : "";
    metaEl.textContent = meta ? meta.textContent : "";
  };

  const openLightbox = (clickedItem) => {
    visibleItems = galleryItems.filter(
      (item) => !item.classList.contains("is-hidden")
    );
    currentIndex = Math.max(0, visibleItems.indexOf(clickedItem));
    updateLightboxContent(currentIndex);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  const showNext = () => {
    if (!visibleItems.length) return;
    currentIndex = (currentIndex + 1) % visibleItems.length;
    updateLightboxContent(currentIndex);
  };

  const showPrev = () => {
    if (!visibleItems.length) return;
    currentIndex =
      (currentIndex - 1 + visibleItems.length) % visibleItems.length;
    updateLightboxContent(currentIndex);
  };

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => openLightbox(item));
    item.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLightbox(item);
      }
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  if (prevBtn) prevBtn.addEventListener("click", showPrev);
  if (nextBtn) nextBtn.addEventListener("click", showNext);

  // Tutup lightbox saat klik area backdrop gelap
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  // Navigasi keyboard saat lightbox terbuka
  document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("is-open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowRight") showNext();
    if (event.key === "ArrowLeft") showPrev();
  });
}

/* --------------------------------------------------------------------------
   7. FAQ Accordion
   -------------------------------------------------------------------------- */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll(".faq-item");
  if (!faqItems.length) return;

  faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    const panel = item.querySelector(".faq-panel");
    if (!trigger || !panel) return;

    // Set initial open state jika ada class .is-open pada HTML
    if (item.classList.contains("is-open")) {
      panel.style.maxHeight = `${panel.scrollHeight}px`;
    }

    trigger.addEventListener("click", () => {
      const isCurrentlyOpen = item.classList.contains("is-open");

      // Tutup item lain agar accordion rapi dan mudah dibaca
      faqItems.forEach((other) => {
        if (other !== item) {
          other.classList.remove("is-open");
          const otherBtn = other.querySelector(".faq-trigger");
          const otherPanel = other.querySelector(".faq-panel");
          if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
          if (otherPanel) otherPanel.style.maxHeight = null;
        }
      });

      item.classList.toggle("is-open", !isCurrentlyOpen);
      trigger.setAttribute("aria-expanded", String(!isCurrentlyOpen));
      panel.style.maxHeight = !isCurrentlyOpen
        ? `${panel.scrollHeight}px`
        : null;
    });
  });
}

/* --------------------------------------------------------------------------
   8. Scroll Reveal Animation
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal");
  if (!revealElements.length) return;

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   9. Back to Top Button
   -------------------------------------------------------------------------- */
function initBackToTop() {
  const backToTopBtn = document.getElementById("back-to-top");
  if (!backToTopBtn) return;

  const toggleVisibility = () => {
    if (window.scrollY > 420) {
      backToTopBtn.classList.add("is-visible");
    } else {
      backToTopBtn.classList.remove("is-visible");
    }
  };

  toggleVisibility();
  window.addEventListener("scroll", toggleVisibility, { passive: true });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

/* --------------------------------------------------------------------------
   10. Validasi Form Konsultasi & Pengiriman Pesan Otomatis ke WhatsApp
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById("consultation-form");
  if (!form) return;

  const nameInput = document.getElementById("client-name");
  const phoneInput = document.getElementById("client-whatsapp");
  const serviceInput = document.getElementById("project-service");
  const locationInput = document.getElementById("project-location");
  const detailInput = document.getElementById("project-detail");
  const feedbackEl = document.getElementById("form-feedback");

  // Preselect layanan dari query parameter URL jika ada (contoh: ?layanan=kolam-renang)
  const params = new URLSearchParams(window.location.search);
  const serviceParam = params.get("layanan");
  if (serviceParam && serviceInput) {
    if (serviceParam === "perumahan") {
      serviceInput.value = "Perumahan";
    } else if (serviceParam === "kolam-renang") {
      serviceInput.value = "Kolam Renang";
    }
  }

  const setFieldError = (input, message) => {
    const errorEl = form.querySelector(`[data-error-for="${input.id}"]`);
    if (message) {
      input.classList.add("is-invalid");
      if (errorEl) errorEl.textContent = message;
    } else {
      input.classList.remove("is-invalid");
      if (errorEl) errorEl.textContent = "";
    }
  };

  // Bersihkan status error saat pengguna mulai mengetik
  [nameInput, phoneInput, serviceInput, locationInput, detailInput].forEach(
    (input) => {
      if (!input) return;
      input.addEventListener("input", () => setFieldError(input, ""));
      input.addEventListener("change", () => setFieldError(input, ""));
    }
  );

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let isValid = true;

    // Validasi Nama
    const nameVal = nameInput.value.trim();
    if (nameVal.length < 3) {
      setFieldError(nameInput, "Mohon masukkan nama lengkap minimal 3 karakter.");
      isValid = false;
    } else {
      setFieldError(nameInput, "");
    }

    // Validasi Nomor WhatsApp (minimal 9 digit angka)
    const rawPhone = phoneInput.value.trim();
    const digitsOnly = rawPhone.replace(/[^0-9]/g, "");
    if (digitsOnly.length < 9 || digitsOnly.length > 15) {
      setFieldError(
        phoneInput,
        "Mohon masukkan nomor WhatsApp yang valid (9–15 digit angka)."
      );
      isValid = false;
    } else {
      setFieldError(phoneInput, "");
    }

    // Validasi Layanan
    const serviceVal = serviceInput.value.trim();
    if (!serviceVal) {
      setFieldError(serviceInput, "Pilih jenis layanan yang Anda butuhkan.");
      isValid = false;
    } else {
      setFieldError(serviceInput, "");
    }

    // Validasi Lokasi Proyek
    const locationVal = locationInput.value.trim();
    if (locationVal.length < 3) {
      setFieldError(
        locationInput,
        "Mohon sebutkan kota atau lokasi proyek Anda."
      );
      isValid = false;
    } else {
      setFieldError(locationInput, "");
    }

    // Validasi Deskripsi Proyek
    const detailVal = detailInput.value.trim();
    if (detailVal.length < 15) {
      setFieldError(
        detailInput,
        "Mohon jelaskan kebutuhan proyek secara singkat (minimal 15 karakter)."
      );
      isValid = false;
    } else {
      setFieldError(detailInput, "");
    }

    if (!isValid) return;

    // Susun pesan WhatsApp terstruktur
    const formattedMessage = [
      `Halo Tim ${SITE_CONFIG.companyName}, saya ingin mengajukan konsultasi proyek melalui website.`,
      "",
      `*Nama Lengkap:* ${nameVal}`,
      `*Nomor WhatsApp:* ${rawPhone}`,
      `*Layanan Dipilih:* ${serviceVal}`,
      `*Lokasi Proyek:* ${locationVal}`,
      `*Kebutuhan Proyek:*`,
      detailVal,
      "",
      "Mohon informasi lebih lanjut terkait jadwal survei dan estimasi pengerjaan. Terima kasih.",
    ].join("\n");

    const serviceKey =
      serviceVal === "Kolam Renang" ? "kolam-renang" : "perumahan";
    const waUrl = buildWhatsAppUrl(serviceKey, formattedMessage);

    if (feedbackEl) {
      feedbackEl.className = "form-feedback is-success";
      feedbackEl.textContent =
        "Data konsultasi siap dikirim. Membuka WhatsApp resmi kami...";
    }

    window.open(waUrl, "_blank", "noopener,noreferrer");
  });
}
