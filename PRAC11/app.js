export const classes = [
  { name: "Mathematics", detail: "Lecture · Room 204", start: "09:00", end: "10:00" },
  { name: "Computer Science", detail: "Lab · Computer Lab 1", start: "10:15", end: "11:45" },
  { name: "Physics", detail: "Lecture · Room 108", start: "12:00", end: "13:00" },
  { name: "Lunch break", detail: "Take a moment to recharge", start: "13:00", end: "14:00" },
  { name: "Web Development", detail: "Practical · Lab 3", start: "14:00", end: "15:30" },
  { name: "Communication Skills", detail: "Seminar · Room 305", start: "15:45", end: "16:30" }
];

export function startClock(onTick) {
  onTick(new Date());
  return setInterval(() => onTick(new Date()), 1000);
}

export function startBoundaryTimer(onBoundary) {
  let timeout;
  const schedule = () => {
    const nextDay = new Date();
    nextDay.setHours(24, 0, 0, 0);
    timeout = setTimeout(() => {
      onBoundary(new Date());
      schedule();
    }, nextDay - Date.now());
  };
  schedule();
  return () => clearTimeout(timeout);
}

const $ = (selector) => document.querySelector(selector);
const ui = {
  date: $("#today-label"), title: $("#countdown-heading"), range: $("#next-class-time"),
  caption: $("#countdown-caption"), countdown: $("#countdown"), list: $("#schedule-list"),
  count: $("#class-count"), clock: $("#live-clock"), hours: $("#hours"),
  minutes: $("#minutes"), seconds: $("#seconds")
};
const timeFormat = new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" });
const dateFormat = new Intl.DateTimeFormat(undefined, { weekday: "long", month: "long", day: "numeric" });
const clockFormat = new Intl.DateTimeFormat(undefined, { hour: "2-digit", minute: "2-digit", second: "2-digit" });
const atTime = (date, value) => {
  const [hours, minutes] = value.split(":").map(Number), result = new Date(date);
  result.setHours(hours, minutes, 0, 0);
  return result;
};

function updateCountdown(milliseconds, label) {
  const total = Math.max(0, Math.floor(milliseconds / 1000));
  const hours = Math.floor(total / 3600), minutes = Math.floor(total % 3600 / 60), seconds = total % 60;
  ui.hours.textContent = String(hours).padStart(2, "0");
  ui.minutes.textContent = String(minutes).padStart(2, "0");
  ui.seconds.textContent = String(seconds).padStart(2, "0");
  ui.countdown.setAttribute("aria-label", `${hours} hours, ${minutes} minutes, ${seconds} seconds ${label.toLowerCase()}`);
}

function render(now) {
  ui.date.textContent = dateFormat.format(now).toUpperCase();
  ui.clock.textContent = clockFormat.format(now);
  ui.count.textContent = `${classes.length} CLASSES`;
  const today = classes.map((item) => {
    const startDate = atTime(now, item.start), endDate = atTime(now, item.end);
    return { ...item, startDate, endDate, isCurrent: now >= startDate && now < endDate, isPast: now >= endDate };
  });
  const current = today.find((item) => item.isCurrent);
  const next = today.find((item) => !item.isCurrent && !item.isPast);
  const active = current || next;
  ui.title.textContent = active?.name || "You’re all done!";
  ui.range.textContent = active ? `${timeFormat.format(active.startDate)} – ${timeFormat.format(active.endDate)}` : "";
  ui.caption.textContent = current ? "Your class is in session" : next ? `Starts at ${timeFormat.format(next.startDate)}` : "That’s a wrap for today. See you tomorrow.";
  updateCountdown(current ? current.endDate - now : next ? next.startDate - now : 0, current ? "ENDS IN" : next ? "STARTS IN" : "DAY COMPLETE");
  ui.list.replaceChildren(...today.map((item) => {
    const row = document.createElement("li");
    row.className = `class-row${item === current ? " is-current" : item === next ? " is-next" : ""}`;
    const status = item.isCurrent ? "IN PROGRESS" : item.isPast ? "COMPLETED" : item === next ? "UP NEXT" : "";
    row.innerHTML = `<span class="class-period">${timeFormat.format(item.startDate)}</span><span class="class-info"><strong>${item.name}</strong><span>${item.detail}</span></span><span class="class-status">${status}</span>`;
    return row;
  }));
}

startClock(render);
window.addEventListener("pagehide", startBoundaryTimer(render), { once: true });
