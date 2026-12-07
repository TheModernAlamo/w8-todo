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
  currentView: "all",
  categoryFilter: "",
  priorityFilter: "all",
  statusFilter: "all"
};

const TEXT = {
  en: {
    searchLabel: "Search tasks", searchPlaceholder: "Search tasks...", settings: "Settings",
    allTasks: "All tasks", today: "Today", upcoming: "Upcoming", completed: "Completed",
    active: "Active", overdue: "Overdue", categories: "Categories", add: "Add +",
    statusFilter: "Status filter", allStatuses: "All statuses", viewFilter: "Task view",
    categoryFilter: "Category filter", allCategories: "All categories", uncategorized: "Uncategorized",
    noCategories: "No categories yet", workspace: "PERSONAL WORKSPACE", addTask: "Add task",
    quickAddLabel: "Quickly add a task", quickAddPlaceholder: "Type a task and press Enter", quickAdd: "Quick add",
    progress: "Progress", priorityFilter: "Priority filter", allPriorities: "All priorities",
    low: "Low", middle: "Middle", high: "High", sortBy: "Sort by", created: "Created",
    updated: "Updated", dueDate: "Due date", priority: "Priority", title: "Title",
    completedAt: "Completed", manualOrder: "Manual order", manualHint: "Drag tasks to reorder",
    addFirstTask: "Add your first task", taskDetails: "TASK DETAILS", newTask: "New task",
    editTask: "Edit task", titleRequired: "Title *", description: "Description",
    category: "Category", time: "Time", repeat: "Repeat", never: "Never",
    daily: "Daily", weekly: "Weekly", monthly: "Monthly", custom: "Custom",
    every: "Every", unit: "Unit", days: "Days", weeks: "Weeks", months: "Months",
    applyChangesTo: "Apply changes to", thisOccurrence: "This occurrence",
    thisAndFuture: "This and future occurrences", cancel: "Cancel", saveTask: "Save task",
    organize: "ORGANIZE", manageCategories: "Manage categories", categoryName: "Category name",
    categoryColor: "Color (CSS color)", close: "Close", saveCategory: "Save category",
    yourCategories: "Your categories", preferences: "PREFERENCES", language: "Language",
    dateFormat: "Date format", timeFormat: "Time format", weekStartsOn: "Week starts on",
    defaultPriority: "Default priority", theme: "Theme", light: "Light", dark: "Dark",
    saveSettings: "Save settings", datePlaceholder: "MM/DD/YYYY or Tomorrow",
    none: "None", noTasks: "No tasks yet", allCaughtUp: "All caught up!",
    noMatchingTasks: "No matching tasks", noTasksFound: "No tasks found",
    noTasksYet: "Add a task to get started.", allCaughtUpDescription: "You have completed every active task.",
    noMatchingDescription: "Try a different search term.", noTasksFoundDescription: "Try changing your filters.",
    completedCount: "{done} of {total} completed", taskCount: "{count} tasks",
    dueLabel: "Due {date}", priorityLabel: "Priority {value}", edit: "Edit", delete: "Delete",
    complete: "Mark complete", reopen: "Reopen task", moveUp: "Move task up", moveDown: "Move task down",
    confirmDeleteTask: "Delete this task? This cannot be undone.",
    confirmDeleteCategory: "Delete this category? Tasks in it will become uncategorized.",
    taskDeleted: "Task deleted.", categoryDeleted: "Category deleted.",
    taskSaved: "Task saved.", taskAdded: "Task added.", taskCompleted: "Task completed.",
    categorySaved: "Category saved.", settingsSaved: "Settings saved.",
    duplicateCategory: "A category with this name already exists.",
    invalidCategory: "Enter a category name and a valid CSS color.",
    requiredTitle: "Please enter a title.", longTitle: "Title must be 200 characters or fewer.",
    longDescription: "Description must be 2,000 characters or fewer.",
    invalidPriority: "Priority must be a whole number from 0 to 100.",
    invalidDate: "Enter a valid date using the selected date format.",
    invalidRepeat: "Repeat interval must be a whole number from 1 to 20.",
    invalidDefaultPriority: "Default priority must be a whole number from 0 to 100.",
    unsavedChanges: "You have unsaved changes. Close again to discard them?",
    storageError: "Changes could not be saved in this browser. The app is still usable.",
    storageRecovered: "Some saved data was invalid and has been skipped.",
    saved: "Saved", saveUnavailable: "Not saved", dragInstructions: "Use the arrow keys to reorder.",
    repeatCreated: "Next occurrence created.", confirmOverwrite: "Replace existing saved data?",
    customDays: "Every {n} days", customWeeks: "Every {n} weeks", customMonths: "Every {n} months",
    homeLabel: "Taskflow home", closeDialog: "Close dialog", prioritySlider: "Priority slider",
    ascending: "Ascending", descending: "Descending", taskViewsLabel: "Task views",
    mobileViewsLabel: "Mobile task views", progressLabel: "Task progress", pickDate: "Pick due date",
    filtersLabel: "Filters and sorting", taskListLabel: "Task list", twelveHour: "12-hour",
    twentyFourHour: "24-hour", sunday: "Sunday", monday: "Monday", appTitle: "Taskflow — To-do list"
  },
  ko: {
    searchLabel: "할 일 검색", searchPlaceholder: "할 일 검색...", settings: "설정",
    allTasks: "모든 할 일", today: "오늘", upcoming: "예정", completed: "완료",
    active: "진행 중", overdue: "기한 초과", categories: "카테고리", add: "추가 +",
    statusFilter: "상태 필터", allStatuses: "모든 상태", viewFilter: "목록 보기",
    categoryFilter: "카테고리 필터", allCategories: "모든 카테고리", uncategorized: "미지정",
    noCategories: "아직 카테고리가 없습니다", workspace: "개인 작업 공간", addTask: "할 일 추가",
    quickAddLabel: "빠르게 할 일 추가", quickAddPlaceholder: "할 일을 입력하고 Enter를 누르세요", quickAdd: "빠른 추가",
    progress: "진행률", priorityFilter: "중요도 필터", allPriorities: "모든 중요도",
    low: "낮음", middle: "보통", high: "높음", sortBy: "정렬 기준", created: "생성일",
    updated: "수정일", dueDate: "마감일", priority: "중요도", title: "제목",
    completedAt: "완료일", manualOrder: "수동 정렬", manualHint: "드래그하여 순서를 변경하세요",
    addFirstTask: "첫 할 일 추가", taskDetails: "할 일 상세", newTask: "새 할 일",
    editTask: "할 일 수정", titleRequired: "제목 *", description: "설명",
    category: "카테고리", time: "시간", repeat: "반복", never: "반복 안 함",
    daily: "매일", weekly: "매주", monthly: "매월", custom: "사용자 지정",
    every: "간격", unit: "단위", days: "일", weeks: "주", months: "개월",
    applyChangesTo: "변경 적용 범위", thisOccurrence: "이 회차만",
    thisAndFuture: "이 회차와 이후 회차", cancel: "취소", saveTask: "할 일 저장",
    organize: "정리", manageCategories: "카테고리 관리", categoryName: "카테고리 이름",
    categoryColor: "색상 (CSS 색상)", close: "닫기", saveCategory: "카테고리 저장",
    yourCategories: "내 카테고리", preferences: "환경 설정", language: "언어",
    dateFormat: "날짜 형식", timeFormat: "시간 형식", weekStartsOn: "주 시작 요일",
    defaultPriority: "기본 중요도", theme: "테마", light: "라이트", dark: "다크",
    saveSettings: "설정 저장", datePlaceholder: "MM/DD/YYYY 또는 내일",
    none: "없음", noTasks: "아직 할 일이 없습니다", allCaughtUp: "모든 할 일을 완료했습니다!",
    noMatchingTasks: "일치하는 할 일이 없습니다", noTasksFound: "해당하는 할 일이 없습니다",
    noTasksYet: "할 일을 추가해 시작해 보세요.", allCaughtUpDescription: "진행 중인 할 일을 모두 완료했습니다.",
    noMatchingDescription: "다른 검색어를 입력해 보세요.", noTasksFoundDescription: "필터를 변경해 보세요.",
    completedCount: "{total}개 중 {done}개 완료", taskCount: "{count}개",
    dueLabel: "마감 {date}", priorityLabel: "중요도 {value}", edit: "수정", delete: "삭제",
    complete: "완료로 표시", reopen: "미완료로 변경", moveUp: "위로 이동", moveDown: "아래로 이동",
    confirmDeleteTask: "이 할 일을 삭제할까요? 삭제 후에는 되돌릴 수 없습니다.",
    confirmDeleteCategory: "카테고리를 삭제할까요? 할 일은 삭제되지 않고 미지정 상태가 됩니다.",
    taskDeleted: "할 일을 삭제했습니다.", categoryDeleted: "카테고리를 삭제했습니다.",
    taskSaved: "할 일을 저장했습니다.", taskAdded: "할 일을 추가했습니다.", taskCompleted: "할 일을 완료했습니다.",
    categorySaved: "카테고리를 저장했습니다.", settingsSaved: "설정을 저장했습니다.",
    duplicateCategory: "같은 이름의 카테고리가 이미 있습니다.",
    invalidCategory: "카테고리 이름과 올바른 CSS 색상을 입력하세요.",
    requiredTitle: "제목을 입력하세요.", longTitle: "제목은 200자 이하여야 합니다.",
    longDescription: "설명은 2,000자 이하여야 합니다.",
    invalidPriority: "중요도는 0부터 100 사이의 정수여야 합니다.",
    invalidDate: "선택한 날짜 형식에 맞는 날짜를 입력하세요.",
    invalidRepeat: "반복 간격은 1부터 20 사이의 정수여야 합니다.",
    invalidDefaultPriority: "기본 중요도는 0부터 100 사이의 정수여야 합니다.",
    unsavedChanges: "저장되지 않은 변경 사항이 있습니다. 다시 닫으면 변경을 취소할까요?",
    storageError: "이 브라우저에 변경 사항을 저장하지 못했습니다. 앱은 계속 사용할 수 있습니다.",
    storageRecovered: "저장된 일부 데이터가 올바르지 않아 건너뛰었습니다.",
    saved: "저장됨", saveUnavailable: "저장 안 됨", dragInstructions: "화살표 키로 순서를 변경하세요.",
    repeatCreated: "다음 회차를 만들었습니다.", confirmOverwrite: "기존 저장 데이터를 덮어쓸까요?",
    customDays: "{n}일마다", customWeeks: "{n}주마다", customMonths: "{n}개월마다",
    homeLabel: "Taskflow 홈", closeDialog: "대화상자 닫기", prioritySlider: "중요도 조절",
    ascending: "오름차순", descending: "내림차순", taskViewsLabel: "할 일 보기",
    mobileViewsLabel: "모바일 할 일 보기", progressLabel: "진행률", pickDate: "마감일 선택", filtersLabel: "필터와 정렬",
    taskListLabel: "할 일 목록", twelveHour: "12시간제", twentyFourHour: "24시간제",
    sunday: "일요일", monday: "월요일", appTitle: "Taskflow — 할 일 목록"
  }
};

