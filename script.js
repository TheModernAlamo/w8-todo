"use strict";

const STORAGE_KEYS = {
  tasks: "todo_app_tasks",
  categories: "todo_app_categories",
  settings: "todo_app_settings",
  version: "todo_app_version"
};

const SCHEMA_VERSION = "1";

const DEFAULT_SETTINGS = {
  language: "en",
  locale: "en-US",
  dateFormat: "MM/DD/YYYY",
  timeFormat: "12h",
  weekStart: "sunday",
  defaultPriority: 50,
  sortKey: "createdAt",
  sortDirection: "DESC",
  theme: "light",
  navFilter: "all",
  priorityFilter: "all",
  search: ""
};

const I18N = {
  en: {
    appName: "Todo", allTasks: "All Tasks", today: "Today", upcoming: "Upcoming", overdue: "Overdue",
    completed: "Completed", categories: "Categories", search: "Search", quickAdd: "Quick add task",
    add: "Add", clearFilters: "Clear filters", allPriorities: "All priorities", low: "Low",
    middle: "Middle", high: "High", sortCreated: "Created", sortUpdated: "Updated", sortDue: "Due date",
    sortPriority: "Priority", sortTitle: "Title", sortCompleted: "Completed", sortManual: "Manual order",
    title: "Title", description: "Description", priority: "Priority", category: "Category",
    dueDate: "Due date", dueTime: "Time", repeat: "Repeat", none: "None", daily: "Daily",
    weekly: "Weekly", monthly: "Monthly", custom: "Custom", every: "Every", days: "days",
    weeks: "weeks", months: "months", editScope: "Edit scope", specificOccurrence: "Specific occurrence",
    series: "Repeat series", cancel: "Cancel", save: "Save", delete: "Delete", settings: "Settings",
    language: "Language", dateFormat: "Date format", timeFormat: "Time format", weekStart: "Week starts on",
    sunday: "Sunday", monday: "Monday", defaultPriority: "Default priority", theme: "Theme",
    light: "Light", dark: "Dark", noTasks: "No tasks yet", allCaughtUp: "All caught up!",
    noMatching: "No matching tasks", noFiltered: "No tasks found", categoryEmpty: "No categories yet",
    addCategory: "Add+", editTask: "Edit task", addTask: "Add task", deleteTask: "Delete task?",
    deleteCategory: "Delete category?", unsaved: "Unsaved changes",
    unsavedMessage: "Unsaved changes will be discarded if you close again.",
    taskAdded: "Task added", taskUpdated: "Task updated", taskDeleted: "Task deleted",
    categoryAdded: "Category added", categoryUpdated: "Category updated", categoryDeleted: "Category deleted",
    titleRequired: "A title is required.", titleTooLong: "Title must be 200 characters or fewer.",
    descriptionTooLong: "Description must be 2,000 characters or fewer.",
    invalidPriority: "Priority must be an integer from 0 to 100.",
    invalidDate: "Enter a valid date.", invalidRepeat: "Repeat interval must be an integer from 1 to 20.",
    duplicateCategory: "A category with this name already exists.",
    noCategory: "No category", 0: "0%", noSearchTitle: "Search tasks",
    confirmOverwrite: "Existing valid data will be replaced?",
    storageIgnored: "Storage save was ignored."
  },
  ko: {
    appName: "할 일", allTasks: "전체 할 일", today: "오늘", upcoming: "예정", overdue: "기한 초과",
    completed: "완료됨", categories: "카테고리", search: "검색", quickAdd: "빠른 할 일 추가",
    add: "추가", clearFilters: "필터 지우기", allPriorities: "모든 중요도", low: "낮음",
    middle: "중간", high: "높음", sortCreated: "생성일", sortUpdated: "수정일", sortDue: "마감일",
    sortPriority: "중요도", sortTitle: "제목", sortCompleted: "완료일", sortManual: "사용자 순서",
    title: "제목", description: "설명", priority: "중요도", category: "카테고리",
    dueDate: "마감일", dueTime: "시간", repeat: "반복", none: "없음", daily: "매일",
    weekly: "매주", monthly: "매월", custom: "사용자 지정", every: "간격", days: "일",
    weeks: "주", months: "개월", editScope: "편집 범위", specificOccurrence: "특정 회차",
    series: "반복 전체", cancel: "취소", save: "저장", delete: "삭제", settings: "설정",
    language: "언어", dateFormat: "날짜 형식", timeFormat: "시간 형식", weekStart: "주 시작 요일",
    sunday: "일요일", monday: "월요일", defaultPriority: "기본 중요도", theme: "테마",
    light: "라이트", dark: "다크", noTasks: "아직 할 일이 없습니다", allCaughtUp: "모든 할 일을 완료했습니다",
    noMatching: "일치하는 할 일이 없습니다", noFiltered: "해당하는 할 일이 없습니다",
    categoryEmpty: "카테고리가 없습니다", addCategory: "추가+", editTask: "할 일 수정",
    addTask: "할 일 추가", deleteTask: "할 일을 삭제할까요?", deleteCategory: "카테고리를 삭제할까요?",
    unsaved: "저장되지 않은 변경 사항", unsavedMessage: "한 번 더 닫으면 저장하지 않은 변경 사항을 취소합니다.",
    taskAdded: "할 일을 추가했습니다", taskUpdated: "할 일을 수정했습니다", taskDeleted: "할 일을 삭제했습니다",
    categoryAdded: "카테고리를 추가했습니다", categoryUpdated: "카테고리를 수정했습니다",
    categoryDeleted: "카테고리를 삭제했습니다", titleRequired: "제목을 입력하세요.",
    titleTooLong: "제목은 200자 이하여야 합니다.", descriptionTooLong: "설명은 2,000자 이하여야 합니다.",
    invalidPriority: "중요도는 0부터 100 사이의 정수여야 합니다.",
    invalidDate: "올바른 날짜를 입력하세요.", invalidRepeat: "반복 간격은 1부터 20 사이의 정수여야 합니다.",
    duplicateCategory: "같은 이름의 카테고리가 이미 있습니다.", noCategory: "카테고리 없음",
    noSearchTitle: "할 일 검색", confirmOverwrite: "기존 유효한 데이터를 덮어쓸까요?",
    storageIgnored: "저장 작업을 건너뛰었습니다."
  }
};

let state = {
  tasks: [],
  categories: [],
  settings: { ...DEFAULT_SETTINGS }
};

let taskModal;
let categoryModal;
let confirmModal;
let settingsPanel;
let taskDirty = false;
let taskCloseRequested = false;
let confirmAction = null;
let draggedTaskId = null;
let pointerDrag = null;

function t(key) {
  return I18N[state.settings.language]?.[key] || I18N.en[key] || key;
}

