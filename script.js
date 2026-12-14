/* ==========================================================================
   Esakki Raj Portfolio — Interactive Features & Animations
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initScrollProgress();
  initActiveSectionHighlight();
  initCursorSpotlight();
  initTypingEffect();
  initCodeTabs();
  initScrollReveal();
  initProjectFilters();
  initProjectModal();
  initCopyEmail();
  initContactForm();
  initFooterYear();
});

/* ---------------- 1. Sticky Navbar & Mobile Drawer ---------------- */
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = navMenu.querySelectorAll("a");

  const updateNavbarStyle = () => {
    if (window.scrollY > 20) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  };

  updateNavbarStyle();
  window.addEventListener("scroll", updateNavbarStyle, { passive: true });

  const closeMenu = () => {
    navMenu.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("open")) {
      closeMenu();
    }
  });
}

/* ---------------- 2. Scroll Progress Indicator ---------------- */
function initScrollProgress() {
  const progressBar = document.getElementById("scrollProgress");

  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
  };

  updateProgress();
  window.addEventListener("scroll", updateProgress, { passive: true });
}

/* ---------------- 3. Active Nav Link on Scroll ---------------- */
function initActiveSectionHighlight() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = entry.target.getAttribute("id");

        navLinks.forEach((link) => {
          const matches = link.getAttribute("href") === `#${activeId}`;
          link.classList.toggle("active", matches);
        });
      });
    },
    {
      rootMargin: "-40% 0px -45% 0px",
      threshold: 0
    }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ---------------- 4. Subtle Cursor Spotlight ---------------- */
function initCursorSpotlight() {
  const spotlight = document.getElementById("cursorSpotlight");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;

  if (!spotlight || prefersReducedMotion || isTouchDevice) return;

  window.addEventListener(
    "mousemove",
    (event) => {
      spotlight.style.opacity = "1";
      spotlight.style.left = `${event.clientX}px`;
      spotlight.style.top = `${event.clientY}px`;
    },
    { passive: true }
  );

  document.addEventListener("mouseleave", () => {
    spotlight.style.opacity = "0";
  });
}

/* ---------------- 5. Hero Role Typing Animation ---------------- */
function initTypingEffect() {
  const roleElement = document.getElementById("typingRole");
  if (!roleElement) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const roles = [
    "Frontend Builder",
    "UI Problem Solver",
    "B.Tech Graduate",
    "JavaScript Enthusiast"
  ];

  if (prefersReducedMotion) {
    roleElement.textContent = roles[0];
    return;
  }

  let roleIndex = 0;
  let charIndex = roles[0].length;
  let isDeleting = true;

  const tick = () => {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      charIndex -= 1;
      roleElement.textContent = currentRole.slice(0, charIndex);

      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(tick, 400);
        return;
      }
      setTimeout(tick, 45);
    } else {
      charIndex += 1;
      roleElement.textContent = currentRole.slice(0, charIndex);

      if (charIndex === currentRole.length) {
        isDeleting = true;
        setTimeout(tick, 1800);
        return;
      }
      setTimeout(tick, 85);
    }
  };

  setTimeout(tick, 1800);
}

/* ---------------- 6. Hero Interactive Code Tabs ---------------- */
function initCodeTabs() {
  const tabs = document.querySelectorAll(".code-tab");
  const panels = document.querySelectorAll(".code-panel");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetKey = tab.dataset.tab;

      tabs.forEach((btn) => {
        const isActive = btn === tab;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-selected", String(isActive));
      });

      panels.forEach((panel) => {
        panel.classList.toggle("active", panel.id === `tab-${targetKey}`);
      });
    });
  });
}

/* ---------------- 7. Scroll Reveal & Skill Bar Animation ---------------- */
function initScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");

        if (entry.target.classList.contains("skill-card")) {
          entry.target.classList.add("animated");
        }

        obs.unobserve(entry.target);
      });
    },
    {
      threshold: 0.14,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/* ---------------- 8. Project Category Filter ---------------- */
function initProjectFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedFilter = button.dataset.filter;

      filterButtons.forEach((btn) => btn.classList.toggle("active", btn === button));

      projectCards.forEach((card) => {
        const category = card.dataset.category;
        const shouldShow = selectedFilter === "all" || category === selectedFilter;
        card.classList.toggle("hidden", !shouldShow);

        if (shouldShow) {
          card.classList.add("visible");
        }
      });
    });
  });
}

