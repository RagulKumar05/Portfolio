/* ==========================================================================
   Ragul Kumar H — Interactive 3D Portfolio Routing & Spatial Stage
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const ROUTES = [
    "home",
    "about",
    "skills",
    "projects",
    "education",
    "professional-development",
    "contact",
  ];

  const ROUTE_META = {
    home: {
      title: "Ragul Kumar H | Information Technology Student & Aspiring Software Developer",
      hash: "#/",
      path: "/",
    },
    about: {
      title: "About Me | Ragul Kumar H",
      hash: "#/about",
      path: "/about",
    },
    skills: {
      title: "Technical Skills | Ragul Kumar H",
      hash: "#/skills",
      path: "/skills",
    },
    projects: {
      title: "Software Projects | Ragul Kumar H",
      hash: "#/projects",
      path: "/projects",
    },
    education: {
      title: "Education | Ragul Kumar H",
      hash: "#/education",
      path: "/education",
    },
    "professional-development": {
      title: "Professional Development | Ragul Kumar H",
      hash: "#/professional-development",
      path: "/professional-development",
    },
    contact: {
      title: "Contact | Ragul Kumar H",
      hash: "#/contact",
      path: "/contact",
    },
  };

  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const scenes = new Map(
    Array.from(document.querySelectorAll(".scene[data-scene]")).map((el) => [
      el.dataset.scene,
      el,
    ])
  );

  let currentRoute = "home";
  let isTransitioning = false;
  let transitionTimer = null;

  /* ------------------------------------------------------------------------
     Route Parsing & History API Integration
     ------------------------------------------------------------------------ */
  const normalizeRoute = (raw) => {
    if (!raw) return "home";
    const cleaned = raw
      .replace(/^#/, "")
      .replace(/^\/+|\/+$/g, "")
      .toLowerCase();
    if (!cleaned) return "home";
    return ROUTES.includes(cleaned) ? cleaned : "home";
  };

  const getRouteFromLocation = () => {
    if (window.location.hash) {
      return normalizeRoute(window.location.hash);
    }
    const pathname = window.location.pathname;
    if (pathname && pathname !== "/" && pathname !== "/index.html") {
      return normalizeRoute(pathname);
    }
    return "home";
  };

  const updateActiveNav = (route) => {
    navLinks.forEach((link) => {
      const isMatch = link.dataset.route === route;
      link.classList.toggle("active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const setMenuOpen = (isOpen) => {
    if (!navToggle || !primaryNav) return;
    navToggle.setAttribute("aria-expanded", String(isOpen));
    primaryNav.classList.toggle("open", isOpen);
  };

  const navigateTo = (targetRoute, { push = true, immediate = false } = {}) => {
    const nextRoute = ROUTES.includes(targetRoute) ? targetRoute : "home";
    setMenuOpen(false);

    if (push) {
      const nextHash = ROUTE_META[nextRoute].hash;
      if (window.location.hash !== nextHash) {
        window.history.pushState({ route: nextRoute }, "", nextHash);
      }
    }

    document.title = ROUTE_META[nextRoute].title;
    document.body.dataset.activeScene = nextRoute;
    updateActiveNav(nextRoute);

    if (nextRoute === currentRoute && !immediate) {
      return;
    }

    const outgoingScene = scenes.get(currentRoute);
    const incomingScene = scenes.get(nextRoute);
    if (!incomingScene) return;

    const oldIndex = ROUTES.indexOf(currentRoute);
    const newIndex = ROUTES.indexOf(nextRoute);
    const direction =
      nextRoute === "home" || newIndex < oldIndex ? "backward" : "forward";

    if (transitionTimer) {
      window.clearTimeout(transitionTimer);
      transitionTimer = null;
    }

    // Reset all non-involved scenes cleanly
    scenes.forEach((sceneEl, key) => {
      if (key !== currentRoute && key !== nextRoute) {
        sceneEl.classList.remove(
          "is-active",
          "is-entering-forward",
          "is-entering-backward",
          "is-exiting-forward",
          "is-exiting-backward"
        );
        sceneEl.hidden = true;
      }
    });

    if (immediate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (outgoingScene && outgoingScene !== incomingScene) {
        outgoingScene.classList.remove("is-active");
        outgoingScene.hidden = true;
      }
      incomingScene.hidden = false;
      incomingScene.scrollTop = 0;
      incomingScene.classList.remove(
        "is-entering-forward",
        "is-entering-backward",
        "is-exiting-forward",
        "is-exiting-backward"
      );
      incomingScene.classList.add("is-active");
      currentRoute = nextRoute;
      return;
    }

    isTransitioning = true;
    const enterClass =
      direction === "forward" ? "is-entering-forward" : "is-entering-backward";
    const exitClass =
      direction === "forward" ? "is-exiting-forward" : "is-exiting-backward";

    incomingScene.hidden = false;
    incomingScene.scrollTop = 0;
    incomingScene.classList.remove(
      "is-active",
      "is-entering-forward",
      "is-entering-backward",
      "is-exiting-forward",
      "is-exiting-backward"
    );
    incomingScene.classList.add(enterClass);

    // Force layout before triggering 3D transition
    void incomingScene.offsetWidth;

    window.requestAnimationFrame(() => {
      if (outgoingScene && outgoingScene !== incomingScene) {
        outgoingScene.classList.remove("is-active");
        outgoingScene.classList.add(exitClass);
      }

      incomingScene.classList.remove(enterClass);
      incomingScene.classList.add("is-active");

      const heading = incomingScene.querySelector("h1, h2");
      if (heading) {
        heading.setAttribute("tabindex", "-1");
        heading.focus({ preventScroll: true });
      }
    });

    transitionTimer = window.setTimeout(() => {
      if (outgoingScene && outgoingScene !== incomingScene) {
        outgoingScene.classList.remove(
          "is-exiting-forward",
          "is-exiting-backward"
        );
        outgoingScene.hidden = true;
      }
      isTransitioning = false;
      transitionTimer = null;
    }, 460);

    currentRoute = nextRoute;
  };

  // Intercept internal route clicks
  document.addEventListener("click", (event) => {
    const routeTrigger = event.target.closest("[data-route]");
    if (routeTrigger) {
      event.preventDefault();
      navigateTo(routeTrigger.dataset.route, { push: true });
      return;
    }

    const backTrigger = event.target.closest('[data-action="back"]');
    if (backTrigger) {
      event.preventDefault();
      if (window.history.length > 1) {
        window.history.back();
      } else {
        navigateTo("home", { push: true });
      }
    }
  });

  // Browser Back / Forward support
  window.addEventListener("popstate", () => {
    const route = getRouteFromLocation();
    navigateTo(route, { push: false });
  });

  window.addEventListener("hashchange", () => {
    const route = getRouteFromLocation();
    if (route !== currentRoute) {
      navigateTo(route, { push: false });
    }
  });

  // Initialize starting route from URL
  const initialRoute = getRouteFromLocation();
  if (!window.location.hash && initialRoute === "home") {
    window.history.replaceState({ route: "home" }, "", ROUTE_META.home.hash);
  }
  navigateTo(initialRoute, { push: false, immediate: true });

  /* ------------------------------------------------------------------------
     Mobile Hamburger Menu
     ------------------------------------------------------------------------ */
  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isExpanded);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    });

    document.addEventListener("click", (event) => {
      if (
        primaryNav.classList.contains("open") &&
        !primaryNav.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Skills Matrix Interactive Filtering (Click / Tap Driven)
     ------------------------------------------------------------------------ */
  const skillFilterBtns = Array.from(
    document.querySelectorAll("[data-skill-filter]")
  );
  const skillCards = Array.from(document.querySelectorAll("[data-skill-cat]"));

  const applySkillFilter = (category) => {
    skillFilterBtns.forEach((btn) => {
      const active = btn.dataset.skillFilter === category;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    skillCards.forEach((card) => {
      if (category === "all") {
        card.classList.remove("is-dimmed", "is-highlighted");
      } else if (card.dataset.skillCat === category) {
        card.classList.remove("is-dimmed");
        card.classList.add("is-highlighted");
      } else {
        card.classList.remove("is-highlighted");
        card.classList.add("is-dimmed");
      }
    });
  };

  skillFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      applySkillFilter(btn.dataset.skillFilter);
    });
  });

  /* ------------------------------------------------------------------------
     Projects 3D Deck Switcher
     ------------------------------------------------------------------------ */
  const projectCards = Array.from(
    document.querySelectorAll("[data-project-card]")
  );
  const projectPills = Array.from(
    document.querySelectorAll("[data-project-index]")
  );
  const prevProjectBtn = document.getElementById("prev-project-btn");
  const nextProjectBtn = document.getElementById("next-project-btn");
  let activeProjectIndex = 0;

  const setActiveProject = (index) => {
    const total = projectCards.length;
    if (total === 0) return;

    activeProjectIndex = ((index % total) + total) % total;
    const prevIdx = (activeProjectIndex - 1 + total) % total;
    const nextIdx = (activeProjectIndex + 1) % total;

    projectPills.forEach((pill) => {
      const isMatch = Number(pill.dataset.projectIndex) === activeProjectIndex;
      pill.classList.toggle("is-active", isMatch);
    });

    projectCards.forEach((card, i) => {
      card.classList.remove("is-focused", "is-prev", "is-next");
      if (i === activeProjectIndex) {
        card.classList.add("is-focused");
      } else if (i === prevIdx) {
        card.classList.add("is-prev");
      } else if (i === nextIdx) {
        card.classList.add("is-next");
      }
    });
  };

  projectPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      setActiveProject(Number(pill.dataset.projectIndex));
    });
  });

  projectCards.forEach((card, i) => {
    card.addEventListener("click", () => {
      if (i !== activeProjectIndex) {
        setActiveProject(i);
      }
    });
  });

  if (prevProjectBtn) {
    prevProjectBtn.addEventListener("click", () => {
      setActiveProject(activeProjectIndex - 1);
    });
  }

  if (nextProjectBtn) {
    nextProjectBtn.addEventListener("click", () => {
      setActiveProject(activeProjectIndex + 1);
    });
  }

  setActiveProject(0);

  /* ------------------------------------------------------------------------
     Copy Email Helper
     ------------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.email;
      if (!email) return;

      const originalLabel = copyEmailBtn.textContent;
      try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = "Copied!";
      } catch {
        copyEmailBtn.textContent = email;
      }

      window.setTimeout(() => {
        copyEmailBtn.textContent = originalLabel;
      }, 2000);
    });
  }

  /* ------------------------------------------------------------------------
     Lightweight Ambient 3D Particle Depth Field
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById("spatial-canvas");
  if (
    canvas &&
    canvas.getContext &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let animFrame = null;

    const PARTICLE_COUNT = 26;
    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random(),
      y: Math.random(),
      z: Math.random() * 0.8 + 0.2,
      vx: (Math.random() - 0.5) * 0.00025,
      vy: (Math.random() - 0.5) * 0.0002,
      r: Math.random() * 2.2 + 1.2,
    }));

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = () => {
      if (document.hidden) {
        animFrame = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx * (isTransitioning ? 4 : 1);
        p.y += p.vy * (isTransitioning ? 4 : 1);

        if (p.x < 0) p.x = 1;
        if (p.x > 1) p.x = 0;
        if (p.y < 0) p.y = 1;
        if (p.y > 1) p.y = 0;

        const px = p.x * width;
        const py = p.y * height;
        const radius = p.r * p.z;

        ctx.beginPath();
        ctx.arc(px, py, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(40, 116, 240, ${0.18 + p.z * 0.24})`;
        ctx.fill();
      }

      animFrame = window.requestAnimationFrame(drawFrame);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && animFrame === null) {
        animFrame = window.requestAnimationFrame(drawFrame);
      }
    });
    animFrame = window.requestAnimationFrame(drawFrame);
  }
});
