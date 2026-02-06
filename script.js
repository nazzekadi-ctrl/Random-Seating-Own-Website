// =========================
// Seating App — SIMPLE FINAL
// =========================

const DESK_COUNT = 15;

// ---- элементы ----
const classroomEl = document.getElementById("classroom");
const studentsInput = document.getElementById("studentsInput");
const pickedNameEl = document.getElementById("pickedName");
const groupsArea = document.getElementById("groupsArea");

const btnShuffle = document.getElementById("btn-shuffle");
const btnPick = document.getElementById("btn-pick");
const btnReset = document.getElementById("btn-reset");
const btnSave = document.getElementById("btn-save");
const btnClear = document.getElementById("btn-clear");

const btnPairs = document.getElementById("btn-pairs");
const btnTriples = document.getElementById("btn-triples");

// ---- хранение списка (1 список) ----
const STORAGE_KEY = "seating_students_v1";

// ---- утилиты ----
function parseStudents(text) {
  return text.split("\n").map(s => s.trim()).filter(Boolean);
}

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function clearGroups() {
  if (groupsArea) groupsArea.innerHTML = "";
}

// ---- рендер парт ----
function renderClassroom(list) {
  classroomEl.innerHTML = "";
  for (let i = 0; i < DESK_COUNT; i++) {
    const name = list[i] || "";
    const desk = document.createElement("div");
    desk.className = "desk" + (name ? "" : " empty");
    desk.textContent = name ? name : `Парта ${i + 1}`;
    classroomEl.appendChild(desk);
  }
}

// ---- storage ----
function saveListToStorage(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function loadListFromStorage() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

// ---- действия ----
function saveList() {
  const list = parseStudents(studentsInput.value);
  saveListToStorage(list);
  clearGroups();
  pickedNameEl.textContent = "—";
  renderClassroom(list);
}

function clearList() {
  studentsInput.value = "";
  saveListToStorage([]);
  clearGroups();
  pickedNameEl.textContent = "—";
  renderClassroom([]);
}

function resetToSaved() {
  const list = loadListFromStorage();
  studentsInput.value = list.join("\n");
  clearGroups();
  pickedNameEl.textContent = "—";
  renderClassroom(list);
}

function randomizeSeats() {
  const list = parseStudents(studentsInput.value);
  clearGroups();
  pickedNameEl.textContent = "—";
  renderClassroom(shuffleArray(list));
}

function pickRandomStudent() {
  const list = parseStudents(studentsInput.value);
  clearGroups();
  if (!list.length) {
    pickedNameEl.textContent = "Нет списка";
    return;
  }
  pickedNameEl.textContent = list[Math.floor(Math.random() * list.length)];
}

// ---- группы в кружках ----
function makeTeams(groupSize) {
  if (!groupsArea) return;

  const list = parseStudents(studentsInput.value);
  if (!list.length) {
    clearGroups();
    return;
  }

  clearGroups();
  const shuffled = shuffleArray(list);

  let groupIndex = 0;
  for (let i = 0; i < shuffled.length; i += groupSize) {
    const team = shuffled.slice(i, i + groupSize);

    const circle = document.createElement("div");
    circle.className = `group-circle group-color-${groupIndex % 6}`;
    circle.innerHTML = team.join("<br>");
    groupsArea.appendChild(circle);

    groupIndex++;
  }
}

// ---- события ----
btnSave.addEventListener("click", saveList);
btnClear.addEventListener("click", clearList);

btnReset.addEventListener("click", resetToSaved);
btnShuffle.addEventListener("click", randomizeSeats);
btnPick.addEventListener("click", pickRandomStudent);

btnPairs.addEventListener("click", () => makeTeams(2));
btnTriples.addEventListener("click", () => makeTeams(3));

// ---- старт ----
const initial = loadListFromStorage();
studentsInput.value = initial.join("\n");
pickedNameEl.textContent = "—";
renderClassroom(initial);
