/* ── Date ── */
const now = new Date();
document.getElementById("topbar-date").textContent = now.toLocaleDateString(
  "en-US",
  { weekday: "long", year: "numeric", month: "long", day: "numeric" },
);

/* ── Sidebar toggle ── */
let sidebarCollapsed = false;
function toggleSidebar() {
  sidebarCollapsed = !sidebarCollapsed;
  const sb = document.getElementById("sidebar");
  const main = document.getElementById("main");
  const icon = sb.querySelector(".sb-toggle .material-icons");
  sb.classList.toggle("collapsed", sidebarCollapsed);
  main.classList.toggle("expanded", sidebarCollapsed);
  icon.textContent = sidebarCollapsed ? "chevron_right" : "chevron_left";
}

function openMobileSidebar() {
  document.getElementById("sidebar").classList.add("mobile-open");
  document.getElementById("sidebarOverlay").classList.add("open");
}
function closeMobileSidebar() {
  document.getElementById("sidebar").classList.remove("mobile-open");
  document.getElementById("sidebarOverlay").classList.remove("open");
}

/* ── Active nav ── */
function setActive(el, section) {
  document
    .querySelectorAll(".sb-item")
    .forEach((i) => i.classList.remove("active"));
  el.classList.add("active");
  closeMobileSidebar();
}

/* ── Tabs ── */
document.querySelectorAll(".tab-row").forEach((row) => {
  row.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      row.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
    });
  });
});

/* ── Bar chart data ── */
const chartData = [
  { label: "Mon", rev: 62, target: 55 },
  { label: "Tue", rev: 78, target: 70 },
  { label: "Wed", rev: 55, target: 65 },
  { label: "Thu", rev: 90, target: 80 },
  { label: "Fri", rev: 83, target: 75 },
  { label: "Sat", rev: 48, target: 50 },
  { label: "Sun", rev: 70, target: 60 },
];
const maxVal = Math.max(...chartData.flatMap((d) => [d.rev, d.target]));

const barChart = document.getElementById("barChart");
const barXAxis = document.getElementById("barXAxis");

chartData.forEach((d) => {
  const group = document.createElement("div");
  group.className = "bar-col";

  const b1 = document.createElement("div");
  b1.className = "bar-item";
  b1.style.height = (d.rev / maxVal) * 100 + "%";
  b1.style.background = "var(--teal)";
  b1.title = `Revenue: $${d.rev}k`;

  const b2 = document.createElement("div");
  b2.className = "bar-item";
  b2.style.height = (d.target / maxVal) * 100 + "%";
  b2.style.background = "var(--teal-light)";
  b2.title = `Target: $${d.target}k`;

  group.appendChild(b1);
  group.appendChild(b2);
  barChart.appendChild(group);

  const xl = document.createElement("div");
  xl.className = "xaxis-label";
  xl.textContent = d.label;
  barXAxis.appendChild(xl);
});

/* ── Projects table ── */
const projects = [
  {
    name: "Q4 Dashboard Redesign",
    status: "active",
    progress: 78,
    due: "Mar 15",
  },
  { name: "API v3 Integration", status: "review", progress: 55, due: "Mar 20" },
  { name: "Mobile App Launch", status: "active", progress: 91, due: "Apr 1" },
  { name: "Analytics Module", status: "hold", progress: 32, due: "Apr 10" },
  { name: "Onboarding Flow", status: "done", progress: 100, due: "Feb 28" },
  { name: "Security Audit", status: "review", progress: 67, due: "Mar 25" },
];
const statusMap = {
  active: { cls: "sb-active", label: "Active" },
  review: { cls: "sb-review", label: "Review" },
  hold: { cls: "sb-hold", label: "On Hold" },
  done: { cls: "sb-done", label: "Done" },
};
const tbody = document.getElementById("projectsTable");
projects.forEach((p) => {
  const s = statusMap[p.status];
  const barCls = p.progress < 40 ? "danger" : p.progress < 70 ? "warn" : "";
  tbody.innerHTML += `
    <tr>
      <td style="font-weight:500">${p.name}</td>
      <td><span class="status-badge ${s.cls}">${s.label}</span></td>
      <td>
        <div style="display:flex;align-items:center;gap:0.5rem">
          <div class="progress-bar"><div class="progress-fill ${barCls}" style="width:${p.progress}%"></div></div>
          <span style="font-size:0.75rem;color:var(--muted);font-weight:600">${p.progress}%</span>
        </div>
      </td>
      <td style="color:var(--muted);font-size:0.8rem">
        <span style="display:flex;align-items:center;gap:0.3rem">
          <span class="material-icons" style="font-size:0.9rem;color:var(--g400)">event</span>${p.due}
        </span>
      </td>
    </tr>`;
});