function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function safeNumber(value, fallback) {
  return Number.isInteger(value) && value >= 0 && value <= 100 ? value : fallback;
}

function createId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, char => {
    const random = Math.random() * 16 | 0;
    const value = char === "x" ? random : (random & 0x3 | 0x8);
    return value.toString(16);
  });
}

function normalizeCategoryName(name) {
  return name.trim().replace(/\s+/g, " ").toLocaleLowerCase();
}

function defaultRepeat() {
  return { type: "none", interval: null, unit: null };
}

function createDefaultTask(title) {
  const now = new Date().toISOString();
  return {
    id: createId(),
    title: title.trim(),
    description: "",
    priority: state.settings.defaultPriority,
    status: "active",
    categoryId: null,
    dueDate: null,
    createdAt: now,
    updatedAt: now,
    completedAt: null,
    repeat: defaultRepeat(),
    sortOrder: state.tasks.length,
    recurrenceParentId: null,
    nextOccurrenceId: null
  };
}

function sanitizeTask(raw) {
  if (!isPlainObject(raw) || typeof raw.title !== "string" || !raw.title.trim()) return null;
  const now = new Date().toISOString();
  const repeat = isPlainObject(raw.repeat) ? raw.repeat : defaultRepeat();
  const repeatType = ["none", "daily", "weekly", "monthly", "custom"].includes(repeat.type) ? repeat.type : "none";
  let repeatInterval = Number.isInteger(repeat.interval) && repeat.interval >= 1 && repeat.interval <= 20 ? repeat.interval : null;
  const repeatUnit = ["days", "weeks", "months"].includes(repeat.unit) ? repeat.unit : null;
  if (repeatType !== "custom") repeatInterval = null;

  return {
    id: typeof raw.id === "string" && raw.id ? raw.id : createId(),
    title: raw.title.trim().slice(0, 200),
    description: typeof raw.description === "string" ? raw.description.trim().slice(0, 2000) : "",
    priority: safeNumber(raw.priority, 50),
    status: raw.status === "completed" ? "completed" : "active",
    categoryId: typeof raw.categoryId === "string" ? raw.categoryId : null,
    dueDate: typeof raw.dueDate === "string" && isValidStoredDate(raw.dueDate) ? raw.dueDate : null,
    createdAt: isValidStoredDate(raw.createdAt) ? raw.createdAt : now,
    updatedAt: isValidStoredDate(raw.updatedAt) ? raw.updatedAt : now,
    completedAt: raw.completedAt && isValidStoredDate(raw.completedAt) ? raw.completedAt : null,
    repeat: { type: repeatType, interval: repeatInterval, unit: repeatUnit },
    sortOrder: Number.isFinite(raw.sortOrder) ? raw.sortOrder : 0,
    recurrenceParentId: typeof raw.recurrenceParentId === "string" ? raw.recurrenceParentId : null,
    nextOccurrenceId: typeof raw.nextOccurrenceId === "string" ? raw.nextOccurrenceId : null
  };
}

function sanitizeCategory(raw) {
  if (!isPlainObject(raw) || typeof raw.name !== "string" || !raw.name.trim()) return null;
  return {
    id: typeof raw.id === "string" && raw.id ? raw.id : createId(),
    name: raw.name.trim().slice(0, 50),
    color: typeof raw.color === "string" ? raw.color : "#6c757d",
    createdAt: isValidStoredDate(raw.createdAt) ? raw.createdAt : new Date().toISOString()
  };
}

function sanitizeSettings(raw) {
  const settings = { ...DEFAULT_SETTINGS };
  if (!isPlainObject(raw)) return settings;

  if (["en", "ko"].includes(raw.language)) settings.language = raw.language;
  if (["en-US", "ko-KR"].includes(raw.locale)) settings.locale = raw.locale;
  if (["MM/DD/YYYY", "DD/MM/YYYY", "YYYY-MM-DD", "YYYY.MM.DD"].includes(raw.dateFormat)) settings.dateFormat = raw.dateFormat;
  if (["12h", "24h"].includes(raw.timeFormat)) settings.timeFormat = raw.timeFormat;
  if (["sunday", "monday"].includes(raw.weekStart)) settings.weekStart = raw.weekStart;
  if (Number.isInteger(raw.defaultPriority) && raw.defaultPriority >= 0 && raw.defaultPriority <= 100) settings.defaultPriority = raw.defaultPriority;
  if (["createdAt", "updatedAt", "dueDate", "priority", "title", "completedAt", "manualOrder"].includes(raw.sortKey)) settings.sortKey = raw.sortKey;
  if (["ASC", "DESC"].includes(raw.sortDirection)) settings.sortDirection = raw.sortDirection;
  if (["light", "dark"].includes(raw.theme)) settings.theme = raw.theme;
  if (["all", "today", "upcoming", "overdue", "completed"].includes(raw.navFilter)) settings.navFilter = raw.navFilter;
  if (["all", "low", "middle", "high"].includes(raw.priorityFilter)) settings.priorityFilter = raw.priorityFilter;
  if (typeof raw.search === "string") settings.search = raw.search;
  settings.locale = settings.language === "ko" ? "ko-KR" : "en-US";
  return settings;
}

function isValidStoredDate(value) {
  if (typeof value !== "string") return false;
  const date = new Date(value);
  return !Number.isNaN(date.getTime());
}

function loadStorage() {
  try {
    const version = localStorage.getItem(STORAGE_KEYS.version);
    if (version && version !== SCHEMA_VERSION) {
      localStorage.setItem(STORAGE_KEYS.version, SCHEMA_VERSION);
    }

    const rawTasks = localStorage.getItem(STORAGE_KEYS.tasks);
    const rawCategories = localStorage.getItem(STORAGE_KEYS.categories);
    const rawSettings = localStorage.getItem(STORAGE_KEYS.settings);

    state.tasks = parseArrayStorage(rawTasks).map(sanitizeTask).filter(Boolean);
    state.categories = parseArrayStorage(rawCategories).map(sanitizeCategory).filter(Boolean);

    let settingsRaw = null;
    if (rawSettings) {
      try {
        settingsRaw = JSON.parse(rawSettings);
      } catch {
        settingsRaw = null;
      }
    }
    state.settings = sanitizeSettings(settingsRaw);

    state.tasks.forEach(task => {
      if (task.categoryId && !state.categories.some(category => category.id === task.categoryId)) task.categoryId = null;
    });
  } catch {
    state.tasks = [];
    state.categories = [];
    state.settings = { ...DEFAULT_SETTINGS };
  }
}

function parseArrayStorage(raw) {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveStorage() {
  try {
    localStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(state.tasks));
    localStorage.setItem(STORAGE_KEYS.categories, JSON.stringify(state.categories));
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(state.settings));
    localStorage.setItem(STORAGE_KEYS.version, SCHEMA_VERSION);
  } catch {
    showToast(t("storageIgnored"), "warning");
  }
}

