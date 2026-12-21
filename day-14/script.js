/* ==========================================================================
   ABC School — Student Result Management System (Full Functional Script)
   ========================================================================== */
(() => {
  const root = document.documentElement;

  /* ------------------------------------------------------------------------
     Constants & Storage Keys
     ------------------------------------------------------------------------ */
  const THEMES = ["light", "dark", "amoled"];
  const ACCENTS = ["blue", "emerald", "violet", "amber"];

  const THEME_LABELS = {
    light: "☀️ White Theme",
    dark: "🌙 Black Theme",
    amoled: "⚫ AMOLED Black",
  };

  const STORAGE_KEYS = {
    theme: "abc_ui_theme_mode",
    accent: "abc_ui_accent_color",
    students: "abc_school_students_v1",
  };

  const SUBJECTS = [
    { key: "english", label: "English" },
    { key: "mathematics", label: "Mathematics" },
    { key: "science", label: "Science" },
    { key: "computer", label: "Computer" },
    { key: "urdu", label: "Urdu" },
  ];

  const MAX_PER_SUBJECT = 100;
  const MAX_TOTAL_MARKS = SUBJECTS.length * MAX_PER_SUBJECT; // 500
  const PASS_MARK_PER_SUBJECT = 40;
  const MIN_PASS_PERCENTAGE = 50;

  const VIEW_META = {
    dashboard: {
      title: "Dashboard Overview",
      subtitle: "Academic performance summary and recent student results",
    },
    students: {
      title: "All Students",
      subtitle: "Search, filter, sort, edit, view marksheet, or delete student records",
    },
    "add-student": {
      title: "Add Student",
      subtitle: "Create a new student record with live result and grade calculation",
    },
  };

  const DEMO_STUDENTS = [
    {
      id: "stu-101",
      fullName: "Ayesha Khan",
      rollNumber: "101",
      studentClass: "Grade 10",
      section: "A",
      marks: { english: 92, mathematics: 95, science: 89, computer: 96, urdu: 88 },
      updatedAt: 1734700006000,
    },
    {
      id: "stu-102",
      fullName: "Bilal Ahmed",
      rollNumber: "102",
      studentClass: "Grade 10",
      section: "A",
      marks: { english: 76, mathematics: 82, science: 74, computer: 85, urdu: 78 },
      updatedAt: 1734700005000,
    },
    {
      id: "stu-103",
      fullName: "Zainab Tariq",
      rollNumber: "103",
      studentClass: "Grade 9",
      section: "B",
      marks: { english: 64, mathematics: 58, science: 67, computer: 71, urdu: 65 },
      updatedAt: 1734700004000,
    },
    {
      id: "stu-104",
      fullName: "Hamza Siddiqui",
      rollNumber: "104",
      studentClass: "Grade 9",
      section: "A",
      marks: { english: 48, mathematics: 35, science: 52, computer: 44, urdu: 50 },
      updatedAt: 1734700003000,
    },
    {
      id: "stu-105",
      fullName: "Fatima Noor",
      rollNumber: "105",
      studentClass: "Grade 8",
      section: "C",
      marks: { english: 84, mathematics: 79, science: 81, computer: 88, urdu: 82 },
      updatedAt: 1734700002000,
    },
    {
      id: "stu-106",
      fullName: "Usman Raza",
      rollNumber: "106",
      studentClass: "Grade 8",
      section: "B",
      marks: { english: 55, mathematics: 49, science: 53, computer: 60, urdu: 52 },
      updatedAt: 1734700001000,
    },
  ];

  /* ------------------------------------------------------------------------
     Application State
     ------------------------------------------------------------------------ */
  let students = [];
  let activeView = "dashboard";
  let pendingConfirmCallback = null;
  let alertTimer = null;

  /* ------------------------------------------------------------------------
     Result Calculation & Grading Logic
     ------------------------------------------------------------------------ */
  function computeGrade(percentage, allSubjectsPassed) {
    if (!allSubjectsPassed || percentage < MIN_PASS_PERCENTAGE) {
      return "Fail";
    }
    if (percentage >= 90) return "A+";
    if (percentage >= 80) return "A";
    if (percentage >= 70) return "B";
    if (percentage >= 60) return "C";
    return "D";
  }

  function evaluateStudent(student) {
    const marks = student.marks || {};
    const values = SUBJECTS.map((s) => Number(marks[s.key] ?? 0));
    const obtainedMarks = values.reduce((sum, n) => sum + n, 0);
    const percentage = (obtainedMarks / MAX_TOTAL_MARKS) * 100;
    const allSubjectsPassed = values.every((n) => n >= PASS_MARK_PER_SUBJECT);
    const isPassed = allSubjectsPassed && percentage >= MIN_PASS_PERCENTAGE;
    const status = isPassed ? "Pass" : "Fail";
    const grade = computeGrade(percentage, allSubjectsPassed);

    const failedSubjects = SUBJECTS.filter((s) => Number(marks[s.key] ?? 0) < PASS_MARK_PER_SUBJECT).map(
      (s) => s.label
    );

    return {
      ...student,
      obtainedMarks,
      totalMarks: MAX_TOTAL_MARKS,
      percentage,
      percentageFormatted: `${percentage.toFixed(2)}%`,
      allSubjectsPassed,
      isPassed,
      status,
      grade,
      failedSubjects,
    };
  }

  /* ------------------------------------------------------------------------
     Persistence (localStorage)
     ------------------------------------------------------------------------ */
  function loadStudents() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.students);
      if (raw === null) {
        students = structuredClone(DEMO_STUDENTS);
        saveStudents();
        return;
      }
      const parsed = JSON.parse(raw);
      students = Array.isArray(parsed) ? parsed : [];
    } catch {
      students = structuredClone(DEMO_STUDENTS);
    }
  }

  function saveStudents() {
    try {
      localStorage.setItem(STORAGE_KEYS.students, JSON.stringify(students));
    } catch {
      showAlert("Could not save data to browser storage.", "error");
    }
  }

  /* ------------------------------------------------------------------------
     Theme & Accent Management
     ------------------------------------------------------------------------ */
  function getPreferredTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    if (saved && THEMES.includes(saved)) return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme, { animate = true } = {}) {
    const validTheme = THEMES.includes(theme) ? theme : "light";

    if (animate) {
      root.classList.add("theme-transitioning");
      window.setTimeout(() => root.classList.remove("theme-transitioning"), 280);
    }

    root.setAttribute("data-theme", validTheme);
    localStorage.setItem(STORAGE_KEYS.theme, validTheme);

    const toggleBtn = document.getElementById("themeToggle");
    if (toggleBtn) {
      toggleBtn.textContent = THEME_LABELS[validTheme];
      toggleBtn.setAttribute("data-current-theme", validTheme);
    }
  }

  function applyAccent(accent) {
    const validAccent = ACCENTS.includes(accent) ? accent : "blue";
    root.setAttribute("data-accent", validAccent);
    localStorage.setItem(STORAGE_KEYS.accent, validAccent);

    document.querySelectorAll(".accent-swatch").forEach((swatch) => {
      const isMatch = swatch.getAttribute("data-accent") === validAccent;
      swatch.classList.toggle("active", isMatch);
      swatch.setAttribute("aria-pressed", String(isMatch));
    });
  }

  function initThemeControls() {
    applyTheme(getPreferredTheme(), { animate: false });
    applyAccent(localStorage.getItem(STORAGE_KEYS.accent) || "blue");

    document.getElementById("themeToggle")?.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") || "light";
      const nextIndex = (THEMES.indexOf(current) + 1) % THEMES.length;
      applyTheme(THEMES[nextIndex], { animate: true });
    });

    document.querySelectorAll(".accent-swatch").forEach((swatch) => {
      swatch.addEventListener("click", () => {
        const selected = swatch.getAttribute("data-accent");
        if (selected) applyAccent(selected);
      });
    });

    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
      if (!localStorage.getItem(STORAGE_KEYS.theme)) {
        applyTheme(e.matches ? "dark" : "light", { animate: true });
      }
    });
  }

  /* ------------------------------------------------------------------------
     Alert Banner
     ------------------------------------------------------------------------ */
  function showAlert(message, type = "success", duration = 4000) {
    const banner = document.getElementById("alertBanner");
    const msgEl = document.getElementById("alertMessage") || document.getElementById("alertText");
    if (!banner) return;

    banner.classList.remove("hidden", "alert-banner--success", "alert-banner--error");
    banner.classList.add(type === "error" ? "alert-banner--error" : "alert-banner--success");

    if (msgEl) {
      msgEl.textContent = message;
    }

    if (alertTimer) window.clearTimeout(alertTimer);
    if (duration > 0) {
      alertTimer = window.setTimeout(() => hideAlert(), duration);
    }
  }

  function hideAlert() {
    document.getElementById("alertBanner")?.classList.add("hidden");
  }

  function initAlerts() {
    document.getElementById("dismissAlertBtn")?.addEventListener("click", hideAlert);
    document.querySelectorAll(".alert-close").forEach((btn) => {
      btn.addEventListener("click", hideAlert);
    });
  }

  /* ------------------------------------------------------------------------
     Mobile Sidebar & View Navigation
     ------------------------------------------------------------------------ */
  function setSidebarOpen(open) {
    const sidebar = document.getElementById("sidebar") || document.querySelector(".sidebar");
    const backdrop = document.getElementById("sidebarBackdrop") || document.querySelector(".sidebar-backdrop");
    const openBtn = document.getElementById("openSidebarBtn") || document.getElementById("menuToggle");

    sidebar?.classList.toggle("open", open);
    backdrop?.classList.toggle("visible", open);
    openBtn?.setAttribute("aria-expanded", String(open));
  }

  function switchView(viewName) {
    const validView = VIEW_META[viewName] ? viewName : "dashboard";
    activeView = validView;

    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-view") === validView);
    });

    document.querySelectorAll(".view-section").forEach((sec) => {
      const match = sec.id === `view-${validView}` || sec.getAttribute("data-view") === validView;
      sec.classList.toggle("active", match);
    });

    const titleEl = document.getElementById("pageTitle");
    const subtitleEl = document.getElementById("pageSubtitle");
    if (titleEl) titleEl.textContent = VIEW_META[validView].title;
    if (subtitleEl) subtitleEl.textContent = VIEW_META[validView].subtitle;

    if (validView === "dashboard" || validView === "students") {
      renderAll();
    }
    if (validView === "add-student") {
      updatePreview("add");
    }

    if (window.innerWidth <= 820) {
      setSidebarOpen(false);
    }
  }

  function initNavigation() {
    document.getElementById("openSidebarBtn")?.addEventListener("click", () => {
      const isOpen = document.getElementById("sidebar")?.classList.contains("open");
      setSidebarOpen(!isOpen);
    });

    document.getElementById("closeSidebarBtn")?.addEventListener("click", () => setSidebarOpen(false));
    document.getElementById("sidebarBackdrop")?.addEventListener("click", () => setSidebarOpen(false));

    document.querySelectorAll(".nav-item").forEach((item) => {
      item.addEventListener("click", () => {
        const view = item.getAttribute("data-view");
        if (view) switchView(view);
      });
    });

    document.querySelectorAll("[data-view-trigger]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const view = btn.getAttribute("data-view-trigger");
        if (view) switchView(view);
      });
    });

    document.getElementById("quickAddBtn")?.addEventListener("click", () => {
      switchView("add-student");
      document.getElementById("addFullName")?.focus();
    });
  }

  /* ------------------------------------------------------------------------
     Modals & Confirmation Dialog
     ------------------------------------------------------------------------ */
  function openModal(modalId) {
    const modal = typeof modalId === "string" ? document.getElementById(modalId) : modalId;
    if (!modal) return;
    modal.classList.remove("hidden");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal(modal) {
    const el = typeof modal === "string" ? document.getElementById(modal) : modal;
    if (!el) return;
    el.classList.add("hidden");
    el.setAttribute("aria-hidden", "true");
  }

  function openConfirmModal({ title = "Confirm Action", message = "Are you sure?", confirmText = "Confirm", onConfirm }) {
    const titleEl = document.getElementById("confirmTitle");
    const msgEl = document.getElementById("confirmMessage");
    const confirmBtn = document.getElementById("confirmActionBtn");

    if (titleEl) titleEl.textContent = title;
    if (msgEl) msgEl.textContent = message;
    if (confirmBtn) confirmBtn.textContent = confirmText;

    pendingConfirmCallback = typeof onConfirm === "function" ? onConfirm : null;
    openModal("confirmModal");
  }

  function initModals() {
    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) {
          pendingConfirmCallback = null;
          closeModal(backdrop);
        }
      });
      backdrop.querySelectorAll("[data-close-modal]").forEach((btn) => {
        btn.addEventListener("click", () => {
          pendingConfirmCallback = null;
          closeModal(backdrop);
        });
      });
    });

    document.getElementById("closeEditModalBtn")?.addEventListener("click", () => closeModal("editModal"));
    document.getElementById("cancelEditBtn")?.addEventListener("click", () => closeModal("editModal"));

    document.getElementById("closeMarksheetBtn")?.addEventListener("click", () => closeModal("marksheetModal"));
    document.getElementById("closeMarksheetFooterBtn")?.addEventListener("click", () => closeModal("marksheetModal"));
    document.getElementById("printMarksheetBtn")?.addEventListener("click", () => window.print());

    document.getElementById("closeConfirmBtn")?.addEventListener("click", () => {
      pendingConfirmCallback = null;
      closeModal("confirmModal");
    });
    document.getElementById("cancelConfirmBtn")?.addEventListener("click", () => {
      pendingConfirmCallback = null;
      closeModal("confirmModal");
    });
    document.getElementById("confirmActionBtn")?.addEventListener("click", () => {
      const fn = pendingConfirmCallback;
      pendingConfirmCallback = null;
      closeModal("confirmModal");
      if (fn) fn();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      const openBackdrop = Array.from(document.querySelectorAll(".modal-backdrop")).find(
        (el) => !el.classList.contains("hidden")
      );
      if (openBackdrop) {
        pendingConfirmCallback = null;
        closeModal(openBackdrop);
        return;
      }
      if (document.getElementById("sidebar")?.classList.contains("open")) {
        setSidebarOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Form Validation & Live Preview
     ------------------------------------------------------------------------ */
  function getSubjectInputIds(prefix) {
    return {
      english: `${prefix}English`,
      mathematics: `${prefix}Math`,
      science: `${prefix}Science`,
      computer: `${prefix}Computer`,
      urdu: `${prefix}Urdu`,
    };
  }

  function clearFieldError(inputId) {
    const input = document.getElementById(inputId);
    const errEl = document.querySelector(`[data-error-for="${inputId}"]`);
    input?.classList.remove("is-invalid");
    if (errEl) errEl.textContent = "";
  }

  function setFieldError(inputId, message) {
    const input = document.getElementById(inputId);
    const errEl = document.querySelector(`[data-error-for="${inputId}"]`);
    input?.classList.add("is-invalid");
    if (errEl) errEl.textContent = message;
  }

  function clearFormErrors(prefix, errorBoxId) {
    const box = document.getElementById(errorBoxId);
    if (box) {
      box.classList.add("hidden");
      box.textContent = "";
    }
    const ids = [
      `${prefix}FullName`,
      `${prefix}RollNumber`,
      `${prefix}Class`,
      `${prefix}Section`,
      ...Object.values(getSubjectInputIds(prefix)),
    ];
    ids.forEach(clearFieldError);
  }

  function updatePreview(prefix) {
    const subIds = getSubjectInputIds(prefix);
    const rawMarks = {};
    SUBJECTS.forEach((s) => {
      const val = Number(document.getElementById(subIds[s.key])?.value);
      rawMarks[s.key] = Number.isFinite(val) ? val : 0;
    });

    const evalResult = evaluateStudent({ marks: rawMarks });

    const marksEl = document.getElementById(`${prefix}PreviewMarks`);
    const pctEl = document.getElementById(`${prefix}PreviewPercentage`);
    const gradeEl = document.getElementById(`${prefix}PreviewGrade`);
    const statusEl = document.getElementById(`${prefix}PreviewStatus`);

    if (marksEl) marksEl.textContent = `${evalResult.obtainedMarks} / ${MAX_TOTAL_MARKS}`;
    if (pctEl) pctEl.textContent = evalResult.percentageFormatted;

    if (gradeEl) {
      gradeEl.textContent = evalResult.grade;
      gradeEl.classList.toggle("grade-pill--fail", !evalResult.isPassed);
    }

    if (statusEl) {
      statusEl.textContent = evalResult.status;
      statusEl.classList.toggle("badge-pass", evalResult.isPassed);
      statusEl.classList.toggle("badge-fail", !evalResult.isPassed);
    }
  }

  function validateAndCollectForm(prefix, errorBoxId, excludeStudentId = null) {
    clearFormErrors(prefix, errorBoxId);

    const nameId = `${prefix}FullName`;
    const rollId = `${prefix}RollNumber`;
    const classId = `${prefix}Class`;
    const sectionId = `${prefix}Section`;
    const subIds = getSubjectInputIds(prefix);

    const fullName = document.getElementById(nameId)?.value.trim() || "";
    const rollNumber = document.getElementById(rollId)?.value.trim() || "";
    const studentClass = document.getElementById(classId)?.value.trim() || "";
    const section = document.getElementById(sectionId)?.value.trim() || "";

    const errors = [];

    if (!fullName) {
      setFieldError(nameId, "Full name is required.");
      errors.push("Student full name is required.");
    } else if (fullName.length < 2) {
      setFieldError(nameId, "Enter at least 2 characters.");
      errors.push("Student full name must be at least 2 characters.");
    }

    if (!rollNumber) {
      setFieldError(rollId, "Roll number is required.");
      errors.push("Roll number is required.");
    } else {
      const duplicate = students.some(
        (s) => s.rollNumber.toLowerCase() === rollNumber.toLowerCase() && s.id !== excludeStudentId
      );
      if (duplicate) {
        setFieldError(rollId, `Roll number "${rollNumber}" already exists.`);
        errors.push(`Duplicate roll number "${rollNumber}".`);
      }
    }

    if (!studentClass) {
      setFieldError(classId, "Please select a class.");
      errors.push("Class is required.");
    }

    if (!section) {
      setFieldError(sectionId, "Please select a section.");
      errors.push("Section is required.");
    }

    const marks = {};
    SUBJECTS.forEach((sub) => {
      const inputId = subIds[sub.key];
      const rawVal = document.getElementById(inputId)?.value.trim();

      if (rawVal === "" || rawVal === undefined) {
        setFieldError(inputId, `${sub.label} marks required.`);
        errors.push(`${sub.label} marks are required.`);
        return;
      }

      const num = Number(rawVal);
      if (!Number.isFinite(num) || num < 0 || num > MAX_PER_SUBJECT) {
        setFieldError(inputId, `Must be 0–${MAX_PER_SUBJECT}.`);
        errors.push(`${sub.label} marks must be between 0 and ${MAX_PER_SUBJECT}.`);
        return;
      }

      marks[sub.key] = Math.round(num * 100) / 100;
    });

    if (errors.length > 0) {
      const box = document.getElementById(errorBoxId);
      if (box) {
        box.textContent = `Please fix ${errors.length} issue(s): ${errors[0]}`;
        box.classList.remove("hidden");
      }
      return null;
    }

    return { fullName, rollNumber, studentClass, section, marks };
  }

  /* ------------------------------------------------------------------------
     Add & Edit Student Handlers
     ------------------------------------------------------------------------ */
  function resetAddForm() {
    const form = document.getElementById("addStudentForm");
    form?.reset();
    clearFormErrors("add", "addFormErrorBox");
    updatePreview("add");
  }

  function initAddForm() {
    const form = document.getElementById("addStudentForm");
    if (!form) return;

    form.querySelectorAll(".subject-input").forEach((input) => {
      input.addEventListener("input", () => updatePreview("add"));
    });

    form.querySelectorAll("input, select").forEach((el) => {
      el.addEventListener("input", () => clearFieldError(el.id));
      el.addEventListener("change", () => clearFieldError(el.id));
    });

    document.getElementById("clearAddFormBtn")?.addEventListener("click", resetAddForm);

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = validateAndCollectForm("add", "addFormErrorBox");
      if (!data) return;

      const newStudent = {
        id: `stu-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        ...data,
        updatedAt: Date.now(),
      };

      students.unshift(newStudent);
      saveStudents();
      resetAddForm();
      renderAll();
      switchView("students");
      showAlert(`Added student "${newStudent.fullName}" (Roll #${newStudent.rollNumber}).`, "success");
    });

    updatePreview("add");
  }

  function openEditModal(studentId) {
    const student = students.find((s) => s.id === studentId);
    if (!student) return;

    clearFormErrors("edit", "editFormErrorBox");

    document.getElementById("editStudentId").value = student.id;
    document.getElementById("editFullName").value = student.fullName;
    document.getElementById("editRollNumber").value = student.rollNumber;
    document.getElementById("editClass").value = student.studentClass;
    document.getElementById("editSection").value = student.section;

    const subIds = getSubjectInputIds("edit");
    SUBJECTS.forEach((sub) => {
      const el = document.getElementById(subIds[sub.key]);
      if (el) el.value = student.marks?.[sub.key] ?? 0;
    });

    updatePreview("edit");
    openModal("editModal");
  }

  function initEditForm() {
    const form = document.getElementById("editStudentForm");
    if (!form) return;

    form.querySelectorAll(".edit-subject-input").forEach((input) => {
      input.addEventListener("input", () => updatePreview("edit"));
    });

    form.querySelectorAll("input, select").forEach((el) => {
      el.addEventListener("input", () => clearFieldError(el.id));
      el.addEventListener("change", () => clearFieldError(el.id));
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const studentId = document.getElementById("editStudentId")?.value;
      const idx = students.findIndex((s) => s.id === studentId);
      if (idx === -1) return;

      const data = validateAndCollectForm("edit", "editFormErrorBox", studentId);
      if (!data) return;

      students[idx] = {
        ...students[idx],
        ...data,
        updatedAt: Date.now(),
      };

      saveStudents();
      closeModal("editModal");
      renderAll();
      showAlert(`Updated record for "${data.fullName}".`, "success");
    });
  }

  /* ------------------------------------------------------------------------
     Delete, Load Dummy Data & Clear All Data
     ------------------------------------------------------------------------ */
  function confirmDeleteStudent(studentId) {
    const student = students.find((s) => s.id === studentId);
    if (!student) return;

    openConfirmModal({
      title: "Delete Student Record",
      message: `Are you sure you want to delete ${student.fullName} (Roll #${student.rollNumber})? This action cannot be undone.`,
      confirmText: "Delete",
      onConfirm: () => {
        students = students.filter((s) => s.id !== studentId);
        saveStudents();
        renderAll();
        showAlert(`Deleted record for "${student.fullName}".`, "success");
      },
    });
  }

  function loadDummyData() {
    students = structuredClone(DEMO_STUDENTS).map((s, idx) => ({
      ...s,
      updatedAt: Date.now() - idx * 1000,
    }));
    saveStudents();
    resetFilters();
    renderAll();
    showAlert(`Loaded ${students.length} dummy student records.`, "success");
  }

  function clearAllData() {
    students = [];
    saveStudents();
    resetFilters();
    renderAll();
    showAlert("All student records have been cleared.", "success");
  }

  function initDataActions() {
    document.getElementById("loadDummyBtn")?.addEventListener("click", () => {
      if (students.length === 0) {
        loadDummyData();
        return;
      }
      openConfirmModal({
        title: "Load Dummy Data",
        message: "This will replace current student records with sample dummy data. Continue?",
        confirmText: "Load Dummy",
        onConfirm: loadDummyData,
      });
    });

    document.getElementById("clearAllDataBtn")?.addEventListener("click", () => {
      openConfirmModal({
        title: "Clear All Data",
        message: "Are you sure you want to delete ALL student records? This cannot be undone.",
        confirmText: "Clear All",
        onConfirm: clearAllData,
      });
    });
  }

  /* ------------------------------------------------------------------------
     Printable Marksheet Modal
     ------------------------------------------------------------------------ */
  function openMarksheetModal(studentId) {
    const rawStudent = students.find((s) => s.id === studentId);
    if (!rawStudent) return;

    const st = evaluateStudent(rawStudent);

    document.getElementById("msStudentName").textContent = st.fullName;
    document.getElementById("msRollNumber").textContent = st.rollNumber;
    document.getElementById("msClassSection").textContent = `${st.studentClass} — ${st.section}`;
    document.getElementById("msObtainedTotal").textContent = `${st.obtainedMarks} / ${MAX_TOTAL_MARKS}`;
    document.getElementById("msOverallGrade").textContent = st.grade === "Fail" ? "Fail" : `Grade: ${st.grade}`;
    document.getElementById("msPercentage").textContent = st.percentageFormatted;
    document.getElementById("msGrade").textContent = st.grade;
    document.getElementById("msResultStatus").textContent = st.status;

    const badge = document.getElementById("msStatusBadge");
    if (badge) {
      badge.textContent = st.status;
      badge.classList.toggle("badge-pass", st.isPassed);
      badge.classList.toggle("badge-fail", !st.isPassed);
    }

    const tbody = document.getElementById("msSubjectsTbody");
    if (tbody) {
      tbody.innerHTML = "";
      SUBJECTS.forEach((sub) => {
        const obtained = Number(st.marks?.[sub.key] ?? 0);
        const passedSub = obtained >= PASS_MARK_PER_SUBJECT;

        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${escapeHtml(sub.label)}</td>
          <td>${MAX_PER_SUBJECT}</td>
          <td>${PASS_MARK_PER_SUBJECT}</td>
          <td><strong>${obtained}</strong></td>
          <td><span class="badge ${passedSub ? "badge-pass" : "badge-fail"}">${passedSub ? "Pass" : "Fail"}</span></td>
        `;
        tbody.appendChild(tr);
      });
    }

    const remarksEl = document.getElementById("msRemarks");
    if (remarksEl) {
      if (st.isPassed) {
        remarksEl.textContent = `Remarks: Passed all subjects with ${st.percentageFormatted} (Grade ${st.grade}). Keep up the strong academic performance.`;
      } else if (st.failedSubjects.length > 0) {
        remarksEl.textContent = `Remarks: Did not meet passing criteria. Below pass mark (${PASS_MARK_PER_SUBJECT}) in: ${st.failedSubjects.join(", ")}.`;
      } else {
        remarksEl.textContent = `Remarks: Overall percentage (${st.percentageFormatted}) is below the required ${MIN_PASS_PERCENTAGE}% passing threshold.`;
      }
    }

    openModal("marksheetModal");
  }

  /* ------------------------------------------------------------------------
     Filtering, Sorting & Rendering
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function populateClassFilter() {
    const select = document.getElementById("classFilter");
    if (!select) return;

    const currentValue = select.value || "ALL";
    const uniqueClasses = Array.from(new Set(students.map((s) => s.studentClass).filter(Boolean))).sort();

    select.innerHTML = `<option value="ALL">All Classes</option>`;
    uniqueClasses.forEach((cls) => {
      const opt = document.createElement("option");
      opt.value = cls;
      opt.textContent = cls;
      select.appendChild(opt);
    });

    select.value = uniqueClasses.includes(currentValue) ? currentValue : "ALL";
  }

  function getFilteredAndSortedStudents() {
    const query = (document.getElementById("searchInput")?.value || "").trim().toLowerCase();
    const selectedClass = document.getElementById("classFilter")?.value || "ALL";
    const selectedStatus = document.getElementById("statusFilter")?.value || "ALL";
    const sortBy = document.getElementById("sortBySelect")?.value || "name-asc";

    let list = students.map(evaluateStudent);

    if (query) {
      list = list.filter(
        (s) =>
          s.fullName.toLowerCase().includes(query) ||
          s.rollNumber.toLowerCase().includes(query)
      );
    }

    if (selectedClass !== "ALL") {
      list = list.filter((s) => s.studentClass === selectedClass);
    }

    if (selectedStatus !== "ALL") {
      list = list.filter((s) => s.status === selectedStatus);
    }

    list.sort((a, b) => {
      switch (sortBy) {
        case "name-desc":
          return b.fullName.localeCompare(a.fullName);
        case "marks-desc":
          return b.obtainedMarks - a.obtainedMarks;
        case "marks-asc":
          return a.obtainedMarks - b.obtainedMarks;
        case "percentage-desc":
          return b.percentage - a.percentage;
        case "percentage-asc":
          return a.percentage - b.percentage;
        case "name-asc":
        default:
          return a.fullName.localeCompare(b.fullName);
      }
    });

    return list;
  }

  function createActionButtonsCell(student) {
    const td = document.createElement("td");
    td.setAttribute("data-label", "Actions");

    const group = document.createElement("div");
    group.className = "action-group";

    const viewBtn = document.createElement("button");
    viewBtn.type = "button";
    viewBtn.className = "btn btn-outline btn-sm";
    viewBtn.textContent = "Marksheet";
    viewBtn.addEventListener("click", () => openMarksheetModal(student.id));

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn btn-secondary btn-sm";
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => openEditModal(student.id));

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn btn-danger btn-sm";
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => confirmDeleteStudent(student.id));

    group.append(viewBtn, editBtn, delBtn);
    td.appendChild(group);
    return td;
  }

  function renderDashboard() {
    const evaluated = students.map(evaluateStudent);
    const total = evaluated.length;
    const passed = evaluated.filter((s) => s.isPassed).length;
    const failed = total - passed;
    const avgPct =
      total > 0 ? evaluated.reduce((acc, s) => acc + s.percentage, 0) / total : 0;

    document.getElementById("statTotalStudents").textContent = String(total);
    document.getElementById("statPassedStudents").textContent = String(passed);
    document.getElementById("statFailedStudents").textContent = String(failed);
    document.getElementById("statAvgPercentage").textContent = `${avgPct.toFixed(2)}%`;

    const recentTbody = document.getElementById("recentStudentsTbody");
    const emptyEl = document.getElementById("recentEmptyState");
    const tableEl = document.getElementById("recentStudentsTable");

    if (!recentTbody) return;
    recentTbody.innerHTML = "";

    const recentList = [...evaluated]
      .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
      .slice(0, 6);

    if (recentList.length === 0) {
      tableEl?.classList.add("hidden");
      emptyEl?.classList.remove("hidden");
      return;
    }

    tableEl?.classList.remove("hidden");
    emptyEl?.classList.add("hidden");

    recentList.forEach((st) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td data-label="Student Name" class="student-name-cell">${escapeHtml(st.fullName)}</td>
        <td data-label="Roll Number"><span class="roll-code">${escapeHtml(st.rollNumber)}</span></td>
        <td data-label="Total Marks">${MAX_TOTAL_MARKS}</td>
        <td data-label="Obtained Marks"><strong>${st.obtainedMarks}</strong></td>
        <td data-label="Percentage">${st.percentageFormatted}</td>
        <td data-label="Grade"><span class="grade-pill ${st.isPassed ? "" : "grade-pill--fail"}">${escapeHtml(st.grade)}</span></td>
        <td data-label="Result Status"><span class="badge ${st.isPassed ? "badge-pass" : "badge-fail"}">${st.status}</span></td>
      `;
      tr.appendChild(createActionButtonsCell(st));
      recentTbody.appendChild(tr);
    });
  }

  function renderAllStudentsTable() {
    const filtered = getFilteredAndSortedStudents();
    const tbody = document.getElementById("allStudentsTbody");
    const emptyEl = document.getElementById("allEmptyState");
    const tableEl = document.getElementById("allStudentsTable");
    const countLabel = document.getElementById("recordsCountLabel");

    if (countLabel) {
      const noun = filtered.length === 1 ? "student" : "students";
      countLabel.textContent = `Showing ${filtered.length} of ${students.length} ${noun}`;
    }

    if (!tbody) return;
    tbody.innerHTML = "";

    if (filtered.length === 0) {
      tableEl?.classList.add("hidden");
      emptyEl?.classList.remove("hidden");
      return;
    }

    tableEl?.classList.remove("hidden");
    emptyEl?.classList.add("hidden");

    filtered.forEach((st) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td data-label="Student Name" class="student-name-cell">${escapeHtml(st.fullName)}</td>
        <td data-label="Roll Number"><span class="roll-code">${escapeHtml(st.rollNumber)}</span></td>
        <td data-label="Class & Sec">${escapeHtml(st.studentClass)} (${escapeHtml(st.section)})</td>
        <td data-label="Total Marks">${MAX_TOTAL_MARKS}</td>
        <td data-label="Obtained"><strong>${st.obtainedMarks}</strong></td>
        <td data-label="Percentage">${st.percentageFormatted}</td>
        <td data-label="Grade"><span class="grade-pill ${st.isPassed ? "" : "grade-pill--fail"}">${escapeHtml(st.grade)}</span></td>
        <td data-label="Status"><span class="badge ${st.isPassed ? "badge-pass" : "badge-fail"}">${st.status}</span></td>
      `;
      tr.appendChild(createActionButtonsCell(st));
      tbody.appendChild(tr);
    });
  }

  function renderAll() {
    populateClassFilter();
    renderDashboard();
    renderAllStudentsTable();
  }

  function resetFilters() {
    const searchInput = document.getElementById("searchInput");
    const classFilter = document.getElementById("classFilter");
    const statusFilter = document.getElementById("statusFilter");
    const sortBySelect = document.getElementById("sortBySelect");

    if (searchInput) searchInput.value = "";
    if (classFilter) classFilter.value = "ALL";
    if (statusFilter) statusFilter.value = "ALL";
    if (sortBySelect) sortBySelect.value = "name-asc";

    renderAllStudentsTable();
  }

  function initFilters() {
    document.getElementById("searchInput")?.addEventListener("input", renderAllStudentsTable);
    document.getElementById("classFilter")?.addEventListener("change", renderAllStudentsTable);
    document.getElementById("statusFilter")?.addEventListener("change", renderAllStudentsTable);
    document.getElementById("sortBySelect")?.addEventListener("change", renderAllStudentsTable);
    document.getElementById("clearFiltersBtn")?.addEventListener("click", resetFilters);
    document.getElementById("emptyResetFiltersBtn")?.addEventListener("click", resetFilters);
  }

  /* ------------------------------------------------------------------------
     Expose Public API & Bootstrap
     ------------------------------------------------------------------------ */
  window.ResultApp = {
    switchView,
    showAlert,
    hideAlert,
    openModal,
    closeModal,
    openMarksheetModal,
    openEditModal,
    loadDummyData,
    clearAllData,
    applyTheme,
    applyAccent,
  };

  document.addEventListener("DOMContentLoaded", () => {
    loadStudents();
    initThemeControls();
    initNavigation();
    initAlerts();
    initModals();
    initAddForm();
    initEditForm();
    initFilters();
    initDataActions();
    renderAll();
  });
})();