function makeId() {
  if (globalThis.crypto && typeof globalThis.crypto.randomUUID === "function") return globalThis.crypto.randomUUID();
  const bytes = new Uint8Array(16);
  if (globalThis.crypto && typeof globalThis.crypto.getRandomValues === "function") globalThis.crypto.getRandomValues(bytes);
  else bytes.forEach((value, index) => { bytes[index] = Math.floor(Math.random() * 256); });
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, value => value.toString(16).padStart(2, "0")).join("");
  return hex.slice(0, 8) + "-" + hex.slice(8, 12) + "-" + hex.slice(12, 16) + "-" +
    hex.slice(16, 20) + "-" + hex.slice(20);
}

function validId(value) {
  return typeof value === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

function nextSortOrder() {
  return state.tasks.reduce((highest, task) => Math.max(highest, task.sortOrder), -1) + 1;
}

function validDateString(value) {
  if (typeof value !== "string" || value.length > 40) return false;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) && date.toISOString() === value;
}

function validColor(value) {
  return typeof value === "string" && value.length <= 40 &&
    (typeof CSS === "undefined" || CSS.supports("color", value));
}

function normalizeTask(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  if (!validId(raw.id)) return null;
  if (typeof raw.title !== "string" || !raw.title.trim() || raw.title.trim().length > 200) return null;
  const priority = raw.priority;
  if (typeof priority !== "number" || !Number.isInteger(priority) || priority < 0 || priority > 100) return null;
  if (raw.status !== "active" && raw.status !== "completed") return null;
  if (typeof raw.createdAt !== "string" || !validDateString(raw.createdAt)) return null;
  const dueDate = raw.dueDate === null || raw.dueDate === "" ? null : raw.dueDate;
  if (dueDate !== null && !validDateString(dueDate)) return null;
  if (raw.description !== undefined && (typeof raw.description !== "string" || raw.description.length > 2000)) return null;
  const repeatRaw = raw.repeat && typeof raw.repeat === "object" ? raw.repeat : {};
  const allowedRepeatTypes = ["none", "daily", "weekly", "monthly", "custom"];
  if (repeatRaw.type !== undefined && !allowedRepeatTypes.includes(repeatRaw.type)) return null;
  const type = allowedRepeatTypes.includes(repeatRaw.type) ? repeatRaw.type : "none";
  const unit = ["days", "weeks", "months"].includes(repeatRaw.unit) ? repeatRaw.unit : "days";
  const interval = Number.isInteger(repeatRaw.interval) && repeatRaw.interval >= 1 && repeatRaw.interval <= 20 ? repeatRaw.interval : 1;
  const completedAt = raw.completedAt === null || raw.completedAt === "" ? null : raw.completedAt;
  if (completedAt !== null && !validDateString(completedAt)) return null;
  if (raw.status === "completed" && completedAt === null) return null;
  if (type === "custom" && (!Number.isInteger(repeatRaw.interval) || repeatRaw.interval < 1 ||
      repeatRaw.interval > 20 || !["days", "weeks", "months"].includes(repeatRaw.unit))) return null;
  if (raw.updatedAt !== undefined && !validDateString(raw.updatedAt)) return null;
  return {
    id: raw.id,
    title: raw.title.trim(),
    description: typeof raw.description === "string" ? raw.description.trim().slice(0, 2000) : "",
    priority,
    status: raw.status,
    categoryId: typeof raw.categoryId === "string" ? raw.categoryId.slice(0, 100) : null,
    dueDate,
    createdAt: raw.createdAt,
    updatedAt: typeof raw.updatedAt === "string" && validDateString(raw.updatedAt) ? raw.updatedAt : raw.createdAt,
    completedAt,
    repeat: { type, interval, unit },
    sortOrder: Number.isFinite(raw.sortOrder) ? raw.sortOrder : 0,
    recurrenceParentId: typeof raw.recurrenceParentId === "string" ? raw.recurrenceParentId.slice(0, 100) : null,
    nextOccurrenceId: typeof raw.nextOccurrenceId === "string" ? raw.nextOccurrenceId.slice(0, 100) : null
  };
}

function normalizeCategory(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  if (!validId(raw.id) || typeof raw.name !== "string") return null;
  const name = raw.name.trim();
  if (!name || name.length > 60 || !validColor(raw.color)) return null;
  const createdAt = typeof raw.createdAt === "string" && validDateString(raw.createdAt) ? raw.createdAt : new Date().toISOString();
  return { id: raw.id, name, color: raw.color, createdAt };
}