function pad(value) {
  return String(value).padStart(2, "0");
}

function localDateInput(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function formatDate(iso) {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());
  if (state.settings.dateFormat === "DD/MM/YYYY") return `${day}/${month}/${year}`;
  if (state.settings.dateFormat === "YYYY-MM-DD") return `${year}-${month}-${day}`;
  if (state.settings.dateFormat === "YYYY.MM.DD") return `${year}.${month}.${day}`;
  return `${month}/${day}/${year}`;
}

function formatTime(iso) {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  if (state.settings.timeFormat === "24h") return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
  const hours = date.getHours();
  const hour12 = hours % 12 || 12;
  return `${hour12}:${pad(date.getMinutes())} ${hours >= 12 ? "PM" : "AM"}`;
}

function formatDue(iso) {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const time = `${pad(date.getHours())}:${pad(date.getMinutes())}`;
  if (time === "00:00") return formatDate(iso);
  return `${formatDate(iso)} ${formatTime(iso)}`;
}

function parseConfiguredDate(text) {
  const input = text.trim();
  if (!input) return null;

  const lower = input.toLocaleLowerCase();
  const now = new Date();
  now.setHours(0, 0, 0, 0);

  if (lower === "today" || lower === "오늘") return now;
  if (lower === "tomorrow" || lower === "내일") {
    now.setDate(now.getDate() + 1);
    return now;
  }
  if (lower === "yesterday" || lower === "어제") {
    now.setDate(now.getDate() - 1);
    return now;
  }

  const nextWeekMatch = lower.match(/^(next\s+([a-z]+)|다음\s*([가-힣]+))$/);
  if (nextWeekMatch) {
    const weekdayNames = {
      sunday: 0, monday: 1, tuesday: 2, wednesday: 3, thursday: 4, friday: 5, saturday: 6,
      일요일: 0, 월요일: 1, 화요일: 2, 수요일: 3, 목요일: 4, 금요일: 5, 토요일: 6
    };
    const name = nextWeekMatch[2] || nextWeekMatch[3];
    const day = weekdayNames[name];
    if (day !== undefined) {
      const diff = (day - now.getDay() + 7) % 7 || 7;
      now.setDate(now.getDate() + diff);
      return now;
    }
  }

  let year;
  let month;
  let day;
  let matched = false;

  if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(input)) {
    const parts = input.split("-").map(Number);
    [year, month, day] = parts;
    matched = true;
  } else if (/^\d{4}\.\d{1,2}\.\d{1,2}$/.test(input)) {
    const parts = input.split(".").map(Number);
    [year, month, day] = parts;
    matched = true;
  } else if (/^\d{1,2}[/-]\d{1,2}[/-]\d{2,4}$/.test(input)) {
    const separator = input.includes("/") ? "/" : "-";
    const parts = input.split(separator).map(Number);
    let first = parts[0];
    let second = parts[1];
    year = parts[2];
    if (year < 100) year += 2000;

    if (state.settings.dateFormat === "DD/MM/YYYY") {
      day = first;
      month = second;
    } else {
      month = first;
      day = second;
    }
    matched = true;
  }

  if (!matched) {
    const monthNames = {
      january: 1, february: 2, march: 3, april: 4, may: 5, june: 6,
      july: 7, august: 8, september: 9, october: 10, november: 11, december: 12
    };
    const monthMatch = input.match(/^([A-Za-z]+)\s+(\d{1,2})(?:,\s*(\d{4}))?$/);
    if (monthMatch) {
      month = monthNames[monthMatch[1].toLocaleLowerCase()];
      day = Number(monthMatch[2]);
      year = monthMatch[3] ? Number(monthMatch[3]) : inferNextYear(month, day);
      matched = Boolean(month);
    }
  }

  if (!matched || !year) return null;
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null;
  return date;
}

function inferNextYear(month, day) {
  const now = new Date();
  let candidate = new Date(now.getFullYear(), month - 1, day);
  if (candidate < new Date(now.getFullYear(), now.getMonth(), now.getDate())) {
    candidate = new Date(now.getFullYear() + 1, month - 1, day);
  }
  return candidate.getFullYear();
}

function parseTaskDueDate() {
  let dateText = window.document.getElementById("taskDueDate").value.trim();
  if (!dateText) {
    dateText = window.document.getElementById("taskDueDatePicker").value;
  }
  if (!dateText) return null;
  const date = parseConfiguredDate(dateText);
  if (!date) return null;

  const timeText = window.document.getElementById("taskDueTime").value;
  if (timeText) {
    const [hours, minutes] = timeText.split(":").map(Number);
    date.setHours(hours, minutes, 0, 0);
  } else {
    date.setHours(0, 0, 0, 0);
  }
  return date.toISOString();
}

function priorityGroup(priority) {
  if (priority <= 30) return "low";
  if (priority <= 69) return "middle";
  return "high";
}

function escapeText(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function applyLocalization() {
  document.documentElement.lang = state.settings.language;
  document.documentElement.dataset.bsTheme = state.settings.theme;
  document.querySelector("meta[name='theme-color']").setAttribute("content", state.settings.theme === "dark" ? "#1f2020" : "#f7f7f5");

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (I18N[state.settings.language]?.[key]) element.textContent = t(key);
  });

  window.document.getElementById("languageLabel").textContent = state.settings.language === "en" ? "EN" : "한국어";
  window.document.getElementById("searchInput").placeholder = t("noSearchTitle");
  window.document.getElementById("taskDueDate").placeholder = state.settings.dateFormat;

  window.document.getElementById("settingLanguage").value = state.settings.language;
  window.document.getElementById("settingDateFormat").value = state.settings.dateFormat;
  window.document.getElementById("settingTimeFormat").value = state.settings.timeFormat;
  window.document.getElementById("settingWeekStart").value = state.settings.weekStart;
  window.document.getElementById("settingDefaultPriority").value = state.settings.defaultPriority;
  window.document.getElementById("settingTheme").value = state.settings.theme;

  render();
}

function getCategory(categoryId) {
  return state.categories.find(category => category.id === categoryId) || null;
}

function getSearchText() {
  return window.document.getElementById("searchInput").value.trim().toLocaleLowerCase();
}

