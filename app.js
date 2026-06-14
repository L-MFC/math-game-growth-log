const STORAGE_KEY = "mathGameGrowthRecords.v1";
const STAGES_KEY = "mathGameGrowthStages.v1";
const INITIALIZED_KEY = "mathGameGrowthInitialized.v1";
const SEED_VERSION_KEY = "mathGameGrowthSeedVersion.v1";
const DATA_SEED_VERSION = "2026-06-scores";

const DEFAULT_STAGES = [
  "3-2",
  "3-3",
  "3-4",
  "4-1",
  "4-2",
  "4-3",
  "4-4",
  "5-1",
  "5-2",
  "5-3",
  "5-4",
  "6-1",
  "6-2",
  "6-3",
  "6-4",
];

const LEGACY_DEFAULT_STAGES = ["ステージ1", "ステージ2", "ステージ3", "ステージ4", "ステージ5"];
const UNASSIGNED_STAGE = "ステージ未記録";
const SEED_TIMESTAMP = "2026-06-14T00:00:00.000Z";

const INITIAL_RECORDS = [
  { id: "seed-practice-2026-06-01", date: "2026-06-01", mode: "practice", stage: UNASSIGNED_STAGE, score: 3300 },
  { id: "seed-practice-2026-06-02", date: "2026-06-02", mode: "practice", stage: UNASSIGNED_STAGE, score: 2700 },
  { id: "seed-practice-2026-06-03", date: "2026-06-03", mode: "practice", stage: UNASSIGNED_STAGE, score: 1200 },
  { id: "seed-practice-2026-06-04", date: "2026-06-04", mode: "practice", stage: UNASSIGNED_STAGE, score: 1200 },
  { id: "seed-practice-2026-06-08", date: "2026-06-08", mode: "practice", stage: UNASSIGNED_STAGE, score: 1600 },
  { id: "seed-practice-2026-06-09", date: "2026-06-09", mode: "practice", stage: UNASSIGNED_STAGE, score: 2700 },
  { id: "seed-practice-2026-06-10", date: "2026-06-10", mode: "practice", stage: UNASSIGNED_STAGE, score: 2300 },
  { id: "seed-practice-2026-06-11", date: "2026-06-11", mode: "practice", stage: UNASSIGNED_STAGE, score: 4700 },
  { id: "seed-practice-2026-06-12", date: "2026-06-12", mode: "practice", stage: UNASSIGNED_STAGE, score: 2600 },
  { id: "seed-practice-2026-06-13", date: "2026-06-13", mode: "practice", stage: UNASSIGNED_STAGE, score: 3500 },
  { id: "seed-challenge-2026-06-01", date: "2026-06-01", mode: "challenge", stage: "", score: 20200 },
  { id: "seed-challenge-2026-06-02", date: "2026-06-02", mode: "challenge", stage: "", score: 9500 },
  { id: "seed-challenge-2026-06-03", date: "2026-06-03", mode: "challenge", stage: "", score: 17800 },
  { id: "seed-challenge-2026-06-04", date: "2026-06-04", mode: "challenge", stage: "", score: 9800 },
  { id: "seed-challenge-2026-06-08", date: "2026-06-08", mode: "challenge", stage: "", score: 5600 },
  { id: "seed-challenge-2026-06-09", date: "2026-06-09", mode: "challenge", stage: "", score: 15000 },
  { id: "seed-challenge-2026-06-10", date: "2026-06-10", mode: "challenge", stage: "", score: 17100 },
  { id: "seed-challenge-2026-06-11", date: "2026-06-11", mode: "challenge", stage: "", score: 15300 },
  { id: "seed-challenge-2026-06-12", date: "2026-06-12", mode: "challenge", stage: "", score: 7200 },
  { id: "seed-challenge-2026-06-13", date: "2026-06-13", mode: "challenge", stage: "", score: 16200 },
  { id: "seed-shooting-2026-06-01", date: "2026-06-01", mode: "shooting", stage: "", score: 5 },
  { id: "seed-shooting-2026-06-02", date: "2026-06-02", mode: "shooting", stage: "", score: 2 },
  { id: "seed-shooting-2026-06-03", date: "2026-06-03", mode: "shooting", stage: "", score: 2 },
  { id: "seed-shooting-2026-06-04", date: "2026-06-04", mode: "shooting", stage: "", score: 5 },
  { id: "seed-shooting-2026-06-10", date: "2026-06-10", mode: "shooting", stage: "", score: 5 },
  { id: "seed-shooting-2026-06-12", date: "2026-06-12", mode: "shooting", stage: "", score: 2 },
];

