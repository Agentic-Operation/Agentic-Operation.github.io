(() => {
  const details = {
    enterprise: {
      kicker: 'ENTERPRISE OPERATING MODEL', title: 'Outcomes, capabilities and decision rights',
      copy: 'Start with the work to be done, how value is created, and how people and agents coordinate inside the enterprise operating model.',
      links: [['Operating model foundations', '#operating-model-foundations'], ['Evaluator and leadership path', 'personas/evaluators/']]
    },
    management: {
      kicker: 'AGENT MANAGEMENT', title: 'Define, onboard and discover agents',
      copy: 'The Spec-443/444/445 triad connects an agent profile, its bootstrap configuration and its discoverable card.',
      links: [['Triad overview', 'specs/triad/'], ['Spec-443 · Define', 'specs/spec-443/'], ['Spec-444 · Onboard', 'specs/spec-444/'], ['Spec-445 · Source', 'specs/spec-445/']]
    },
    engineering: {
      kicker: 'ENGINEERING & EXECUTION', title: 'Connect procedures with runtime services',
      copy: 'The existing knowledge base describes orchestration, model and tool dependencies, and the services that coordinate authorized work.',
      links: [['Runtime services', 'services/'], ['AOP relationship', 'about/#relationship-with-agentic-operating-procedure-aop']]
    },
    governance: {
      kicker: 'GOVERNANCE & ASSURANCE', title: 'Bound authority and retain evidence',
      copy: 'Governance links identity, delegated authority, policy, conformance and operational evidence across the agent lifecycle.',
      links: [['Governance and accountability', 'personas/evaluators/'], ['Runtime services', 'services/'], ['About the organization', 'about/']]
    },
    transformation: {
      kicker: 'TRANSFORMATION & METHODS', title: 'Assess, design, adopt and improve',
      copy: 'Use the role journeys and knowledge hub to connect evaluation, architecture guidance and adoption material as it becomes available.',
      links: [['Evaluator and leadership path', 'personas/evaluators/'], ['Documentation hub', 'docs-hub/']]
    },
    ecosystem: {
      kicker: 'ECOSYSTEM & KNOWLEDGE', title: 'Explore standards, repositories and assets',
      copy: 'The organization brings the standards, reference services, validators and supporting documentation together in one discoverable ecosystem.',
      links: [['Documentation hub', 'docs-hub/'], ['Agentic-Operation repositories', 'https://github.com/Agentic-Operation']]
    }
  };

  function initSystemMap() {
    const root = document.querySelector('[data-system-map]');
    if (!root || root.dataset.initialized) return;
    root.dataset.initialized = 'true';
    const viewport = document.querySelector('[data-map-viewport]');
    const nodes = [...root.querySelectorAll('[data-map-node]')];
    const filters = [...document.querySelectorAll('[data-map-filter]')];
    const fields = {
      kicker: document.querySelector('#map-detail-kicker'),
      title: document.querySelector('#map-detail-title'),
      copy: document.querySelector('#map-detail-copy'),
      links: document.querySelector('#map-detail-links')
    };
    let selected = nodes.find((node) => node.getAttribute('aria-pressed') === 'true') || nodes[0];
    let scale = 1;

    function showNode(node, commit = false) {
      const item = details[node.dataset.mapNode];
      if (!item) return;
      fields.kicker.textContent = item.kicker;
      fields.title.textContent = item.title;
      fields.copy.textContent = item.copy;
      const related = fields.links;
      related.replaceChildren();
      item.links.forEach(([label, href]) => {
        const anchor = document.createElement('a');
        anchor.href = href;
        anchor.textContent = label;
        related.append(anchor);
      });
      root.dataset.active = node.dataset.mapNode;
      if (commit) {
        selected = node;
        nodes.forEach((candidate) => candidate.setAttribute('aria-pressed', String(candidate === node)));
      }
    }

    nodes.forEach((node) => {
      node.addEventListener('pointerenter', () => showNode(node));
      node.addEventListener('focus', () => showNode(node));
      node.addEventListener('click', () => showNode(node, true));
      node.addEventListener('pointerleave', () => { if (selected) showNode(selected); });
      node.addEventListener('blur', () => { if (selected) showNode(selected); });
    });

    filters.forEach((filter) => filter.addEventListener('click', () => {
      const category = filter.dataset.mapFilter;
      filters.forEach((button) => {
        const active = button === filter;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
      });
      nodes.forEach((node) => {
        node.hidden = category !== 'all' && node.dataset.mapCategory !== category;
      });
      if (selected?.hidden) {
        selected = nodes.find((node) => !node.hidden) || null;
        if (selected) showNode(selected, true);
      }
      root.dataset.filtered = category;
    }));

    document.querySelectorAll('[data-map-zoom]').forEach((button) => button.addEventListener('click', () => {
      if (window.matchMedia('(max-width: 700px)').matches) return;
      const action = button.dataset.mapZoom;
      scale = action === 'reset' ? 1 : Math.min(1.3, Math.max(.8, scale + (action === 'in' ? .1 : -.1)));
      root.style.setProperty('--ao-map-scale', scale.toFixed(1));
      document.querySelector('[data-zoom-level]').textContent = `${Math.round(scale * 100)}%`;
      if (viewport) viewport.dataset.zoomed = String(scale !== 1);
    }));
    if (selected) showNode(selected, true);
  }

  initSystemMap();
  // MkDocs Material instant navigation swaps document content without a full reload.
  if (window.document$?.subscribe) window.document$.subscribe(initSystemMap);
})();
