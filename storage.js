window.CivicStorage = (() => {
  const { STORAGE_KEY, SEED_ISSUES, CAMPUSES } = window.CIVIC_CONFIG;

  function init() {
    if (!localStorage.getItem(STORAGE_KEY)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SEED_ISSUES));
    }
  }

  function getIssues() {
    init();
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [...SEED_ISSUES];
    }
  }

  function saveIssues(issues) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(issues));
  }

  function addIssue(issueData) {
    const issues = getIssues();
    const newIssue = {
      id: "iss-" + Date.now(),
      status: "Reported",
      upvotes: 1,
      createdAt: new Date().toISOString(),
      ...issueData
    };
    issues.unshift(newIssue);
    saveIssues(issues);
    return newIssue;
  }

  function updateIssueStatus(id, status) {
    const issues = getIssues().map((item) =>
      item.id === id ? { ...item, status } : item
    );
    saveIssues(issues);
  }

  function upvoteIssue(id) {
    let updated = null;
    const issues = getIssues().map((item) => {
      if (item.id === id) {
        updated = { ...item, upvotes: (item.upvotes || 1) + 1 };
        return updated;
      }
      return item;
    });
    saveIssues(issues);
    return updated;
  }

  function resetDemoData() {
    saveIssues([...SEED_ISSUES]);
    return getIssues();
  }

  function importIssues(parsedArray) {
    if (!Array.isArray(parsedArray)) {
      throw new Error("Invalid JSON format: expected an array of issues.");
    }
    saveIssues(parsedArray);
    return getIssues();
  }

  function getCampusName(campusId) {
    const found = CAMPUSES.find((c) => c.id === campusId);
    return found ? found.name : campusId;
  }

  return {
    getIssues,
    addIssue,
    updateIssueStatus,
    upvoteIssue,
    resetDemoData,
    importIssues,
    getCampusName
  };
})();