/* ---------------- 9. Project Preview Modal ---------------- */
function initProjectModal() {
  const modal = document.getElementById("projectModal");
  const closeBtn = document.getElementById("modalCloseBtn");
  const demoButtons = document.querySelectorAll(".project-demo-btn");

  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");
  const modalFeatures = document.getElementById("modalFeatures");
  const modalTech = document.getElementById("modalTech");
  const modalLiveUrl = document.getElementById("modalLiveUrl");
  const modalGithubUrl = document.getElementById("modalGithubUrl");

  const projectData = {
    finpulse: {
      category: "JavaScript App",
      title: "FinPulse Expense Tracker",
      description:
        "A clean dark-mode expense management application designed to log income and expenses, compute category summaries in real time, and persist user data locally.",
      features: [
        "Real-time balance, income, and expense summary calculations",
        "Category filtering and instant search across transactions",
        "Automatic persistence using browser LocalStorage",
        "Responsive layout optimized for desktop and mobile"
      ],
      tech: ["HTML5", "CSS Grid", "JavaScript ES6", "LocalStorage"],
      liveUrl: "https://esakkiraj-finpulse.example.com",
      githubUrl: "https://github.com/esakkiraj/finpulse-expense-tracker"
    },
    taskflow: {
      category: "JavaScript App",
      title: "TaskFlow Kanban Board",
      description:
        "A lightweight productivity board that organizes daily tasks across To-Do, In Progress, and Completed columns with priority indicators.",
      features: [
        "Create, move, and delete tasks across workflow columns",
        "Priority color tags and live keyword search",
        "Smooth DOM updates without external frameworks",
        "Keyboard-friendly controls and clean dark UI"
      ],
      tech: ["HTML5", "CSS Flexbox", "Vanilla JavaScript", "DOM Events"],
      liveUrl: "https://esakkiraj-taskflow.example.com",
      githubUrl: "https://github.com/esakkiraj/taskflow-kanban-board"
    },
    novacloud: {
      category: "Responsive UI",
      title: "NovaCloud SaaS Landing",
      description:
        "A modern SaaS product showcase featuring gradient accents, responsive pricing comparison cards, and interactive FAQ accordions.",
      features: [
        "Monthly / Annual billing toggle powered by JavaScript",
        "Responsive multi-column feature and pricing grid",
        "Smooth scroll navigation and subtle hover elevation",
        "Accessible semantic structure and contrast ratios"
      ],
      tech: ["HTML5", "CSS3 Animations", "JavaScript", "Responsive Grid"],
      liveUrl: "https://esakkiraj-novacloud.example.com",
      githubUrl: "https://github.com/esakkiraj/novacloud-landing-page"
    },
    weathersphere: {
      category: "Responsive UI",
      title: "WeatherSphere Forecast UI",
      description:
        "A sleek weather dashboard interface featuring location search, temperature unit toggle (°C / °F), and a structured 5-day forecast layout.",
      features: [
        "Dynamic city lookup UI with instant unit conversion",
        "Glassmorphic weather metric cards for humidity and wind",
        "Clean error handling states and responsive layout",
        "Structured for seamless REST weather API integration"
      ],
      tech: ["HTML5", "Glassmorphism CSS", "JavaScript", "Fetch API Ready"],
      liveUrl: "https://esakkiraj-weathersphere.example.com",
      githubUrl: "https://github.com/esakkiraj/weathersphere-ui"
    }
  };

  let lastFocusedTrigger = null;

  const openModal = (projectKey, triggerEl) => {
    const project = projectData[projectKey];
    if (!project) return;

    lastFocusedTrigger = triggerEl;
    modalCategory.textContent = project.category;
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;

    modalFeatures.innerHTML = "";
    project.features.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      modalFeatures.appendChild(li);
    });

    modalTech.innerHTML = "";
    project.tech.forEach((tag) => {
      const span = document.createElement("span");
      span.textContent = tag;
      modalTech.appendChild(span);
    });

    modalLiveUrl.href = project.liveUrl;
    modalGithubUrl.href = project.githubUrl;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };

  const closeModal = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
    }
  };

  demoButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(btn.dataset.project, btn);
    });
  });

  closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });
}

/* ---------------- 10. Copy Email Button & Toast ---------------- */
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toast.hideTimer);
  toast.hideTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}

function initCopyEmail() {
  const copyBtn = document.getElementById("copyEmailBtn");
  const email = "esakkiraj.dev@example.com";

  if (!copyBtn) return;

  copyBtn.addEventListener("click", async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const tempInput = document.createElement("input");
        tempInput.value = email;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
      }
      copyBtn.textContent = "Copied!";
      showToast("Email copied to clipboard!");
      setTimeout(() => {
        copyBtn.textContent = "Copy";
      }, 2000);
    } catch {
      showToast("Copy failed — please use esakkiraj.dev@example.com");
    }
  });
}

/* ---------------- 11. Contact Form Validation & Submit ---------------- */
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const nameInput = document.getElementById("nameInput");
  const emailInput = document.getElementById("emailInput");
  const subjectInput = document.getElementById("subjectInput");
  const messageInput = document.getElementById("messageInput");
  const formStatus = document.getElementById("formStatus");

  const setFieldError = (input, errorId, message) => {
    const errorEl = document.getElementById(errorId);
    input.classList.toggle("invalid", Boolean(message));
    errorEl.textContent = message;
  };

  const validateForm = () => {
    let isValid = true;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nameInput.value.trim().length < 2) {
      setFieldError(nameInput, "nameError", "Please enter your name (at least 2 characters).");
      isValid = false;
    } else {
      setFieldError(nameInput, "nameError", "");
    }

    if (!emailPattern.test(emailInput.value.trim())) {
      setFieldError(emailInput, "emailError", "Please enter a valid email address.");
      isValid = false;
    } else {
      setFieldError(emailInput, "emailError", "");
    }

    if (subjectInput.value.trim().length < 3) {
      setFieldError(subjectInput, "subjectError", "Please add a short subject.");
      isValid = false;
    } else {
      setFieldError(subjectInput, "subjectError", "");
    }

    if (messageInput.value.trim().length < 10) {
      setFieldError(messageInput, "messageError", "Please write a message (at least 10 characters).");
      isValid = false;
    } else {
      setFieldError(messageInput, "messageError", "");
    }

    return isValid;
  };

  [nameInput, emailInput, subjectInput, messageInput].forEach((field) => {
    field.addEventListener("input", () => {
      if (field.classList.contains("invalid")) {
        validateForm();
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.className = "form-status";
    formStatus.textContent = "";

    if (!validateForm()) return;

    const senderName = nameInput.value.trim();
    formStatus.classList.add("success");
    formStatus.textContent = `Thanks, ${senderName}! Your message has been validated and prepared (demo mode — no backend connected).`;
    showToast("Message sent successfully!");
    form.reset();
  });
}

/* ---------------- 12. Footer Dynamic Year ---------------- */
function initFooterYear() {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}
