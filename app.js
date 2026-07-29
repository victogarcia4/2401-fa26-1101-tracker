const activities = [
  // Week 1
  { id: "2401-1101-w1-lec1", date: "2026-08-24", week: 1, type: "class", title: "Syllabus - How to get an 'A'", detail: "Lecture orientation & grading criteria" },
  { id: "2401-1101-w1-lab1", date: "2026-08-24", week: 1, type: "class", title: "Lab Safety & Ex 1: Body Org. and Terminology", detail: "Lab activity" },
  { id: "2401-1101-w1-lec2", date: "2026-08-26", week: 1, type: "class", title: "Introduction to AP (Ch. 1) - Quiz 1", detail: "Lecture class" },
  { id: "2401-1101-w1-lab2", date: "2026-08-26", week: 1, type: "class", title: "Ex 3: Care and Use of Compound Microscope", detail: "Lab activity" },

  // Week 2
  { id: "2401-1101-w2-lec1", date: "2026-08-31", week: 2, type: "class", title: "Chemistry (Ch. 2) - Quiz 2", detail: "Lecture class" },
  { id: "2401-1101-w2-lab1", date: "2026-08-31", week: 2, type: "class", title: "Ex 2: Chemistry", detail: "Lab activity" },
  { id: "2401-1101-w2-lec2", date: "2026-09-02", week: 2, type: "class", title: "Chemistry (Ch. 2) Continued", detail: "Lecture class" },
  { id: "2401-1101-w2-lab2", date: "2026-09-02", week: 2, type: "class", title: "Ex 4: Cell Structure and Function & Ex 6: Cell Cycle", detail: "Lab activity" },

  // Week 3
  { id: "2401-1101-w3-closed", date: "2026-09-07", week: 3, type: "class", title: "Campus Closed - Labor Day", detail: "No classes scheduled" },
  { id: "2401-1101-w3-lec2", date: "2026-09-09", week: 3, type: "class", title: "Cells (Ch. 3) - Quiz 3", detail: "Lecture class" },
  { id: "2401-1101-w3-lab2", date: "2026-09-09", week: 3, type: "class", title: "Ex 5: Movement through Cell Membranes & Egg Demo", detail: "Lab activity" },

  // Week 4
  { id: "2401-1101-w4-lec1", date: "2026-09-14", week: 4, type: "class", title: "Cells (Ch. 3) Continued", detail: "Lecture class" },
  { id: "2401-1101-w4-lab1", date: "2026-09-14", week: 4, type: "class", title: "Ex 7: Epithelial Tissues & Ex 8: Connective Tissues", detail: "Lab activity" },
  { id: "2401-1101-le1", date: "2026-09-16", week: 4, type: "lecture-exam", title: "Lecture Exam 1 (LE1)", detail: "Covers Chapters 1, 2, and 3 (Exam window: Tue 09/15 - Wed 09/16)" },
  { id: "2401-1101-nlm1", date: "2026-09-16", dueTime: "23:59", week: 4, type: "notebook", title: "LE1 (Ch 1, 2, 3) - Notebook LM1", detail: "Notebook LM submission due with LE1" },
  { id: "2401-1101-w4-lec2", date: "2026-09-16", week: 4, type: "class", title: "Tissues (Ch. 5)", detail: "Lecture class" },
  { id: "2401-1101-w4-lab2", date: "2026-09-16", week: 4, type: "class", title: "Ex 8: Connective, Ex 9: Muscle and Nervous Tissues", detail: "Lab activity" },

  // Week 5
  { id: "2401-1101-w5-lec1", date: "2026-09-21", week: 5, type: "class", title: "Tissues (Ch. 5) - Quiz 5", detail: "Lecture class" },
  { id: "2401-1101-w5-lab1", date: "2026-09-21", week: 5, type: "class", title: "Ex 10: Rat Dissection", detail: "Lab activity (refer to Lab safety rules)" },
  { id: "2401-1101-lp1", date: "2026-09-23", week: 5, type: "lab-exam", title: "Lab Practical 1 (LP1)", detail: "Covers Lab Exercises 1 through 10 (Administered 1st period)" },
  { id: "2401-1101-w5-lec2", date: "2026-09-23", week: 5, type: "class", title: "Metabolism (Ch. 4) - Quiz 4", detail: "Lecture class" },

  // Week 6
  { id: "2401-1101-w6-lec1", date: "2026-09-28", week: 6, type: "class", title: "Metabolism (Ch. 4) Continued", detail: "Lecture class" },
  { id: "2401-1101-w6-lab1", date: "2026-09-28", week: 6, type: "class", title: "Ex 11: Bone Structure & Ex 12: Skeleton Overview", detail: "Lab activity" },
  { id: "2401-1101-w6-lec2", date: "2026-09-30", week: 6, type: "class", title: "Integumentary System (Ch. 6) - Quiz 6", detail: "Lecture class" },
  { id: "2401-1101-w6-lab2", date: "2026-09-30", week: 6, type: "class", title: "Ex 13: Skull", detail: "Lab activity" },

  // Week 7
  { id: "2401-1101-w7-lec1", date: "2026-10-05", week: 7, type: "class", title: "Skeletal: Bones (Ch. 7) - Quiz 7", detail: "Lecture class" },
  { id: "2401-1101-w7-lab1", date: "2026-10-05", week: 7, type: "class", title: "Ex 13: Skull Continued", detail: "Lab activity" },
  { id: "2401-1101-le2", date: "2026-10-07", week: 7, type: "lecture-exam", title: "Lecture Exam 2 (LE2)", detail: "Covers Chapters 4, 5, and 6 (Exam window: Tue 10/06 - Wed 10/07)" },
  { id: "2401-1101-nlm2", date: "2026-10-07", dueTime: "23:59", week: 7, type: "notebook", title: "LE2 (Ch 4, 5, 6) - Notebook LM2", detail: "Notebook LM submission due with LE2" },
  { id: "2401-1101-w7-lec2", date: "2026-10-07", week: 7, type: "class", title: "Skeletal: Bones (Ch. 7) Continued", detail: "Lecture class" },
  { id: "2401-1101-w7-lab2", date: "2026-10-07", week: 7, type: "class", title: "Ex 14: Vertebral Column & Thoracic Cage; Ex 15: Pectoral Girdle & Upper Limb", detail: "Lab activity" },

  // Week 8
  { id: "2401-1101-w8-lec1", date: "2026-10-12", week: 8, type: "class", title: "Skeletal: Bones (Ch. 7) Continued", detail: "Lecture class" },
  { id: "2401-1101-w8-lab1", date: "2026-10-12", week: 8, type: "class", title: "Ex 16: Pelvic Girdle & Lower Limb; Male vs Female Skeleton", detail: "Lab activity" },
  { id: "2401-1101-lp2", date: "2026-10-14", week: 8, type: "lab-exam", title: "Lab Practical 2 (LP2)", detail: "Covers Lab Exercises 11 through 16 (Administered 1st period)" },
  { id: "2401-1101-w8-lec2", date: "2026-10-14", week: 8, type: "class", title: "Skeletal: Joints (Ch. 8) - Quiz 8", detail: "Lecture class" },

  // Week 9
  { id: "2401-1101-w9-lec1", date: "2026-10-19", week: 9, type: "class", title: "Skeletal: Joints (Ch. 8) Continued", detail: "Lecture class" },
  { id: "2401-1101-w9-lab1", date: "2026-10-19", week: 9, type: "class", title: "Ex 17: Joints & Ex 18: Skeletal Muscle Anatomy", detail: "Lab activity" },
  { id: "2401-1101-w9-lec2", date: "2026-10-21", week: 9, type: "class", title: "Muscular System (Ch. 9) - Quiz 9", detail: "Lecture class" },
  { id: "2401-1101-w9-lab2", date: "2026-10-21", week: 9, type: "class", title: "Ex 19: Muscles of Face, Neck and Head", detail: "Lab activity" },

  // Week 10
  { id: "2401-1101-w10-lec1", date: "2026-10-26", week: 10, type: "class", title: "Muscular System (Ch. 9) Continued", detail: "Lecture class" },
  { id: "2401-1101-w10-lab1", date: "2026-10-26", week: 10, type: "class", title: "Ex 20: Muscles of Chest, Abdominal Wall, and Deep Back", detail: "Lab activity" },
  { id: "2401-1101-le3", date: "2026-10-28", week: 10, type: "lecture-exam", title: "Lecture Exam 3 (LE3)", detail: "Covers Chapters 7, 8, and 9 (Exam window: Tue 10/27 - Wed 10/28)" },
  { id: "2401-1101-nlm3", date: "2026-10-28", dueTime: "23:59", week: 10, type: "notebook", title: "LE3 (Ch 7, 8, 9) - Notebook LM3", detail: "Notebook LM submission due with LE3" },
  { id: "2401-1101-w10-lec2", date: "2026-10-28", week: 10, type: "class", title: "Muscular System (Ch. 9) Continued", detail: "Lecture class" },
  { id: "2401-1101-w10-lab2", date: "2026-10-28", week: 10, type: "class", title: "Ex 21: Muscles of Shoulder and Upper Limb", detail: "Lab activity" },

  // Week 11
  { id: "2401-1101-w11-lec1", date: "2026-11-02", week: 11, type: "class", title: "Nervous System (Ch. 10) - Quiz 10", detail: "Lecture class" },
  { id: "2401-1101-w11-lab1", date: "2026-11-02", week: 11, type: "class", title: "Ex 22: Muscles of Hip and Lower Limb & Ex 23: Eye Muscles", detail: "Lab activity" },
  { id: "2401-1101-lp3", date: "2026-11-04", week: 11, type: "lab-exam", title: "Lab Practical 3 (LP3)", detail: "Covers Lab Exercises 17 through 23 (Administered 1st period)" },
  { id: "2401-1101-w11-lec2", date: "2026-11-04", week: 11, type: "class", title: "Nervous System (Ch. 10) Continued", detail: "Lecture class" },

  // Week 12
  { id: "2401-1101-w12-lec1", date: "2026-11-09", week: 12, type: "class", title: "Nervous System (Ch. 10) Continued", detail: "Lecture class" },
  { id: "2401-1101-w12-lab1", date: "2026-11-09", week: 12, type: "class", title: "Ex 24: Nervous Tissue & Ex 25: Spinal Cord", detail: "Lab activity" },
  { id: "2401-1101-w12-lec2", date: "2026-11-11", week: 12, type: "class", title: "Autonomic Nervous System (Ch. 11) - Quiz 11", detail: "Lecture class" },
  { id: "2401-1101-w12-lab2", date: "2026-11-11", week: 12, type: "class", title: "Ex 27: Brain and Cranial Nerves", detail: "Lab activity" },

  // Week 13
  { id: "2401-1101-w13-lec1", date: "2026-11-16", week: 13, type: "class", title: "Peripheral Nervous System (Ch. 11)", detail: "Lecture class" },
  { id: "2401-1101-w13-lab1", date: "2026-11-16", week: 13, type: "class", title: "Ex 28: Sheep Brain Dissection", detail: "Lab activity (refer to Lab safety)" },
  { id: "2401-1101-w13-lec2", date: "2026-11-18", week: 13, type: "class", title: "Peripheral Nervous System (Ch. 11) Continued", detail: "Lecture class" },
  { id: "2401-1101-w13-lab2", date: "2026-11-18", week: 13, type: "class", title: "Ex 29: Somatic Senses; Ex 30: Smell and Taste; Ex 26: Reflexes", detail: "Lab activity" },

  // Week 14
  { id: "2401-1101-le4", date: "2026-11-23", week: 14, type: "lecture-exam", title: "Lecture Exam 4 (LE4)", detail: "Covers Chapters 10 and 11 (Exam window: Sun 11/22 - Mon 11/23)" },
  { id: "2401-1101-nlm4", date: "2026-11-23", dueTime: "23:59", week: 14, type: "notebook", title: "LE4 (Ch 10, 11) - Notebook LM4", detail: "Notebook LM submission due with LE4" },
  { id: "2401-1101-w14-lec1", date: "2026-11-23", week: 14, type: "class", title: "Somatic Senses (Ch. 12)", detail: "Lecture class" },
  { id: "2401-1101-w14-lab1", date: "2026-11-23", week: 14, type: "class", title: "Ex 31: Ear and Hearing", detail: "Lab activity" },
  { id: "2401-1101-w14-closed", date: "2026-11-25", week: 14, type: "class", title: "Campus Closed - Thanksgiving Break", detail: "No classes scheduled" },

  // Week 15
  { id: "2401-1101-w15-lec1", date: "2026-11-30", week: 15, type: "class", title: "Special Senses (Ch. 12) - Quiz 12", detail: "Lecture class" },
  { id: "2401-1101-w15-lab1", date: "2026-11-30", week: 15, type: "class", title: "Ex 32: Eye Anatomy & Cow Eye Dissection", detail: "Lab activity" },
  { id: "2401-1101-w15-lec2", date: "2026-12-02", week: 15, type: "class", title: "Course Review & Extra Credit Due", detail: "Final lecture review and submission cutoff" },
  { id: "2401-1101-lp4", date: "2026-12-02", week: 15, type: "lab-exam", title: "Lab Practical 4 (LP4)", detail: "Covers Lab Exercises 24 through 32 (Administered 1st period)" },

  // Week 16
  { id: "2401-1101-final", date: "2026-12-07", week: 16, type: "lecture-exam", title: "FINAL EXAM WEEK (Ch 1-12)", detail: "Comprehensive Lecture Final Exam covering Chapters 1 through 12" }
];