/* ── Team members ── */
const members = [
  {
    initials: "MH",
    color: "#0099A3",
    name: "Marcus Holt",
    role: "Engineering Lead",
    status: "online",
  },
  {
    initials: "AM",
    color: "#006269",
    name: "Aisha Mbeki",
    role: "Product Manager",
    status: "online",
  },
  {
    initials: "LT",
    color: "#344E4E",
    name: "Linh Trần",
    role: "Head of Growth",
    status: "away",
  },
  {
    initials: "RK",
    color: "#7aabb0",
    name: "Raj Kumar",
    role: "Full Stack Dev",
    status: "online",
  },
  {
    initials: "SP",
    color: "#2563eb",
    name: "Sara Park",
    role: "UX Designer",
    status: "offline",
  },
];
const mList = document.getElementById("memberList");
members.forEach((m) => {
  const sMap = {
    online: "m-online Online",
    away: "m-away Away",
    offline: "m-offline Offline",
  };
  const [sCls, sLabel] = sMap[m.status].split(" ");
  mList.innerHTML += `
    <div class="member-item" style="padding:0.75rem 1.4rem">
      <div class="m-avatar" style="background:${m.color}">${m.initials}</div>
      <div style="flex:1">
        <div class="m-name">${m.name}</div>
        <div class="m-role">${m.role}</div>
      </div>
      <div class="m-status ${sCls}">${sLabel}</div>
    </div>`;
});

/* ── Tasks ── */
const allTasks = [
  {
    id: 1,
    text: "Finalize Q4 dashboard wireframes",
    priority: "high",
    due: "Today",
    done: false,
    assignee: "MH",
    color: "#0099A3",
    filter: "high",
  },
  {
    id: 2,
    text: "Review API integration spec doc",
    priority: "high",
    due: "Today",
    done: false,
    assignee: "AM",
    color: "#006269",
    filter: "high",
  },
  {
    id: 3,
    text: "Write onboarding copy for v2",
    priority: "med",
    due: "Tomorrow",
    done: false,
    assignee: "LT",
    color: "#344E4E",
    filter: "pending",
  },
  {
    id: 4,
    text: "Update design system tokens",
    priority: "low",
    due: "Mar 18",
    done: true,
    assignee: "SP",
    color: "#2563eb",
    filter: "pending",
  },
  {
    id: 5,
    text: "Security audit checklist review",
    priority: "high",
    due: "Mar 20",
    done: false,
    assignee: "RK",
    color: "#7aabb0",
    filter: "high",
  },
  {
    id: 6,
    text: "Prepare sprint retrospective deck",
    priority: "med",
    due: "Mar 22",
    done: false,
    assignee: "MH",
    color: "#0099A3",
    filter: "pending",
  },
];

let currentFilter = "all";

function renderTasks(filter) {
  currentFilter = filter;
  const list = document.getElementById("taskList");
  list.innerHTML = "";
  const filtered =
    filter === "all"
      ? allTasks
      : filter === "high"
        ? allTasks.filter((t) => t.priority === "high")
        : allTasks.filter((t) => !t.done);

  filtered.forEach((t) => {
    const pCls = { high: "tp-high", med: "tp-med", low: "tp-low" }[t.priority];
    const pLbl = { high: "High", med: "Medium", low: "Low" }[t.priority];
    list.innerHTML += `
      <div class="task-item" id="task-${t.id}">
        <div class="task-check ${t.done ? "done" : ""}" onclick="toggleTask(${t.id})" title="Mark complete">
          ${t.done ? '<span class="material-icons">check</span>' : ""}
        </div>
        <span class="task-text ${t.done ? "done" : ""}">${t.text}</span>
        <div class="task-meta">
          <span class="task-priority ${pCls}">${pLbl}</span>
          <span class="task-due"><span class="material-icons">schedule</span>${t.due}</span>
          <div class="task-assignee" style="background:${t.color}" title="${t.assignee}">${t.assignee}</div>
        </div>
      </div>`;
  });
}

function toggleTask(id) {
  const t = allTasks.find((t) => t.id === id);
  if (t) {
    t.done = !t.done;
    renderTasks(currentFilter);
  }
}

