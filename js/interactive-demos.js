/**
 * Interactive Demo Simulators
 * 1. ESP32 Smart Energy Meter with live voltage/current sliders, theft detection toggle, buzzer/LED warning & Blynk IoT mock sync.
 * 2. Personal Analytics Dashboard with live interactive mini-charts and metric toggle.
 * 3. CyberSmart Security Checklist & Knowledge Validator.
 */

const InteractiveDemos = {
  activeModal: null,

  openDemo(demoType) {
    const modal = document.getElementById('demo-modal');
    const container = document.getElementById('demo-modal-body');
    const title = document.getElementById('demo-modal-title');
    if (!modal || !container) return;

    container.innerHTML = '';
    modal.classList.add('active');

    if (demoType === 'energymeter') {
      title.innerHTML = '⚡ Live ESP32 Smart Energy Meter & Theft Detection Simulator';
      this.renderEnergyMeterDemo(container);
    } else if (demoType === 'analytics') {
      title.innerHTML = '📊 Live Personal Analytics Dashboard Simulator';
      this.renderAnalyticsDemo(container);
    } else if (demoType === 'cybersmart') {
      title.innerHTML = '🛡️ CyberSmart 5-Domain Digital Safety Validator';
      this.renderCyberSmartDemo(container);
    }
  },

  closeModal() {
    const modal = document.getElementById('demo-modal');
    if (modal) modal.classList.remove('active');
  },

  // 1. ESP32 Smart Energy Meter Demo
  renderEnergyMeterDemo(container) {
    container.innerHTML = `
      <div class="demo-grid-wrapper">
        <div class="demo-panel esp32-board-panel">
          <div class="panel-header">
            <span class="chip-badge"><i class="fas fa-microchip"></i> ESP32 IoT Node</span>
            <span class="status-indicator online" id="esp32-status"><span class="dot"></span> Telemetry Active</span>
          </div>

          <div class="hardware-schematic">
            <div class="hw-node esp32-core">
              <i class="fas fa-microchip"></i>
              <span>ESP32 SoC</span>
              <small>Dual Core 240MHz</small>
            </div>
            <div class="hw-bus-line"></div>
            <div class="hw-node sensor-node">
              <i class="fas fa-bolt"></i>
              <span>PZEM-004T / CT</span>
              <small>V/I Sensor</small>
            </div>
            <div class="hw-bus-line"></div>
            <div class="hw-node alert-node" id="hw-alert-node">
              <i class="fas fa-bell" id="buzzer-icon"></i>
              <span id="buzzer-text">Buzzer / LED</span>
              <small id="alert-sub">Normal</small>
            </div>
          </div>

          <div class="control-group">
            <label>AC Mains Voltage: <strong id="val-voltage">230</strong> V</label>
            <input type="range" id="slider-voltage" min="180" max="260" value="230" class="custom-slider">
          </div>

          <div class="control-group">
            <label>Load Current: <strong id="val-current">4.2</strong> A</label>
            <input type="range" id="slider-current" min="0" max="25" step="0.1" value="4.2" class="custom-slider">
          </div>

          <div class="theft-toggle-container">
            <div class="toggle-info">
              <strong>Simulate Unauthorized Bypass (Theft)</strong>
              <small>Injects unmetered line tap & current discrepancy</small>
            </div>
            <label class="switch">
              <input type="checkbox" id="theft-toggle">
              <span class="slider round"></span>
            </label>
          </div>
        </div>

        <div class="demo-panel blynk-panel">
          <div class="panel-header">
            <span class="chip-badge blynk-badge"><i class="fas fa-cloud"></i> Blynk IoT Cloud Dashboard</span>
            <span class="sync-time" id="blynk-sync-time">Sync: Just now</span>
          </div>

          <div class="telemetry-grid">
            <div class="telemetry-card">
              <span class="tele-label">Real-Time Power</span>
              <span class="tele-val" id="tele-power">966 W</span>
              <span class="tele-sub" id="tele-va">0.966 kVA</span>
            </div>
            <div class="telemetry-card">
              <span class="tele-label">Energy Consumed</span>
              <span class="tele-val" id="tele-energy">14.82 kWh</span>
              <span class="tele-sub">Accumulated</span>
            </div>
            <div class="telemetry-card">
              <span class="tele-label">Power Factor</span>
              <span class="tele-val" id="tele-pf">0.98</span>
              <span class="tele-sub">Optimal (PF > 0.95)</span>
            </div>
            <div class="telemetry-card theft-status-card" id="tele-theft-card">
              <span class="tele-label">Tamper / Theft Status</span>
              <span class="tele-val status-normal" id="theft-status-val">SECURE</span>
              <span class="tele-sub" id="theft-status-sub">No discrepancy</span>
            </div>
          </div>

          <div class="blynk-push-notification" id="blynk-push-box">
            <i class="fas fa-exclamation-triangle"></i>
            <div>
              <strong>🚨 BLYNK CLOUD ALERT:</strong>
              <p>Electricity theft / unmetered load tap detected at Node ESP32-01! Local buzzer activated.</p>
            </div>
          </div>
        </div>
      </div>
    `;

    // Hook events
    const sliderV = container.querySelector('#slider-voltage');
    const sliderI = container.querySelector('#slider-current');
    const theftToggle = container.querySelector('#theft-toggle');

    const updateMetrics = () => {
      const v = parseFloat(sliderV.value);
      const i = parseFloat(sliderI.value);
      const isTheft = theftToggle.checked;

      container.querySelector('#val-voltage').textContent = v;
      container.querySelector('#val-current').textContent = i.toFixed(1);

      const power = (v * i * 0.98).toFixed(0);
      const kva = (v * i / 1000).toFixed(2);

      container.querySelector('#tele-power').textContent = `${power} W`;
      container.querySelector('#tele-va').textContent = `${kva} kVA`;

      const alertNode = container.querySelector('#hw-alert-node');
      const buzzerIcon = container.querySelector('#buzzer-icon');
      const buzzerText = container.querySelector('#buzzer-text');
      const alertSub = container.querySelector('#alert-sub');
      const theftCard = container.querySelector('#tele-theft-card');
      const theftStatusVal = container.querySelector('#theft-status-val');
      const theftStatusSub = container.querySelector('#theft-status-sub');
      const pushBox = container.querySelector('#blynk-push-box');

      if (isTheft || i > 20) {
        alertNode.classList.add('alert-active');
        buzzerIcon.className = 'fas fa-volume-up fa-shake';
        buzzerText.textContent = 'ALARM ON!';
        alertSub.textContent = 'Buzzer + Red LED';

        theftCard.classList.add('alert-danger');
        theftStatusVal.textContent = 'THEFT DETECTED';
        theftStatusVal.className = 'tele-val status-danger';
        theftStatusSub.textContent = 'Phase imbalance > 25%';
        pushBox.classList.add('show-alert');
      } else {
        alertNode.classList.remove('alert-active');
        buzzerIcon.className = 'fas fa-bell';
        buzzerText.textContent = 'Buzzer / LED';
        alertSub.textContent = 'Normal';

        theftCard.classList.remove('alert-danger');
        theftStatusVal.textContent = 'SECURE';
        theftStatusVal.className = 'tele-val status-normal';
        theftStatusSub.textContent = 'Balanced load';
        pushBox.classList.remove('show-alert');
      }

      const now = new Date();
      container.querySelector('#blynk-sync-time').textContent = `Sync: ${now.toLocaleTimeString()}`;
    };

    sliderV.addEventListener('input', updateMetrics);
    sliderI.addEventListener('input', updateMetrics);
    theftToggle.addEventListener('change', updateMetrics);
    updateMetrics();
  },

  // 2. Personal Analytics Dashboard Simulator
  renderAnalyticsDemo(container) {
    container.innerHTML = `
      <div class="analytics-sim-container">
        <div class="analytics-toolbar">
          <div class="tabs-group" id="analytics-timerange">
            <button class="sim-tab active" data-range="7d">7 Days</button>
            <button class="sim-tab" data-range="30d">30 Days</button>
            <button class="sim-tab" data-range="90d">90 Days</button>
          </div>
          <span class="live-pill"><span class="pulse-dot"></span> Live Real-Time Feed</span>
        </div>

        <div class="analytics-stat-row">
          <div class="stat-box">
            <span class="stat-title">Total Visitors</span>
            <span class="stat-num" id="stat-visitors">14,892</span>
            <span class="stat-trend positive"><i class="fas fa-arrow-up"></i> +24.8%</span>
          </div>
          <div class="stat-box">
            <span class="stat-title">Avg Session</span>
            <span class="stat-num" id="stat-session">3m 42s</span>
            <span class="stat-trend positive"><i class="fas fa-arrow-up"></i> +12.3%</span>
          </div>
          <div class="stat-box">
            <span class="stat-title">Interactive Clicks</span>
            <span class="stat-num" id="stat-clicks">68,430</span>
            <span class="stat-trend positive"><i class="fas fa-arrow-up"></i> +38.1%</span>
          </div>
          <div class="stat-box">
            <span class="stat-title">Bounce Rate</span>
            <span class="stat-num" id="stat-bounce">21.4%</span>
            <span class="stat-trend positive"><i class="fas fa-arrow-down"></i> -4.2%</span>
          </div>
        </div>

        <div class="chart-canvas-wrapper">
          <canvas id="sim-chart" height="220"></canvas>
        </div>
      </div>
    `;

    const canvas = container.querySelector('#sim-chart');
    const ctx = canvas.getContext('2d');
    
    // Draw simple smooth HTML5 Canvas interactive area chart
    const drawChart = (dataPoints, labels) => {
      const width = canvas.parentElement.clientWidth || 600;
      const height = 220;
      canvas.width = width;
      canvas.height = height;

      ctx.clearRect(0, 0, width, height);

      const padding = 40;
      const graphWidth = width - padding * 2;
      const graphHeight = height - padding * 2;
      const maxVal = Math.max(...dataPoints) * 1.2;

      // Draw subtle grid lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 1;
      for (let i = 0; i <= 4; i++) {
        const y = padding + (graphHeight / 4) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
      }

      // Compute points
      const points = dataPoints.map((val, idx) => {
        const x = padding + (graphWidth / (dataPoints.length - 1)) * idx;
        const y = height - padding - (val / maxVal) * graphHeight;
        return { x, y, val };
      });

      // Fill gradient
      const gradient = ctx.createLinearGradient(0, padding, 0, height - padding);
      gradient.addColorStop(0, 'rgba(99, 102, 241, 0.45)');
      gradient.addColorStop(1, 'rgba(99, 102, 241, 0.0)');

      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) {
        const xc = (points[i].x + points[i - 1].x) / 2;
        const yc = (points[i].y + points[i - 1].y) / 2;
        ctx.quadraticCurveTo(points[i - 1].x, points[i - 1].y, xc, yc);
      }
      ctx.lineTo(points[points.length - 1].x, points[points.length - 1].y);
      ctx.lineTo(points[points.length - 1].x, height - padding);
      ctx.lineTo(points[0].x, height - padding);
      ctx.closePath();
      ctx.fillStyle = gradient;
      ctx.fill();

      // Stroke line
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) {
        const xc = (points[i].x + points[i - 1].x) / 2;
        const yc = (points[i].y + points[i - 1].y) / 2;
        ctx.quadraticCurveTo(points[i - 1].x, points[i - 1].y, xc, yc);
      }
      ctx.lineTo(points[points.length - 1].x, points[points.length - 1].y);
      ctx.strokeStyle = '#818cf8';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Draw points & labels
      ctx.fillStyle = '#ffffff';
      ctx.font = '11px sans-serif';
      ctx.textAlign = 'center';

      points.forEach((pt, i) => {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#6366f1';
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.fillText(labels[i], pt.x, height - 15);
      });
    };

    const datasets = {
      '7d': {
        points: [320, 480, 620, 540, 890, 1120, 1450],
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        visitors: '14,892',
        clicks: '68,430'
      },
      '30d': {
        points: [2400, 3100, 4200, 3800, 5600, 7100, 8400],
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7'],
        visitors: '58,210',
        clicks: '240,150'
      },
      '90d': {
        points: [9800, 14200, 18900, 24500, 31200, 42000, 56000],
        labels: ['Month 1', 'Month 2', 'Month 3', 'Month 4', 'Month 5', 'Month 6', 'Current'],
        visitors: '184,900',
        clicks: '792,400'
      }
    };

    drawChart(datasets['7d'].points, datasets['7d'].labels);

    const tabs = container.querySelectorAll('.sim-tab');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const range = tab.dataset.range;
        container.querySelector('#stat-visitors').textContent = datasets[range].visitors;
        container.querySelector('#stat-clicks').textContent = datasets[range].clicks;
        drawChart(datasets[range].points, datasets[range].labels);
      });
    });
  },

  // 3. CyberSmart 5-Domain Validator
  renderCyberSmartDemo(container) {
    container.innerHTML = `
      <div class="cyber-demo-wrapper">
        <p class="cyber-intro">
          Test your cybersecurity awareness across the 5 core safety pillars taught during the <strong>WNS CyberSmart CDP Program</strong> (where Arnav trained 30+ students).
        </p>

        <div class="checklist-items" id="cyber-checklist">
          <label class="check-card">
            <input type="checkbox" class="cyber-chk" checked>
            <div class="check-content">
              <strong>1. Social Media Safety</strong>
              <span>Two-Factor Authentication (2FA) active & private profile enabled</span>
            </div>
            <i class="fas fa-check-circle check-icon"></i>
          </label>

          <label class="check-card">
            <input type="checkbox" class="cyber-chk" checked>
            <div class="check-content">
              <strong>2. Anti-Cyber Bullying & Reporting</strong>
              <span>Documenting evidence, blocking malicious actors, utilizing platform reporting</span>
            </div>
            <i class="fas fa-check-circle check-icon"></i>
          </label>

          <label class="check-card">
            <input type="checkbox" class="cyber-chk">
            <div class="check-content">
              <strong>3. Financial & Banking Security</strong>
              <span>Never sharing OTPs, verifying SSL certificates & banking URL domains</span>
            </div>
            <i class="fas fa-check-circle check-icon"></i>
          </label>

          <label class="check-card">
            <input type="checkbox" class="cyber-chk">
            <div class="check-content">
              <strong>4. Public Internet & Wi-Fi Protection</strong>
              <span>Using encrypted VPNs, disabling automatic Wi-Fi connections in public venues</span>
            </div>
            <i class="fas fa-check-circle check-icon"></i>
          </label>

          <label class="check-card">
            <input type="checkbox" class="cyber-chk" checked>
            <div class="check-content">
              <strong>5. Cyber Grooming & Phishing Detection</strong>
              <span>Recognizing spoofed email senders, suspicious attachments, and fake urgency</span>
            </div>
            <i class="fas fa-check-circle check-icon"></i>
          </label>
        </div>

        <div class="cyber-score-box">
          <div class="score-left">
            <span>Safety Readiness Score:</span>
            <strong id="cyber-score-text">60%</strong>
          </div>
          <div class="score-bar-bg">
            <div class="score-bar-fill" id="cyber-score-bar" style="width: 60%;"></div>
          </div>
          <span class="score-badge" id="cyber-badge">Good Protection</span>
        </div>
      </div>
    `;

    const checkboxes = container.querySelectorAll('.cyber-chk');
    const updateScore = () => {
      const checkedCount = Array.from(checkboxes).filter(c => c.checked).length;
      const pct = Math.round((checkedCount / checkboxes.length) * 100);
      container.querySelector('#cyber-score-text').textContent = `${pct}%`;
      container.querySelector('#cyber-score-bar').style.width = `${pct}%`;

      const badge = container.querySelector('#cyber-badge');
      if (pct === 100) {
        badge.textContent = '🛡️ Fully CyberSmart Certified';
        badge.style.background = 'rgba(16, 185, 129, 0.2)';
        badge.style.color = '#34d399';
      } else if (pct >= 60) {
        badge.textContent = '🔒 Good Security Hygiene';
        badge.style.background = 'rgba(99, 102, 241, 0.2)';
        badge.style.color = '#818cf8';
      } else {
        badge.textContent = '⚠️ Vulnerabilities Present';
        badge.style.background = 'rgba(239, 68, 68, 0.2)';
        badge.style.color = '#f87171';
      }
    };

    checkboxes.forEach(chk => chk.addEventListener('change', updateScore));
    updateScore();
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const closeBtn = document.getElementById('close-demo-modal');
  const modal = document.getElementById('demo-modal');
  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => InteractiveDemos.closeModal());
    modal.addEventListener('click', (e) => {
      if (e.target === modal) InteractiveDemos.closeModal();
    });
  }
});