function matchesFilters(task) {
  const nav = state.settings.navFilter;
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const tomorrowStart = new Date(todayStart);
  tomorrowStart.setDate(todayStart.getDate() + 1);

  if (nav === "active") {
    if (task.status !== "active") return false;
  } else if (nav === "completed") {
    if (task.status !== "completed") return false;
  } else if (nav === "today") {
    if (!task.dueDate) return false;
    const due = new Date(task.dueDate);
    if (due < todayStart || due >= tomorrowStart) return false;
  } else if (nav === "upcoming") {
    if (task.dueDate) {
      const due = new Date(task.dueDate);
      if (due < tomorrowStart) return false;
    }
  } else if (nav === "overdue") {
    if (task.status !== "active") return false;
    if (!task.dueDate) return false;
    if (new Date(task.dueDate) >= now) return false;
  }

  if (nav.startsWith("category:")) {
    const categoryId = nav.slice("category:".length);
    if (categoryId === "__none") {
      if (task.categoryId) return false;
    } else if (task.categoryId !== categoryId) {
      return false;
    }
  }

  if (state.settings.priorityFilter !== "all") {
    const group = priorityGroup(task.priority);
    if (group !== state.settings.priorityFilter) return false;
  }

  const search = getSearchText();
  if (search && !task.title.toLocaleLowerCase().includes(search)) return false;
  return true;
}

function compareValues(left, right) {
  if (left === right) return 0;
  if (left === null || left === undefined) return 1;
  if (right === null || right === undefined) return -1;
  if (typeof left === "number" && typeof right === "number") return left - right;
  return String(left).localeCompare(String(right), state.settings.language === "ko" ? "ko" : "en", { sensitivity: "base" });
}

function sortTasks(tasks) {
  const sortKey = state.settings.sortKey;
  const direction = state.settings.sortDirection === "ASC" ? 1 : -1;

  return [...tasks].sort((a, b) => {
    if (a.status === "completed" || b.status === "completed") {
      if (a.status === "completed" && b.status !== "completed") return 1;
      if (a.status !== "completed" && b.status === "completed") return -1;
      if (a.status === "completed" && b.status === "completed") {
        const completedDiff = compareValues(b.completedAt, a.completedAt);
        if (completedDiff !== 0) return completedDiff;
        return compareValues(a.title, b.title);
      }
    }

    let compared;
    if (sortKey === "manualOrder") {
      compared = compareValues(a.sortOrder, b.sortOrder);
    } else if (sortKey === "dueDate") {
      compared = compareValues(a.dueDate, b.dueDate);
    } else if (sortKey === "priority") {
      compared = compareValues(a.priority, b.priority);
    } else if (sortKey === "title") {
      compared = compareValues(a.title, b.title);
    } else if (sortKey === "completedAt") {
      compared = compareValues(a.completedAt, b.completedAt);
    } else {
      compared = compareValues(a[sortKey], b[sortKey]);
    }

    if (sortKey !== "manualOrder" && compared !== 0) return compared * direction;
    if (sortKey === "manualOrder" && compared !== 0) return compared;

    const createdDiff = compareValues(a.createdAt, b.createdAt);
    return createdDiff === 0 ? compareValues(a.id, b.id) : createdDiff * direction;
  });
}

function renderCategoryNav() {
  const container = window.document.getElementById("categoryNav");
  container.replaceChildren();

  if (!state.categories.length) {
    const empty = document.createElement("button");
    empty.type = "button";
    empty.className = "nav-link";
    empty.textContent = t("categoryEmpty");
    empty.addEventListener("click", () => openCategoryModal());
    container.appendChild(empty);
  }

  state.categories.forEach(category => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "nav-link";
    if (state.settings.navFilter === `category:${category.id}`) button.classList.add("active");

    const dot = document.createElement("span");
    dot.className = "category-dot";
    dot.style.background = category.color;
    const label = document.createTextNode(category.name);
    button.append(dot, label);
    button.addEventListener("click", () => setNavFilter(`category:${category.id}`));
    container.appendChild(button);
  });

  const noCategory = document.createElement("button");
  noCategory.type = "button";
  noCategory.className = "nav-link";
  if (state.settings.navFilter === "category:__none") noCategory.classList.add("active");
  noCategory.textContent = t("noCategory");
  noCategory.addEventListener("click", () => setNavFilter("category:__none"));
  container.appendChild(noCategory);
}

function setNavFilter(filter) {
  state.settings.navFilter = filter;
  saveStorage();
  syncNavigation();
  render();
}

function syncNavigation() {
  document.querySelectorAll("[data-nav]").forEach(button => {
    button.classList.toggle("active", button.dataset.nav === state.settings.navFilter);
  });
  renderCategoryNav();
}

function navTitle() {
  if (state.settings.navFilter.startsWith("category:")) {
    const categoryId = state.settings.navFilter.slice("category:".length);
    if (categoryId === "__none") return t("noCategory");
    return getCategory(categoryId)?.name || t("categories");
  }
  const titles = {
    all: t("allTasks"), today: t("today"), upcoming: t("upcoming"),
    overdue: t("overdue"), completed: t("completed")
  };
  return titles[state.settings.navFilter] || t("allTasks");
}

function renderEmptyState(filteredCount) {
  const list = window.document.getElementById("taskList");
  list.replaceChildren();

  let message;
  if (getSearchText()) message = t("noMatching");
  else if (state.tasks.length === 0) message = t("noTasks");
  else if (state.settings.navFilter === "overdue" || state.settings.navFilter === "today") message = t("noFiltered");
  else if (state.settings.navFilter === "completed") message = t("noFiltered");
  else if (filteredCount === 0) message = t("noFiltered");
  else message = t("noTasks");

  const empty = document.createElement("div");
  empty.className = "empty-state";
  empty.textContent = message;
  list.appendChild(empty);
}

