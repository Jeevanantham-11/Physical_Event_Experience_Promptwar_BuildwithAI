/**
 * EventSphere Competitor Edge – Final Intelligence Build
 */

// ============================
// SIMULATION ENGINE: CORE
// ============================

const EventPlanner = (() => {
  
  function calculateSustainability(type, crowd) {
    const base = 85;
    const impact = (crowd / 10000) * 2;
    const typeMod = type === 'Concert' ? -10 : (type === 'Marriage' ? -5 : 0);
    const score = Math.max(40, Math.min(98, base - impact + typeMod));
    return {
      score: Math.round(score),
      insight: score > 80 ? 'Low Environmental Impact' : (score > 60 ? 'Moderate Carbon' : 'High Resource Intensity')
    };
  }

  function calculateSafety(crowd) {
    const score = 100 - (crowd / 20000);
    return {
      score: Math.round(Math.max(70, score)),
      insight: crowd > 50000 ? 'Critical Crowd Control' : 'Standard Protocols'
    };
  }

  function calculateWeatherRisk(dateStr, type) {
    const month = new Date(dateStr).getMonth();
    let risk = 'Low';
    let advice = 'Ideal conditions simulation.';
    if ([5, 6, 7].includes(month)) { risk = 'Moderate'; advice = 'Potential Rain. Check drainage.'; }
    else if ([11, 0, 1].includes(month)) { risk = 'Low'; advice = 'Thermals optimized.'; }
    return { risk, advice };
  }

  function calculateRiskMatrix(type, crowd) {
    // High Crowd = High Likelihood/Impact
    const likelihood = crowd > 20000 ? 'High' : (crowd > 1000 ? 'Medium' : 'Low');
    const impact = type === 'Concert' || type === 'Cricket Match' ? 'High' : 'Medium';
    return { likelihood, impact };
  }

  function generateTimeline(type) {
    return [
      { time: 'T - 6h', activity: 'Technical Setup', icon: '🛠️' },
      { time: 'T - 2h', activity: 'Commencement', icon: '✨' },
      { time: 'T + 4h', activity: 'Peak Operations', icon: '🔥' },
      { time: 'T + 8h', activity: 'Egress / Conclusion', icon: '🏁' }
    ];
  }

  function calculateDetailedLogistics(type, crowd) {
    return [
      { label: 'Power Grid', value: Math.round(crowd * 0.05 + 50), unit: 'KVA', icon: '⚡' },
      { label: 'Sanitation', value: Math.ceil(crowd / 80), unit: 'Units', icon: '🚻' },
      { label: 'Hydration', value: Math.ceil(crowd / 400), unit: 'Nodes', icon: '💧' },
      { label: 'Medical', value: Math.max(2, Math.ceil(crowd / 1500)), unit: 'Teams', icon: '🚑' }
    ];
  }

  function generatePlan(inputs) {
    const { eventName, eventType, crowdSize, location, eventDate } = inputs;
    const baseBudget = crowdSize * 650;

    return {
      eventName, eventType, crowdSize, location, eventDate,
      budget: baseBudget,
      staff: Math.ceil(crowdSize / 35),
      security: Math.ceil(crowdSize / 75),
      sustainability: calculateSustainability(eventType, crowdSize),
      safety: calculateSafety(crowdSize),
      weather: calculateWeatherRisk(eventDate, eventType),
      riskMatrix: calculateRiskMatrix(eventType, crowdSize),
      timeline: generateTimeline(eventType),
      logistics: calculateDetailedLogistics(eventType, crowdSize)
    };
  }

  return { generatePlan };
})();


// ============================
// UI MODULE: COMPETITOR EDGE
// ============================