function normalizeSettings(raw) {
  const value = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  const allowedViews = ["all", "active", "completed", "today", "upcoming", "overdue"];
  const sortKeys = ["createdAt", "updatedAt", "dueDate", "priority", "title", "completedAt", "manualOrder"];
  const dateFormats = ["MM/DD/YYYY", "DD/MM/YYYY", "YYYY-MM-DD", "YYYY.MM.DD"];
  const priority = Number(value.defaultPriority);
  const result = {
    language: value.language === "ko" ? "ko" : "en",
    locale: value.language === "ko" ? "ko-KR" : "en-US",
    dateFormat: dateFormats.includes(value.dateFormat) ? value.dateFormat : DEFAULT_SETTINGS.dateFormat,
    timeFormat: value.timeFormat === "24h" ? "24h" : "12h",
    weekStart: value.weekStart === "monday" ? "monday" : "sunday",
    defaultPriority: Number.isInteger(priority) && priority >= 0 && priority <= 100 ? priority : 50,
    sortKey: sortKeys.includes(value.sortKey) ? value.sortKey : DEFAULT_SETTINGS.sortKey,
    sortDirection: value.sortDirection === "ASC" ? "ASC" : "DESC",
    theme: value.theme === "dark" ? "dark" : "light",
    currentView: allowedViews.includes(value.currentView) ? value.currentView : "all",
    categoryFilter: typeof value.categoryFilter === "string" ? value.categoryFilter.slice(0, 100) : "",
    priorityFilter: ["all", "low", "middle", "high"].includes(value.priorityFilter) ? value.priorityFilter : "all",
    statusFilter: ["all", "active", "completed"].includes(value.statusFilter) ? value.statusFilter : "all"
  };
  return result;
}

function readStorage(key, fallback, validator) {
  const text = localStorage.getItem(key);
  if (text === null) return fallback;
  try {
    const parsed = JSON.parse(text);
    if (validator) return validator(parsed);
    return parsed;
  } catch (error) {
    console.warn("Ignoring invalid saved data for", key, error);
    state.recoveredInvalidData = true;
    return fallback;
  }
}

const state = {
  tasks: [],
  categories: [],
  settings: { ...DEFAULT_SETTINGS },
  recoveredInvalidData: false,
  storageUnavailable: false,
  futureSchema: false,
  toastTimer: null
};

function loadAppData() {
  try {
    const storedVersion = localStorage.getItem(STORAGE_KEYS.version);
    if (storedVersion !== null && Number.isFinite(Number(storedVersion)) && Number(storedVersion) > Number(SCHEMA_VERSION)) {
      state.futureSchema = true;
      state.storageUnavailable = true;
      console.error("Saved data uses a newer schema version; refusing to overwrite it.");
      return;
    }
    const rawTasks = readStorage(STORAGE_KEYS.tasks, [], value => {
      if (Array.isArray(value)) return value;
      state.recoveredInvalidData = true;
      return [];
    });
    const rawCategories = readStorage(STORAGE_KEYS.categories, [], value => {
      if (Array.isArray(value)) return value;
      state.recoveredInvalidData = true;
      return [];
    });
    const rawSettings = readStorage(STORAGE_KEYS.settings, {}, value => value);
    state.tasks = rawTasks.map(normalizeTask).filter(Boolean);
    state.categories = rawCategories.map(normalizeCategory).filter(Boolean);
    if (state.tasks.length !== rawTasks.length || state.categories.length !== rawCategories.length) state.recoveredInvalidData = true;
    const taskIds = new Set();
    state.tasks = state.tasks.filter(task => {
      if (taskIds.has(task.id)) {
        state.recoveredInvalidData = true;
        return false;
      }
      taskIds.add(task.id);
      return true;
    });
    const categoryNames = new Set();
    const categoryIds = new Set();
    state.categories = state.categories.filter(category => {
      const key = category.name.trim().toLocaleLowerCase();
      if (categoryNames.has(key) || categoryIds.has(category.id)) {
        state.recoveredInvalidData = true;
        return false;
      }
      categoryNames.add(key);
      categoryIds.add(category.id);
      return true;
    });
    state.settings = normalizeSettings(rawSettings);
    const ids = new Set(state.categories.map(category => category.id));
    state.tasks = state.tasks.map(task => ({
      ...task,
      categoryId: task.categoryId && ids.has(task.categoryId) ? task.categoryId : null
    }));
    if (state.settings.categoryFilter && state.settings.categoryFilter !== "__none__" &&
        !ids.has(state.settings.categoryFilter)) state.settings.categoryFilter = "";
    localStorage.setItem(STORAGE_KEYS.version, SCHEMA_VERSION);
  } catch (error) {
    console.error("LocalStorage is unavailable; the app will continue without persistence.", error);
    state.storageUnavailable = true;
  }
}

function saveData() {
  if (state.futureSchema) {
    updateSaveStatus(false);
    return false;
  }
  try {
    localStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(state.tasks));
    localStorage.setItem(STORAGE_KEYS.categories, JSON.stringify(state.categories));
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(state.settings));
    localStorage.setItem(STORAGE_KEYS.version, SCHEMA_VERSION);
    state.storageUnavailable = false;
    updateSaveStatus(true);
    return true;
  } catch (error) {
    state.storageUnavailable = true;
    console.error("Could not save app data to LocalStorage.", error);
    updateSaveStatus(false);
    return false;
  }
}

function t(key, values) {
  const dictionary = TEXT[state.settings.language] || TEXT.en;
  let message = dictionary[key] || TEXT.en[key] || key;
  if (values) {
    Object.keys(values).forEach(name => {
      message = message.replaceAll("{" + name + "}", String(values[name]));
    });
  }
  return message;
}

function updateSaveStatus(saved) {
  const element = document.getElementById("saveStatus");
  if (!element) return;
  element.textContent = saved ? t("saved") : t("saveUnavailable");
  element.classList.toggle("text-red-600", !saved);
  element.classList.toggle("text-slate-500", saved);
}

function showToast(message, error) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.toggle("is-error", Boolean(error));
  toast.classList.add("is-visible");
  if (state.toastTimer) window.clearTimeout(state.toastTimer);
  state.toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2800);
}

function showSaveResult(successKey) {
  if (state.storageUnavailable) showToast(t("storageError"), true);
  else if (successKey) showToast(t(successKey));
}

function localDateKey(date) {
  return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
}

function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return "";
  const year = String(date.getFullYear());
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const format = state.settings.dateFormat;
  if (format === "DD/MM/YYYY") return day + "/" + month + "/" + year;
  if (format === "YYYY-MM-DD") return year + "-" + month + "-" + day;
  if (format === "YYYY.MM.DD") return year + "." + month + "." + day;
  return month + "/" + day + "/" + year;
}

function formatDateParts(parts) {
  const year = String(parts.year);
  const month = String(parts.month).padStart(2, "0");
  const day = String(parts.day).padStart(2, "0");
  if (state.settings.dateFormat === "DD/MM/YYYY") return day + "/" + month + "/" + year;
  if (state.settings.dateFormat === "YYYY-MM-DD") return year + "-" + month + "-" + day;
  if (state.settings.dateFormat === "YYYY.MM.DD") return year + "." + month + "." + day;
  return month + "/" + day + "/" + year;
}

function formatTime(value) {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return "";
  return new Intl.DateTimeFormat(state.settings.locale, {
    hour: "numeric",
    minute: "2-digit",
    hour12: state.settings.timeFormat === "12h"
  }).format(date);
}

function formatDateHeading() {
  const now = new Date();
  const weekday = new Intl.DateTimeFormat(state.settings.locale, { weekday: "long" }).format(now);
  return weekday + ", " + formatDate(now);
}

