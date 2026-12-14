document.addEventListener("DOMContentLoaded", () => {
  const issues = window.CivicStorage.getIssues();

  const total = issues.length;
  const reported = issues.filter((i) => i.status === "Reported").length;
  const progress = issues.filter((i) => i.status === "In Progress").length;
  const resolved = issues.filter((i) => i.status === "Resolved").length;

  document.getElementById("stat-total").textContent = total;
  document.getElementById("stat-reported").textContent = reported;
  document.getElementById("stat-progress").textContent = progress;
  document.getElementById("stat-resolved").textContent = resolved;
});