const MODE_LABELS = {
  practice: "練習",
  challenge: "挑戦",
  shooting: "シューティング",
};

const MODE_COLORS = {
  practice: "#287a75",
  challenge: "#c66a28",
  shooting: "#4b5aa7",
};

const SHOOTING_LABELS = {
  0.5: "ボス戦に行けた",
  1: "ボスに1回攻撃",
  2: "ボスに2回攻撃",
  3: "ボスに3回攻撃",
  4: "ボスに4回攻撃",
  5: "ボスに5回攻撃",
};

const state = {
  records: [],
  stages: [...DEFAULT_STAGES],
  editingId: null,
  storageAvailable: true,
};

const els = {
  form: document.querySelector("#scoreForm"),
  recordDate: document.querySelector("#recordDate"),
  modeRadios: [...document.querySelectorAll('input[name="mode"]')],
  stageGroup: document.querySelector("#stageGroup"),
  stageSelect: document.querySelector("#stageSelect"),
  newStageName: document.querySelector("#newStageName"),
  addStageButton: document.querySelector("#addStageButton"),
  scoreGroup: document.querySelector("#scoreGroup"),
  scoreInput: document.querySelector("#scoreInput"),
  shootingGroup: document.querySelector("#shootingGroup"),
  shootingRadios: [...document.querySelectorAll('input[name="shootingLevel"]')],
  noteInput: document.querySelector("#noteInput"),
  saveButton: document.querySelector("#saveButton"),
  resetFormButton: document.querySelector("#resetFormButton"),
  storageStatus: document.querySelector("#storageStatus"),
  modeFilter: document.querySelector("#modeFilter"),
  stageFilterWrap: document.querySelector("#stageFilterWrap"),
  stageFilter: document.querySelector("#stageFilter"),
  rangeFilter: document.querySelector("#rangeFilter"),
  statsGrid: document.querySelector("#statsGrid"),
  statTemplate: document.querySelector("#statCardTemplate"),
  chart: document.querySelector("#scoreChart"),
  chartEmpty: document.querySelector("#chartEmpty"),
  chartLegend: document.querySelector("#chartLegend"),
  stageAverageList: document.querySelector("#stageAverageList"),
  modeAverageList: document.querySelector("#modeAverageList"),
  historyBody: document.querySelector("#historyBody"),
  historyEmpty: document.querySelector("#historyEmpty"),
  exportButton: document.querySelector("#exportButton"),
  importInput: document.querySelector("#importInput"),
  clearDataButton: document.querySelector("#clearDataButton"),
};

function initialize() {
  state.storageAvailable = checkStorage();
  loadState();
  els.recordDate.value = toLocalDateValue(new Date());
  renderStageOptions();
  updateModeFields(getSelectedMode());
  bindEvents();
  render();
}

function checkStorage() {
  try {
    localStorage.setItem("__math_tracker_test__", "ok");
    localStorage.removeItem("__math_tracker_test__");
    return true;
  } catch (error) {
    return false;
  }
}

