document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.getElementById("nav-menu");

  function closeNavMenu() {
    if (!navToggle || !navMenu) return;
    navToggle.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Abrir menu");
    navMenu.classList.remove("is-open");
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");
      navToggle.classList.toggle("is-open", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNavMenu);
    });
  }

  // Inicializa animações
  AOS.init({
    duration: 800,
    once: true,
    easing: "ease-in-out",
  });

  // Scroll Suave
  const header = document.getElementById("header");

  function getHeaderHeight() {
    return header ? header.offsetHeight + 8 : 100;
  }

  function updateHeaderHeight() {
    if (header) {
      document.documentElement.style.setProperty(
        "--header-height",
        `${header.offsetHeight}px`,
      );
    }
  }

  updateHeaderHeight();
  window.addEventListener("resize", updateHeaderHeight);

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        window.scrollTo({
          top: target.offsetTop - getHeaderHeight(),
          behavior: "smooth",
        });
      }
    });
  });

  // Efeito de Header ao rolar
  window.addEventListener("scroll", () => {
    if (!header) return;
    if (window.scrollY > 50) {
      header.style.padding = "10px 0";
      header.style.boxShadow = "0 4px 16px rgba(26, 45, 92, 0.12)";
    } else {
      header.style.padding = "12px 0";
      header.style.boxShadow = "0 2px 12px rgba(26, 45, 92, 0.08)";
    }
    updateHeaderHeight();
  });

  // Envio de formulário via WhatsApp
  const contactForm = document.getElementById("contactForm");
  const whatsappNumber = contactForm?.dataset.whatsapp || "";

  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = new FormData(contactForm);
    const nome = String(formData.get("nome") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const tipoObra = String(formData.get("tipo-obra") || "").trim();
    const mensagem = String(formData.get("mensagem") || "").trim();

    const texto = [
      "Olá! Gostaria de solicitar um orçamento.",
      "",
      `*Nome:* ${nome}`,
      `*E-mail:* ${email}`,
      `*Tipo de obra:* ${tipoObra}`,
      `*Projeto:* ${mensagem}`,
      "",
      "Enviado via escadadejaco.com.br",
    ].join("\n");

    const whatsappUrl = whatsappNumber
      ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(texto)}`
      : `https://wa.me/?text=${encodeURIComponent(texto)}`;

    if (typeof gtag === "function") {
      gtag("event", "generate_lead", {
        event_category: "contato",
        event_label: tipoObra,
      });
    }

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    contactForm.reset();
  });

  // Modal de vídeo: abrir ao clicar no card, assistir no centro da tela
  const videoModal = document.getElementById("videoModal");
  const modalPlayer = document.querySelector(".video-modal-player");
  const modalBackdrop = document.querySelector(".video-modal-backdrop");
  const modalCloseBtn = document.querySelector(".video-modal-close");

  function openVideoModal(src) {
    if (!modalPlayer || !videoModal) return;
    modalPlayer.src = src;
    videoModal.classList.add("is-open");
    videoModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalPlayer.play();
    modalCloseBtn.focus();
  }

  function closeVideoModal() {
    if (!modalPlayer || !videoModal) return;
    modalPlayer.pause();
    modalPlayer.removeAttribute("src");
    modalPlayer.load();
    videoModal.classList.remove("is-open");
    videoModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".video-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const video = btn.querySelector(".video-thumb source");
      if (video && video.src) openVideoModal(video.src);
    });
  });

  if (modalBackdrop) modalBackdrop.addEventListener("click", closeVideoModal);
  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeVideoModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && videoModal.classList.contains("is-open")) {
      closeVideoModal();
    }
  });
});
