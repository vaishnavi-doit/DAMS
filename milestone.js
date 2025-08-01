// Load selected project from localStorage
const selectedProject = JSON.parse(localStorage.getItem("selectedProject"));
document.querySelector(".main-content").insertAdjacentHTML("afterbegin",
  `<h2>Project: ${selectedProject.name}</h2>`
);

// DOM elements
const nameInput = document.getElementById("milestoneName");
const scopeInput = document.getElementById("scopeCount");
const addBtn = document.getElementById("addMilestoneBtn");
const grid = document.getElementById("milestoneGrid");

// Load milestones for this project
let milestones = JSON.parse(localStorage.getItem(`milestones_${selectedProject.id}`)) || [];

// Add milestone
addBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const scope = parseInt(scopeInput.value);

  if (name && !isNaN(scope)) {
    const milestone = {
      id: Date.now(),
      name,
      scope,
      submitted: 0,
      balance: scope
    };
    milestones.push(milestone);
    saveMilestones();
    clearInputs();
    renderMilestones();
  } else {
    alert("Please enter a valid milestone name and scope.");
  }
});

// Clear input fields
function clearInputs() {
  nameInput.value = "";
  scopeInput.value = "";
}

// Save milestones to localStorage
function saveMilestones() {
  localStorage.setItem(`milestones_${selectedProject.id}`, JSON.stringify(milestones));
}

// Render milestone cards
function renderMilestones() {
  grid.innerHTML = "";
  milestones.forEach(m => {
    const card = document.createElement("div");
    card.className = "milestone-card";
    card.innerHTML = `
      <div class="card-actions">
        <button onclick="editMilestone(${m.id})">✏️</button>
        <button onclick="deleteMilestone(${m.id})">🗑️</button>
      </div>
      <div class="milestone-name">${m.name}</div>
      <div class="details"><strong>Scope:</strong> ${m.scope}</div>
      <div class="details"><strong>Submitted:</strong> ${m.submitted}</div>
      <div class="details"><strong>Balance:</strong> ${m.scope - m.submitted}</div>
    `;

    // Link to submission page
    card.addEventListener("click", () => {
      localStorage.setItem("selectedMilestone", JSON.stringify(m));
      window.open("submission.html", "_blank");
    });

    grid.appendChild(card);
  });
}

// Edit milestone
function editMilestone(id) {
  const milestone = milestones.find(m => m.id === id);
  const newName = prompt("Edit milestone name:", milestone.name);
  const newScope = parseInt(prompt("Edit total drawings (scope):", milestone.scope));

  if (newName && !isNaN(newScope) && milestone.submitted <= newScope) {
    milestone.name = newName;
    milestone.scope = newScope;
    milestone.balance = newScope - milestone.submitted;
    saveMilestones();
    renderMilestones();
  } else {
    alert("Invalid input. Scope must be ≥ submitted count.");
  }
}

// Delete milestone
function deleteMilestone(id) {
  milestones = milestones.filter(m => m.id !== id);
  saveMilestones();
  renderMilestones();
}

// Initial render
renderMilestones();