function parseDateParts(input) {
  const raw = input.trim();
  if (!raw) return null;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const lower = raw.toLocaleLowerCase();
  if (lower === "today" || lower === "오늘") return { year: today.getFullYear(), month: today.getMonth() + 1, day: today.getDate() };
  if (lower === "tomorrow" || lower === "내일") {
    today.setDate(today.getDate() + 1);
    return { year: today.getFullYear(), month: today.getMonth() + 1, day: today.getDate() };
  }
  const weekdays = state.settings.language === "ko"
    ? ["일요일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"]
    : ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
  const weekdayIndex = weekdays.findIndex(day => lower === "next " + day || lower === "다음 " + day || lower === day);
  if (weekdayIndex >= 0) {
    const offset = (weekdayIndex - today.getDay() + 7) % 7 || 7;
    today.setDate(today.getDate() + offset);
    return { year: today.getFullYear(), month: today.getMonth() + 1, day: today.getDate() };
  }

  const monthNames = [
    ["january", "jan"], ["february", "feb"], ["march", "mar"], ["april", "apr"],
    ["may"], ["june", "jun"], ["july", "jul"], ["august", "aug"],
    ["september", "sep"], ["october", "oct"], ["november", "nov"], ["december", "dec"]
  ];
  const monthPattern = /^(January|Jan|February|Feb|March|Mar|April|Apr|May|June|Jun|July|Jul|August|Aug|September|Sep|October|Oct|November|Nov|December|Dec)\s+(\d{1,2})(?:,?\s+(\d{4}))?$/i;
  const named = raw.match(monthPattern);
  if (named) {
    const month = monthNames.findIndex(names => names.some(name => name.toLowerCase() === named[1].toLowerCase())) + 1;
    const day = Number(named[2]);
    let year = named[3] ? Number(named[3]) : today.getFullYear();
    let candidate = new Date(year, month - 1, day);
    if (!named[3] && candidate < today) {
      year += 1;
      candidate = new Date(year, month - 1, day);
    }
    if (candidate.getFullYear() !== year || candidate.getMonth() !== month - 1 || candidate.getDate() !== day) return undefined;
    return { year, month, day };
  }

  const separator = raw.includes("/") ? "/" : raw.includes(".") ? "." : "-";
  const pieces = raw.split(separator);
  if (pieces.length !== 3 || pieces.some(piece => !/^\d{1,4}$/.test(piece))) return undefined;
  let year;
  let month;
  let day;
  if (state.settings.dateFormat === "YYYY-MM-DD" || state.settings.dateFormat === "YYYY.MM.DD") {
    [year, month, day] = pieces.map(Number);
  } else if (state.settings.dateFormat === "DD/MM/YYYY") {
    [day, month, year] = pieces.map(Number);
  } else {
    [month, day, year] = pieces.map(Number);
  }
  if (year < 1000 || year > 9999) return undefined;
  const candidate = new Date(year, month - 1, day);
  if (candidate.getFullYear() !== year || candidate.getMonth() !== month - 1 || candidate.getDate() !== day) return undefined;
  return { year, month, day };
}

function parseDueDate(dateText, timeText) {
  if (!dateText.trim()) return { value: null, error: false };
  const parts = parseDateParts(dateText);
  if (!parts) return { value: null, error: true };
  const time = timeText || "09:00";
  if (!/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time)) return { value: null, error: true };
  const [hours, minutes] = time.split(":").map(Number);
  const date = new Date(parts.year, parts.month - 1, parts.day, hours, minutes, 0, 0);
  if (date.getFullYear() !== parts.year || date.getMonth() !== parts.month - 1 || date.getDate() !== parts.day) return { value: null, error: true };
  return { value: date.toISOString(), error: false };
}

function addMonthsClamped(date, amount) {
  const day = date.getDate();
  const result = new Date(date.getTime());
  result.setDate(1);
  result.setMonth(result.getMonth() + amount);
  const lastDay = new Date(result.getFullYear(), result.getMonth() + 1, 0).getDate();
  result.setDate(Math.min(day, lastDay));
  return result;
}

function nextOccurrenceDate(task, completedAt) {
  const base = task.dueDate ? new Date(task.dueDate) : new Date(completedAt);
  const result = new Date(base.getTime());
  const repeat = task.repeat;
  if (repeat.type === "daily") result.setDate(result.getDate() + 1);
  else if (repeat.type === "weekly") result.setDate(result.getDate() + 7);
  else if (repeat.type === "monthly") return addMonthsClamped(result, 1);
  else if (repeat.type === "custom") {
    if (repeat.unit === "days") result.setDate(result.getDate() + repeat.interval);
    else if (repeat.unit === "weeks") result.setDate(result.getDate() + repeat.interval * 7);
    else return addMonthsClamped(result, repeat.interval);
  }
  return result;
}

function completeTask(task) {
  if (task.status === "completed") {
    task.status = "active";
    task.completedAt = null;
    task.updatedAt = new Date().toISOString();
    saveData();
    render();
    showSaveResult(null);
    return;
  }
  const completedAt = new Date().toISOString();
  task.status = "completed";
  task.completedAt = completedAt;
  task.updatedAt = completedAt;
  if (task.repeat.type !== "none" && !task.nextOccurrenceId) {
    const next = {
      ...task,
      id: makeId(),
      status: "active",
      dueDate: nextOccurrenceDate(task, completedAt).toISOString(),
      createdAt: completedAt,
      updatedAt: completedAt,
      completedAt: null,
      sortOrder: nextSortOrder(),
      recurrenceParentId: task.recurrenceParentId || task.id,
      nextOccurrenceId: null
    };
    task.nextOccurrenceId = next.id;
    state.tasks.push(next);
  }
  saveData();
  render();
  showSaveResult(task.repeat.type === "none" ? "taskCompleted" : "repeatCreated");
}

function updateTranslations() {
  document.documentElement.lang = state.settings.language;
  document.title = t("appTitle");
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    element.textContent = t(key);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  document.getElementById("taskDueDate").placeholder = state.settings.language === "ko"
    ? state.settings.dateFormat + " 또는 내일"
    : state.settings.dateFormat + " or Tomorrow";
  document.querySelectorAll("[data-i18n-aria]").forEach(element => {
    element.setAttribute("aria-label", t(element.dataset.i18nAria));
  });
  document.querySelectorAll(".dialog-close").forEach(element => element.setAttribute("aria-label", t("closeDialog")));
  document.getElementById("taskPriorityRange").setAttribute("aria-label", t("prioritySlider"));
  document.querySelectorAll("[data-i18n-option]").forEach(element => {
    element.textContent = t(element.dataset.i18nOption);
  });
  document.getElementById("languageToggle").textContent = state.settings.language === "en" ? "KO" : "EN";
  document.getElementById("languageToggle").setAttribute("aria-label", state.settings.language === "en" ? "한국어로 변경" : "Switch to English");
  document.getElementById("dateHeading").textContent = formatDateHeading();
  updateSaveStatus(!state.storageUnavailable);
}

function syncSearchInputs(value) {
  document.getElementById("searchInput").value = value;
  document.getElementById("mobileSearchInput").value = value;
}