const UI = (() => {
  const elements = {};
  let currentLayer = 'general';
  let pulseInterval = null;

  function cacheElements() {
    elements.authLayer = document.getElementById('auth-layer');
    elements.mainApp = document.getElementById('main-app');
    elements.loginForm = document.getElementById('login-form');
    elements.logoutBtn = document.getElementById('logout-btn');
    elements.eventForm = document.getElementById('event-form');
    elements.dashboard = document.getElementById('dashboard');
    elements.blueprint = document.getElementById('blueprint-container');
    
    elements.dash = {
      budget: document.getElementById('dash-total-budget'),
      staff: document.getElementById('dash-staff'),
      security: document.getElementById('dash-security'),
      crowd: document.getElementById('dash-crowd'),
      sustain: document.getElementById('sustainability-score'),
      safety: document.getElementById('safety-score'),
      weather: document.getElementById('weather-risk-label'),
      riskMatrix: document.getElementById('risk-matrix-indicator'),
      timeline: document.getElementById('experience-timeline'),
      logistics: document.getElementById('logistics-grid')
    };
  }

  function handleAuth(e) {
    e.preventDefault();
    document.getElementById('auth-status').textContent = 'INITIALIZING...';
    setTimeout(() => {
      elements.authLayer.classList.add('hidden');
      elements.mainApp.classList.remove('hidden');
    }, 800);
  }

  function startPulse() {
    if (pulseInterval) clearInterval(pulseInterval);
    pulseInterval = setInterval(() => {
      // Mock tiny fluctuations for "live" feel
      const mod = (Math.random() - 0.5) * 5;
      const baseCrowd = parseInt(elements.dash.crowd.dataset.value || 0);
      if (baseCrowd > 0) {
        elements.dash.crowd.textContent = Math.round(baseCrowd + mod).toLocaleString();
      }
    }, 3000);
  }

  function renderBlueprint(type, layer = 'general') {
    let svg = '';
    const color = layer === 'security' ? '#f43f5e' : (layer === 'tech' ? '#f59e0b' : '#60a5fa');

    const common = `
        <rect x="50" y="50" width="300" height="200" fill="none" stroke="${color}" stroke-width="0.5" opacity="0.3"/>
    `;

    if (type === 'Marriage') {
      svg = `${common}
        <rect x="160" y="60" width="80" height="40" fill="rgba(96,165,250,0.1)" stroke="${color}"/>
        ${layer === 'security' ? `
          <circle cx="200" cy="270" r="10" fill="#f43f5e" /> <!-- Entry Guard -->
          <circle cx="50" cy="150" r="10" fill="#f43f5e" opacity="0.5"/>
          <circle cx="350" cy="150" r="10" fill="#f43f5e" opacity="0.5"/>
        ` : (layer === 'tech' ? `
          <rect x="190" y="50" width="20" height="10" fill="#f59e0b"/> <!-- Power -->
          <rect x="100" y="200" width="10" height="10" fill="#f59e0b"/>
        ` : `
          <text x="175" y="85" font-size="10" fill="${color}">GALA STAGE</text>
          <circle cx="200" cy="150" r="40" stroke="${color}" fill="none" stroke-dasharray="2,2"/>
        `)}
      `;
    } else if (type === 'Concert') {
      svg = `${common}
        <rect x="80" y="40" width="240" height="70" fill="rgba(96,165,250,0.1)" stroke="${color}"/>
        <text x="160" y="75" font-size="12" fill="${color}">PROD STAGE</text>
        ${layer === 'security' ? `
          <path d="M20,200 L380,200" stroke="#f43f5e" stroke-dasharray="4,4"/> <!-- Barrier -->
          <circle cx="40" cy="240" r="8" fill="#f43f5e"/>
          <circle cx="360" cy="240" r="8" fill="#f43f5e"/>
        ` : (layer === 'tech' ? `
          <circle cx="50" cy="100" r="10" fill="#f59e0b"/> <!-- Speaker -->
          <circle cx="350" cy="100" r="10" fill="#f59e0b"/>
          <rect x="190" y="150" width="20" height="20" stroke="#f59e0b" fill="none"/> <!-- Mixer -->
        ` : '')}
      `;
    } else {
      svg = `${common}<circle cx="200" cy="150" r="100" stroke="${color}" fill="none"/>`;
    }

    elements.blueprint.innerHTML = `<svg viewBox="0 0 400 300" style="width:100%;height:100%;">${svg}</svg>`;
  }

  function renderDashboard(plan) {
    const d = elements.dash;
    
    animateValue(d.budget, 0, plan.budget, 1200, '₹');
    animateValue(d.staff, 0, plan.staff, 1200);
    animateValue(d.security, 0, plan.security, 1200);
    animateValue(d.crowd, 0, plan.crowdSize, 1200);
    d.crowd.dataset.value = plan.crowdSize;

    animateValue(d.sustain, 0, plan.sustainability.score, 1500, '', '%');
    animateValue(d.safety, 0, plan.safety.score, 1500, '', '%');

    d.weather.textContent = plan.weather.risk;
    d.riskMatrix.textContent = `${plan.riskMatrix.likelihood} Likelihood / ${plan.riskMatrix.impact} Impact`;

    d.timeline.innerHTML = plan.timeline.map(item => `
      <div class="timeline-box">
        <span class="box-time">${item.time}</span>
        <span class="box-act">${item.activity}</span>
      </div>
    `).join('');

    d.logistics.innerHTML = plan.logistics.map(item => `
      <div class="log-mini-card">
        <span class="m-val">${item.value}</span>
        <span class="m-lab">${item.label}</span>
      </div>
    `).join('');

    renderBlueprint(plan.eventType, 'general');
    elements.dashboard.classList.remove('hidden');
    startPulse();
  }

  function animateValue(obj, start, end, duration, prefix = '', suffix = '') {
    if (!obj) return;
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const val = Math.floor(progress * (end - start) + start);
      obj.textContent = prefix + val.toLocaleString('en-IN') + suffix;
      if (progress < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  }

  return { cacheElements, handleAuth, renderDashboard, renderBlueprint, getElements: () => elements };
})();


// ============================
// APP CONTROLLER
// ============================

const App = (() => {
  let activePlan = null;

  function init() {
    UI.cacheElements();
    bindEvents();
  }

  function bindEvents() {
    const el = UI.getElements();

    el.loginForm.addEventListener('submit', UI.handleAuth);

    el.eventForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const inputs = {
        eventName: document.getElementById('event-name').value,
        eventType: document.getElementById('event-type').value,
        crowdSize: parseInt(document.getElementById('crowd-size').value, 10),
        location: document.getElementById('event-location').value,
        eventDate: document.getElementById('event-date').value
      };
      if (!inputs.eventName || !inputs.eventType) return;
      activePlan = EventPlanner.generatePlan(inputs);
      UI.renderDashboard(activePlan);
    });

    // Layer Toggles
    document.querySelectorAll('.btn-layer').forEach(btn => {
      btn.addEventListener('click', () => {
        if (!activePlan) return;
        document.querySelectorAll('.btn-layer').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        UI.renderBlueprint(activePlan.eventType, btn.dataset.layer);
      });
    });

    // Scenario Launch
    document.querySelectorAll('.btn-scen').forEach(btn => {
      btn.addEventListener('click', () => {
        document.getElementById('event-name').value = btn.dataset.name;
        document.getElementById('event-type').value = btn.dataset.type;
        document.getElementById('crowd-size').value = btn.dataset.crowd;
        document.getElementById('event-location').value = btn.dataset.location;
        document.getElementById('event-date').value = '2026-08-20';
        el.eventForm.requestSubmit();
      });
    });

    // Language Toggle
    document.getElementById('lang-toggle').addEventListener('click', function() {
      const isEn = this.textContent.includes('EN');
      this.textContent = isEn ? '🌐 LAN: HI' : '🌐 LAN: EN';
      alert(isEn ? 'Switching to Regional Interface...' : 'Restoring Global Interface...');
    });
  }

  return { init };
})();

document.addEventListener('DOMContentLoaded', App.init);
