document.addEventListener("DOMContentLoaded", () => {
  const { CAMPUSES } = window.CIVIC_CONFIG;
  const filterCampus = document.getElementById("filter-campus");
  const filterCategory = document.getElementById("filter-category");
  const filterStatus = document.getElementById("filter-status");
  const tbody = document.getElementById("triage-tbody");
  const template = document.getElementById("triage-row-template");

  const exportBtn = document.getElementById("export-json-btn");
  const importInput = document.getElementById("import-json-input");
  const resetBtn = document.getElementById("reset-demo-btn");

  CAMPUSES.forEach((c) => {
    const opt = document.createElement("option");
    opt.value = c.id;
    opt.textContent = c.name;
    filterCampus.appendChild(opt);
  });

  function updateKPIs(issues) {
    const urgent = issues.filter(
      (i) => (i.urgency === "Critical" || i.urgency === "High") && i.status !== "Resolved"
    ).length;
    const open = issues.filter((i) => i.status === "Reported").length;
    const progress = issues.filter((i) => i.status === "In Progress").length;
    const resolved = issues.filter((i) => i.status === "Resolved").length;

    document.getElementById("kpi-urgent").textContent = urgent;
    document.getElementById("kpi-open").textContent = open;
    document.getElementById("kpi-progress").textContent = progress;
    document.getElementById("kpi-resolved").textContent = resolved;
  }

  function renderTable() {
    const allIssues = window.CivicStorage.getIssues();
    updateKPIs(allIssues);

    const campusVal = filterCampus.value;
    const catVal = filterCategory.value;
    const statusVal = filterStatus.value;

    const filtered = allIssues.filter((issue) => {
      const matchCampus = campusVal === "ALL" || issue.campusId === campusVal;
      const matchCat = catVal === "ALL" || issue.category === catVal;
      const matchStatus = statusVal === "ALL" || issue.status === statusVal;
      return matchCampus && matchCat && matchStatus;
    });

    tbody.innerHTML = "";

    filtered.forEach((issue) => {
      const clone = template.content.cloneNode(true);
      clone.querySelector(".row-title").textContent = issue.title;
      clone.querySelector(".row-desc").textContent = issue.description;
      clone.querySelector(".row-campus").textContent = window.CivicStorage.getCampusName(issue.campusId);
      clone.querySelector(".row-category").innerHTML = `<span class="badge">${issue.category}</span>`;
      clone.querySelector(".row-urgency").innerHTML =
        `<span class="badge urgency-${issue.urgency}">${issue.urgency}</span>`;
      clone.querySelector(".row-upvotes").textContent = issue.upvotes || 1;

      const select = clone.querySelector(".row-status-select");
      select.value = issue.status;
      select.addEventListener("change", () => {
        window.CivicStorage.updateIssueStatus(issue.id, select.value);
        renderTable();
      });

      tbody.appendChild(clone);
    });
  }

  exportBtn.addEventListener("click", () => {
    const data = JSON.stringify(window.CivicStorage.getIssues(), null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "civic-track-issues.json";
    a.click();
    URL.revokeObjectURL(url);
  });

  importInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        window.CivicStorage.importIssues(parsed);
        renderTable();
      } catch (err) {
        alert("Could not import JSON: " + err.message);
      }
      importInput.value = "";
    };
    reader.readAsText(file);
  });

  resetBtn.addEventListener("click", () => {
    if (confirm("Reset all issues back to the default demo data?")) {
      window.CivicStorage.resetDemoData();
      renderTable();
    }
  });

  filterCampus.addEventListener("change", renderTable);
  filterCategory.addEventListener("change", renderTable);
  filterStatus.addEventListener("change", renderTable);

  renderTable();
});