function getVisibleTasks() {
  const now = new Date();
  const todayKey = localDateKey(now);
  let tasks = state.tasks.filter(task => {
    if (state.settings.currentView === "active" && task.status !== "active") return false;
    if (state.settings.currentView === "completed" && task.status !== "completed") return false;
    if (state.settings.currentView === "today" && (!task.dueDate || localDateKey(new Date(task.dueDate)) !== todayKey)) return false;
    if (state.settings.currentView === "upcoming" && task.dueDate && localDateKey(new Date(task.dueDate)) <= todayKey) return false;
    if (state.settings.currentView === "overdue" && (task.status !== "active" || !task.dueDate || localDateKey(new Date(task.dueDate)) >= todayKey)) return false;
    if (state.settings.categoryFilter === "__none__" && task.categoryId !== null) return false;
    if (state.settings.categoryFilter && state.settings.categoryFilter !== "__none__" &&
        task.categoryId !== state.settings.categoryFilter) return false;
    if (state.settings.statusFilter !== "all" && task.status !== state.settings.statusFilter) return false;
    if (state.settings.priorityFilter === "low" && task.priority > 30) return false;
    if (state.settings.priorityFilter === "middle" && (task.priority < 31 || task.priority > 69)) return false;
    if (state.settings.priorityFilter === "high" && task.priority < 70) return false;
    if (state.search && !task.title.toLocaleLowerCase().includes(state.search.toLocaleLowerCase())) return false;
    return true;
  });
  const direction = state.settings.sortDirection === "ASC" ? 1 : -1;
  const key = state.settings.sortKey;
  tasks.sort((a, b) => {
    if (key === "manualOrder" && a.status !== b.status) return a.status === "active" ? -1 : 1;
    if (key !== "manualOrder" && state.settings.currentView === "completed" && a.status === "completed" && b.status === "completed") {
      const byCompletedAt = (b.completedAt || "").localeCompare(a.completedAt || "");
      if (byCompletedAt) return byCompletedAt;
      return a.title.localeCompare(b.title, undefined, { sensitivity: "base" });
    }
    if ((key === "dueDate" || key === "completedAt") && Boolean(a[key]) !== Boolean(b[key])) return a[key] ? -1 : 1;
    let result = 0;
    if (key === "title") result = a.title.localeCompare(b.title, undefined, { sensitivity: "base" });
    else if (key === "priority" || key === "sortOrder" || key === "manualOrder") {
      const property = key === "manualOrder" ? "sortOrder" : key;
      result = Number(a[property] || 0) - Number(b[property] || 0);
    }
    else result = String(a[key] || "").localeCompare(String(b[key] || ""));
    if (result === 0 && key !== "createdAt") result = a.createdAt.localeCompare(b.createdAt);
    return result * direction;
  });
  return tasks;
}

function setViewTitle() {
  const category = state.categories.find(item => item.id === state.settings.categoryFilter);
  const titleKey = state.settings.currentView === "all" ? "allTasks" : state.settings.currentView;
  const title = category ? category.name : state.settings.categoryFilter === "__none__" ? t("uncategorized") : t(titleKey);
  document.getElementById("viewTitle").textContent = title;
}

function makeButton(label, action, className, title) {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.action = action;
  button.className = className;
  button.setAttribute("aria-label", title || label);
  button.title = title || label;
  button.textContent = label;
  return button;
}

function createTaskCard(task) {
  const card = document.createElement("article");
  card.className = "task-card p-4 sm:p-5" + (task.status === "completed" ? " is-completed" : "");
  card.dataset.taskId = task.id;
  card.draggable = state.settings.sortKey === "manualOrder";

  const row = document.createElement("div");
  row.className = "flex items-start gap-3";
  const toggle = makeButton(task.status === "completed" ? "✓" : "", "toggle", "mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border " + (task.status === "completed" ? "border-brand bg-brand text-white" : "border-slate-300 text-transparent hover:border-brand"), task.status === "completed" ? t("reopen") : t("complete"));
  row.appendChild(toggle);

  const content = document.createElement("div");
  content.className = "min-w-0 flex-1";
  const title = document.createElement("h2");
  title.className = "task-title font-semibold leading-6";
  title.textContent = task.title;
  content.appendChild(title);
  if (task.description) {
    const description = document.createElement("p");
    description.className = "mt-1 whitespace-pre-wrap break-words text-sm text-slate-500";
    description.textContent = task.description;
    content.appendChild(description);
  }
  const meta = document.createElement("div");
  meta.className = "mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-slate-500";
  const priorityWrap = document.createElement("span");
  priorityWrap.className = "inline-flex items-center gap-1.5";
  const dot = document.createElement("span");
  dot.className = "priority-dot " + (task.priority <= 30 ? "priority-low" : task.priority <= 69 ? "priority-middle" : "priority-high");
  dot.setAttribute("aria-hidden", "true");
  priorityWrap.append(dot, document.createTextNode(t("priorityLabel", { value: task.priority })));
  meta.appendChild(priorityWrap);
  if (task.dueDate) {
    const due = document.createElement("span");
    due.textContent = t("dueLabel", { date: formatDate(task.dueDate) + " " + formatTime(task.dueDate) });
    meta.appendChild(due);
  }
  const category = state.categories.find(item => item.id === task.categoryId);
  if (category) {
    const tag = document.createElement("span");
    tag.className = "rounded-full px-2 py-1 font-medium";
    tag.textContent = category.name;
    if (validColor(category.color)) {
      tag.style.backgroundColor = category.color;
      tag.style.color = "#fff";
    }
    meta.appendChild(tag);
  }
  const repeatLabel = task.repeat.type === "custom"
    ? t("custom" + task.repeat.unit.charAt(0).toUpperCase() + task.repeat.unit.slice(1), { n: task.repeat.interval })
    : task.repeat.type === "none" ? "" : t(task.repeat.type);
  if (repeatLabel) {
    const repeat = document.createElement("span");
    repeat.textContent = "↻ " + repeatLabel;
    meta.appendChild(repeat);
  }
  content.appendChild(meta);
  row.appendChild(content);

  const actions = document.createElement("div");
  actions.className = "flex shrink-0 items-center gap-1";
  if (state.settings.sortKey === "manualOrder") {
    const handle = makeButton("⠿", "drag", "drag-handle grid h-9 w-8 place-items-center rounded-lg text-slate-400 hover:bg-slate-100", t("dragInstructions"));
    handle.tabIndex = 0;
    handle.dataset.taskId = task.id;
    handle.addEventListener("keydown", handleReorderKey);
    actions.appendChild(handle);
  }
  actions.append(
    makeButton("⋯", "edit", "grid h-9 w-9 place-items-center rounded-lg text-slate-500 hover:bg-slate-100", t("edit")),
    makeButton("×", "delete", "grid h-9 w-9 place-items-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600", t("delete"))
  );
  row.appendChild(actions);
  card.appendChild(row);
  return card;
}

function updateCounts() {
  document.getElementById("allCount").textContent = String(state.tasks.length);
  document.getElementById("completedCount").textContent = String(state.tasks.filter(task => task.status === "completed").length);
}

function updateCategoryNav() {
  const nav = document.getElementById("categoryNav");
  nav.replaceChildren();
  const categoryFilter = document.getElementById("categoryFilterSelect");
  categoryFilter.replaceChildren();
  const allOption = document.createElement("option");
  allOption.value = "";
  allOption.textContent = t("allCategories");
  categoryFilter.appendChild(allOption);
  const noneOption = document.createElement("option");
  noneOption.value = "__none__";
  noneOption.textContent = t("uncategorized");
  categoryFilter.appendChild(noneOption);
  state.categories.forEach(category => {
    const option = document.createElement("option");
    option.value = category.id;
    option.textContent = category.name;
    categoryFilter.appendChild(option);
  });
  categoryFilter.value = state.settings.categoryFilter;
  const noCategories = document.getElementById("sidebarNoCategories");
  noCategories.classList.toggle("hidden", state.categories.length > 0);
  state.categories.forEach(category => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "nav-item" + (state.settings.categoryFilter === category.id ? " is-active" : "");
    button.dataset.categoryId = category.id;
    const dot = document.createElement("span");
    dot.className = "h-2.5 w-2.5 rounded-full";
    if (validColor(category.color)) dot.style.backgroundColor = category.color;
    const name = document.createElement("span");
    name.className = "truncate";
    name.textContent = category.name;
    button.append(dot, name);
    nav.appendChild(button);
  });
}

function updateEmptyState(tasks) {
  const empty = document.getElementById("emptyState");
  const list = document.getElementById("taskList");
  empty.classList.toggle("hidden", tasks.length > 0);
  list.classList.toggle("hidden", tasks.length === 0);
  if (tasks.length) return;
  let title = "noTasksFound";
  let description = "noTasksFoundDescription";
  if (state.search) {
    title = "noMatchingTasks";
    description = "noMatchingDescription";
  } else if (state.tasks.length === 0) {
    title = "noTasks";
    description = "noTasksYet";
  } else if ((state.settings.currentView === "active" || state.settings.statusFilter === "active") &&
      !state.tasks.some(task => task.status === "active")) {
    title = "allCaughtUp";
    description = "allCaughtUpDescription";
  }
  document.getElementById("emptyTitle").textContent = t(title);
  document.getElementById("emptyDescription").textContent = t(description);
  document.getElementById("emptyAddButton").classList.toggle("hidden", state.search.length > 0);
}

