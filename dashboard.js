window.addEventListener("DOMContentLoaded", () => {
  const dashboard = document.getElementById("dashboardContainer");
  const submissions = JSON.parse(localStorage.getItem("submissions")) || [];

  if (submissions.length === 0) {
    dashboard.innerHTML = "<p>No data available for dashboard.</p>";
    return;
  }

  // 🔍 Grouping logic
  const groupMetrics = (key) => {
    const groups = {};

    submissions.forEach(sub => {
      const groupKey = sub[key] || "Unknown";
      if (!groups[groupKey]) {
        groups[groupKey] = {
          totalScope: 0,
          submitted: 0,
          approved: 0,
          rejected: 0,
          underReview: 0,
          commentReceived: 0
        };
      }

      const group = groups[groupKey];
      group.totalScope += Number(sub.scope) || 0;

      switch (sub.status) {
        case "Submitted": group.submitted++; break;
        case "Approved": group.approved++; break;
        case "Rejected": group.rejected++; break;
        case "Under Review": group.underReview++; break;
      }

      if (sub.comment && sub.comment.trim() !== "") {
        group.commentReceived++;
      }
    });

    // Calculate balance
    for (const groupKey in groups) {
      const g = groups[groupKey];
      g.balance = g.totalScope - g.submitted;
    }

    return groups;
  };

  const renderTable = (title, dataObj, label) => {
    const rows = Object.entries(dataObj).map(([key, metrics]) => `
      <tr>
        <td>${key}</td>
        <td>${metrics.totalScope}</td>
        <td>${metrics.submitted}</td>
        <td>${metrics.approved}</td>
        <td>${metrics.rejected}</td>
        <td>${metrics.underReview}</td>
        <td>${metrics.commentReceived}</td>
        <td>${metrics.balance}</td>
      </tr>
    `).join("");

    return `
      <div class="card">
        <h4>${title}</h4>
        <table class="submissions-table">
          <thead>
            <tr>
              <th>${label}</th>
              <th>Total Scope</th>
              <th>Submitted</th>
              <th>Approved</th>
              <th>Rejected</th>
              <th>Under Review</th>
              <th>Comment Received</th>
              <th>Balance</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  };

  // 🧮 Generate grouped data
  const stationData = groupMetrics("station");
  const firmData = groupMetrics("firm");
  const milestoneData = groupMetrics("milestone");

  // 🖼️ Render all tables
  dashboard.innerHTML = `
    ${renderTable("📍 Station-wise Report", stationData, "Station")}
    ${renderTable("🏢 Firm-wise Report", firmData, "Firm")}
    ${renderTable("📅 Milestone-wise Report", milestoneData, "Milestone")}
  `;
});