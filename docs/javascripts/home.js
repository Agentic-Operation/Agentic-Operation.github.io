(() => {
  const THREE_URL = "https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js";
  const DOMAIN_DETAILS = {
    enterprise: {
      kicker: "DOMAIN 01 · ENTERPRISE MODEL",
      title: "Outcomes, capabilities and decision rights",
      description: "Start with the work to be done and how value is created across a coordinated human and non-human workforce.",
      links: [
        ["Evaluator and leadership path", "personas/evaluators/"],
        ["Operating model foundations", "about/"]
      ]
    },
    management: {
      kicker: "DOMAIN 02 · AGENT MANAGEMENT",
      title: "Define, onboard and discover agents",
      description: "The agent triad connects a profile, its bootstrap configuration and its discoverable card.",
      links: [
        ["Triad overview", "specs/triad/"],
        ["Spec-443 · Define", "specs/spec-443/"],
        ["Spec-444 · Onboard", "specs/spec-444/"],
        ["Spec-445 · Source", "specs/spec-445/"]
      ]
    },
    engineering: {
      kicker: "DOMAIN 03 · ENGINEERING & EXECUTION",
      title: "Connect procedures with runtime services",
      description: "Explore orchestration, model and tool dependencies, and runtime services that coordinate authorized work.",
      links: [
        ["Runtime services", "services/"],
        ["Agentic Operating Procedure relationship", "about/#relationship-with-agentic-operating-procedure-aop"]
      ]
    },
    governance: {
      kicker: "DOMAIN 04 · GOVERNANCE & ASSURANCE",
      title: "Bound authority and retain evidence",
      description: "Identity, delegated authority, policy, conformance and operational evidence work together across the lifecycle.",
      links: [
        ["Governance and accountability", "personas/evaluators/"],
        ["Runtime services", "services/"],
        ["About the organization", "about/"]
      ]
    },
    methods: {
      kicker: "DOMAIN 05 · TRANSFORMATION & METHODS",
      title: "Assess, design, adopt and improve",
      description: "Use the role journeys and knowledge hub to connect evaluation, architecture guidance and adoption material.",
      links: [
        ["Evaluator and leadership path", "personas/evaluators/"],
        ["Documentation hub", "docs-hub/"]
      ]
    },
    ecosystem: {
      kicker: "DOMAIN 06 · ECOSYSTEM & KNOWLEDGE",
      title: "Explore standards, repositories and assets",
      description: "Browse the organization’s standards, reference services, validators and supporting knowledge in context.",
      links: [
        ["Documentation hub", "docs-hub/"],
        ["Agentic-Operation repositories", "https://github.com/Agentic-Operation"],
        ["GitHub Pages source repository", "https://github.com/Agentic-Operation/Agentic-Operation.github.io"]
      ]
    }
  };

  let currentApp = null;
  let cleanupCurrent = null;

  function boot() {
    const app = document.querySelector("#ao-home-app");
    if (app && app === currentApp) return;

    cleanupCurrent?.();
    cleanupCurrent = null;
    currentApp = app;

    const root = document.documentElement;
    if (!app) {
      currentApp = null;
      root.classList.remove("ao-home-active");
      return;
    }

    root.classList.add("ao-home-active");
    const map = app.querySelector("[data-system-map]");
    const frame = app.querySelector("[data-map-viewport]");
    const canvas = app.querySelector("[data-three-canvas]");
    const fallback = app.querySelector("[data-fallback-traces]");
    const fallbackGroup = app.querySelector("[data-fallback-group]");
    const buttons = Array.from(app.querySelectorAll("[data-map-node]"));
    const filters = Array.from(app.querySelectorAll("[data-map-filter]"));
    const labels = new Map(Array.from(app.querySelectorAll("[data-net-label]")).map((label) => [label.dataset.netLabel, label]));
    const detail = {
      panel: app.querySelector("#map-inspector"),
      kicker: app.querySelector("#map-detail-kicker"),
      title: app.querySelector("#map-detail-title"),
      description: app.querySelector("#map-detail-description"),
      links: app.querySelector("#map-detail-links")
    };
    const searchShell = app.querySelector(".ao-search-shell");
    const searchForm = app.querySelector(".ao-search");
    const searchInput = app.querySelector("#ao-site-search");
    const searchResults = app.querySelector("#ao-search-results");
    const searchStatus = app.querySelector("[data-search-status]");
    const searchList = app.querySelector("[data-search-list]");

    let selected = buttons.find((node) => node.getAttribute("aria-pressed") === "true") || buttons[0];
    let searchIndexPromise = null;
    let searchSequence = 0;
    let scale = 1;
    let disposed = false;
    let renderer = null;
    let scene = null;
    let camera = null;
    let stage = null;
    let resizeObserver = null;
    let resizeFrame = 0;
    let animationFrame = 0;
    let refreshScene = () => {};
    let pageSceneCleanup = null;

    function closeSearch() {
      searchResults.hidden = true;
      searchInput.setAttribute("aria-expanded", "false");
    }

    function normalizedText(value) {
      return String(value || "").toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    }

    function loadSearchIndex() {
      if (!searchIndexPromise) {
        const searchUrl = new URL("search/search_index.json", document.baseURI);
        searchIndexPromise = fetch(searchUrl, { credentials: "same-origin" }).then((response) => {
          if (!response.ok) throw new Error("Search index request failed: " + response.status);
          return response.json();
        }).then((index) => index.docs || []);
      }
      return searchIndexPromise;
    }

    async function updateSearch(query) {
      const request = ++searchSequence;
      const tokens = normalizedText(query).trim().split(/\s+/).filter(Boolean);
      searchList.replaceChildren();
      searchResults.hidden = false;
      searchInput.setAttribute("aria-expanded", "true");

      if (!tokens.length) {
        searchStatus.textContent = "Type a topic, standard or repository name.";
        return [];
      }

      searchStatus.textContent = "Searching the knowledge base…";
      try {
        const docs = await loadSearchIndex();
        if (request !== searchSequence) return [];
        const matches = docs.map((doc) => {
          const title = doc.title || doc.location || "Untitled page";
          const text = normalizedText(doc.text);
          const normalizedTitle = normalizedText(title);
          const matchesAll = tokens.every((token) => normalizedTitle.includes(token) || text.includes(token));
          const score = tokens.reduce((total, token) => total + (normalizedTitle.includes(token) ? 5 : text.includes(token) ? 1 : 0), 0);
          return { doc, title, text, matchesAll, score };
        }).filter((result) => result.matchesAll).sort((a, b) => b.score - a.score || a.title.localeCompare(b.title)).slice(0, 6);

        matches.forEach(({ doc, title, text }) => {
          const item = document.createElement("li");
          const link = document.createElement("a");
          link.className = "ao-search-result";
          link.href = new URL(doc.location || "./", document.baseURI).href;
          const heading = document.createElement("strong");
          heading.textContent = title;
          const excerpt = document.createElement("small");
          const compactText = text.replace(/\s+/g, " ").trim();
          excerpt.textContent = compactText.length > 128 ? compactText.slice(0, 125) + "…" : compactText;
          link.append(heading, excerpt);
          item.append(link);
          searchList.append(item);
        });
        searchStatus.textContent = matches.length ? matches.length + (matches.length === 1 ? " result" : " results") : "No matching pages. Try another term.";
        return matches;
      } catch (error) {
        if (request === searchSequence) searchStatus.textContent = "Search is unavailable. Open the knowledge base instead.";
        console.info("The knowledge base search index could not be loaded.", error);
        return [];
      }
    }

    function onSearchOutside(event) {
      if (!searchShell.contains(event.target)) closeSearch();
    }

    searchInput.addEventListener("input", () => updateSearch(searchInput.value));
    searchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      updateSearch(searchInput.value).then(() => searchList.querySelector("a")?.focus());
    });
    searchInput.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeSearch();
      if (event.key === "ArrowDown" && !searchResults.hidden) {
        event.preventDefault();
        searchList.querySelector("a")?.focus();
      }
    });
    searchShell.querySelector("button").addEventListener("click", (event) => {
      if (window.matchMedia("(max-width: 760px)").matches && document.activeElement !== searchInput) {
        event.preventDefault();
        searchInput.focus();
      }
    });
    document.addEventListener("pointerdown", onSearchOutside);

    function showDomain(node, commit) {
      const model = DOMAIN_DETAILS[node?.dataset.mapNode];
      if (!model) return;

      detail.kicker.textContent = model.kicker;
      detail.title.textContent = model.title;
      detail.description.textContent = model.description;
      detail.panel.dataset.domain = node.dataset.mapNode;
      detail.links.replaceChildren();

      model.links.forEach(([label, href]) => {
        const link = document.createElement("a");
        link.href = href;
        link.textContent = label;
        link.title = label;
        detail.links.append(link);
      });

      map.dataset.mapActive = node.dataset.mapNode;
      if (commit) {
        selected = node;
        buttons.forEach((candidate) => {
          candidate.setAttribute("aria-pressed", String(candidate === node));
        });
      }
      refreshScene();
    }

    buttons.forEach((node, index) => {
      node.addEventListener("pointerenter", () => showDomain(node, false));
      node.addEventListener("focus", () => showDomain(node, false));
      node.addEventListener("pointerleave", () => showDomain(selected, false));
      node.addEventListener("blur", () => showDomain(selected, false));
      node.addEventListener("click", () => showDomain(node, true));
      node.addEventListener("keydown", (event) => {
        if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) return;
        event.preventDefault();
        const visible = buttons.filter((candidate) => !candidate.hidden);
        const visibleIndex = visible.indexOf(node);
        const delta = event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 1;
        const next = visible[(visibleIndex + delta + visible.length) % visible.length];
        next?.focus();
      });
    });

    filters.forEach((filter) => filter.addEventListener("click", () => {
      const category = filter.dataset.mapFilter;
      filters.forEach((candidate) => {
        candidate.setAttribute("aria-pressed", String(candidate === filter));
      });
      buttons.forEach((node) => {
        node.hidden = category !== "all" && node.dataset.mapCategory !== category;
      });
      if (selected?.hidden) {
        selected = buttons.find((node) => !node.hidden) || null;
        if (selected) showDomain(selected, true);
      } else {
        refreshScene();
      }
    }));

    function setZoom(nextScale) {
      if (window.matchMedia("(max-width: 760px)").matches) return;
      scale = Math.max(0.78, Math.min(1.22, nextScale));
      map.style.setProperty("--ao-map-scale", scale.toFixed(2));
      const output = app.querySelector("[data-zoom-level]");
      if (output) output.value = Math.round(scale * 100) + "%";
      refreshScene();
    }

    app.querySelectorAll("[data-map-zoom]").forEach((control) => {
      control.addEventListener("click", () => {
        const action = control.dataset.mapZoom;
        if (action === "reset") setZoom(1);
        else setZoom(scale + (action === "in" ? 0.08 : -0.08));
      });
    });

    frame.addEventListener("wheel", (event) => {
      if (!event.ctrlKey || window.matchMedia("(max-width: 760px)").matches) return;
      event.preventDefault();
      setZoom(scale + (event.deltaY < 0 ? 0.04 : -0.04));
    }, { passive: false });

    function localBox(element, rootRect, factor) {
      const rect = element.getBoundingClientRect();
      if (!rect.width || !rect.height) return null;
      return {
        left: (rect.left - rootRect.left) / factor,
        right: (rect.right - rootRect.left) / factor,
        top: (rect.top - rootRect.top) / factor,
        bottom: (rect.bottom - rootRect.top) / factor,
        x: ((rect.left + rect.right) / 2 - rootRect.left) / factor,
        y: ((rect.top + rect.bottom) / 2 - rootRect.top) / factor,
        width: rect.width / factor,
        height: rect.height / factor
      };
    }

    function createRoutes(rootRect, factor, mobile) {
      const core = localBox(map.querySelector(".ao-core-chip"), rootRect, factor);
      if (!core) return [];
      return buttons.filter((node) => !node.hidden).map((node) => {
        const box = localBox(node, rootRect, factor);
        if (!box) return null;
        let points;

        if (mobile) {
          const trunkX = 19;
          points = [
            [trunkX, core.bottom],
            [trunkX, box.y],
            [box.left, box.y]
          ];
        } else {
          const dx = box.x - core.x;
          const dy = box.y - core.y;
          if (Math.abs(dy) > Math.abs(dx) * 0.58) {
            const upper = dy < 0;
            const start = [core.x + core.width * (dx < 0 ? 0.27 : 0.73), upper ? core.top : core.bottom];
            const end = [box.x, upper ? box.bottom : box.top];
            const busY = start[1] + (end[1] - start[1]) * 0.55;
            points = [start, [start[0], busY], [end[0], busY], end];
          } else {
            const left = dx < 0;
            const start = [left ? core.left : core.right, core.y];
            const end = [left ? box.right : box.left, box.y];
            const clearance = Math.max(28, map.clientWidth * 0.035);
            const busX = left ? start[0] - clearance : start[0] + clearance;
            points = [start, [busX, start[1]], [busX, end[1]], end];
          }
        }

        const label = labels.get(node.dataset.mapNode);
        if (label) {
          label.hidden = false;
          const segment = points.slice(1).reduce((best, point, index) => {
            const start = points[index];
            const distance = Math.hypot(point[0] - start[0], point[1] - start[1]);
            return distance > best.distance ? { start, end: point, distance } : best;
          }, { start: points[0], end: points[1], distance: 0 });
          label.style.left = ((segment.start[0] + segment.end[0]) / 2) + "px";
          label.style.top = ((segment.start[1] + segment.end[1]) / 2) + "px";
        }

        return { node, points };
      }).filter(Boolean);
    }

    function drawFallback() {
      if (!fallback || !fallbackGroup || !map.isConnected) return;
      const mapRect = map.getBoundingClientRect();
      const factor = Number.parseFloat(getComputedStyle(map).getPropertyValue("--ao-map-scale")) || 1;
      const width = map.clientWidth;
      const height = map.clientHeight;
      fallback.setAttribute("viewBox", "0 0 " + width + " " + height);
      fallbackGroup.replaceChildren();
      labels.forEach((label, key) => {
        if (!buttons.find((node) => node.dataset.mapNode === key && !node.hidden)) label.hidden = true;
      });

      createRoutes(mapRect, factor, window.matchMedia("(max-width: 760px)").matches).forEach(({ points }) => {
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("d", points.map((point, index) => (index ? "L " : "M ") + point[0] + " " + point[1]).join(" "));
        fallbackGroup.append(path);
        points.slice(1).forEach((point) => {
          const via = document.createElementNS("http://www.w3.org/2000/svg", "circle");
          via.setAttribute("cx", point[0]);
          via.setAttribute("cy", point[1]);
          via.setAttribute("r", "2.2");
          fallbackGroup.append(via);
        });
      });
    }

    function makeThree(THREE) {
      if (disposed || !map.isConnected || !canvas) return;
      try {
        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: true,
          powerPreference: "low-power"
        });
      } catch (error) {
        console.info("Three.js rendering unavailable; keeping the accessible circuit fallback.", error);
        drawFallback();
        return;
      }

      scene = new THREE.Scene();
      camera = new THREE.OrthographicCamera(0, 1, 0, 1, 0.1, 100);
      camera.position.set(0, 0, 40);
      stage = new THREE.Group();
      scene.add(stage);
      renderer.setClearColor(0x000000, 0);

      const inkMaterial = new THREE.LineBasicMaterial({ color: 0x7692ad, transparent: true, opacity: 0.78 });
      const pinMaterial = new THREE.LineBasicMaterial({ color: 0x7897b4, transparent: true, opacity: 0.82 });
      const activeMaterial = new THREE.LineBasicMaterial({ color: 0x18aebd, transparent: true, opacity: 0.94 });
      const governanceMaterial = new THREE.LineBasicMaterial({ color: 0xc28a35, transparent: true, opacity: 0.94 });
      const padMaterial = new THREE.MeshBasicMaterial({ color: 0x315e84 });
      const viaMaterial = new THREE.MeshBasicMaterial({ color: 0x537d9f });
      const pulseMaterial = new THREE.MeshBasicMaterial({ color: 0x08b7c5 });
      const glowMaterial = new THREE.MeshBasicMaterial({ color: 0x13c7d1, transparent: true, opacity: 0.2, depthWrite: false });
      const pulseGeometry = new THREE.CircleGeometry(2.5, 12);
      const glowGeometry = new THREE.CircleGeometry(7, 16);
      let routes = [];
      let pulses = [];
      let reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let visible = !document.hidden;

      function addLine(points, material) {
        if (points.length < 2) return;
        const geometry = new THREE.BufferGeometry().setFromPoints(points.map((point) => new THREE.Vector3(point[0], point[1], 0)));
        stage.add(new THREE.Line(geometry, material));
      }

      function addPad(point, radius, material, z) {
        const mesh = new THREE.Mesh(new THREE.CircleGeometry(radius, 12), material);
        mesh.position.set(point[0], point[1], z || 0.25);
        stage.add(mesh);
      }

      function makeCurve(points) {
        const curve = new THREE.CurvePath();
        for (let index = 1; index < points.length; index += 1) {
          const previous = points[index - 1];
          const current = points[index];
          if (Math.hypot(current[0] - previous[0], current[1] - previous[1]) < 1) continue;
          curve.add(new THREE.LineCurve3(
            new THREE.Vector3(previous[0], previous[1], 0),
            new THREE.Vector3(current[0], current[1], 0)
          ));
        }
        return curve;
      }

      function clearStage() {
        stage.children.forEach((object) => {
          if (object.geometry !== pulseGeometry && object.geometry !== glowGeometry) object.geometry?.dispose?.();
        });
        stage.clear();
        routes = [];
        pulses = [];
      }

      function addCorePins(core) {
        const horizontalCount = 11;
        for (let index = 1; index <= horizontalCount; index += 1) {
          const x = core.left + (core.width * index) / (horizontalCount + 1);
          addLine([[x, core.top], [x, core.top - 6]], pinMaterial);
          addLine([[x, core.bottom], [x, core.bottom + 6]], pinMaterial);
        }
        const verticalCount = 5;
        for (let index = 1; index <= verticalCount; index += 1) {
          const y = core.top + (core.height * index) / (verticalCount + 1);
          addLine([[core.left, y], [core.left - 6, y]], pinMaterial);
          addLine([[core.right, y], [core.right + 6, y]], pinMaterial);
        }
      }

      function rebuild() {
        if (!renderer || !map.isConnected) return;
        clearStage();
        const mapRect = map.getBoundingClientRect();
        const factor = Number.parseFloat(getComputedStyle(map).getPropertyValue("--ao-map-scale")) || 1;
        const mobile = window.matchMedia("(max-width: 760px)").matches;
        const core = localBox(map.querySelector(".ao-core-chip"), mapRect, factor);
        const visibleNodes = buttons.filter((node) => !node.hidden);
        labels.forEach((label, key) => {
          if (!visibleNodes.some((node) => node.dataset.mapNode === key)) label.hidden = true;
        });
        if (!core || !map.clientWidth || !map.clientHeight) return;

        addCorePins(core);
        createRoutes(mapRect, factor, mobile).forEach(({ node, points }) => {
          const isActive = node.dataset.mapNode === map.dataset.mapActive;
          const lineMaterial = isActive && node.dataset.mapNode === "governance" ? governanceMaterial : isActive ? activeMaterial : inkMaterial;
          addLine(points, lineMaterial);
          points.slice(1, -1).forEach((point) => addPad(point, 2.3, viaMaterial, 0.35));
          addPad(points[0], 3, padMaterial, 0.4);
          addPad(points[points.length - 1], 2.8, padMaterial, 0.4);

          const curve = makeCurve(points);
          routes.push(curve);
          for (let pulseIndex = 0; pulseIndex < 2; pulseIndex += 1) {
            const glow = new THREE.Mesh(glowGeometry, glowMaterial);
            const dot = new THREE.Mesh(pulseGeometry, pulseMaterial);
            stage.add(glow, dot);
            pulses.push({
              glow,
              dot,
              curve,
              phase: (routes.length - 1) / Math.max(1, visibleNodes.length) + pulseIndex * 0.46,
              speed: 0.065 + routes.length * 0.002
            });
          }
        });
        map.dataset.threeReady = "true";
        if (reducedMotion || !visible) renderer.render(scene, camera);
      }

      function resizeScene() {
        if (!renderer || !map.isConnected) {
          drawFallback();
          return;
        }
        cancelAnimationFrame(resizeFrame);
        resizeFrame = requestAnimationFrame(() => {
          const width = Math.max(1, map.clientWidth);
          const height = Math.max(1, map.clientHeight);
          renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
          renderer.setSize(width, height, false);
          camera.left = 0;
          camera.right = width;
          camera.top = 0;
          camera.bottom = height;
          camera.updateProjectionMatrix();
          rebuild();
          if (reducedMotion || !visible) renderer.render(scene, camera);
        });
      }

      function render(time) {
        if (disposed || !renderer || !visible || reducedMotion) return;
        const seconds = time * 0.001;
        pulses.forEach((pulse) => {
          const progress = (seconds * pulse.speed + pulse.phase) % 1;
          const point = pulse.curve.getPointAt(progress);
          pulse.dot.position.set(point.x, point.y, 1);
          pulse.glow.position.set(point.x, point.y, 0.8);
        });
        renderer.render(scene, camera);
        animationFrame = requestAnimationFrame(render);
      }

      function startAnimation() {
        cancelAnimationFrame(animationFrame);
        if (!visible) return;
        if (reducedMotion) renderer.render(scene, camera);
        else animationFrame = requestAnimationFrame(render);
      }

      const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      const onMotionChange = (event) => {
        reducedMotion = event.matches;
        startAnimation();
      };
      const onVisibilityChange = () => {
        visible = !document.hidden;
        if (visible) startAnimation();
        else cancelAnimationFrame(animationFrame);
      };

      motionQuery.addEventListener?.("change", onMotionChange);
      document.addEventListener("visibilitychange", onVisibilityChange);
      resizeObserver = new ResizeObserver(resizeScene);
      resizeObserver.observe(frame);
      resizeObserver.observe(map);
      buttons.forEach((node) => node.addEventListener("transitionend", resizeScene));
      refreshScene = resizeScene;
      resizeScene();
      startAnimation();

      pageSceneCleanup = () => {
        resizeObserver?.disconnect();
        motionQuery.removeEventListener?.("change", onMotionChange);
        document.removeEventListener("visibilitychange", onVisibilityChange);
        cancelAnimationFrame(animationFrame);
        cancelAnimationFrame(resizeFrame);
        clearStage();
        pulseGeometry.dispose();
        glowGeometry.dispose();
        [inkMaterial, pinMaterial, activeMaterial, governanceMaterial, padMaterial, viaMaterial, pulseMaterial, glowMaterial].forEach((material) => material.dispose());
        renderer.dispose();
        renderer = null;
        map.removeAttribute("data-three-ready");
        refreshScene = () => {};
      };
    }

    refreshScene = drawFallback;
    drawFallback();
    const onResize = () => refreshScene();
    window.addEventListener("resize", onResize);
    selected && showDomain(selected, true);

    import(THREE_URL).then(makeThree).catch((error) => {
      if (!disposed) {
        console.info("Three.js could not be loaded; drawing the accessible circuit fallback.", error);
        drawFallback();
      }
    });

    cleanupCurrent = () => {
      disposed = true;
      window.removeEventListener("resize", onResize);
      document.removeEventListener("pointerdown", onSearchOutside);
      pageSceneCleanup?.();
      refreshScene = () => {};
      map.removeAttribute("data-three-ready");
    };
  }

  boot();
  if (window.document$?.subscribe) window.document$.subscribe(boot);
})();