function render() {
  updateTranslations();
  setViewTitle();
  updateCategoryNav();
  updateCounts();
  const tasks = getVisibleTasks();
  const list = document.getElementById("taskList");
  list.replaceChildren();
  tasks.forEach(task => list.appendChild(createTaskCard(task)));
  updateEmptyState(tasks);
  const total = tasks.length;
  const completed = tasks.filter(task => task.status === "completed").length;
  const percentage = total ? Math.round((completed / total) * 100) : 0;
  document.getElementById("progressLabel").textContent = percentage + "%";
  document.getElementById("progressBar").style.width = percentage + "%";
  document.getElementById("progressDescription").textContent = t("completedCount", { done: completed, total });
  document.getElementById("sortKey").value = state.settings.sortKey;
  document.getElementById("sortDirection").textContent = state.settings.sortDirection === "ASC" ? "↑" : "↓";
  document.getElementById("sortDirection").setAttribute("aria-label", t(state.settings.sortDirection === "ASC" ? "ascending" : "descending"));
  document.getElementById("priorityFilter").value = state.settings.priorityFilter;
  document.getElementById("statusFilter").value = state.settings.statusFilter;
  document.getElementById("viewFilter").value = state.settings.currentView;
  document.getElementById("manualHint").classList.toggle("hidden", state.settings.sortKey !== "manualOrder");
  document.querySelectorAll("[data-view]").forEach(button => {
    const active = button.dataset.view === state.settings.currentView;
    button.classList.toggle("is-active", active);
  });
}

function persistAndRender() {
  saveData();
  render();
  showSaveResult(null);
}

function setView(view) {
  state.settings.currentView = view;
  state.settings.categoryFilter = "";
  persistAndRender();
}

function fillCategorySelect(selected) {
  const select = document.getElementById("taskCategory");
  select.replaceChildren();
  const none = document.createElement("option");
  none.value = "";
  none.textContent = t("none");
  select.appendChild(none);
  state.categories.forEach(category => {
    const option = document.createElement("option");
    option.value = category.id;
    option.textContent = category.name;
    select.appendChild(option);
  });
  select.value = selected || "";
}

function taskFormValues() {
  return {
    title: document.getElementById("taskTitle").value.trim(),
    description: document.getElementById("taskDescription").value.trim(),
    priority: document.getElementById("taskPriority").value,
    categoryId: document.getElementById("taskCategory").value || null,
    dateText: document.getElementById("taskDueDate").value,
    timeText: document.getElementById("taskDueTime").value,
    repeatType: document.getElementById("taskRepeat").value,
    repeatInterval: document.getElementById("repeatInterval").value,
    repeatUnit: document.getElementById("repeatUnit").value
  };
}

function createTaskRecord({ title, description = "", priority = state.settings.defaultPriority, categoryId = null, dueDate = null, repeat = null }) {
  const now = new Date().toISOString();
  return {
    id: makeId(),
    title,
    description,
    priority,
    status: "active",
    categoryId,
    dueDate,
    createdAt: now,
    updatedAt: now,
    completedAt: null,
    repeat: repeat || { type: "none", interval: 1, unit: "days" },
    sortOrder: nextSortOrder(),
    recurrenceParentId: null,
    nextOccurrenceId: null
  };
}

function quickAddTask(event) {
  event.preventDefault();
  const input = document.getElementById("quickAddTitle");
  const error = document.getElementById("quickAddError");
  const title = input.value.trim();
  if (!title) {
    error.textContent = t("requiredTitle");
    input.focus();
    return;
  }
  if (title.length > 200) {
    error.textContent = t("longTitle");
    input.focus();
    return;
  }
  state.tasks.push(createTaskRecord({ title }));
  input.value = "";
  error.textContent = "";
  saveData();
  render();
  showSaveResult("taskAdded");
}

function openTaskDialog(task) {
  const form = document.getElementById("taskForm");
  form.reset();
  document.getElementById("taskFormError").textContent = "";
  document.querySelectorAll(".field-error").forEach(element => { element.textContent = ""; });
  document.getElementById("taskId").value = task ? task.id : "";
  document.getElementById("taskDialogTitle").textContent = task ? t("editTask") : t("newTask");
  document.getElementById("taskTitle").value = task ? task.title : "";
  document.getElementById("taskDescription").value = task ? task.description : "";
  document.getElementById("descriptionFieldWrapper").classList.toggle("hidden", !task);
  document.getElementById("taskPriority").value = task ? String(task.priority) : String(state.settings.defaultPriority);
  document.getElementById("taskPriorityRange").value = task ? String(task.priority) : String(state.settings.defaultPriority);
  fillCategorySelect(task ? task.categoryId : "");
  document.getElementById("taskDueDate").value = task ? formatDate(task.dueDate) : "";
  document.getElementById("taskDatePicker").value = task && task.dueDate ? localDateKey(new Date(task.dueDate)) : "";
  document.getElementById("taskDueTime").value = task && task.dueDate
    ? String(new Date(task.dueDate).getHours()).padStart(2, "0") + ":" + String(new Date(task.dueDate).getMinutes()).padStart(2, "0")
    : "09:00";
  document.getElementById("taskRepeat").value = task ? task.repeat.type : "none";
  document.getElementById("repeatInterval").value = task ? String(task.repeat.interval) : "1";
  document.getElementById("repeatUnit").value = task ? task.repeat.unit : "days";
  const isRecurringOccurrence = task && task.repeat.type !== "none";
  document.getElementById("repeatScopeWrap").classList.toggle("hidden", !isRecurringOccurrence);
  document.getElementById("repeatIntervalWrap").classList.toggle("hidden", !task || task.repeat.type !== "custom");
  document.getElementById("repeatUnitWrap").classList.toggle("hidden", !task || task.repeat.type !== "custom");
  taskDialogBaseline = JSON.stringify(taskFormValues());
  document.getElementById("taskDialog").showModal();
  document.getElementById("taskTitle").focus();
}

let taskDialogBaseline = "";

function closeTaskDialog() {
  const dialog = document.getElementById("taskDialog");
  if (!dialog.open) return;
  if (JSON.stringify(taskFormValues()) !== taskDialogBaseline && !window.confirm(t("unsavedChanges"))) return;
  dialog.close();
}