function renderTaskItem(task) {
  const item = document.createElement("article");
  item.className = `task-item${task.status === "completed" ? " completed" : ""}`;
  item.dataset.taskId = task.id;
  item.tabIndex = 0;
  item.draggable = state.settings.sortKey === "manualOrder";

  const check = document.createElement("input");
  check.type = "checkbox";
  check.className = "form-check-input task-check";
  check.checked = task.status === "completed";
  check.setAttribute("aria-label", task.status === "completed" ? "Mark active" : "Mark completed");
  check.addEventListener("change", () => toggleTaskStatus(task.id));

  const body = document.createElement("div");
  body.className = "task-body";

  const titleRow = document.createElement("div");
  titleRow.className = "task-title-row";
  const title = document.createElement("button");
  title.type = "button";
  title.className = "task-title task-title-button";
  title.textContent = task.title;
  title.setAttribute("aria-label", `${t("editTask")}: ${task.title}`);
  title.addEventListener("click", () => openTaskModal(task.id));
  titleRow.appendChild(title);
  body.appendChild(titleRow);

  if (task.description) {
    const description = document.createElement("div");
    description.className = "task-description";
    description.textContent = task.description;
    body.appendChild(description);
  }

  const meta = document.createElement("div");
  meta.className = "task-meta";
  const group = priorityGroup(task.priority);
  const priority = document.createElement("span");
  priority.className = `priority-badge ${group}`;
  priority.textContent = `${task.priority} ${t(group)}`;
  meta.appendChild(priority);

  if (task.dueDate) {
    const due = document.createElement("span");
    due.textContent = `◷ ${formatDue(task.dueDate)}`;
    meta.appendChild(due);
  }

  const category = getCategory(task.categoryId);
  if (category) {
    const categoryBadge = document.createElement("span");
    categoryBadge.className = "category-badge";
    const dot = document.createElement("span");
    dot.className = "category-dot";
    dot.style.background = category.color;
    categoryBadge.append(dot, document.createTextNode(category.name));
    meta.appendChild(categoryBadge);
  }

  if (task.repeat?.type !== "none") {
    const repeat = document.createElement("span");
    repeat.textContent = "↻";
    repeat.title = task.repeat.type;
    meta.appendChild(repeat);
  }

  body.appendChild(meta);

  const actions = document.createElement("div");
  actions.className = "task-actions";
  const editButton = document.createElement("button");
  editButton.type = "button";
  editButton.className = "btn";
  editButton.textContent = "✎";
  editButton.title = t("editTask");
  editButton.setAttribute("aria-label", t("editTask"));
  editButton.addEventListener("click", () => openTaskModal(task.id));

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "btn";
  deleteButton.textContent = "×";
  deleteButton.title = t("delete");
  deleteButton.setAttribute("aria-label", t("delete"));
  deleteButton.addEventListener("click", () => openConfirm(
    t("deleteTask"),
    task.title,
    () => deleteTask(task.id)
  ));
  actions.append(editButton, deleteButton);

  item.append(check, body, actions);

  if (state.settings.sortKey === "manualOrder") {
    item.addEventListener("dragstart", event => handleDragStart(event, task.id));
    item.addEventListener("dragover", event => handleDragOver(event, item));
    item.addEventListener("dragleave", () => item.classList.remove("drag-over"));
    item.addEventListener("drop", event => handleDrop(event, task.id));
    item.addEventListener("dragend", handleDragEnd);
    item.addEventListener("keydown", event => handleTaskKeyboard(event, task.id));
  }

  item.addEventListener("pointerdown", event => handlePointerDown(event, item, task.id));
  item.addEventListener("pointermove", handlePointerMove);
  item.addEventListener("pointerup", handlePointerUp);
  item.addEventListener("pointercancel", handlePointerUp);

  return item;
}

function render() {
  window.document.getElementById("listTitle").textContent = navTitle();
  window.document.getElementById("sortKey").value = state.settings.sortKey;
  window.document.getElementById("sortDirection").textContent = state.settings.sortDirection;
  window.document.getElementById("priorityFilter").value = state.settings.priorityFilter;
  window.document.getElementById("searchInput").value = state.settings.search;

  const visibleTasks = sortTasks(state.tasks.filter(matchesFilters));
  const taskList = window.document.getElementById("taskList");
  taskList.replaceChildren();

  if (!visibleTasks.length) {
    renderEmptyState(0);
  } else {
    visibleTasks.forEach(task => taskList.appendChild(renderTaskItem(task)));
  }

  const completed = visibleTasks.filter(task => task.status === "completed").length;
  const progress = visibleTasks.length ? Math.round(completed / visibleTasks.length * 100) : 0;
  window.document.getElementById("progressBar").style.width = `${progress}%`;
  document.querySelector(".progress-ring").setAttribute("aria-valuenow", String(progress));
  window.document.getElementById("progressText").textContent = `${progress}% ${state.settings.language === "ko" ? "완료" : "complete"}`;
  window.document.getElementById("clearFilters").classList.toggle("d-none",
    state.settings.priorityFilter === "all" && !getSearchText());

  syncNavigation();
  renderCategoryOptions();
  renderCategoryList();
}

function toggleTaskStatus(taskId) {
  const task = state.tasks.find(item => item.id === taskId);
  if (!task) return;

  const now = new Date().toISOString();
  if (task.status === "active") {
    task.status = "completed";
    task.completedAt = now;
    task.updatedAt = now;
    createNextOccurrence(task);
  } else {
    task.status = "active";
    task.completedAt = null;
    task.updatedAt = now;
  }
  saveStorage();
  render();
}

function addMonthsClamped(date, months) {
  const year = date.getFullYear();
  const month = date.getMonth();
  const day = date.getDate();
  const target = new Date(year, month + months, 1);
  const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
  target.setDate(Math.min(day, lastDay));
  target.setHours(date.getHours(), date.getMinutes(), date.getSeconds(), date.getMilliseconds());
  return target;
}

function createNextOccurrence(task) {
  if (task.repeat?.type === "none") return;
  if (task.nextOccurrenceId && state.tasks.some(item => item.id === task.nextOccurrenceId)) return;

  const base = task.dueDate ? new Date(task.dueDate) : new Date();
  let next = new Date(base);

  if (task.repeat.type === "daily") next.setDate(next.getDate() + 1);
  if (task.repeat.type === "weekly") next.setDate(next.getDate() + 7);
  if (task.repeat.type === "monthly") next = addMonthsClamped(next, 1);
  if (task.repeat.type === "custom") {
    const interval = task.repeat.interval || 1;
    if (task.repeat.unit === "days") next.setDate(next.getDate() + interval);
    if (task.repeat.unit === "weeks") next.setDate(next.getDate() + interval * 7);
    if (task.repeat.unit === "months") next = addMonthsClamped(next, interval);
  }

  const now = new Date().toISOString();
  const parentId = task.recurrenceParentId || task.id;
  const nextTask = {
    ...task,
    id: createId(),
    status: "active",
    completedAt: null,
    createdAt: now,
    updatedAt: now,
    dueDate: next.toISOString(),
    sortOrder: state.tasks.length,
    recurrenceParentId: parentId,
    nextOccurrenceId: null
  };
  state.tasks.push(nextTask);
  task.nextOccurrenceId = nextTask.id;
}