function loadState() {
  if (!state.storageAvailable) {
    state.records = createInitialRecords();
    state.stages = normalizeStages([], state.records);
    return;
  }

  try {
    const savedRecords = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    const savedStages = JSON.parse(localStorage.getItem(STAGES_KEY) || "[]");
    const hasInitialized = localStorage.getItem(INITIALIZED_KEY) === "true";
    const appliedSeedVersion = localStorage.getItem(SEED_VERSION_KEY);
    state.records = Array.isArray(savedRecords) ? savedRecords.filter(isValidRecord) : [];

    if (!hasInitialized && !state.records.length) {
      state.records = mergeInitialRecords(state.records);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.records));
      localStorage.setItem(INITIALIZED_KEY, "true");
    }

    if (appliedSeedVersion !== DATA_SEED_VERSION) {
      state.records = mergeInitialRecords(state.records);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.records));
      localStorage.setItem(SEED_VERSION_KEY, DATA_SEED_VERSION);
      localStorage.setItem(INITIALIZED_KEY, "true");
    }

    state.stages = normalizeStages(savedStages, state.records);
    localStorage.setItem(STAGES_KEY, JSON.stringify(state.stages));
  } catch (error) {
    state.records = createInitialRecords();
    state.stages = normalizeStages([], state.records);
  }
}

function saveState() {
  if (!state.storageAvailable) {
    renderStorageStatus();
    return;
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.records));
  localStorage.setItem(STAGES_KEY, JSON.stringify(state.stages));
  localStorage.setItem(INITIALIZED_KEY, "true");
  localStorage.setItem(SEED_VERSION_KEY, DATA_SEED_VERSION);
  renderStorageStatus();
}

function createInitialRecords() {
  return INITIAL_RECORDS.map((record) => ({
    ...record,
    note: "",
    createdAt: SEED_TIMESTAMP,
    updatedAt: SEED_TIMESTAMP,
  }));
}

function mergeInitialRecords(records) {
  const existingIds = new Set(records.map((record) => record.id));
  const missingRecords = createInitialRecords().filter((record) => !existingIds.has(record.id));
  return [...records, ...missingRecords];
}

function bindEvents() {
  els.modeRadios.forEach((radio) => {
    radio.addEventListener("change", () => {
      updateModeFields(getSelectedMode());
    });
  });

  els.form.addEventListener("submit", handleSubmit);
  els.addStageButton.addEventListener("click", handleAddStage);
  els.resetFormButton.addEventListener("click", resetForm);
  els.modeFilter.addEventListener("change", render);
  els.stageFilter.addEventListener("change", render);
  els.rangeFilter.addEventListener("change", render);
  els.exportButton.addEventListener("click", exportData);
  els.importInput.addEventListener("change", importData);
  els.clearDataButton.addEventListener("click", clearData);

  window.addEventListener("resize", () => {
    window.requestAnimationFrame(renderChart);
  });
}

function handleSubmit(event) {
  event.preventDefault();

  const mode = getSelectedMode();
  const date = els.recordDate.value;
  const note = els.noteInput.value.trim();
  const score = mode === "shooting" ? Number(getSelectedShootingLevel()) : Number(els.scoreInput.value);
  const stage = mode === "practice" ? els.stageSelect.value : "";

  if (!date) {
    window.alert("日付を入力してください。");
    return;
  }

  if (!Number.isFinite(score) || score < 0) {
    window.alert("スコアを0以上の数字で入力してください。");
    return;
  }

  if (mode === "practice" && !stage) {
    window.alert("ステージを選択してください。");
    return;
  }

  const now = new Date().toISOString();
  const existingRecord = state.records.find((record) => record.id === state.editingId);
  const record = {
    id: state.editingId || createId(),
    date,
    mode,
    stage,
    score,
    note,
    createdAt: existingRecord?.createdAt || now,
    updatedAt: now,
  };

  if (state.editingId) {
    state.records = state.records.map((item) => (item.id === state.editingId ? record : item));
  } else {
    state.records.push(record);
  }

  saveState();
  resetForm({ keepDate: true });
  render();
}

function handleAddStage() {
  const nextStage = els.newStageName.value.trim();

  if (!nextStage) {
    window.alert("ステージ名を入力してください。");
    return;
  }

  const alreadyExists = state.stages.some((stage) => stage.localeCompare(nextStage, "ja", { sensitivity: "base" }) === 0);
  if (alreadyExists) {
    els.stageSelect.value = state.stages.find((stage) => stage.localeCompare(nextStage, "ja", { sensitivity: "base" }) === 0);
    els.newStageName.value = "";
    return;
  }

  state.stages.push(nextStage);
  state.stages = normalizeStages(state.stages, state.records);
  saveState();
  renderStageOptions(nextStage);
  els.newStageName.value = "";
  render();
}

