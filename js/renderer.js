/**
 * Portfolio Renderer - Renders CV components cleanly and compactly
 */

document.addEventListener('DOMContentLoaded', () => {
  const data = window.portfolioData;
  if (!data) return;

  // 1. Render Projects (Strictly 2 CV projects)
  const projContainer = document.getElementById('cv-projects-grid');
  if (projContainer) {
    projContainer.innerHTML = data.projects.map((p) => `
      <div class="cv-project-card glass-card">
        <div class="proj-top-bar">
          <div class="proj-header-info">
            <span class="proj-source-tag"><i class="${p.source === 'Hardware' ? 'fas fa-microchip' : 'fab fa-github'}"></i> ${p.source}</span>
            <span class="proj-date"><i class="far fa-calendar-alt"></i> ${p.date}</span>
          </div>
          <h3 class="proj-title">${p.title}</h3>
          <p class="proj-tagline">${p.tagline}</p>
        </div>

        <ul class="proj-bullets">
          ${p.bullets.map(b => `<li><i class="fas fa-check-circle"></i> <span>${b}</span></li>`).join('')}
        </ul>

        <div class="proj-footer">
          <div class="tech-tags">
            ${p.techStack.map(t => `<span class="tech-tag">${t}</span>`).join('')}
          </div>
          <div class="proj-actions">
            <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-xs">
              <i class="fab fa-github"></i> GitHub
            </a>
            ${p.demoType ? `
              <button class="btn btn-primary btn-xs launch-demo-btn" data-demo="${p.demoType}">
                <i class="fas fa-play"></i> Live Simulator
              </button>
            ` : ''}
          </div>
        </div>
      </div>
    `).join('');

    projContainer.querySelectorAll('.launch-demo-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const demo = e.currentTarget.dataset.demo;
        if (window.InteractiveDemos) {
          window.InteractiveDemos.openDemo(demo);
        }
      });
    });
  }

  // 2. Render Education (3 entries)
  const eduContainer = document.getElementById('cv-education-list');
  if (eduContainer) {
    eduContainer.innerHTML = data.education.map(edu => `
      <div class="cv-edu-item glass-card">
        <div class="edu-top">
          <h4>${edu.institution}</h4>
          <span class="edu-period">${edu.period}</span>
        </div>
        <p class="edu-degree">${edu.degree}</p>
        <div class="edu-bottom">
          <span class="edu-score"><strong>${edu.score}</strong></span>
          <span class="edu-loc"><i class="fas fa-map-marker-alt"></i> ${edu.location}</span>
        </div>
      </div>
    `).join('');
  }

  // 3. Render Training (WNS CyberSmart)
  const trainContainer = document.getElementById('cv-training-card');
  if (trainContainer) {
    const t = data.training;
    trainContainer.innerHTML = `
      <div class="training-inner">
        <div class="train-top">
          <span class="train-badge"><i class="fas fa-shield-alt"></i> ${t.credential}</span>
          <span class="train-date"><i class="far fa-calendar-alt"></i> ${t.date}</span>
        </div>
        <h3 class="train-title">${t.title}</h3>
        <p class="train-subtitle">${t.subtitle}</p>
        <ul class="train-bullets">
          ${t.bullets.map(b => `<li><i class="fas fa-shield-virus"></i> <span>${b}</span></li>`).join('')}
        </ul>
        <div style="margin-top: 1rem;">
          <button class="btn btn-primary btn-xs" onclick="window.InteractiveDemos.openDemo('cybersmart')">
            <i class="fas fa-tasks"></i> Test CyberSmart 5-Domain Checklist
          </button>
        </div>
      </div>
    `;
  }

  // 4. Render Certificates (3 items)
  const certContainer = document.getElementById('cv-certs-list');
  if (certContainer) {
    certContainer.innerHTML = data.certificates.map(c => `
      <div class="cv-cert-item glass-card">
        <div class="cert-icon-mini"><i class="fas fa-certificate"></i></div>
        <div class="cert-info">
          <h4>${c.title}</h4>
          <div class="cert-meta">
            <span class="cert-issuer">${c.issuer}</span>
            <span class="cert-date">${c.date}</span>
          </div>
        </div>
        <a href="${c.link}" target="_blank" rel="noopener noreferrer" class="cert-verify-btn" title="Verify">
          <i class="fas fa-external-link-alt"></i>
        </a>
      </div>
    `).join('');
  }

  // 5. Render Achievements (3 items)
  const achContainer = document.getElementById('cv-achievements-list');
  if (achContainer) {
    achContainer.innerHTML = data.achievements.map((ach, i) => `
      <div class="cv-ach-item glass-card">
        <span class="ach-num">0${i+1}</span>
        <p>${ach}</p>
      </div>
    `).join('');
  }
});