function openTaskModal(taskId = null, prefillTitle = "") {
  const doc = window.document;
  const document = window.document;
  taskCloseRequested = false;
  taskDirty = false;
  window.document.getElementById("taskFormError").classList.add("d-none");
  window.document.getElementById("taskTitle").classList.remove("is-invalid");
  window.document.getElementById("taskDescription").classList.remove("is-invalid");
  window.document.getElementById("editScopeWrap").classList.toggle("d-none", !taskId);

  if (taskId) {
    const task = state.tasks.find(item => item.id === taskId);
    if (!task) return;
    window.document.getElementById("taskModalTitle").textContent = t("editTask");
    window.document.getElementById("taskId").value = task.id;
    window.document.getElementById("taskTitle").value = task.title;
    window.document.getElementById("taskDescription").value = task.description;
    window.document.getElementById("taskPriority").value = task.priority;
    window.document.getElementById("taskPriorityNumber").value = task.priority;
    window.document.getElementById("taskCategory").value = task.categoryId || "";
    window.document.getElementById("taskDueDate").value = task.dueDate ? formatDate(task.dueDate) : "";
    window.document.getElementById("taskDueDatePicker").value = task.dueDate ? localDateInput(new Date(task.dueDate)) : "";
    if (task.dueDate) {
      const due = new Date(task.dueDate);
      window.document.getElementById("taskDueTime").value = `${pad(due.getHours())}:${pad(due.getMinutes())}`;
      if (`${pad(due.getHours())}:${pad(due.getMinutes())}` === "00:00") window.document.getElementById("taskDueTime").value = "";
    } else {
      window.document.getElementById("taskDueTime").value = "";
    }
    window.document.getElementById("taskRepeat").value = task.repeat?.type || "none";
    window.document.getElementById("customRepeatInput").value = task.repeat?.interval || 1;
    window.document.getElementById("customRepeatUnit").value = task.repeat?.unit || "days";
    window.document.getElementById("editOccurrence").checked = true;
  } else {
    window.document.getElementById("taskModalTitle").textContent = t("addTask");
    window.document.getElementById("taskId").value = "";
    window.document.getElementById("taskTitle").value = prefillTitle.trim();
    window.document.getElementById("taskDescription").value = "";
    window.document.getElementById("taskPriority").value = state.settings.defaultPriority;
    window.document.getElementById("taskPriorityNumber").value = state.settings.defaultPriority;
    window.document.getElementById("taskCategory").value = "";
    window.document.getElementById("taskDueDate").value = "";
    window.document.getElementById("taskDueDatePicker").value = "";
    window.document.getElementById("taskDueTime").value = "";
    window.document.getElementById("taskRepeat").value = "none";
    window.document.getElementById("customRepeatInput").value = 1;
    window.document.getElementById("customRepeatUnit").value = "days";
  }
  toggleCustomRepeat();
  taskModal.show();
  setTimeout(() => window.document.getElementById("taskTitle").focus(), 150);
}

function toggleCustomRepeat() {
  window.document.getElementById("customRepeatWrap").classList.toggle(
    "d-none",
    window.document.getElementById("taskRepeat").value !== "custom"
  );
}

function collectTaskForm() {
  const title = window.document.getElementById("taskTitle").value.trim();
  const description = window.document.getElementById("taskDescription").value.trim();
  const priority = Number(window.document.getElementById("taskPriorityNumber").value);
  const repeatType = window.document.getElementById("taskRepeat").value;
  const customRepeat = Number(window.document.getElementById("customRepeatInput").value);
  const customUnit = window.document.getElementById("customRepeatUnit").value;
  const dueDate = parseTaskDueDate();

  if (!title) return { error: t("titleRequired") };
  if (title.length > 200) return { error: t("titleTooLong") };
  if (description.length > 2000) return { error: t("descriptionTooLong") };
  if (!Number.isInteger(priority) || priority < 0 || priority > 100) return { error: t("invalidPriority") };
  if (window.document.getElementById("taskDueDate").value.trim() && !dueDate) return { error: t("invalidDate") };
  if (repeatType === "custom" && (!Number.isInteger(customRepeat) || customRepeat < 1 || customRepeat > 20)) {
    return { error: t("invalidRepeat") };
  }

  const repeat = repeatType === "none"
    ? defaultRepeat()
    : repeatType === "custom"
      ? { type: "custom", interval: customRepeat, unit: customUnit }
      : { type: repeatType, interval: null, unit: null };

  return {
    task: {
      title,
      description,
      priority,
      categoryId: window.document.getElementById("taskCategory").value || null,
      dueDate,
      repeat
    }
  };
}

function saveTask(event) {
  event.preventDefault();
  const result = collectTaskForm();
  const errorBox = window.document.getElementById("taskFormError");
  if (result.error) {
    errorBox.textContent = result.error;
    errorBox.classList.remove("d-none");
    return;
  }

  const id = window.document.getElementById("taskId").value;
  const now = new Date().toISOString();

  if (id) {
    const task = state.tasks.find(item => item.id === id);
    if (!task) return;
    const editSeries = document.querySelector('input[name="editScope"]:checked')?.value === "series";

    if (editSeries) {
      const parentId = task.recurrenceParentId || task.id;
      state.tasks.forEach(item => {
        if (item.id === task.id || item.recurrenceParentId === parentId) {
          Object.assign(item, result.task, { updatedAt: now });
        }
      });
    } else {
      Object.assign(task, result.task, { updatedAt: now });
    }
    showToast(t("taskUpdated"), "success");
  } else {
    const task = createDefaultTask(result.task.title);
    Object.assign(task, result.task);
    state.tasks.push(task);
    showToast(t("taskAdded"), "success");
  }

  taskDirty = false;
  taskCloseRequested = false;
  saveStorage();
  render();
  taskModal.hide();
}

function deleteTask(taskId) {
  const task = state.tasks.find(item => item.id === taskId);
  if (!task) return;

  const parentId = task.recurrenceParentId || task.id;
  state.tasks = state.tasks.filter(item => item.id !== taskId);
  state.tasks.forEach(item => {
    if (item.recurrenceParentId === parentId && item.nextOccurrenceId === taskId) item.nextOccurrenceId = null;
  });
  saveStorage();
  render();
  showToast(t("taskDeleted"), "success");
}

function openConfirm(title, message, action) {
  window.document.getElementById("confirmTitle").textContent = title;
  window.document.getElementById("confirmMessage").textContent = message;
  confirmAction = action;
  confirmModal.show();
}

function renderCategoryOptions() {
  const select = window.document.getElementById("taskCategory");
  const current = select.value;
  select.replaceChildren();
  const empty = document.createElement("option");
  empty.value = "";
  empty.textContent = t("noCategory");
  select.appendChild(empty);
  state.categories.forEach(category => {
    const option = document.createElement("option");
    option.value = category.id;
    option.textContent = category.name;
    select.appendChild(option);
  });
  if (current && state.categories.some(category => category.id === current)) select.value = current;
  else select.value = "";
}

function renderCategoryList() {
  const list = window.document.getElementById("categoryList");
  const empty = window.document.getElementById("categoryEmpty");
  list.replaceChildren();
  empty.classList.toggle("d-none", state.categories.length !== 0);

  state.categories.forEach(category => {
    const item = document.createElement("div");
    item.className = "list-group-item d-flex align-items-center gap-2";

    const dot = document.createElement("span");
    dot.className = "category-dot";
    dot.style.background = category.color;
    const name = document.createElement("span");
    name.className = "flex-grow-1";
    name.textContent = category.name;
    const edit = document.createElement("button");
    edit.type = "button";
    edit.className = "btn btn-sm btn-outline-secondary";
    edit.textContent = "✎";
    edit.addEventListener("click", () => editCategory(category.id));
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "btn btn-sm btn-outline-danger";
    remove.textContent = "×";
    remove.addEventListener("click", () => openConfirm(
      t("deleteCategory"),
      category.name,
      () => deleteCategory(category.id)
    ));
    item.append(dot, name, edit, remove);
    list.appendChild(item);
  });
}