const COURSE_START = new Date(2026, 7, 24, 0, 0, 0); // Mon Aug 24, 2026
const FINAL_EXAM = new Date(2026, 11, 7, 23, 59, 59); // Mon Dec 7, 2026
const COURSE_SPAN_MS = FINAL_EXAM - COURSE_START;
const TOTAL_DAYS = Math.round((new Date(2026, 11, 7) - COURSE_START) / 86400000) + 1;

const typeLabels = {
  class: "Class",
  "lecture-exam": "Lecture exam",
  "lab-exam": "Lab exam",
  notebook: "Notebook LM"
};

const statusLabels = {
  future: "Future",
  pending: "Pending",
  "in-progress": "In progress",
  done: "Done"
};
const statusOrder = ["future", "pending", "in-progress", "done"];

const statusKey = "biol2401-1101-status-v1";
const legacyKey = "biol2401-1101-progress-v1";

const statusMap = loadStatusMap();

function loadStatusMap() {
  let stored = {};
  try {
    stored = JSON.parse(localStorage.getItem(statusKey) || "{}");
  } catch {
    stored = {};
  }
  if (!Object.keys(stored).length) {
    try {
      const legacy = JSON.parse(localStorage.getItem(legacyKey) || "[]");
      legacy.forEach((id) => { stored[id] = "done"; });
    } catch {}
  }
  return stored;
}