function resetForm(options = {}) {
  state.editingId = null;
  els.form.reset();
  els.recordDate.value = options.keepDate ? toLocalDateValue(new Date()) : toLocalDateValue(new Date());
  els.modeRadios.find((radio) => radio.value === "practice").checked = true;
  els.shootingRadios.find((radio) => radio.value === "0.5").checked = true;
  els.stageSelect.value = state.stages[0] || "";
  els.saveButton.textContent = "記録する";
  updateModeFields("practice");
}

function updateModeFields(mode) {
  const isPractice = mode === "practice";
  const isShooting = mode === "shooting";

  els.stageGroup.classList.toggle("hidden", !isPractice);
  els.scoreGroup.classList.toggle("hidden", isShooting);
  els.shootingGroup.classList.toggle("hidden", !isShooting);
  els.scoreInput.required = !isShooting;
  els.scoreInput.step = mode === "shooting" ? "0.5" : "1";
}

function render() {
  renderStorageStatus();
  renderStageOptions(els.stageSelect.value);
  renderFilters();
  renderStats();
  renderChart();
  renderAverageLists();
  renderHistory();
}

function renderStorageStatus() {
  if (!state.storageAvailable) {
    els.storageStatus.textContent = "保存先: 一時メモリ";
    return;
  }

  els.storageStatus.textContent = `保存先: この端末 (${state.records.length}件)`;
}

function renderStageOptions(selectedValue = "") {
  const selected = selectedValue || els.stageSelect.value || state.stages[0] || "";
  els.stageSelect.innerHTML = state.stages
    .map((stage) => `<option value="${escapeHtml(stage)}">${escapeHtml(stage)}</option>`)
    .join("");
  els.stageSelect.value = state.stages.includes(selected) ? selected : state.stages[0] || "";

  const filterSelected = els.stageFilter.value || "all";
  els.stageFilter.innerHTML = [
    '<option value="all">すべて</option>',
    ...state.stages.map((stage) => `<option value="${escapeHtml(stage)}">${escapeHtml(stage)}</option>`),
  ].join("");
  els.stageFilter.value = filterSelected === "all" || state.stages.includes(filterSelected) ? filterSelected : "all";
}

function renderFilters() {
  const mode = els.modeFilter.value;
  els.stageFilterWrap.classList.toggle("hidden", mode !== "practice");
}

function renderStats() {
  const records = getFilteredRecords();
  const latest = [...records].sort(compareRecordsDesc)[0];
  const previous = [...records].sort(compareRecordsDesc)[1];
  const average = mean(records.map((record) => record.score));
  const best = records.reduce((current, record) => (!current || record.score > current.score ? record : current), null);
  const delta = latest && previous ? latest.score - previous.score : null;

  const cards = [
    {
      label: "表示中の平均",
      value: average === null ? "-" : formatScore(average),
      detail: getFilterLabel(),
    },
    {
      label: "最高スコア",
      value: best ? formatScore(best.score) : "-",
      detail: best ? `${formatDisplayDate(best.date)} ${getRecordContext(best)}` : "記録待ち",
    },
    {
      label: "記録数",
      value: `${records.length}`,
      detail: getRangeLabel(),
    },
    {
      label: "直近の変化",
      value: delta === null ? "-" : `${delta >= 0 ? "+" : ""}${formatScore(delta)}`,
      detail: latest && previous ? `${formatDisplayDate(previous.date)}から` : "2件以上で表示",
    },
  ];

  els.statsGrid.innerHTML = "";
  cards.forEach((card) => {
    const node = els.statTemplate.content.cloneNode(true);
    node.querySelector(".stat-label").textContent = card.label;
    node.querySelector(".stat-value").textContent = card.value;
    node.querySelector(".stat-detail").textContent = card.detail;
    els.statsGrid.appendChild(node);
  });
}