function openCategoryModal() {
  window.document.getElementById("categoryName").value = "";
  window.document.getElementById("categoryColor").value = "#6c757d";
  window.document.getElementById("categoryError").classList.add("d-none");
  window.document.getElementById("saveCategoryButton").dataset.editId = "";
  window.document.getElementById("saveCategoryButton").textContent = t("add");
  renderCategoryList();
  categoryModal.show();
}

function editCategory(categoryId) {
  const category = state.categories.find(item => item.id === categoryId);
  if (!category) return;
  window.document.getElementById("categoryName").value = category.name;
  window.document.getElementById("categoryColor").value = /^#[0-9a-f]{6}$/i.test(category.color) ? category.color : "#6c757d";
  window.document.getElementById("saveCategoryButton").dataset.editId = categoryId;
  window.document.getElementById("saveCategoryButton").textContent = t("save");
  window.document.getElementById("categoryName").focus();
}

function saveCategory(event) {
  event.preventDefault();
  const name = window.document.getElementById("categoryName").value.trim();
  const color = window.document.getElementById("categoryColor").value;
  const error = window.document.getElementById("categoryError");
  if (!name) {
    error.textContent = t("titleRequired");
    error.classList.remove("d-none");
    return;
  }

  const editId = window.document.getElementById("saveCategoryButton").dataset.editId;
  const normalized = normalizeCategoryName(name);
  const duplicate = state.categories.some(category =>
    category.id !== editId && normalizeCategoryName(category.name) === normalized
  );
  if (duplicate) {
    error.textContent = t("duplicateCategory");
    error.classList.remove("d-none");
    return;
  }

  error.classList.add("d-none");
  if (editId) {
    const category = state.categories.find(item => item.id === editId);
    if (category) {
      category.name = name;
      category.color = color;
    }
    showToast(t("categoryUpdated"), "success");
  } else {
    state.categories.push({
      id: createId(),
      name,
      color,
      createdAt: new Date().toISOString()
    });
    showToast(t("categoryAdded"), "success");
  }

  saveStorage();
  render();
  window.document.getElementById("categoryName").value = "";
  window.document.getElementById("categoryColor").value = "#6c757d";
  window.document.getElementById("saveCategoryButton").dataset.editId = "";
  window.document.getElementById("saveCategoryButton").textContent = t("add");
}

function deleteCategory(categoryId) {
  state.categories = state.categories.filter(category => category.id !== categoryId);
  state.tasks.forEach(task => {
    if (task.categoryId === categoryId) task.categoryId = null;
  });
  if (state.settings.navFilter === `category:${categoryId}`) state.settings.navFilter = "all";
  saveStorage();
  render();
  showToast(t("categoryDeleted"), "success");
}

function showToast(message, type = "success") {
  const container = window.document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = `toast align-items-center text-bg-${type === "warning" ? "warning" : "success"} border-0`;
  toast.setAttribute("role", "alert");
  toast.setAttribute("aria-live", "assertive");
  toast.innerHTML = `
    <div class="d-flex">
      <div class="toast-body"></div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
    </div>`;
  toast.querySelector(".toast-body").textContent = message;
  container.appendChild(toast);
  const instance = bootstrap.Toast.getOrCreateInstance(toast, { delay: 2600 });
  instance.show();
  toast.addEventListener("hidden.bs.toast", () => toast.remove());
}

function handleDragStart(event, taskId) {
  draggedTaskId = taskId;
  event.dataTransfer.effectAllowed = "move";
  event.currentTarget.classList.add("dragging");
}

function handleDragOver(event, item) {
  event.preventDefault();
  item.classList.add("drag-over");
}

function handleDrop(event, targetTaskId) {
  event.preventDefault();
  if (!draggedTaskId || draggedTaskId === targetTaskId) return;
  reorderTasks(draggedTaskId, targetTaskId);
  handleDragEnd();
}

function handleDragEnd() {
  document.querySelectorAll(".task-item.dragging, .task-item.drag-over").forEach(item => {
    item.classList.remove("dragging", "drag-over");
  });
  draggedTaskId = null;
}

function reorderTasks(draggedId, targetId) {
  const draggedIndex = state.tasks.findIndex(task => task.id === draggedId);
  if (draggedIndex < 0) return;
  const [dragged] = state.tasks.splice(draggedIndex, 1);
  const targetIndex = state.tasks.findIndex(task => task.id === targetId);
  if (targetIndex < 0) {
    state.tasks.push(dragged);
  } else {
  state.tasks.splice(targetIndex, 0, dragged);
  }
  state.tasks.forEach((task, index) => { task.sortOrder = index; });
  saveStorage();
  render();
}

function handleTaskKeyboard(event, taskId) {
  if (!event.altKey || !["ArrowUp", "ArrowDown"].includes(event.key)) return;
  event.preventDefault();
  const visible = sortTasks(state.tasks.filter(matchesFilters)).filter(task => task.status === "active");
  const index = visible.findIndex(task => task.id === taskId);
  const nextIndex = event.key === "ArrowUp" ? index - 1 : index + 1;
  if (index < 0 || nextIndex < 0 || nextIndex >= visible.length) return;
  reorderTasks(taskId, visible[nextIndex].id);
  setTimeout(() => {
    document.querySelector(`[data-task-id="${taskId}"]`)?.focus();
  }, 0);
}

function handlePointerDown(event, item, taskId) {
  if (state.settings.sortKey !== "manualOrder") return;
  if (event.pointerType === "mouse") return;
  pointerDrag = { item, taskId, startY: event.clientY, active: false };
}

function handlePointerMove(event) {
  if (!pointerDrag) return;
  if (!pointerDrag.active && Math.abs(event.clientY - pointerDrag.startY) < 8) return;
  pointerDrag.active = true;
  pointerDrag.item.classList.add("dragging");
  pointerDrag.item.setPointerCapture?.(event.pointerId);
  document.querySelectorAll(".task-item.drag-over").forEach(item => item.classList.remove("drag-over"));
  const hovered = document.elementFromPoint(event.clientX, event.clientY)?.closest(".task-item");
  if (hovered && hovered !== pointerDrag.item) hovered.classList.add("drag-over");
}

function handlePointerUp(event) {
  if (!pointerDrag) return;
  if (pointerDrag.active) {
    const hovered = document.elementFromPoint(event.clientX, event.clientY)?.closest(".task-item");
    if (hovered?.dataset.taskId) reorderTasks(pointerDrag.taskId, hovered.dataset.taskId);
  }
  pointerDrag.item.classList.remove("dragging");
  document.querySelectorAll(".task-item.drag-over").forEach(item => item.classList.remove("drag-over"));
  pointerDrag = null;
}