let activeType = "all";

const timeline = document.querySelector("#timeline");
const notebookGrid = document.querySelector("#notebookGrid");
const searchInput = document.querySelector("#searchInput");
const statusFilter = document.querySelector("#statusFilter");
const resetButton = document.querySelector("#resetButton");
const typeButtons = document.querySelectorAll("[data-type]");

const dateFormatter = new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
const timeFormatter = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" });
const shortDateFormatter = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" });
const clockFormatter = new Intl.DateTimeFormat("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true });
const longDateFormatter = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });

function todayAtMidnight() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function parseDate(dateValue) {
  const [year, month, day] = dateValue.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function dueDateTime(activity) {
  const date = parseDate(activity.date);
  if (!activity.dueTime) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate(), 23, 59, 59, 999);
  }
  const [hours, minutes] = activity.dueTime.split(":").map(Number);
  return new Date(date.getFullYear(), date.getMonth(), date.getDate(), hours, minutes, 0, 0);
}

function dueDateLabel(activity) {
  const due = dueDateTime(activity);
  const base = dateFormatter.format(due);
  return activity.dueTime ? `${base} at ${timeFormatter.format(due)}` : base;
}

function dateKey(dateValue) {
  return parseDate(dateValue).toISOString().slice(0, 10);
}

function autoStatus(activity) {
  return dueDateTime(activity) > new Date() ? "future" : "pending";
}