function saveTaskFromForm(event) {
  event.preventDefault();
  const values = taskFormValues();
  const titleError = document.getElementById("titleError");
  const descriptionError = document.getElementById("descriptionError");
  const priorityError = document.getElementById("priorityError");
  const dateError = document.getElementById("dateError");
  const repeatError = document.getElementById("repeatError");
  titleError.textContent = values.title ? "" : t("requiredTitle");
  descriptionError.textContent = values.description.length <= 2000 ? "" : t("longDescription");
  const priority = Number(values.priority);
  priorityError.textContent = values.priority.trim() !== "" && Number.isInteger(priority) && priority >= 0 && priority <= 100 ? "" : t("invalidPriority");
  const due = parseDueDate(values.dateText, values.timeText);
  dateError.textContent = due.error ? t("invalidDate") : "";
  const interval = Number(values.repeatInterval);
  repeatError.textContent = values.repeatType === "custom" && (!Number.isInteger(interval) || interval < 1 || interval > 20) ? t("invalidRepeat") : "";
  if (!values.title || values.title.length > 200 || values.description.length > 2000 ||
      values.priority.trim() === "" || !Number.isInteger(priority) || priority < 0 || priority > 100 || due.error ||
      (values.repeatType === "custom" && (!Number.isInteger(interval) || interval < 1 || interval > 20))) {
    if (values.title.length > 200) titleError.textContent = t("longTitle");
    return;
  }

  const now = new Date().toISOString();
  const id = document.getElementById("taskId").value;
  const existing = state.tasks.find(item => item.id === id);
  const successKey = existing ? "taskSaved" : "taskAdded";
  const repeat = {
    type: values.repeatType,
    interval: values.repeatType === "custom" ? interval : 1,
    unit: values.repeatType === "custom" ? values.repeatUnit : "days"
  };
  if (existing) {
    const scope = document.querySelector('input[name="repeatScope"]:checked').value;
    const wasRecurring = existing.repeat.type !== "none";
    const updated = {
      ...existing, title: values.title, description: values.description, priority,
      categoryId: values.categoryId, dueDate: due.value, repeat, updatedAt: now
    };
    Object.assign(existing, updated);
    if (scope === "series" && wasRecurring) {
      const rootId = existing.recurrenceParentId || existing.id;
      state.tasks.forEach(item => {
        if (item.id !== existing.id && item.recurrenceParentId === rootId && item.status === "active") {
          item.title = values.title;
          item.description = values.description;
          item.priority = priority;
          item.categoryId = values.categoryId;
          item.repeat = { ...repeat };
          item.updatedAt = now;
        }
      });
    }
  } else {
    state.tasks.push(createTaskRecord({
      title: values.title, description: values.description, priority,
      categoryId: values.categoryId, dueDate: due.value, repeat
    }));
  }
  saveData();
  document.getElementById("taskDialog").close();
  render();
  showSaveResult(successKey);
}

function openCategoryDialog() {
  document.getElementById("categoryForm").reset();
  document.getElementById("categoryId").value = "";
  document.getElementById("categoryColor").value = "#6558d3";
  document.getElementById("categoryError").textContent = "";
  renderCategoryManageList();
  document.getElementById("categoryDialog").showModal();
  document.getElementById("categoryName").focus();
}

function renderCategoryManageList() {
  const list = document.getElementById("categoryManageList");
  list.replaceChildren();
  if (!state.categories.length) {
    const empty = document.createElement("p");
    empty.className = "py-2 text-sm text-slate-500";
    empty.textContent = t("noCategories");
    list.appendChild(empty);
    return;
  }
  state.categories.forEach(category => {
    const row = document.createElement("div");
    row.className = "flex items-center justify-between gap-2 rounded-lg border border-slate-200 px-3 py-2";
    const name = document.createElement("span");
    name.className = "truncate text-sm font-medium";
    name.textContent = category.name;
    const actions = document.createElement("span");
    actions.className = "flex gap-1";
    const edit = makeButton(t("edit"), "edit-category", "rounded px-2 py-1 text-xs text-brand hover:bg-violet-50");
    edit.dataset.categoryId = category.id;
    const remove = makeButton(t("delete"), "delete-category", "rounded px-2 py-1 text-xs text-red-600 hover:bg-red-50");
    remove.dataset.categoryId = category.id;
    actions.append(edit, remove);
    row.append(name, actions);
    list.appendChild(row);
  });
}

function saveCategory(event) {
  event.preventDefault();
  const id = document.getElementById("categoryId").value;
  const name = document.getElementById("categoryName").value.trim();
  const color = document.getElementById("categoryColor").value.trim();
  const error = document.getElementById("categoryError");
  if (!name || name.length > 60 || !validColor(color)) {
    error.textContent = t("invalidCategory");
    return;
  }
  const duplicate = state.categories.some(category => category.id !== id && category.name.trim().toLocaleLowerCase() === name.toLocaleLowerCase());
  if (duplicate) {
    error.textContent = t("duplicateCategory");
    return;
  }
  if (id) {
    const category = state.categories.find(item => item.id === id);
    if (category) Object.assign(category, { name, color });
  } else {
    state.categories.push({ id: makeId(), name, color, createdAt: new Date().toISOString() });
  }
  document.getElementById("categoryId").value = "";
  document.getElementById("categoryName").value = "";
  document.getElementById("categoryColor").value = "#6558d3";
  error.textContent = "";
  saveData();
  renderCategoryManageList();
  render();
  showSaveResult("categorySaved");
}

function editCategory(id) {
  const category = state.categories.find(item => item.id === id);
  if (!category) return;
  document.getElementById("categoryId").value = category.id;
  document.getElementById("categoryName").value = category.name;
  document.getElementById("categoryColor").value = category.color;
  document.getElementById("categoryName").focus();
}

function deleteCategory(id) {
  const category = state.categories.find(item => item.id === id);
  if (!category || !window.confirm(t("confirmDeleteCategory"))) return;
  state.categories = state.categories.filter(item => item.id !== id);
  state.tasks.forEach(task => { if (task.categoryId === id) task.categoryId = null; });
  if (state.settings.categoryFilter === id) state.settings.categoryFilter = "";
  saveData();
  renderCategoryManageList();
  render();
  showSaveResult("categoryDeleted");
}

function openSettings() {
  document.getElementById("settingLanguage").value = state.settings.language;
  document.getElementById("settingDateFormat").value = state.settings.dateFormat;
  document.getElementById("settingTimeFormat").value = state.settings.timeFormat;
  document.getElementById("settingWeekStart").value = state.settings.weekStart;
  document.getElementById("settingDefaultPriority").value = String(state.settings.defaultPriority);
  document.getElementById("settingTheme").value = state.settings.theme;
  document.getElementById("settingsDialog").showModal();
}

function saveSettings() {
  const priority = Number(document.getElementById("settingDefaultPriority").value);
  if (document.getElementById("settingDefaultPriority").value.trim() === "" || !Number.isInteger(priority) || priority < 0 || priority > 100) {
    showToast(t("invalidDefaultPriority"), true);
    return;
  }
  state.settings.language = document.getElementById("settingLanguage").value === "ko" ? "ko" : "en";
  state.settings.locale = state.settings.language === "ko" ? "ko-KR" : "en-US";
  state.settings.dateFormat = document.getElementById("settingDateFormat").value;
  state.settings.timeFormat = document.getElementById("settingTimeFormat").value;
  state.settings.weekStart = document.getElementById("settingWeekStart").value;
  state.settings.defaultPriority = priority;
  state.settings.theme = document.getElementById("settingTheme").value === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = state.settings.theme;
  saveData();
  render();
  document.getElementById("settingsDialog").close();
  showSaveResult("settingsSaved");
}

function reorderTasks(sourceId, targetId) {
  if (state.settings.sortKey !== "manualOrder" || !sourceId || !targetId || sourceId === targetId) return;
  const source = state.tasks.find(task => task.id === sourceId);
  const target = state.tasks.find(task => task.id === targetId);
  if (!source || !target || source.status !== target.status) return;
  const direction = state.settings.sortDirection === "ASC" ? 1 : -1;
  const group = state.tasks.filter(task => task.status === source.status).sort((a, b) =>
    (a.sortOrder - b.sortOrder) * direction || a.createdAt.localeCompare(b.createdAt) * direction);
  const from = group.findIndex(task => task.id === sourceId);
  const to = group.findIndex(task => task.id === targetId);
  if (from < 0 || to < 0) return;
  const reordered = group.slice();
  const [moved] = reordered.splice(from, 1);
  reordered.splice(to, 0, moved);
  reordered.forEach((task, index) => { task.sortOrder = direction === 1 ? index : reordered.length - index; });
  saveData();
  render();
  showSaveResult(null);
}

function handleReorderKey(event) {
  if (state.settings.sortKey !== "manualOrder" || !["ArrowUp", "ArrowDown"].includes(event.key)) return;
  event.preventDefault();
  const currentId = event.currentTarget.dataset.taskId;
  const visible = getVisibleTasks();
  const index = visible.findIndex(task => task.id === currentId);
  const nextIndex = index + (event.key === "ArrowUp" ? -1 : 1);
  if (index < 0 || nextIndex < 0 || nextIndex >= visible.length) return;
  reorderTasks(currentId, visible[nextIndex].id);
  const handle = document.querySelector('.drag-handle[data-task-id="' + CSS.escape(currentId) + '"]');
  if (handle) handle.focus();
}