function bindEvents() {
  window.document.getElementById("quickTaskForm").addEventListener("submit", event => {
    event.preventDefault();
    const input = window.document.getElementById("quickTaskInput");
    const title = input.value.trim();
    if (!title) {
      input.classList.add("is-invalid");
      showToast(t("titleRequired"), "warning");
      return;
    }
    if (title.length > 200) {
      input.classList.add("is-invalid");
      showToast(t("titleTooLong"), "warning");
      return;
    }
    input.classList.remove("is-invalid");
    const task = createDefaultTask(title);
    state.tasks.push(task);
    input.value = "";
    saveStorage();
    render();
    showToast(t("taskAdded"), "success");
  });

  window.document.getElementById("taskForm").addEventListener("submit", saveTask);
  window.document.getElementById("taskRepeat").addEventListener("change", () => {
    toggleCustomRepeat();
    taskDirty = true;
  });
  window.document.getElementById("taskPriority").addEventListener("input", event => {
    window.document.getElementById("taskPriorityNumber").value = event.target.value;
    taskDirty = true;
  });
  window.document.getElementById("taskPriorityNumber").addEventListener("input", event => {
    const value = Number(event.target.value);
    if (Number.isInteger(value) && value >= 0 && value <= 100) {
      window.document.getElementById("taskPriority").value = value;
      taskDirty = true;
    }
  });
  window.document.getElementById("taskDueDatePicker").addEventListener("change", event => {
    const value = event.target.value;
    if (!value) {
      window.document.getElementById("taskDueDate").value = "";
      return;
    }
    const date = new Date(`${value}T00:00:00`);
    window.document.getElementById("taskDueDate").value = formatDate(date.toISOString());
    taskDirty = true;
  });
  window.document.getElementById("taskDueDate").addEventListener("input", event => {
    if (!event.target.value.trim()) {
      window.document.getElementById("taskDueDatePicker").value = "";
    }
  });

  document.querySelectorAll("#taskForm input:not([type='hidden']), #taskForm textarea, #taskForm select").forEach(element => {
    if (element.id !== "taskPriority" && element.id !== "taskPriorityNumber") {
      element.addEventListener("input", () => { taskDirty = true; });
      element.addEventListener("change", () => { taskDirty = true; });
    }
  });

  window.document.getElementById("taskModal").addEventListener("hide.bs.modal", event => {
    if (taskDirty && !taskCloseRequested) {
      event.preventDefault();
      taskCloseRequested = true;
      showToast(t("unsavedMessage"), "warning");
    } else if (taskCloseRequested) {
      taskDirty = false;
      taskCloseRequested = false;
    }
  });

  window.document.getElementById("categoryForm").addEventListener("submit", saveCategory);
  window.document.getElementById("categoryEmptyAdd").addEventListener("click", () => window.document.getElementById("categoryName").focus());
  window.document.getElementById("openCategoryModal").addEventListener("click", openCategoryModal);

  window.document.getElementById("confirmAction").addEventListener("click", () => {
    if (confirmAction) confirmAction();
    confirmAction = null;
    confirmModal.hide();
  });

  document.querySelectorAll("[data-nav]").forEach(button => {
    button.addEventListener("click", () => setNavFilter(button.dataset.nav));
  });

  window.document.getElementById("searchInput").addEventListener("input", event => {
    state.settings.search = event.target.value;
    saveStorage();
    render();
  });

  window.document.getElementById("priorityFilter").addEventListener("change", event => {
    state.settings.priorityFilter = event.target.value;
    saveStorage();
    render();
  });

  window.document.getElementById("clearFilters").addEventListener("click", () => {
    state.settings.priorityFilter = "all";
    state.settings.search = "";
    window.document.getElementById("searchInput").value = "";
    saveStorage();
    render();
  });

  window.document.getElementById("sortKey").addEventListener("change", event => {
    state.settings.sortKey = event.target.value;
    saveStorage();
    render();
  });

  window.document.getElementById("sortDirection").addEventListener("click", () => {
    state.settings.sortDirection = state.settings.sortDirection === "ASC" ? "DESC" : "ASC";
    saveStorage();
    render();
  });

  window.document.getElementById("openSettings").addEventListener("click", () => settingsPanel.show());
  window.document.getElementById("languageToggle").addEventListener("click", () => {
    state.settings.language = state.settings.language === "en" ? "ko" : "en";
    state.settings.locale = state.settings.language === "ko" ? "ko-KR" : "en-US";
    saveStorage();
    applyLocalization();
  });

  window.document.getElementById("mobileAdd").addEventListener("click", () => openTaskModal());
  window.document.getElementById("openFullTaskModal").addEventListener("click", () => {
    const quickTitle = window.document.getElementById("quickTaskInput").value;
    openTaskModal(null, quickTitle);
  });

  window.document.getElementById("settingLanguage").addEventListener("change", event => {
    state.settings.language = event.target.value;
    state.settings.locale = event.target.value === "ko" ? "ko-KR" : "en-US";
    saveStorage();
    applyLocalization();
  });
  window.document.getElementById("settingDateFormat").addEventListener("change", event => {
    state.settings.dateFormat = event.target.value;
    saveStorage();
    applyLocalization();
  });
  window.document.getElementById("settingTimeFormat").addEventListener("change", event => {
    state.settings.timeFormat = event.target.value;
    saveStorage();
    applyLocalization();
  });
  window.document.getElementById("settingWeekStart").addEventListener("change", event => {
    state.settings.weekStart = event.target.value;
    saveStorage();
  });
  window.document.getElementById("settingDefaultPriority").addEventListener("change", event => {
    const value = Number(event.target.value);
    if (Number.isInteger(value) && value >= 0 && value <= 100) {
      state.settings.defaultPriority = value;
      saveStorage();
    } else {
      event.target.value = state.settings.defaultPriority;
      showToast(t("invalidPriority"), "warning");
    }
  });
  window.document.getElementById("settingTheme").addEventListener("change", event => {
    state.settings.theme = event.target.value;
    saveStorage();
    applyLocalization();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadStorage();
  taskModal = bootstrap.Modal.getOrCreateInstance(window.document.getElementById("taskModal"));
  categoryModal = bootstrap.Modal.getOrCreateInstance(window.document.getElementById("categoryModal"));
  confirmModal = bootstrap.Modal.getOrCreateInstance(window.document.getElementById("confirmModal"));
  settingsPanel = bootstrap.Offcanvas.getOrCreateInstance(window.document.getElementById("settingsPanel"));
  bindEvents();
  applyLocalization();
});
