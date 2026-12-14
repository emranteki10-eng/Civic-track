document.addEventListener("DOMContentLoaded", () => {
  const { CAMPUSES } = window.CIVIC_CONFIG;
  const campusSelect = document.getElementById("campus-select");
  const drawer = document.getElementById("report-drawer");
  const closeDrawerBtn = document.getElementById("close-drawer");
  const issueForm = document.getElementById("issue-form");
  const latInput = document.getElementById("issue-lat");
  const lngInput = document.getElementById("issue-lng");
  const titleInput = document.getElementById("issue-title");
  const descInput = document.getElementById("issue-description");
  const catPreview = document.getElementById("ai-category-preview");
  const urgPreview = document.getElementById("ai-urgency-preview");

  const modal = document.getElementById("issue-modal");
  const closeModalBtn = document.getElementById("close-modal");
  const upvoteBtn = document.getElementById("upvote-btn");

  let activeStatusFilter = "ALL";
  let activeIssueId = null;
  let draftMarker = null;

  campusSelect.innerHTML = CAMPUSES.map(
    (c) => `<option value="${c.id}">${c.name}</option>`
  ).join("");

  const initialCampus = CAMPUSES[0];
  const map = L.map("map").setView([initialCampus.lat, initialCampus.lng], initialCampus.zoom);

  L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
    attribution: "&copy; OpenStreetMap &copy; CARTO",
    maxZoom: 19
  }).addTo(map);

  const markersLayer = L.layerGroup().addTo(map);

  function getPinIcon(status) {
    const cls =
      status === "Resolved"
        ? "pin-resolved"
        : status === "In Progress"
        ? "pin-progress"
        : "pin-reported";

    return L.divIcon({
      className: "",
      html: `<div class="custom-pin ${cls}"></div>`,
      iconSize: [22, 22],
      iconAnchor: [11, 11]
    });
  }

  function renderPins() {
    markersLayer.clearLayers();
    const selectedCampusId = campusSelect.value;
    const issues = window.CivicStorage.getIssues().filter((issue) => {
      const campusMatch = issue.campusId === selectedCampusId;
      const statusMatch = activeStatusFilter === "ALL" || issue.status === activeStatusFilter;
      return campusMatch && statusMatch;
    });

    issues.forEach((issue) => {
      const marker = L.marker([issue.lat, issue.lng], {
        icon: getPinIcon(issue.status)
      });

      marker.on("click", (e) => {
        L.DomEvent.stopPropagation(e);
        openIssueModal(issue);
      });

      marker.addTo(markersLayer);
    });
  }

  function openIssueModal(issue) {
    activeIssueId = issue.id;
    document.getElementById("modal-title").textContent = issue.title;
    document.getElementById("modal-meta").textContent =
      `${issue.category} • ${issue.urgency} Urgency • Status: ${issue.status}`;
    document.getElementById("modal-description").textContent = issue.description;
    document.getElementById("modal-upvotes").textContent = issue.upvotes || 1;

    const img = document.getElementById("modal-image");
    if (issue.imageUrl) {
      img.src = issue.imageUrl;
      img.hidden = false;
    } else {
      img.hidden = true;
    }

    modal.showModal();
  }

  function openDrawerAt(lat, lng) {
    latInput.value = lat.toFixed(6);
    lngInput.value = lng.toFixed(6);

    if (draftMarker) map.removeLayer(draftMarker);
    draftMarker = L.marker([lat, lng]).addTo(map);

    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
  }

  function closeDrawer() {
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    if (draftMarker) {
      map.removeLayer(draftMarker);
      draftMarker = null;
    }
  }

  function updateAIPreview() {
    const { category, urgency } = window.CivicAI.classifyComplaint(
      titleInput.value,
      descInput.value
    );
    catPreview.textContent = `Category: ${category}`;
    urgPreview.textContent = `Urgency: ${urgency}`;
  }

  map.on("click", (e) => {
    openDrawerAt(e.latlng.lat, e.latlng.lng);
  });

  campusSelect.addEventListener("change", () => {
    const campus = CAMPUSES.find((c) => c.id === campusSelect.value);
    if (campus) {
      map.flyTo([campus.lat, campus.lng], campus.zoom);
      closeDrawer();
      renderPins();
    }
  });

  document.querySelectorAll(".pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".pill").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      activeStatusFilter = btn.dataset.status;
      renderPins();
    });
  });

  titleInput.addEventListener("input", updateAIPreview);
  descInput.addEventListener("input", updateAIPreview);

  issueForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const { category, urgency } = window.CivicAI.classifyComplaint(
      titleInput.value,
      descInput.value
    );

    window.CivicStorage.addIssue({
      campusId: campusSelect.value,
      title: titleInput.value.trim(),
      description: descInput.value.trim(),
      imageUrl: document.getElementById("issue-image").value.trim(),
      lat: parseFloat(latInput.value),
      lng: parseFloat(lngInput.value),
      category,
      urgency
    });

    issueForm.reset();
    closeDrawer();
    renderPins();
  });

  closeDrawerBtn.addEventListener("click", closeDrawer);
  closeModalBtn.addEventListener("click", () => modal.close());

  upvoteBtn.addEventListener("click", () => {
    if (!activeIssueId) return;
    const updated = window.CivicStorage.upvoteIssue(activeIssueId);
    if (updated) {
      document.getElementById("modal-upvotes").textContent = updated.upvotes;
    }
  });

  renderPins();
});