function renderChart() {
  const canvas = els.chart;
  const ctx = canvas.getContext("2d");
  const seriesList = buildChartSeries();
  const hasData = seriesList.some((series) => series.points.length > 0);

  els.chartEmpty.classList.toggle("hidden", hasData);
  canvas.classList.toggle("hidden", !hasData);
  renderLegend(seriesList);

  const rect = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  const width = Math.max(320, Math.floor(rect.width || 960));
  const height = Math.max(260, Math.floor(rect.height || 360));

  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);

  if (!hasData) {
    return;
  }

  const allDates = uniqueDates(seriesList.flatMap((series) => series.points.map((point) => point.date)));
  const allScores = seriesList.flatMap((series) => series.points.map((point) => point.value));
  const yMax = getNiceMax(Math.max(...allScores, getSelectedChartFloor()));
  const padding = {
    top: 18,
    right: 22,
    bottom: 42,
    left: 48,
  };
  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;

  drawChartGrid(ctx, width, height, padding, yMax);

  seriesList.forEach((series) => {
    drawSeries(ctx, series, allDates, yMax, padding, plotWidth, plotHeight);
  });

  drawXAxisLabels(ctx, allDates, padding, plotWidth, height);
}

function renderLegend(seriesList) {
  const visibleSeries = seriesList.filter((series) => series.points.length > 0);
  if (!visibleSeries.length) {
    els.chartLegend.innerHTML = "";
    return;
  }

  els.chartLegend.innerHTML = visibleSeries
    .map(
      (series) => `
        <span class="legend-item">
          <span class="legend-dot" style="background:${series.color}"></span>
          ${escapeHtml(series.label)}
        </span>
      `,
    )
    .join("");
}

function renderAverageLists() {
  renderStageAverages();
  renderModeAverages();
}

function renderStageAverages() {
  const practiceRecords = state.records.filter((record) => record.mode === "practice");
  const rows = state.stages.map((stage) => {
    const records = practiceRecords.filter((record) => record.stage === stage);
    return {
      name: stage,
      count: records.length,
      average: mean(records.map((record) => record.score)),
    };
  });

  if (!rows.some((row) => row.count > 0)) {
    els.stageAverageList.innerHTML = `<p class="empty-state">練習モードを記録すると、ステージ別の平均が出ます。</p>`;
    return;
  }

  els.stageAverageList.innerHTML = rows
    .map(
      (row) => `
        <div class="average-row">
          <div>
            <div class="average-name">${escapeHtml(row.name)}</div>
            <div class="average-meta">${row.count ? `${row.count}件` : "未記録"}</div>
          </div>
          <div class="average-value">${row.average === null ? "-" : formatScore(row.average)}</div>
        </div>
      `,
    )
    .join("");
}

function renderModeAverages() {
  const rows = Object.keys(MODE_LABELS).map((mode) => {
    const records = state.records.filter((record) => record.mode === mode);
    return {
      mode,
      name: MODE_LABELS[mode],
      count: records.length,
      average: mean(records.map((record) => record.score)),
    };
  });

  if (!state.records.length) {
    els.modeAverageList.innerHTML = `<p class="empty-state">記録を追加すると、モード別の平均が出ます。</p>`;
    return;
  }

  els.modeAverageList.innerHTML = rows
    .map(
      (row) => `
        <div class="average-row">
          <div>
            <div class="average-name">${escapeHtml(row.name)}</div>
            <div class="average-meta">${row.count ? `${row.count}件` : "未記録"}</div>
          </div>
          <div class="average-value">${row.average === null ? "-" : formatScore(row.average)}</div>
        </div>
      `,
    )
    .join("");
}

