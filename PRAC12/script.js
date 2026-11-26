$(function () {
  "use strict";

  const STORAGE_KEY = "daylight.tasks.v1";
  let currentFilter = "all";
  let statusTimer;
  let tasks = loadTasks();

  function loadTasks() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) throw new Error("Saved tasks are not in the expected format.");
      return parsed.filter(task => task && typeof task.id === "string" &&
        typeof task.title === "string" && typeof task.completed === "boolean" &&
        ["high", "normal", "low"].includes(task.priority));
    } catch (error) {
      console.error("Unable to load saved tasks:", error);
      showStatus("Saved tasks could not be read. Try clearing your browser storage.", true);
      return [];
    }
  }

  function saveTasks() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
      return true;
    } catch (error) {
      console.error("Unable to save tasks:", error);
      showStatus("Your changes could not be saved. Check your browser storage settings.", true);
      return false;
    }
  }

  function showStatus(message, isError) {
    window.clearTimeout(statusTimer);
    $("#status-message").text(message).toggleClass("error", Boolean(isError));
    if (message) statusTimer = window.setTimeout(() => $("#status-message").text("").removeClass("error"), 5000);
  }

  function setFilter(filter) {
    currentFilter = filter;
    $(".filter-tab").removeClass("active").attr("aria-pressed", "false");
    $('.filter-tab[data-filter="' + filter + '"]').addClass("active").attr("aria-pressed", "true");
    renderTasks();
  }

  function renderTasks() {
    const visible = tasks.filter(task => currentFilter === "all" ||
      (currentFilter === "completed" ? task.completed : !task.completed));
    const completed = tasks.filter(task => task.completed).length;
    const percent = tasks.length ? Math.round(completed / tasks.length * 100) : 0;

    $("#task-list").html(visible.map(task => {
      const title = $("<div>").text(task.title).html().replace(/"/g, "&quot;").replace(/'/g, "&#39;");
      const priority = task.priority.charAt(0).toUpperCase() + task.priority.slice(1);
      return `<li class="task-item${task.completed ? " is-complete" : ""}" data-task-id="${task.id}">
        <button class="task-check" type="button" data-action="toggle" aria-label="${task.completed ? "Mark " + title + " as to do" : "Complete " + title}" aria-pressed="${task.completed}">✓</button>
        <span class="task-title">${title}</span><span class="priority priority-${task.priority}">${priority}</span>
        <button class="task-delete" type="button" data-action="delete" aria-label="Delete ${title}">×</button>
      </li>`;
    }).join(""));

    $("#empty-state").toggle(!visible.length);
    $("#total-count").text(tasks.length);
    $("#completed-count").text(completed);
    $("#progress-percent").text(percent);
    $("#progress-bar").css("width", percent + "%");
    $(".progress-track").attr("aria-valuenow", percent);
    $("#all-tab-count").text(tasks.length);
  }

  function updateClock() {
    const now = new Date();
    $("#live-clock").text(now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    $("#today-date").text(now.toLocaleDateString([], {
      weekday: "long", month: "long", day: "numeric", year: "numeric"
    }).toUpperCase());
  }

  function addTask(title, priority) {
    tasks.unshift({
      id: window.crypto && typeof window.crypto.randomUUID === "function"
        ? window.crypto.randomUUID()
        : Date.now().toString(36) + Math.random().toString(36).slice(2),
      title, priority, completed: false
    });
    const saved = saveTasks();
    setFilter("all");
    return saved;
  }

  $("#task-form").on("submit", function (event) {
    event.preventDefault();
    const $input = $("#task-input");
    const title = $input.val().trim();
    if (!title) return $input.trigger("focus");
    const saved = addTask(title, $("#task-priority").val());
    $input.val("").trigger("focus");
    if (saved) showStatus("Task added and saved.");
  });

  $("#task-list").on("click", "[data-action]", function () {
    const id = $(this).closest("[data-task-id]").attr("data-task-id");
    const task = tasks.find(item => item.id === id);
    if (!task) return;

    if ($(this).attr("data-action") === "toggle") {
      task.completed = !task.completed;
      const saved = saveTasks();
      renderTasks();
      if (saved) showStatus(task.completed ? "Nice work — task completed!" : "Task moved back to your to-do list.");
    } else {
      tasks = tasks.filter(item => item.id !== id);
      const saved = saveTasks();
      renderTasks();
      if (saved) showStatus("Task deleted.");
    }
  });

  $(".filter-tab").on("click", function () { setFilter($(this).attr("data-filter")); });

  $("#start-over").on("click", function () {
    if (tasks.length && !window.confirm("Clear all your tasks and start over? This cannot be undone.")) return;
    tasks = [];
    const saved = saveTasks();
    setFilter("all");
    if (saved) showStatus("Fresh start — your task list is clear.");
  });

  $("#load-samples").on("click", function () {
    const $button = $(this);
    $button.prop("disabled", true).html('<span aria-hidden="true">…</span> Loading tasks');
    showStatus("Fetching sample tasks…");

    $.ajax({
      url: "https://jsonplaceholder.typicode.com/todos", method: "GET",
      data: { _limit: 5 }, dataType: "json", timeout: 10000
    }).done(function (response) {
      if (!Array.isArray(response)) return showStatus("The sample service returned an unexpected response.", true);
      const existing = new Set(tasks.map(task => task.title.toLowerCase()));
      const imported = response
        .filter(item => item && typeof item.title === "string" && !existing.has(item.title.toLowerCase()))
        .map((item, index) => ({
          id: "sample-" + Date.now().toString(36) + "-" + index,
          title: item.title.charAt(0).toUpperCase() + item.title.slice(1),
          priority: "normal", completed: false
        }));
      if (!imported.length) return showStatus("Those sample tasks are already on your list.");
      tasks = imported.concat(tasks);
      const saved = saveTasks();
      setFilter("all");
      if (saved) showStatus(imported.length + " sample tasks imported and saved.");
    }).fail(function (xhr, status) {
      const message = status === "timeout"
        ? "The sample task request timed out. Please try again."
        : "Could not fetch sample tasks. Check your connection and try again.";
      console.error("Sample task request failed:", status, xhr.status);
      showStatus(message, true);
    }).always(function () {
      $button.prop("disabled", false).html('<span aria-hidden="true">↓</span> Sample tasks');
    });
  });

  updateClock();
  window.setInterval(updateClock, 1000);
  renderTasks();
});
