window.CIVIC_CONFIG = {
  STORAGE_KEY: "civic_track_issues_v1",
  CAMPUSES: [
    {
      id: "main",
      name: "Main Campus",
      lat: 7.6845,
      lng: 36.8548,
      zoom: 16
    },
    {
      id: "jit",
      name: "Jimma Institute of Technology (JiT)",
      lat: 7.6805,
      lng: 36.8165,
      zoom: 16
    },
    {
      id: "agri",
      name: "College of Agriculture & Veterinary Medicine",
      lat: 7.6742,
      lng: 36.8351,
      zoom: 16
    },
    {
      id: "health",
      name: "Institute of Health Sciences",
      lat: 7.6869,
      lng: 36.8492,
      zoom: 16
    }
  ],
  SEED_ISSUES: [
    {
      id: "iss-101",
      campusId: "jit",
      title: "Exposed power cable near Lab Block B",
      description: "Junction box cover is missing along the main walkway.",
      category: "Electrical",
      urgency: "Critical",
      status: "Reported",
      lat: 7.6811,
      lng: 36.8172,
      imageUrl: "",
      upvotes: 9,
      createdAt: "2026-12-12T08:30:00Z"
    },
    {
      id: "iss-102",
      campusId: "main",
      title: "Burst water pipe behind library",
      description: "Continuous water leak flooding the pedestrian path.",
      category: "Plumbing",
      urgency: "High",
      status: "In Progress",
      lat: 7.6849,
      lng: 36.8555,
      imageUrl: "",
      upvotes: 14,
      createdAt: "2026-12-11T14:15:00Z"
    },
    {
      id: "iss-103",
      campusId: "agri",
      title: "Overflowing waste bins at cafeteria exit",
      description: "Bins have not been cleared for two days.",
      category: "Sanitation",
      urgency: "Medium",
      status: "Resolved",
      lat: 7.6746,
      lng: 36.8358,
      imageUrl: "",
      upvotes: 5,
      createdAt: "2026-12-10T10:00:00Z"
    }
  ]
};