function filterTasks(filter, btn) {
  if (btn) {
    btn
      .closest(".tab-row")
      .querySelectorAll(".tab")
      .forEach((t) => t.classList.remove("active"));
    btn.classList.add("active");
  }
  renderTasks(filter);
}

function addTask() {
  const text = prompt("New task description:");
  if (text && text.trim()) {
    allTasks.unshift({
      id: Date.now(),
      text: text.trim(),
      priority: "med",
      due: "TBD",
      done: false,
      assignee: "JD",
      color: "#0099A3",
      filter: "pending",
    });
    renderTasks(currentFilter);
  }
}

renderTasks("all");

/* ── Activity feed ── */
const activities = [
  {
    icon: "person_add",
    cls: "teal",
    main: "<strong>Marcus Holt</strong> was added to Q4 Dashboard project",
    time: "2 min ago",
  },
  {
    icon: "task_alt",
    cls: "green",
    main: "Sprint goal <strong>Q1 Milestone</strong> reached — 100% complete",
    time: "18 min ago",
  },
  {
    icon: "comment",
    cls: "blue",
    main: "<strong>Aisha Mbeki</strong> commented on API Integration spec",
    time: "45 min ago",
  },
  {
    icon: "schedule",
    cls: "amber",
    main: "Report <strong>Monthly Revenue</strong> scheduled for Mon 9am",
    time: "1h ago",
  },
  {
    icon: "upload",
    cls: "teal",
    main: "<strong>Sara Park</strong> uploaded 4 new design assets",
    time: "2h ago",
  },
  {
    icon: "warning",
    cls: "red",
    main: "Project <strong>Mobile App Launch</strong> deadline approaching",
    time: "3h ago",
  },
  {
    icon: "group_add",
    cls: "teal",
    main: "<strong>Raj Kumar</strong> joined the workspace",
    time: "5h ago",
  },
];
const actList = document.getElementById("activityList");
activities.forEach((a) => {
  actList.innerHTML += `
    <div class="activity-item" style="padding:0.85rem 1.4rem">
      <div class="act-icon ${a.cls}"><span class="material-icons">${a.icon}</span></div>
      <div class="act-text">
        <div class="act-main">${a.main}</div>
        <div class="act-time"><span class="material-icons">access_time</span>${a.time}</div>
      </div>
    </div>`;
});

/* ── Notifications ── */
const notifData = [
  {
    icon: "person_add",
    cls: "teal",
    bg: "rgba(0,153,163,0.1)",
    main: "Marcus Holt accepted your team invite",
    time: "2 min ago",
    unread: true,
  },
  {
    icon: "task_alt",
    cls: "green",
    bg: "#dcfce7",
    main: "Sprint Q1 goal completed successfully",
    time: "18 min ago",
    unread: true,
  },
  {
    icon: "warning",
    cls: "red",
    bg: "#fee2e2",
    main: "Project deadline in 3 days",
    time: "1h ago",
    unread: true,
  },
  {
    icon: "comment",
    cls: "blue",
    bg: "#dbeafe",
    main: "New comment on API Integration spec",
    time: "2h ago",
    unread: false,
  },
  {
    icon: "credit_card",
    cls: "amber",
    bg: "#fef3c7",
    main: "Your Pro plan renews in 7 days",
    time: "1d ago",
    unread: false,
  },
  {
    icon: "star_rate",
    cls: "teal",
    bg: "rgba(0,153,163,0.1)",
    main: "New 5-star review from Forma Labs",
    time: "2d ago",
    unread: false,
  },
];
const notifList = document.querySelector(".notif-list");
notifData.forEach((n) => {
  notifList.innerHTML += `
    <div class="notif-item ${n.unread ? "unread" : ""}">
      <div class="ni-icon" style="background:${n.bg}">
        <span class="material-icons" style="color:${n.cls === "teal" ? "var(--teal)" : n.cls === "green" ? "var(--success)" : n.cls === "red" ? "var(--danger)" : n.cls === "amber" ? "var(--warn)" : "#2563eb"}">${n.icon}</span>
      </div>
      <div class="ni-text">
        <div class="ni-main">${n.main}</div>
        <div class="ni-time">${n.time}</div>
      </div>
    </div>`;
});

function openNotif() {
  document.getElementById("notifPanel").classList.add("open");
  document.getElementById("notifOverlay").classList.add("open");
}
function closeNotif() {
  document.getElementById("notifPanel").classList.remove("open");
  document.getElementById("notifOverlay").classList.remove("open");
}

const logo = document.getElementById("logo");

logo.addEventListener("click", () => {
  window.location.href = "/homepage.html";
});
