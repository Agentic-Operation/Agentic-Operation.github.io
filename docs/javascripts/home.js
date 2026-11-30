(() => {
  const THREE_URL = 'https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js';
  const domains = {
    enterprise: {
      kicker: 'DOMAIN 01 · ENTERPRISE MODEL', title: 'Outcomes, capabilities and decision rights',
      description: 'Start with the work to be done and how value is created across a coordinated human and non-human workforce.',
      links: [['Evaluator and leadership path', 'personas/evaluators/'], ['About the operating model', 'about/']]
    },
    management: {
      kicker: 'DOMAIN 02 · AGENT MANAGEMENT', title: 'Define, onboard and discover agents',
      description: 'The agent triad connects a profile, its bootstrap configuration and its discoverable card.',
      links: [['Triad overview', 'specs/triad/'], ['Spec-443 · Define', 'specs/spec-443/'], ['Spec-444 · Onboard', 'specs/spec-444/'], ['Spec-445 · Source', 'specs/spec-445/']]
    },
    engineering: {
      kicker: 'DOMAIN 03 · ENGINEERING & EXECUTION', title: 'Connect procedures with runtime services',
      description: 'Explore the documented orchestration, model and tool dependencies, and runtime services that coordinate authorized work.',
      links: [['Runtime services', 'services/'], ['AOP relationship', 'about/#relationship-with-agentic-operating-procedure-aop']]
    },
    governance: {
      kicker: 'DOMAIN 04 · GOVERNANCE & ASSURANCE', title: 'Bound authority and retain evidence',
      description: 'Identity, delegated authority, policy, conformance and operational evidence work together across the lifecycle.',
      links: [['Governance and accountability', 'personas/evaluators/'], ['Runtime services', 'services/'], ['About the organization', 'about/']]
    },
    methods: {
      kicker: 'DOMAIN 05 · TRANSFORMATION & METHODS', title: 'Assess, design, adopt and improve',
      description: 'Use the role journeys and knowledge hub to connect evaluation, architecture guidance and adoption material.',
      links: [['Evaluator and leadership path', 'personas/evaluators/'], ['Documentation hub', 'docs-hub/']]
    },
    ecosystem: {
      kicker: 'DOMAIN 06 · ECOSYSTEM & KNOWLEDGE', title: 'Explore standards, repositories and assets',
      description: 'Browse the organization’s standards, reference services, validators and supporting knowledge in context.',
      links: [['Documentation hub', 'docs-hub/'], ['Agentic-Operation repositories', 'https://github.com/Agentic-Operation']]
    }
  };

  let cleanupPage = null;
  let activeApp = null;

  function boot() {
    const app = document.querySelector('#ao-home-app');
    if (app && app === activeApp) return;
    cleanupPage?.();
    cleanupPage = null;
    activeApp = app;
    const html = document.documentElement;
    const main = document.querySelector('.md-main');
    if (!app || !main) {
      activeApp = null;
      html.classList.remove('ao-home-active');
      main?.style.removeProperty('--ao-main-height');
      return;
    }
    html.classList.add('ao-home-active');
    const map = app.querySelector('[data-system-map]');
    const canvas = app.querySelector('[data-three-canvas]');
    const buttons = [...app.querySelectorAll('[data-map-node]')];
    const filters = [...app.querySelectorAll('[data-map-filter]')];
    const detailFields = {
      kicker: app.querySelector('#map-detail-kicker'),
      title: app.querySelector('#map-detail-title'),
      description: app.querySelector('#map-detail-description'),
      links: app.querySelector('#map-detail-links')
    };
    let selected = buttons.find((item) => item.getAttribute('aria-current') === 'true') || buttons[0];
    let scale = 1;
    let renderer = null;
    let animationId = 0;
    let resizeObserver = null;
    let disposed = false;
    let resizeFrame = 0;
    let refreshScene = () => {};
    let pageSceneCleanup = null;

    function fitMain() {
      const header = document.querySelector('.md-header');
      const tabs = document.querySelector('.md-tabs');
      const chromeHeight = (header?.getBoundingClientRect().height || 48) + (tabs?.getBoundingClientRect().height || 0);
      main.style.setProperty('--ao-main-height', `${Math.max(160, window.innerHeight - chromeHeight)}px`);
    }

    function showDomain(node, commit = false) {
      if (!node || !domains[node.dataset.mapNode]) return;
      const model = domains[node.dataset.mapNode];
      detailFields.kicker.textContent = model.kicker;
      detailFields.title.textContent = model.title;
      detailFields.description.textContent = model.description;
      detailFields.links.replaceChildren();
      model.links.forEach(([label, href]) => {
        const link = document.createElement('a');
        link.href = href;
        link.textContent = label;
        detailFields.links.append(link);
      });
      map.dataset.mapActive = node.dataset.mapNode;
      if (commit) {
        selected = node;
        buttons.forEach((candidate) => {
          if (candidate === node) candidate.setAttribute('aria-current', 'true');
          else candidate.removeAttribute('aria-current');
        });
      }
    }

    buttons.forEach((node) => {
      node.addEventListener('pointerenter', () => showDomain(node));
      node.addEventListener('focus', () => showDomain(node));
      node.addEventListener('click', (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.button === 1) return;
        event.preventDefault();
        showDomain(node, true);
      });
      node.addEventListener('pointerleave', () => showDomain(selected));
      node.addEventListener('blur', () => showDomain(selected));
    });

    filters.forEach((filter) => filter.addEventListener('click', () => {
      const category = filter.dataset.mapFilter;
      filters.forEach((item) => item.setAttribute('aria-pressed', String(item === filter)));
      buttons.forEach((node) => { node.hidden = category !== 'all' && node.dataset.mapCategory !== category; });
      if (selected?.hidden) {
        selected = buttons.find((node) => !node.hidden) || null;
        if (selected) showDomain(selected, true);
      }
      map.dataset.mapFilter = category;
      refreshScene();
    }));

    app.querySelectorAll('[data-map-zoom]').forEach((control) => control.addEventListener('click', () => {
      if (window.matchMedia('(max-width: 700px)').matches) return;
      const action = control.dataset.mapZoom;
      scale = action === 'reset' ? 1 : Math.min(1.14, Math.max(.86, scale + (action === 'in' ? .08 : -.08)));
      map.style.setProperty('--ao-map-scale', scale.toFixed(2));
      app.querySelector('[data-zoom-level]').value = `${Math.round(scale * 100)}%`;
    }));

    if (selected) showDomain(selected, true);
    fitMain();

    function makeThree(THREE) {
      if (disposed || !map.isConnected || !canvas) return;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
      } catch (error) {
        console.info('Three.js rendering unavailable; keeping the accessible schematic fallback.', error);
        return;
      }
      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(0, 1, 0, 1, .1, 100);
      camera.position.set(0, 0, 40);
      renderer.setClearColor(0x000000, 0);
      const baseMaterial = new THREE.LineBasicMaterial({ color: 0x7898b7, transparent: true, opacity: .72 });
      const pinMaterial = new THREE.LineBasicMaterial({ color: 0x91aeca, transparent: true, opacity: .76 });
      const padMaterial = new THREE.MeshBasicMaterial({ color: 0x00a9bb });
      const contactMaterial = new THREE.MeshBasicMaterial({ color: 0x7898b7 });
      const pulseMaterial = new THREE.MeshBasicMaterial({ color: 0x05c5d6 });
      const glowMaterial = new THREE.MeshBasicMaterial({ color: 0x17c8d5, transparent: true, opacity: .22, depthWrite: false });
      let tracks = [];
      let pulseMeshes = [];
      let reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let visible = !document.hidden;

      function addLine(points, material) {
        if (points.length < 2) return null;
        const geometry = new THREE.BufferGeometry().setFromPoints(points.map(([x, y]) => new THREE.Vector3(x, y, 0)));
        const line = new THREE.Line(geometry, material);
        scene.add(line);
        return line;
      }
      function rectOf(element, rootRect, factor) {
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
      function pinPoints(box, count = 9) {
        const result = [];
        for (let i = 0; i < count; i += 1) {
          const x = box.left + box.width * ((i + 1) / (count + 1));
          result.push([[x, box.top], [x, box.top - 7]], [[x, box.bottom], [x, box.bottom + 7]]);
        }
        for (let i = 0; i < Math.max(3, Math.floor(count * .55)); i += 1) {
          const y = box.top + box.height * ((i + 1) / (Math.max(3, Math.floor(count * .55)) + 1));
          result.push([[box.left, y], [box.left - 7, y]], [[box.right, y], [box.right + 7, y]]);
        }
        return result;
      }
      function roundedTrack(points) {
        const curve = new THREE.CurvePath();
        const clean = points.filter((point, index) => !index || Math.hypot(point[0] - points[index - 1][0], point[1] - points[index - 1][1]) > 1);
        for (let i = 1; i < clean.length; i += 1) {
          curve.add(new THREE.LineCurve3(new THREE.Vector3(clean[i - 1][0], clean[i - 1][1], 0), new THREE.Vector3(clean[i][0], clean[i][1], 0)));
        }
        return curve;
      }
      function rebuild() {
        tracks.forEach((line) => { scene.remove(line); line.geometry.dispose(); });
        pulseMeshes.forEach((particle) => { scene.remove(particle.glow); scene.remove(particle.dot); particle.glow.geometry.dispose(); particle.dot.geometry.dispose(); });
        tracks = []; pulseMeshes = [];
        const mapRect = map.getBoundingClientRect();
        const factor = Number.parseFloat(getComputedStyle(map).getPropertyValue('--ao-map-scale')) || 1;
        const width = map.clientWidth;
        const height = map.clientHeight;
        const core = rectOf(map.querySelector('.ao-core-chip'), mapRect, factor);
        if (!core || !width || !height) return;
        const mobile = window.matchMedia('(max-width: 700px)').matches;
        const allNodes = buttons.filter((node) => !node.hidden).map((node) => ({ node, box: rectOf(node, mapRect, factor) })).filter((entry) => entry.box);
        const routeCurves = [];
        pinPoints(core, 11).forEach((pair) => addLine(pair, pinMaterial));

        allNodes.forEach(({ box }) => {
          const dx = box.x - core.x;
          const dy = box.y - core.y;
          let points;
          if (mobile) {
            const start = [core.x, core.bottom + 2];
            const busY = Math.min(height - 12, core.bottom + Math.max(9, height * .045));
            points = [start, [start[0], busY], [box.x, busY], [box.x, box.top - 1]];
          } else if (Math.abs(dy) > Math.abs(dx) * .5) {
            const direction = Math.sign(dy) || -1;
            const start = [core.x, core.y + direction * core.height * .48];
            const busY = start[1] + direction * Math.max(20, height * .055);
            const nodeEdgeY = box.y > core.y ? box.top : box.bottom;
            points = [start, [start[0], busY], [box.x, busY], [box.x, nodeEdgeY]];
          } else {
            const direction = Math.sign(dx) || 1;
            const start = [core.x + direction * core.width * .48, core.y];
            const busX = start[0] + direction * Math.max(22, width * .035);
            const nodeEdgeX = box.x > core.x ? box.left : box.right;
            points = [start, [busX, start[1]], [busX, box.y], [nodeEdgeX, box.y]];
          }
          const curve = roundedTrack(points);
          const sampled = curve.getPoints(24);
          const line = addLine(sampled.map((point) => [point.x, point.y]), baseMaterial);
          if (line) tracks.push(line);
          // Terminal pad marks the IC connection point.
          const endpoint = points[points.length - 1];
          const pad = new THREE.Mesh(new THREE.CircleGeometry(2.4, 10), padMaterial);
          pad.position.set(endpoint[0], endpoint[1], .4);
          scene.add(pad); tracks.push(pad);
          routeCurves.push(curve);
        });

        // Pins for the six surrounding integrated-circuit cards.
        allNodes.forEach(({ box }) => {
          const edge = box.x < core.x ? box.right : box.left;
          const y = box.y;
          const contact = new THREE.Mesh(new THREE.CircleGeometry(1.5, 8), contactMaterial);
          contact.position.set(edge, y, .2);
          scene.add(contact); tracks.push(contact);
        });

        routeCurves.forEach((curve, branchIndex) => {
          for (let pulseIndex = 0; pulseIndex < 2; pulseIndex += 1) {
            const dot = new THREE.Mesh(new THREE.CircleGeometry(2.3, 10), pulseMaterial);
            const glow = new THREE.Mesh(new THREE.CircleGeometry(6.5, 12), glowMaterial);
            scene.add(glow, dot);
            pulseMeshes.push({ dot, glow, curve, phase: branchIndex / Math.max(1, routeCurves.length) + pulseIndex * .43, speed: .08 + branchIndex * .002 });
          }
        });
        map.dataset.threeReady = 'true';
      }
      function resizeScene() {
        if (!renderer || !map.isConnected) return;
        cancelAnimationFrame(resizeFrame);
        resizeFrame = requestAnimationFrame(() => {
          const width = Math.max(1, map.clientWidth);
          const height = Math.max(1, map.clientHeight);
          const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
          renderer.setSize(Math.floor(width * ratio), Math.floor(height * ratio), false);
          camera.left = 0; camera.right = width; camera.top = 0; camera.bottom = height;
          camera.updateProjectionMatrix();
            rebuild();
          if (reduceMotion || !visible) renderer.render(scene, camera);
        });
      }
      function render(time) {
        if (disposed || !renderer || !visible || reduceMotion) return;
        const seconds = time * .001;
        pulseMeshes.forEach((particle) => {
          const progress = (seconds * particle.speed + particle.phase) % 1;
          const point = particle.curve.getPointAt(progress);
          particle.dot.position.set(point.x, point.y, 1);
          particle.glow.position.set(point.x, point.y, .8);
        });
        renderer.render(scene, camera);
        animationId = requestAnimationFrame(render);
      }
      refreshScene = resizeScene;
      function start() {
        if (disposed || !renderer) return;
        cancelAnimationFrame(animationId);
        if (visible) {
          if (!reduceMotion) animationId = requestAnimationFrame(render);
          else renderer.render(scene, camera);
        }
      }
      function onVisibility() { visible = !document.hidden; if (visible) start(); else cancelAnimationFrame(animationId); }
      function onMotionChange(event) { reduceMotion = event.matches; start(); }
      const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      motionQuery.addEventListener?.('change', onMotionChange);
      document.addEventListener('visibilitychange', onVisibility);
      resizeObserver = new ResizeObserver(resizeScene);
      resizeObserver.observe(map);
      buttons.forEach((node) => node.addEventListener('transitionend', resizeScene));
      resizeScene();
      start();
      pageSceneCleanup = () => {
        resizeObserver?.disconnect();
        motionQuery.removeEventListener?.('change', onMotionChange);
        document.removeEventListener('visibilitychange', onVisibility);
        cancelAnimationFrame(animationId); cancelAnimationFrame(resizeFrame);
        scene.traverse((object) => {
          object.geometry?.dispose?.();
          if (Array.isArray(object.material)) object.material.forEach((material) => material.dispose());
          else object.material?.dispose?.();
        });
        renderer.dispose();
        map.removeAttribute('data-three-ready');
        refreshScene = () => {};
      };
    }

    import(THREE_URL).then(makeThree).catch((error) => {
      if (!disposed) console.info('Three.js unavailable; using the accessible static electrical schematic.', error);
    });

    const onResize = () => fitMain();
    function cleanup() {
      disposed = true;
      window.removeEventListener('resize', onResize);
      pageSceneCleanup?.();
      refreshScene = () => {};
      map.removeAttribute('data-three-ready');
    }
    cleanupPage = cleanup;
    window.addEventListener('resize', onResize);
  }

  boot();
  if (window.document$?.subscribe) window.document$.subscribe(boot);
})();