function renderHistory() {
  const records = [...state.records].sort(compareRecordsDesc);
  els.historyBody.innerHTML = "";
  els.historyEmpty.classList.toggle("hidden", records.length > 0);

  records.forEach((record) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${formatDisplayDate(record.date)}</td>
      <td><span class="mode-pill ${record.mode}">${MODE_LABELS[record.mode]}</span></td>
      <td>${escapeHtml(getRecordContext(record))}</td>
      <td>${formatRecordScore(record)}</td>
      <td>${escapeHtml(record.note || "")}</td>
      <td>
        <div class="table-actions">
          <button type="button" data-action="edit" data-id="${record.id}">編集</button>
          <button class="delete" type="button" data-action="delete" data-id="${record.id}">削除</button>
        </div>
      </td>
    `;
    els.historyBody.appendChild(row);
  });

  els.historyBody.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.id;
      if (button.dataset.action === "edit") {
        editRecord(id);
      }
      if (button.dataset.action === "delete") {
        deleteRecord(id);
      }
    });
  });
}

function editRecord(id) {
  const record = state.records.find((item) => item.id === id);
  if (!record) {
    return;
  }

  state.editingId = id;
  els.recordDate.value = record.date;
  els.modeRadios.forEach((radio) => {
    radio.checked = radio.value === record.mode;
  });
  updateModeFields(record.mode);

  if (record.mode === "practice") {
    if (!state.stages.includes(record.stage)) {
      state.stages.push(record.stage);
      state.stages = normalizeStages(state.stages, state.records);
      renderStageOptions(record.stage);
    }
    els.stageSelect.value = record.stage;
  }

  if (record.mode === "shooting") {
    const level = String(record.score);
    els.shootingRadios.forEach((radio) => {
      radio.checked = radio.value === level;
    });
  } else {
    els.scoreInput.value = record.score;
  }

  els.noteInput.value = record.note || "";
  els.saveButton.textContent = "更新する";
  document.querySelector(".entry-panel").scrollIntoView({ behavior: "smooth", block: "start" });
}

function deleteRecord(id) {
  const record = state.records.find((item) => item.id === id);
  if (!record) {
    return;
  }

  const message = `${formatDisplayDate(record.date)}の記録を削除しますか？`;
  if (!window.confirm(message)) {
    return;
  }

  state.records = state.records.filter((item) => item.id !== id);
  if (state.editingId === id) {
    resetForm();
  }
  saveState();
  render();
}

function exportData() {
  const payload = {
    app: "math-game-growth-log",
    version: 1,
    exportedAt: new Date().toISOString(),
    stages: state.stages,
    records: state.records,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `math-game-growth-log-${toLocalDateValue(new Date())}.json`;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

function importData(event) {
  const file = event.target.files?.[0];
  if (!file) {
    return;
  }

  const reader = new FileReader();
  reader.addEventListener("load", () => {
    try {
      const payload = JSON.parse(String(reader.result || "{}"));
      const records = Array.isArray(payload.records) ? payload.records.filter(isValidRecord) : [];
      const stages = normalizeStages(payload.stages || records.map((record) => record.stage).filter(Boolean), records);

      if (!records.length && !window.confirm("記録が入っていないファイルです。現在の記録を空にしますか？")) {
        els.importInput.value = "";
        return;
      }

      if (state.records.length && !window.confirm("読み込むと現在の記録を置き換えます。よろしいですか？")) {
        els.importInput.value = "";
        return;
      }

      state.records = records;
      state.stages = stages;
      state.editingId = null;
      saveState();
      resetForm();
      render();
    } catch (error) {
      window.alert("読み込みできませんでした。JSONファイルを確認してください。");
    } finally {
      els.importInput.value = "";
    }
  });
  reader.readAsText(file);
}

function clearData() {
  if (!state.records.length) {
    return;
  }

  if (!window.confirm("すべての記録を削除しますか？")) {
    return;
  }

  state.records = [];
  state.editingId = null;
  saveState();
  resetForm();
  render();
}

function getFilteredRecords() {
  const mode = els.modeFilter.value;
  const stage = els.stageFilter.value;
  const range = els.rangeFilter.value;
  const cutoff = getCutoffDate(range);

  return state.records
    .filter((record) => {
      if (mode !== "all" && record.mode !== mode) {
        return false;
      }
      if (mode === "practice" && stage !== "all" && record.stage !== stage) {
        return false;
      }
      if (cutoff && parseLocalDate(record.date) < cutoff) {
        return false;
      }
      return true;
    })
    .sort(compareRecordsAsc);
}

function buildChartSeries() {
  const mode = els.modeFilter.value;
  const filtered = getFilteredRecords();

  if (mode === "all") {
    return Object.keys(MODE_LABELS).map((modeKey) => ({
      key: modeKey,
      label: MODE_LABELS[modeKey],
      color: MODE_COLORS[modeKey],
      points: toDailyAveragePoints(filtered.filter((record) => record.mode === modeKey)),
    }));
  }

  return [
    {
      key: mode,
      label: mode === "practice" && els.stageFilter.value !== "all" ? `${MODE_LABELS[mode]} ${els.stageFilter.value}` : MODE_LABELS[mode],
      color: MODE_COLORS[mode],
      points: toDailyAveragePoints(filtered),
    },
  ];
}

function toDailyAveragePoints(records) {
  const byDate = new Map();
  records.forEach((record) => {
    if (!byDate.has(record.date)) {
      byDate.set(record.date, []);
    }
    byDate.get(record.date).push(record.score);
  });

  return [...byDate.entries()]
    .map(([date, scores]) => ({
      date,
      value: mean(scores),
    }))
    .sort((a, b) => a.date.localeCompare(b.date));
}

function drawChartGrid(ctx, width, height, padding, yMax) {
  const plotWidth = width - padding.left - padding.right;
  const plotHeight = height - padding.top - padding.bottom;
  ctx.save();
  ctx.lineWidth = 1;
  ctx.strokeStyle = "#dbe2dc";
  ctx.fillStyle = "#65717d";
  ctx.font = "12px sans-serif";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";

  for (let i = 0; i <= 4; i += 1) {
    const value = (yMax / 4) * i;
    const y = padding.top + plotHeight - (value / yMax) * plotHeight;
    ctx.beginPath();
    ctx.moveTo(padding.left, y);
    ctx.lineTo(padding.left + plotWidth, y);
    ctx.stroke();
    ctx.fillText(formatScore(value), padding.left - 8, y);
  }

  ctx.strokeStyle = "#9ca7a0";
  ctx.beginPath();
  ctx.moveTo(padding.left, padding.top);
  ctx.lineTo(padding.left, height - padding.bottom);
  ctx.lineTo(width - padding.right, height - padding.bottom);
  ctx.stroke();
  ctx.restore();
}

function drawSeries(ctx, series, allDates, yMax, padding, plotWidth, plotHeight) {
  if (!series.points.length) {
    return;
  }

  const xForDate = (date) => {
    const index = allDates.indexOf(date);
    if (allDates.length === 1) {
      return padding.left + plotWidth / 2;
    }
    return padding.left + (index / (allDates.length - 1)) * plotWidth;
  };
  const yForValue = (value) => padding.top + plotHeight - (value / yMax) * plotHeight;

  ctx.save();
  ctx.strokeStyle = series.color;
  ctx.fillStyle = series.color;
  ctx.lineWidth = 3;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  ctx.beginPath();
  series.points.forEach((point, index) => {
    const x = xForDate(point.date);
    const y = yForValue(point.value);
    if (index === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  });
  ctx.stroke();

  series.points.forEach((point) => {
    const x = xForDate(point.date);
    const y = yForValue(point.value);
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#ffffff";
    ctx.stroke();
    ctx.strokeStyle = series.color;
  });
  ctx.restore();
}

function drawXAxisLabels(ctx, allDates, padding, plotWidth, height) {
  const labelCount = Math.min(5, allDates.length);
  const indexes = new Set();

  if (labelCount === 1) {
    indexes.add(0);
  } else {
    for (let i = 0; i < labelCount; i += 1) {
      indexes.add(Math.round((i / (labelCount - 1)) * (allDates.length - 1)));
    }
  }

  ctx.save();
  ctx.fillStyle = "#65717d";
  ctx.font = "12px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "top";

  indexes.forEach((index) => {
    const date = allDates[index];
    const x = allDates.length === 1 ? padding.left + plotWidth / 2 : padding.left + (index / (allDates.length - 1)) * plotWidth;
    ctx.fillText(formatShortDate(date), x, height - padding.bottom + 14);
  });
  ctx.restore();
}

function getSelectedMode() {
  return els.modeRadios.find((radio) => radio.checked)?.value || "practice";
}

function getSelectedShootingLevel() {
  return els.shootingRadios.find((radio) => radio.checked)?.value || "0.5";
}

function getRecordContext(record) {
  if (record.mode === "practice") {
    return record.stage || "ステージ未設定";
  }
  if (record.mode === "shooting") {
    return SHOOTING_LABELS[String(record.score)] || `レベル ${record.score}`;
  }
  return "挑戦";
}

function formatRecordScore(record) {
  if (record.mode === "shooting") {
    return `Lv ${formatScore(record.score)}`;
  }
  return formatScore(record.score);
}

function getFilterLabel() {
  const mode = els.modeFilter.value;
  if (mode === "practice" && els.stageFilter.value !== "all") {
    return `${MODE_LABELS[mode]} ${els.stageFilter.value}`;
  }
  return mode === "all" ? "すべての記録" : MODE_LABELS[mode];
}

function getRangeLabel() {
  const value = els.rangeFilter.value;
  if (value === "all") {
    return "全期間";
  }
  return `直近${value}日`;
}

function getCutoffDate(range) {
  if (range === "all") {
    return null;
  }
  const days = Number(range);
  const today = parseLocalDate(toLocalDateValue(new Date()));
  today.setDate(today.getDate() - days + 1);
  return today;
}

function getSelectedChartFloor() {
  const mode = els.modeFilter.value;
  if (mode === "shooting") {
    return 5;
  }
  return 10;
}

function getNiceMax(value) {
  if (value <= 3) {
    return 3;
  }
  if (value <= 10) {
    return 10;
  }
  const magnitude = 10 ** Math.floor(Math.log10(value));
  const normalized = value / magnitude;
  const niceNormalized = normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10;
  return niceNormalized * magnitude;
}

function mean(values) {
  const numeric = values.filter((value) => Number.isFinite(value));
  if (!numeric.length) {
    return null;
  }
  return numeric.reduce((sum, value) => sum + value, 0) / numeric.length;
}

function formatScore(value) {
  if (!Number.isFinite(value)) {
    return "-";
  }
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

function toLocalDateValue(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseLocalDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function formatDisplayDate(value) {
  return value.replaceAll("-", "/");
}

function formatShortDate(value) {
  const [, month, day] = value.split("-");
  return `${Number(month)}/${Number(day)}`;
}

function createId() {
  if (crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function normalizeStages(stages, records = []) {
  const usedStages = new Set(records.filter((record) => record.mode === "practice").map((record) => record.stage).filter(Boolean));
  const normalized = [...DEFAULT_STAGES, ...usedStages, ...stages]
    .map((stage) => String(stage || "").trim())
    .filter(Boolean)
    .filter((stage) => !LEGACY_DEFAULT_STAGES.includes(stage) || usedStages.has(stage))
    .filter((stage, index, array) => array.findIndex((item) => item.localeCompare(stage, "ja", { sensitivity: "base" }) === 0) === index)
    .sort((a, b) => a.localeCompare(b, "ja", { numeric: true }));
  return normalized.length ? normalized : [...DEFAULT_STAGES];
}

function isValidRecord(record) {
  if (!record || typeof record !== "object") {
    return false;
  }

  return (
    typeof record.id === "string" &&
    typeof record.date === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(record.date) &&
    Object.prototype.hasOwnProperty.call(MODE_LABELS, record.mode) &&
    Number.isFinite(Number(record.score))
  );
}

function compareRecordsAsc(a, b) {
  return a.date.localeCompare(b.date) || String(a.createdAt || "").localeCompare(String(b.createdAt || ""));
}

function compareRecordsDesc(a, b) {
  return b.date.localeCompare(a.date) || String(b.createdAt || "").localeCompare(String(a.createdAt || ""));
}

function uniqueDates(dates) {
  return [...new Set(dates)].sort((a, b) => a.localeCompare(b));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

initialize();
