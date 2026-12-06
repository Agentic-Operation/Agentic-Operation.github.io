---
title: Agentic Operations | Enterprise operating model
hide:
  - navigation
  - toc
  - path
---

<div class="ao-app" id="ao-home-app">
  <header class="ao-topbar">
    <a class="ao-brand" href="./" aria-label="Agentic Operations home">
      <span class="ao-brand-mark" aria-hidden="true">AO</span>
      <span class="ao-brand-name"><strong>Agentic Operations</strong><small>AO-SCH-001 · SYSTEM MAP</small></span>
    </a>
    <div class="ao-top-actions">
      <div class="ao-search-shell">
        <form class="ao-search" action="./" role="search">
          <label class="ao-sr-only" for="ao-site-search">Search the knowledge base</label>
          <input id="ao-site-search" type="search" name="q" placeholder="Search topics and repositories" aria-controls="ao-search-results" aria-expanded="false" autocomplete="off">
          <button type="submit" aria-label="Search">⌕</button>
        </form>
        <div class="ao-search-results" id="ao-search-results" role="region" aria-label="Knowledge base search results" hidden>
          <p data-search-status aria-live="polite"></p>
          <ul data-search-list></ul>
        </div>
      </div>
      <a class="ao-top-link" href="docs-hub/">Knowledge base <span aria-hidden="true">↗</span></a>
      <a class="ao-top-link ao-github-link" href="https://github.com/Agentic-Operation">GitHub <span aria-hidden="true">↗</span></a>
    </div>
  </header>

  <div class="ao-main">
    <section class="ao-explorer" aria-labelledby="ao-page-title">
      <div class="ao-overview">
        <div class="ao-heading-copy">
          <span class="ao-eyebrow">INTERACTIVE SYSTEM MAP · SIX CONNECTED DOMAINS</span>
          <h1 id="ao-page-title">Explore the operating model</h1>
        </div>
        <p>Agentic Operations is the shared control plane (the CPU). Six circuit domains connect enterprise goals, agent standards, execution, governance, methods and shared knowledge.</p>
      </div>

      <div class="ao-onboarding" role="region" aria-label="How to use this map">
        <p><strong>How to use this map:</strong> Click any domain chip (or use the filters) to inspect it. The central chip is the shared control plane for people + agents. Start with a persona path below if you know your role.</p>
        <nav class="ao-persona-paths" aria-label="Choose your path">
          <a href="personas/spec-authors/" class="ao-persona-card"><strong>Author</strong><small>Define & contribute to specs</small></a>
          <a href="personas/operators/" class="ao-persona-card"><strong>Operate</strong><small>Run & administer agents</small></a>
          <a href="personas/consumers/" class="ao-persona-card"><strong>Integrate</strong><small>Discover & call agents</small></a>
          <a href="personas/evaluators/" class="ao-persona-card"><strong>Evaluate</strong><small>Assess for the enterprise</small></a>
        </nav>
      </div>

      <div class="ao-toolbar">
        <div class="ao-filters" role="group" aria-label="Filter system map by domain">
          <button type="button" data-map-filter="all" aria-pressed="true">All domains</button>
          <button type="button" data-map-filter="enterprise" aria-pressed="false">Enterprise</button>
          <button type="button" data-map-filter="standards" aria-pressed="false">Standards</button>
          <button type="button" data-map-filter="services" aria-pressed="false">Services</button>
          <button type="button" data-map-filter="governance" aria-pressed="false">Governance</button>
          <button type="button" data-map-filter="methodology" aria-pressed="false">Methods</button>
          <button type="button" data-map-filter="repos" aria-pressed="false">Repositories</button>
        </div>
        <div class="ao-map-controls" role="group" aria-label="System map zoom controls">
          <span class="ao-map-status" title="Interactive map is ready. Click a domain to inspect it."><i aria-hidden="true"></i> MAP READY · CLICK A DOMAIN</span>
          <button type="button" data-map-zoom="out" aria-label="Zoom out">−</button>
          <output data-zoom-level aria-live="polite">100%</output>
          <button type="button" data-map-zoom="in" aria-label="Zoom in">+</button>
          <button type="button" data-map-zoom="reset">Fit</button>
        </div>
      </div>

      <section class="ao-canvas-frame" data-map-viewport aria-label="Interactive electrical system schematic">
        <div class="ao-sheet" data-system-map data-map-active="enterprise">
          <svg class="ao-fallback-traces" data-fallback-traces aria-hidden="true" viewBox="0 0 1000 620" preserveAspectRatio="none"><g data-fallback-group></g></svg>
          <canvas class="ao-three-canvas" data-three-canvas aria-hidden="true"></canvas>
          <div class="ao-net-labels" aria-hidden="true">
            <span class="ao-net-label" data-net-label="enterprise">BUS_ENT</span>
            <span class="ao-net-label" data-net-label="management">BUS_AGT</span>
            <span class="ao-net-label" data-net-label="engineering">BUS_ENG</span>
            <span class="ao-net-label" data-net-label="governance">BUS_GOV</span>
            <span class="ao-net-label" data-net-label="methods">BUS_XFM</span>
            <span class="ao-net-label" data-net-label="ecosystem">BUS_ECO</span>
          </div>

          <div class="ao-core-chip" aria-label="Central processing unit: Agentic Operations">
            <span class="ao-core-label">CENTRAL PROCESSING UNIT · U0</span>
            <strong>Agentic<br>Operations</strong>
            <span class="ao-core-caption">PEOPLE + AGENTS · SHARED CONTROL PLANE</span>
            <span class="ao-core-led" aria-hidden="true"></span>
          </div>

          <button class="ao-ic ao-ic--enterprise" type="button" data-map-node="enterprise" data-map-category="enterprise" data-bus="BUS_ENT" aria-controls="map-inspector" aria-pressed="false">
            <span class="ao-ic-meta"><span>U1</span><span>ENT-MODEL</span><span>01</span></span>
            <strong>Enterprise operating model</strong>
            <small>Outcomes · capabilities · decision rights</small>
            <span class="ao-pin-list"><span>P1&nbsp; Foundations</span><span>P2&nbsp; Evaluators</span></span>
          </button>
          <button class="ao-ic ao-ic--management" type="button" data-map-node="management" data-map-category="standards" data-bus="BUS_AGT" aria-controls="map-inspector" aria-pressed="false">
            <span class="ao-ic-meta"><span>U2</span><span>AGT-MGMT</span><span>02</span></span>
            <strong>Agent management</strong>
            <small>Identity · onboarding · discovery</small>
            <span class="ao-pin-list"><span>P1&nbsp; Triad</span><span>P2&nbsp; Spec-443/444/445</span></span>
          </button>
          <button class="ao-ic ao-ic--engineering" type="button" data-map-node="engineering" data-map-category="services" data-bus="BUS_ENG" aria-controls="map-inspector" aria-pressed="false">
            <span class="ao-ic-meta"><span>U3</span><span>ENG-EXEC</span><span>03</span></span>
            <strong>Engineering & execution</strong>
            <small>Procedures · skills · orchestration</small>
            <span class="ao-pin-list"><span>P1&nbsp; Runtime</span><span>P2&nbsp; AOP</span></span>
          </button>
          <button class="ao-ic ao-ic--governance" type="button" data-map-node="governance" data-map-category="governance" data-bus="BUS_GOV" aria-controls="map-inspector" aria-pressed="false">
            <span class="ao-ic-meta"><span>U4</span><span>GOV-ASR</span><span>04</span></span>
            <strong>Governance & assurance</strong>
            <small>Trust · conformance · evidence</small>
            <span class="ao-pin-list"><span>P1&nbsp; Accountability</span><span>P2&nbsp; Runtime</span><span>P3&nbsp; About</span></span>
          </button>
          <button class="ao-ic ao-ic--methods" type="button" data-map-node="methods" data-map-category="methodology" data-bus="BUS_XFM" aria-controls="map-inspector" aria-pressed="false">
            <span class="ao-ic-meta"><span>U5</span><span>XFM-MTH</span><span>05</span></span>
            <strong>Transformation & methods</strong>
            <small>Assess · design · adopt · improve</small>
            <span class="ao-pin-list"><span>P1&nbsp; Evaluators</span><span>P2&nbsp; Docs hub</span></span>
          </button>
          <button class="ao-ic ao-ic--ecosystem" type="button" data-map-node="ecosystem" data-map-category="repos" data-bus="BUS_ECO" aria-controls="map-inspector" aria-pressed="false">
            <span class="ao-ic-meta"><span>U6</span><span>ECO-MEM</span><span>06</span></span>
            <strong>Ecosystem & knowledge</strong>
            <small>Standards · services · repositories</small>
            <span class="ao-pin-list"><span>P1&nbsp; Docs hub</span><span>P2&nbsp; Org site</span><span>P3&nbsp; Source repositories</span></span>
          </button>

          <span class="ao-sheet-mark ao-sheet-mark--tl" aria-hidden="true">SCHEMATIC / 01</span>
          <span class="ao-sheet-mark ao-sheet-mark--tr" aria-hidden="true">AO-CANVAS · INTERACTIVE</span>
          <span class="ao-sheet-mark ao-sheet-mark--bl" aria-hidden="true">CLICK A CHIP TO INSPECT · FILTERS ABOVE</span>
          <span class="ao-sheet-mark ao-sheet-mark--br" aria-hidden="true">MAP READY</span>

          <div class="ao-legend" aria-hidden="true">
            <span><i class="ao-legend-led"></i> Central control plane</span>
            <span><i class="ao-legend-chip"></i> Domain (click to inspect)</span>
            <span>BUS_* = signal path</span>
          </div>
        </div>
      </section>

      <aside class="ao-inspector" id="map-inspector" aria-live="polite" aria-atomic="true">
        <span class="ao-inspector-marker" aria-hidden="true"><i></i></span>
        <div class="ao-inspector-copy">
          <span class="ao-inspector-kicker" id="map-detail-kicker">START HERE</span>
          <strong id="map-detail-title">Choose a domain or a persona path</strong>
          <p id="map-detail-description">Click any chip on the map to see what it covers and where to go next. Or pick a role above if you already know how you want to engage.</p>
        </div>
        <nav class="ao-source-links" id="map-detail-links" aria-label="Selected domain source links">
          <a href="personas/evaluators/">Evaluate for the enterprise</a>
          <a href="specs/triad/">See the agent triad</a>
          <a href="about/">Operating model foundations</a>
        </nav>
      </aside>
    </section>
  </div>

  <footer class="ao-footer">
    <span>AGENTIC-OPERATION <i aria-hidden="true">●</i> REFERENCE KNOWLEDGE SYSTEM</span>
    <nav aria-label="Quick paths"><a href="personas/spec-authors/">Author</a><a href="personas/operators/">Operate</a><a href="personas/consumers/">Integrate</a><a href="personas/evaluators/">Evaluate</a><a href="about/">About</a></nav>
  </footer>
</div>
