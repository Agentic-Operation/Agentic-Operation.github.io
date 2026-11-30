(() => {
  const root = document.querySelector('[data-system-map]');
  if (!root) return;

  const detail = {
    lifecycle: {
      kicker: 'LIFECYCLE',
      title: 'From definition to discovery',
      copy: 'The agent triad connects an agent’s profile, its onboarding configuration and its discovery card, with feedback for revalidation and recertification.',
      label: 'Explore the agent triad',
      href: 'specs/triad/'
    },
    services: {
      kicker: 'RUNTIME SERVICES',
      title: 'Coordinate authorized work',
      copy: 'The reference services support discovery, model authority, rollout, tool management, orchestration and ongoing administration.',
      label: 'Explore runtime services',
      href: 'services/'
    },
    assurance: {
      kicker: 'GOVERNANCE & ASSURANCE',
      title: 'Keep authority accountable',
      copy: 'Identity, bounded authority, policy and conformance provide the controls for managing agents and their dependencies through the lifecycle.',
      label: 'Review the service model',
      href: 'services/'
    },
    people: {
      kicker: 'PEOPLE & IMPROVEMENT',
      title: 'Connect roles to the work',
      copy: 'Authors, operators, integrators and evaluators each have a focused path into the knowledge base, with review and operational feedback informing improvement.',
      label: 'Choose your role path',
      href: '#start-with-your-role'
    }
  };
  const nodes = [...root.querySelectorAll('[data-map-node]')];
  const fields = {
    kicker: document.querySelector('#map-detail-kicker'),
    title: document.querySelector('#map-detail-title'),
    copy: document.querySelector('#map-detail-copy'),
    link: document.querySelector('#map-detail-link')
  };
  nodes.forEach((node) => node.addEventListener('click', () => {
    const item = detail[node.dataset.mapNode];
    if (!item) return;
    nodes.forEach((candidate) => candidate.setAttribute('aria-pressed', String(candidate === node)));
    fields.kicker.textContent = item.kicker;
    fields.title.textContent = item.title;
    fields.copy.textContent = item.copy;
    fields.link.href = item.href;
    fields.link.innerHTML = `${item.label} <span aria-hidden="true">→</span>`;
  }));
})();
