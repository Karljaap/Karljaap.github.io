(function () {
  const reports = window.biReports || [];
  const grid = document.getElementById("report-grid");
  const detail = document.getElementById("report-detail");

  function renderCards() {
    grid.innerHTML = reports.map((report) => `
      <button class="project-card" type="button" data-report-id="${report.id}" aria-label="Abrir ${report.title}">
        <img class="project-cover" src="${report.cover}" alt="" loading="lazy">
        <span class="project-copy">
          <strong>${report.title}</strong>
          <span>${report.summary}</span>
        </span>
        <i class="bi bi-arrow-right project-arrow" aria-hidden="true"></i>
      </button>
    `).join("");

    grid.querySelectorAll("[data-report-id]").forEach((button) => {
      button.addEventListener("click", () => showReport(button.dataset.reportId));
    });
  }

  function isPublicPowerBIUrl(value) {
    try {
      const url = new URL(value);
      return url.protocol === "https:" && url.hostname === "app.powerbi.com" && url.pathname === "/view";
    } catch (error) {
      return false;
    }
  }

  function renderViewer(report) {
    const viewer = document.getElementById("report-viewer");
    viewer.innerHTML = "";

    if (!report.embedUrl) {
      return;
    }

    if (report.embedUrl && isPublicPowerBIUrl(report.embedUrl)) {
      viewer.innerHTML = `
        <div class="embed-frame">
          <iframe src="${report.embedUrl}" title="Informe interactivo: ${report.title}" loading="lazy" allowfullscreen></iframe>
        </div>
      `;
      return;
    }

    viewer.innerHTML = `<p class="viewer-placeholder" role="status">No se pudo cargar el informe. Revisa el enlace de Power BI.</p>`;
  }

  function showReport(reportId) {
    const report = reports.find((item) => item.id === reportId);
    if (!report) {
      return;
    }

    document.getElementById("detail-title").textContent = report.title;
    document.getElementById("detail-summary").textContent = report.summary;
    renderViewer(report);
    const screenshots = report.screenshots || [];
    document.getElementById("screenshot-gallery").hidden = screenshots.length === 0;
    document.getElementById("screenshot-grid").innerHTML = screenshots.map((screenshot) => `
      <a class="screenshot-card" href="${screenshot.image}" target="_blank" rel="noopener noreferrer">
        <img src="${screenshot.image}" alt="${screenshot.alt}" loading="lazy">
        <span>${screenshot.title}</span>
      </a>
    `).join("");
    detail.hidden = false;
    window.location.hash = `report/${report.id}`;
    detail.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  window.addEventListener("hashchange", () => {
    const reportId = decodeURIComponent(window.location.hash.replace(/^#report\//, ""));
    const report = reports.find((item) => item.id === reportId);
    if (report) {
      showReport(report.id);
    } else {
      detail.hidden = true;
    }
  });

  document.getElementById("back-to-grid").addEventListener("click", () => {
    detail.hidden = true;
    window.location.hash = "proyectos";
  });

  renderCards();
  const initialReportId = decodeURIComponent(window.location.hash.replace(/^#report\//, ""));
  if (reports.some((report) => report.id === initialReportId)) {
    showReport(initialReportId);
  }
})();