function taskStatus(activity) {
  return statusMap[activity.id] || autoStatus(activity);
}

function isDone(activity) {
  return taskStatus(activity) === "done";
}

function scheduleBadge(activity, now) {
  if (isDone(activity)) return { cls: "done", text: "Done" };
  const due = dueDateTime(activity);
  const dueDay = new Date(due.getFullYear(), due.getMonth(), due.getDate());
  const today = todayAtMidnight();
  if (now < due) return { cls: dueDay.getTime() === today.getTime() ? "today" : "future", text: `in ${shortCountdown(due - now)}` };
  if (dueDay.getTime() === today.getTime()) return { cls: "today", text: "Due today" };
  return { cls: "past", text: `${shortCountdown(now - due)} overdue` };
}

function shortCountdown(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const d = Math.floor(total / 86400);
  const h = Math.floor((total % 86400) / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (d) return `${d}d ${h}h`;
  if (h) return `${h}h ${m}m`;
  if (m) return `${m}m ${s}s`;
  return `${s}s`;
}

function pad2(value) {
  return String(value).padStart(2, "0");
}

function matchesFilters(activity, now) {
  const query = searchInput.value.trim().toLowerCase();
  const status = taskStatus(activity);
  const schedule = scheduleBadge(activity, now).cls;
  const matchesType = activeType === "all" || activity.type === activeType;

  let matchesStatus = true;
  switch (statusFilter.value) {
    case "future":
    case "pending":
    case "in-progress":
    case "done":
      matchesStatus = status === statusFilter.value;
      break;
    case "today":
      matchesStatus = schedule === "today";
      break;
    case "overdue":
      matchesStatus = schedule === "past";
      break;
    default:
      matchesStatus = true;
  }

  const haystack = `${activity.title} ${activity.detail} ${typeLabels[activity.type] || ""} ${activity.date}`.toLowerCase();
  return matchesType && matchesStatus && (!query || haystack.includes(query));
}

function groupByWeekAndDate(items) {
  return items.reduce((weeks, activity) => {
    const weekKey = `Week ${activity.week}`;
    const dayKey = dateKey(activity.date);
    weeks[weekKey] ||= {};
    weeks[weekKey][dayKey] ||= [];
    weeks[weekKey][dayKey].push(activity);
    return weeks;
  }, {});
}

function createActivityCard(activity, now, animate) {
  const status = taskStatus(activity);
  const badge = scheduleBadge(activity, now);
  const card = document.createElement("article");
  card.className = `activity-card status-${status} ${status === "done" ? "done" : ""} ${animate ? "reveal" : ""}`;
  card.dataset.id = activity.id;

  const options = statusOrder
    .map((value) => `<option value="${value}" ${value === status ? "selected" : ""}>${statusLabels[value]}</option>`)
    .join("");

  card.innerHTML = `
    <label class="check-wrap" aria-label="Mark ${activity.title} done">
      <input type="checkbox" ${status === "done" ? "checked" : ""} data-id="${activity.id}" data-role="done" />
      <span class="fake-check">✓</span>
    </label>
    <div>
      <div class="activity-meta">
        <span class="pill ${activity.type}">${typeLabels[activity.type] || activity.type}</span>
        <span>${dueDateLabel(activity)}</span>
      </div>
      <h3 class="activity-title">${activity.title}</h3>
      <p class="activity-detail">${activity.detail}</p>
      <label class="status-field">
        <span class="status-dot ${status}"></span>
        <select class="status-select" data-id="${activity.id}" data-role="status" aria-label="Set status for ${activity.title}">
          ${options}
        </select>
      </label>
    </div>
    <span class="due-badge ${badge.cls}" data-id="${activity.id}">${badge.text}</span>
  `;
  return card;
}

let firstPaint = true;

function renderTimeline() {
  const now = new Date();
  const visible = activities.filter((activity) => matchesFilters(activity, now));
  timeline.innerHTML = "";

  if (!visible.length) {
    timeline.innerHTML = `<div class="empty-state">No activities match the current filters.</div>`;
    return;
  }

  const grouped = groupByWeekAndDate(visible);
  Object.entries(grouped).forEach(([week, days]) => {
    const weekNode = document.createElement("section");
    weekNode.className = `week-group ${firstPaint ? "reveal" : ""}`;
    const count = Object.values(days).flat().length;
    weekNode.innerHTML = `
      <header class="week-header">
        <h3>${week}</h3>
        <span>${count} activities</span>
      </header>
    `;

    Object.entries(days).forEach(([day, dayActivities]) => {
      const dayNode = document.createElement("div");
      dayNode.className = "day-block";
      dayNode.innerHTML = `
        <div class="date-label">
          <strong>${shortDateFormatter.format(parseDate(day))}</strong>
          ${dateFormatter.format(parseDate(day)).split(",")[0]}
        </div>
        <div class="activity-stack"></div>
      `;
      const stack = dayNode.querySelector(".activity-stack");
      dayActivities.forEach((activity) => stack.appendChild(createActivityCard(activity, now, firstPaint)));
      weekNode.appendChild(dayNode);
    });

    timeline.appendChild(weekNode);
  });

  firstPaint = false;
}

function renderNotebook() {
  const now = new Date();
  const notebookActivities = activities.filter((activity) => activity.type === "notebook");
  notebookGrid.innerHTML = notebookActivities
    .map(
      (activity, index) => {
        const status = taskStatus(activity);
        const badge = scheduleBadge(activity, now);
        const done = isDone(activity);
        return `
          <article class="notebook-card status-${status} ${done ? "done" : ""} reveal" style="animation-delay: ${index * 45}ms" data-id="${activity.id}">
            <div class="activity-meta">
              <span class="pill notebook">Notebook LM</span>
              <span>Due ${dueDateLabel(activity)}</span>
            </div>
            <h3 style="margin-top: 0.5rem;">${activity.title}</h3>
            <p style="margin-bottom: 1rem;">${activity.detail}</p>
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.5rem; margin-top: auto;">
              <label class="check-wrap" aria-label="Mark ${activity.title} done">
                <input type="checkbox" ${done ? "checked" : ""} data-id="${activity.id}" data-role="done" />
                <span class="fake-check">✓</span>
                <span style="font-size: 0.85rem; font-weight: 600; cursor: pointer;">${done ? "Completed" : "Mark as done"}</span>
              </label>
              <span class="due-badge ${badge.cls}" data-id="${activity.id}">${badge.text}</span>
            </div>
          </article>
        `;
      }
    )
    .join("");
}

function renderNextList(now) {
  const open = activities
    .filter((activity) => !isDone(activity))
    .sort((a, b) => dueDateTime(a) - dueDateTime(b))
    .slice(0, 5);

  const list = document.querySelector("#nextList");
  if (!open.length) {
    list.innerHTML = `<div class="next-item"><strong>All clear.</strong><span>Every activity is marked done.</span></div>`;
    return;
  }

  list.innerHTML = open
    .map((activity) => {
      const badge = scheduleBadge(activity, now);
      return `
      <div class="next-item">
        <strong>${activity.title}</strong>
        <span>${typeLabels[activity.type] || activity.type} · ${dueDateLabel(activity)} · ${badge.text}</span>
      </div>
    `;
    })
    .join("");
}

function updateStats(now) {
  const total = activities.length;
  const completed = activities.filter(isDone).length;
  const remaining = total - completed;
  const percent = total ? Math.round((completed / total) * 100) : 0;
  const open = activities.filter((activity) => !isDone(activity)).sort((a, b) => dueDateTime(a) - dueDateTime(b));

  document.querySelector("#totalCount").textContent = total;
  document.querySelector("#examCount").textContent = activities.filter((activity) => activity.type.includes("exam")).length;
  document.querySelector("#notebookCount").textContent = activities.filter((activity) => activity.type === "notebook").length;
  document.querySelector("#completedCount").textContent = completed;
  document.querySelector("#remainingCount").textContent = remaining;
  document.querySelector("#progressPercent").textContent = `${percent}%`;
  document.querySelector("#nextDueText").textContent = open.length ? shortDateFormatter.format(dueDateTime(open[0])) : "Done";

  const circumference = 301.59;
  document.querySelector(".meter").style.strokeDashoffset = circumference - (circumference * percent) / 100;
}

function updateBadges(now) {
  document.querySelectorAll(".due-badge[data-id]").forEach((el) => {
    const activity = activities.find((item) => item.id === el.dataset.id);
    if (!activity) return;
    const badge = scheduleBadge(activity, now);
    el.className = `due-badge ${badge.cls}`;
    el.textContent = badge.text;
  });
}

function updateTimer(now) {
  document.querySelector("#liveClock").textContent = clockFormatter.format(now);
  document.querySelector("#liveDate").textContent = longDateFormatter.format(now);

  const cdDays = document.querySelector("#cdDays");
  const cdHours = document.querySelector("#cdHours");
  const cdMins = document.querySelector("#cdMins");
  const cdSecs = document.querySelector("#cdSecs");
  const label = document.querySelector("#countdownLabel");
  const timeNext = document.querySelector("#timeNext");
  const countdown = document.querySelector("#countdown");

  let target;
  if (now < COURSE_START) {
    label.textContent = "Counting down to the first class";
    target = COURSE_START;
  } else if (now <= FINAL_EXAM) {
    label.textContent = "Counting down to the final exam";
    target = FINAL_EXAM;
  } else {
    label.textContent = "Course complete";
    target = null;
  }

  if (target) {
    const diff = Math.max(0, target - now);
    const totalSec = Math.floor(diff / 1000);
    cdDays.textContent = Math.floor(totalSec / 86400);
    cdHours.textContent = pad2(Math.floor((totalSec % 86400) / 3600));
    cdMins.textContent = pad2(Math.floor((totalSec % 3600) / 60));
    cdSecs.textContent = pad2(totalSec % 60);
    countdown.classList.remove("finished");
  } else {
    cdDays.textContent = "0";
    cdHours.textContent = "00";
    cdMins.textContent = "00";
    cdSecs.textContent = "00";
    countdown.classList.add("finished");
  }

  const elapsed = Math.min(Math.max(now - COURSE_START, 0), COURSE_SPAN_MS);
  const pct = COURSE_SPAN_MS ? Math.round((elapsed / COURSE_SPAN_MS) * 100) : 0;
  document.querySelector("#timeBarFill").style.width = `${pct}%`;
  document.querySelector("#timePercent").textContent = `${pct}%`;

  const dayNumber = now < COURSE_START ? 0 : Math.min(TOTAL_DAYS, Math.floor((now - COURSE_START) / 86400000) + 1);
  document.querySelector("#timeElapsed").textContent =
    now > FINAL_EXAM ? `${TOTAL_DAYS} of ${TOTAL_DAYS} days` : `Day ${dayNumber} of ${TOTAL_DAYS}`;

  const nextOpen = activities
    .filter((activity) => !isDone(activity) && dueDateTime(activity) >= now)
    .sort((a, b) => dueDateTime(a) - dueDateTime(b))[0];
  if (nextOpen) {
    const badge = scheduleBadge(nextOpen, now);
    timeNext.textContent = `Next activity: ${nextOpen.title} · ${badge.text}`;
  } else {
    timeNext.textContent = "Next activity: — all activities are done";
  }
}

function persist() {
  localStorage.setItem(statusKey, JSON.stringify(statusMap));
}

function setStatus(id, status) {
  if (statusOrder.includes(status)) {
    statusMap[id] = status;
  } else {
    delete statusMap[id];
  }
  persist();
  rerender();
}

function rerender() {
  const now = new Date();
  updateStats(now);
  renderNextList(now);
  renderTimeline();
  renderNotebook();
}

function tick() {
  const now = new Date();
  updateTimer(now);
  updateBadges(now);
  updateStats(now);
  renderNextList(now);
}

timeline.addEventListener("change", (event) => {
  const control = event.target.closest("[data-role]");
  if (!control) return;
  const id = control.dataset.id;
  if (control.dataset.role === "done") {
    setStatus(id, control.checked ? "done" : null);
  } else if (control.dataset.role === "status") {
    setStatus(id, control.value);
  }
});

notebookGrid.addEventListener("change", (event) => {
  const control = event.target.closest("[data-role]");
  if (!control) return;
  const id = control.dataset.id;
  if (control.dataset.role === "done") {
    setStatus(id, control.checked ? "done" : null);
  }
});

typeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    typeButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeType = button.dataset.type;
    renderTimeline();
  });
});

searchInput.addEventListener("input", renderTimeline);
statusFilter.addEventListener("change", renderTimeline);

resetButton.addEventListener("click", () => {
  if (!Object.keys(statusMap).length || !confirm("Clear every status you've saved on this device?")) return;
  Object.keys(statusMap).forEach((id) => delete statusMap[id]);
  localStorage.removeItem(legacyKey);
  persist();
  rerender();
});

rerender();
tick();
setInterval(tick, 1000);
