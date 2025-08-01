// Get DOM elements
const submissionForm = document.getElementById("submissionForm");
const firmSelect = document.getElementById("firmSelect");
const drawingName = document.getElementById("drawingName");
const stationSelect = document.getElementById("stationSelect");
const submissionDate = document.getElementById("submissionDate");
const targetDate = document.getElementById("targetDate");

const stationInput = document.getElementById("stationInput");
const addStationBtn = document.getElementById("addStationBtn");
const stationSelectDropdown = document.getElementById("stationSelectDropdown");
const stationMessage = document.getElementById("stationMessage");

// Initialize arrays
let stations = JSON.parse(localStorage.getItem("stations")) || [];
let submissions = JSON.parse(localStorage.getItem("submissions")) || [];

// ✅ Render stations into both dropdowns
function renderStations() {
  stationSelect.innerHTML = `<option disabled selected>Select station</option>`;
  stationSelectDropdown.innerHTML = `<option disabled selected>Select station</option>`;

  stations.forEach(station => {
    const option1 = document.createElement("option");
    option1.value = station;
    option1.textContent = station;
    stationSelect.appendChild(option1);

    const option2 = document.createElement("option");
    option2.value = station;
    option2.textContent = station;
    stationSelectDropdown.appendChild(option2);
  });
}

// ✅ Add Station Logic
addStationBtn.addEventListener("click", () => {
  const name = stationInput.value.trim();
  if (!name) {
    stationMessage.textContent = "Please enter a station name.";
    return;
  }
  if (stations.includes(name)) {
    stationMessage.textContent = "Station already exists.";
    return;
  }
  stations.push(name);
  localStorage.setItem("stations", JSON.stringify(stations));
  stationInput.value = "";
  stationMessage.textContent = "Station added successfully!";
  renderStations();
});

// ✅ Form Submission
submissionForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const submission = {
    id: Date.now(),
    firm: firmSelect.value,
    drawing: drawingName.value.trim(),
    station: stationSelect.value,
    submissionDate: submissionDate.value,
    targetDate: targetDate.value,
    approved: false
  };

  submissions.push(submission);
  localStorage.setItem("submissions", JSON.stringify(submissions));

  alert("Submission saved!");
  submissionForm.reset();

  // Delay redirect slightly to ensure localStorage is updated
  setTimeout(() => {
    window.location.href = "submissions.html";
  }, 100);
});

// Initial render
renderStations();