function handleTaskAction(event) {
  const actionButton = event.target.closest("[data-action]");
  if (!actionButton) return;
  const card = actionButton.closest("[data-task-id]");
  const id = actionButton.dataset.taskId || (card && card.dataset.taskId);
  if (actionButton.dataset.action === "drag") return;
  const task = state.tasks.find(item => item.id === id);
  if (!task) return;
  if (actionButton.dataset.action === "toggle") completeTask(task);
  else if (actionButton.dataset.action === "edit") openTaskDialog(task);
  else if (actionButton.dataset.action === "delete" && window.confirm(t("confirmDeleteTask"))) {
    state.tasks = state.tasks.filter(item => item.id !== id);
    saveData();
    render();
    showSaveResult("taskDeleted");
  }
}

function updateRepeatControls() {
  const custom = document.getElementById("taskRepeat").value === "custom";
  document.getElementById("repeatIntervalWrap").classList.toggle("hidden", !custom);
  document.getElementById("repeatUnitWrap").classList.toggle("hidden", !custom);
}

function initialize() {
  loadAppData();
  state.search = "";
  document.documentElement.dataset.theme = state.settings.theme;
  updateTranslations();
  if (state.recoveredInvalidData) showToast(t("storageRecovered"), true);
  if (state.storageUnavailable) showToast(t("storageError"), true);
  render();

  document.getElementById("taskForm").addEventListener("submit", saveTaskFromForm);
  document.getElementById("quickAddForm").addEventListener("submit", quickAddTask);
  document.getElementById("quickAddTitle").addEventListener("input", () => {
    document.getElementById("quickAddError").textContent = "";
  });
  document.getElementById("categoryForm").addEventListener("submit", saveCategory);
  document.getElementById("addTaskButton").addEventListener("click", () => openTaskDialog(null));
  document.getElementById("emptyAddButton").addEventListener("click", () => openTaskDialog(null));
  document.getElementById("mobileAddButton").addEventListener("click", () => openTaskDialog(null));
  document.getElementById("addCategoryButton").addEventListener("click", openCategoryDialog);
  document.getElementById("manageCategoriesButton").addEventListener("click", openCategoryDialog);
  document.getElementById("settingsButton").addEventListener("click", openSettings);
  document.getElementById("saveSettingsButton").addEventListener("click", saveSettings);
  document.getElementById("languageToggle").addEventListener("click", () => {
    state.settings.language = state.settings.language === "en" ? "ko" : "en";
    state.settings.locale = state.settings.language === "ko" ? "ko-KR" : "en-US";
    saveData();
    render();
    showSaveResult(null);
  });
  document.getElementById("sortKey").addEventListener("change", event => {
    state.settings.sortKey = event.target.value;
    persistAndRender();
  });
  document.getElementById("sortDirection").addEventListener("click", () => {
    state.settings.sortDirection = state.settings.sortDirection === "ASC" ? "DESC" : "ASC";
    persistAndRender();
  });
  document.getElementById("priorityFilter").addEventListener("change", event => {
    state.settings.priorityFilter = event.target.value;
    persistAndRender();
  });
  document.getElementById("statusFilter").addEventListener("change", event => {
    state.settings.statusFilter = event.target.value;
    persistAndRender();
  });
  document.getElementById("viewFilter").addEventListener("change", event => setView(event.target.value));
  document.getElementById("categoryFilterSelect").addEventListener("change", event => {
    state.settings.categoryFilter = event.target.value;
    persistAndRender();
  });
  document.getElementById("taskDatePicker").addEventListener("change", event => {
    if (!event.target.value) {
      document.getElementById("taskDueDate").value = "";
      return;
    }
    const [year, month, day] = event.target.value.split("-").map(Number);
    document.getElementById("taskDueDate").value = formatDateParts({ year, month, day });
    document.getElementById("dateError").textContent = "";
  });
  document.getElementById("taskDueDate").addEventListener("input", event => {
    const parts = parseDateParts(event.target.value);
    document.getElementById("taskDatePicker").value = parts
      ? String(parts.year).padStart(4, "0") + "-" + String(parts.month).padStart(2, "0") + "-" + String(parts.day).padStart(2, "0")
      : "";
  });
  document.getElementById("taskPriority").addEventListener("input", event => {
    document.getElementById("taskPriorityRange").value = event.target.value;
  });
  document.getElementById("taskPriorityRange").addEventListener("input", event => {
    document.getElementById("taskPriority").value = event.target.value;
  });
  document.getElementById("taskRepeat").addEventListener("change", updateRepeatControls);
  document.getElementById("taskList").addEventListener("click", handleTaskAction);
  document.getElementById("categoryManageList").addEventListener("click", event => {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    if (button.dataset.action === "edit-category") editCategory(button.dataset.categoryId);
    if (button.dataset.action === "delete-category") deleteCategory(button.dataset.categoryId);
  });
  document.getElementById("categoryNav").addEventListener("click", event => {
    const button = event.target.closest("[data-category-id]");
    if (!button) return;
    state.settings.categoryFilter = button.dataset.categoryId;
    state.settings.currentView = "all";
    persistAndRender();
  });
  document.querySelectorAll("[data-view]").forEach(button => button.addEventListener("click", () => setView(button.dataset.view)));
  document.getElementById("searchInput").addEventListener("input", event => {
    state.search = event.target.value.slice(0, 200);
    syncSearchInputs(state.search);
    render();
  });
  document.getElementById("mobileSearchInput").addEventListener("input", event => {
    state.search = event.target.value.slice(0, 200);
    syncSearchInputs(state.search);
    render();
  });
  document.querySelectorAll("[data-close-dialog]").forEach(button => button.addEventListener("click", () => {
    if (button.dataset.closeDialog === "taskDialog") closeTaskDialog();
    else document.getElementById(button.dataset.closeDialog).close();
  }));
  document.getElementById("taskDialog").addEventListener("cancel", event => {
    event.preventDefault();
    closeTaskDialog();
  });
  document.getElementById("taskDialog").addEventListener("click", event => {
    if (event.target === event.currentTarget) closeTaskDialog();
  });
  const taskList = document.getElementById("taskList");
  taskList.addEventListener("dragstart", event => {
    if (state.settings.sortKey !== "manualOrder") {
      event.preventDefault();
      return;
    }
    const card = event.target.closest("article[data-task-id]");
    if (!card) return;
    event.dataTransfer.setData("text/plain", card.dataset.taskId);
    event.dataTransfer.effectAllowed = "move";
    card.classList.add("is-dragging");
  });
  taskList.addEventListener("dragend", event => {
    const card = event.target.closest("article[data-task-id]");
    if (card) card.classList.remove("is-dragging");
  });
  taskList.addEventListener("dragover", event => {
    if (state.settings.sortKey === "manualOrder") event.preventDefault();
  });
  taskList.addEventListener("drop", event => {
    if (state.settings.sortKey !== "manualOrder") return;
    event.preventDefault();
    const target = event.target.closest("[data-task-id]");
    if (target) reorderTasks(event.dataTransfer.getData("text/plain"), target.dataset.taskId);
  });
  let touchDragId = "";
  taskList.addEventListener("pointerdown", event => {
    const handle = event.target.closest('[data-action="drag"]');
    if (handle && event.pointerType !== "mouse" && state.settings.sortKey === "manualOrder") touchDragId = handle.dataset.taskId;
  });
  taskList.addEventListener("pointerup", event => {
    if (!touchDragId) return;
    const source = touchDragId;
    touchDragId = "";
    const target = document.elementFromPoint(event.clientX, event.clientY);
    const card = target && target.closest("[data-task-id]");
    if (card) reorderTasks(source, card.dataset.taskId);
  });
  updateSaveStatus(!state.storageUnavailable);
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initialize);
else initialize();
