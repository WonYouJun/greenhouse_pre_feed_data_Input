import {
  DESIGN_CODE_OPTIONS,
  FIELD_DEFAULTS,
  GUTTER_ORTHOGONAL_OPTIONS,
  REGION_GROUPS,
  REGION_PRESETS,
  SOIL_TYPE_OPTIONS,
  createDefaultFormData,
  type Lang,
  type SiteFormData,
} from '../data/formSchema';
import { FIELD_SPECS, UI_COPY } from '../data/i18n';

function safeJsonForHtml(obj: unknown): string {
  return JSON.stringify(obj).replace(/</g, '\\u003c').replace(/>/g, '\\u003e');
}

export function buildStandaloneHtml(initialData: SiteFormData, initialLang: Lang): string {
  const defaultTemplate = createDefaultFormData();
  const embeddedConfig = {
    initialData,
    defaultTemplate,
    fieldDefaults: FIELD_DEFAULTS,
    initialLang,
    designCodes: DESIGN_CODE_OPTIONS,
    regionGroups: REGION_GROUPS,
    regionPresets: REGION_PRESETS,
    soilTypes: SOIL_TYPE_OPTIONS,
    gutterOptions: GUTTER_ORTHOGONAL_OPTIONS,
    fieldSpecs: FIELD_SPECS,
    uiCopy: {
      ko: {
        ...UI_COPY.ko,
        presetLockedText:
          '현재 [{preset}] 대표 지역 프리셋 기본값이 자동 적용되어 있습니다. 직접 입력·수정이 필요하면 상단 지역 프리셋에서 [CUSTOM]을 선택하세요.',
        validationSummaryText: '회신 전 확인 필요: 미입력 또는 점검 항목 {count}건',
        toastSavedJsonText: '회신용 JSON 저장 완료: {name}',
        toastSavedCsvText: '엑셀용 CSV 저장 완료: {name}',
      },
      en: {
        ...UI_COPY.en,
        presetLockedText:
          'Region preset [{preset}] defaults are automatically applied and locked. Select [CUSTOM] in Region Preset above to enable manual editing.',
        validationSummaryText: 'Pre-submission check: {count} missing or flagged item(s)',
        toastSavedJsonText: 'Saved JSON reply file: {name}',
        toastSavedCsvText: 'Saved CSV Excel file: {name}',
      },
    },
  };

  return `<!DOCTYPE html>
<html lang="${initialLang}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>온실 Pre-FEED 부지·기준 데이터 입력 양식 | Greenhouse Pre-FEED Input Form</title>
<style>
  :root {
    --primary: #0f4c5c;
    --primary-hover: #0b3a46;
    --primary-soft: #eef6f8;
    --bg: #f8fafc;
    --surface: #ffffff;
    --border: #cbd5e1;
    --border-light: #e2e8f0;
    --text: #0f172a;
    --text-muted: #475569;
    --text-subtle: #64748b;
    --warn-bg: #fffbeb;
    --warn-text: #92400e;
    --ok-bg: #f0fdf4;
    --ok-text: #166534;
    --danger: #b91c1c;
    --sans: "Pretendard", "Apple SD Gothic Neo", "Malgun Gothic", "Segoe UI", system-ui, -apple-system, sans-serif;
    --mono: ui-monospace, "Cascadia Mono", "Consolas", "SFMono-Regular", monospace;
  }
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body {
    margin: 0;
    background: var(--bg);
    color: var(--text);
    font-family: var(--sans);
    font-size: 14px;
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
  }
  .mono { font-family: var(--mono); font-variant-numeric: tabular-nums; }

  /* Header */
  .topbar {
    background: var(--primary);
    color: #ffffff;
    border-bottom: 1px solid #09323d;
  }
  .topbar-inner {
    max-width: 1180px;
    margin: 0 auto;
    padding: 14px 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    flex-wrap: wrap;
  }
  .brand {
    font-size: 17px;
    font-weight: 700;
    letter-spacing: -0.01em;
    white-space: nowrap;
  }
  .nav-links {
    display: flex;
    align-items: center;
    gap: 20px;
    flex-wrap: wrap;
  }
  .nav-links a {
    color: #e2e8f0;
    text-decoration: none;
    font-size: 13px;
    font-weight: 500;
    white-space: nowrap;
  }
  .nav-links a:hover { color: #ffffff; text-decoration: underline; }

  .container {
    max-width: 1180px;
    margin: 0 auto;
    padding: 24px;
  }

  /* Toolbar */
  .toolbar {
    background: var(--surface);
    border: 1px solid var(--border-light);
    border-radius: 8px;
    padding: 14px 18px;
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    flex-wrap: wrap;
  }
  .toolbar-meta { display: flex; flex-direction: column; gap: 2px; }
  .toolbar-sub { font-size: 13px; color: var(--text-muted); }
  .toolbar-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }

  /* Buttons */
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 8px 14px;
    border-radius: 6px;
    font-family: var(--sans);
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--text);
    white-space: nowrap;
    transition: background-color 150ms ease, border-color 150ms ease;
  }
  .btn:hover { background: #f1f5f9; }
  .btn:focus-visible { outline: 2px solid var(--primary); outline-offset: 2px; }
  .btn-primary { background: var(--primary); border-color: var(--primary); color: #ffffff; }
  .btn-primary:hover { background: var(--primary-hover); }
  .btn:disabled, .btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
  .btn-subtle { background: #f8fafc; color: var(--text-muted); }
  .btn-danger-outline {
    color: var(--danger);
    border-color: #fecaca;
    background: #ffffff;
    padding: 6px 10px;
    font-size: 12px;
  }
  .btn-danger-outline:hover { background: #fef2f2; }

  /* Banners */
  .status-banner {
    border-radius: 8px;
    padding: 12px 16px;
    margin-bottom: 20px;
    font-size: 13px;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
  }
  .status-warn { background: var(--warn-bg); border: 1px solid #fcd34d; color: var(--warn-text); }
  .status-ok { background: var(--ok-bg); border: 1px solid #86efac; color: var(--ok-text); }
  .status-info { background: var(--primary-soft); border: 1px solid #b6d8e0; color: #0b3a46; margin-bottom: 16px; }

  /* Section Cards */
  .section-card {
    background: var(--surface);
    border: 1px solid var(--border-light);
    border-radius: 8px;
    padding: 22px 24px;
    margin-bottom: 20px;
  }
  .section-head {
    border-bottom: 1px solid var(--border-light);
    padding-bottom: 12px;
    margin-bottom: 18px;
  }
  .section-title { margin: 0; font-size: 16px; font-weight: 700; color: var(--primary); }
  .section-desc { margin: 4px 0 0; font-size: 13px; color: var(--text-muted); }

  /* Field Rows */
  .field-grid { display: flex; flex-direction: column; gap: 14px; }
  .field-row {
    display: grid;
    grid-template-columns: minmax(220px, 255px) minmax(200px, 240px) 78px 1fr;
    gap: 12px;
    align-items: start;
    padding-bottom: 14px;
    border-bottom: 1px solid #f1f5f9;
  }
  .field-row:last-child { border-bottom: none; padding-bottom: 0; }
  .field-label-col { display: flex; flex-direction: column; gap: 3px; padding-top: 6px; }
  .field-label-wrap { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
  .field-label { font-size: 13.5px; font-weight: 600; color: var(--text); }
  .field-key { font-family: var(--mono); font-size: 11.5px; color: var(--text-subtle); }
  .tag-default {
    font-family: var(--mono);
    font-size: 10px;
    font-weight: 700;
    padding: 2px 6px;
    border-radius: 3px;
    border: 1px solid rgba(15, 76, 92, 0.3);
    background: var(--primary-soft);
    color: var(--primary);
    line-height: 1.1;
  }
  .tag-auto {
    font-family: var(--mono);
    font-size: 10px;
    font-weight: 700;
    padding: 2px 6px;
    border-radius: 3px;
    border: 1px solid #cbd5e1;
    background: #f1f5f9;
    color: #334155;
    line-height: 1.1;
  }
  .field-input-col { display: flex; flex-direction: column; gap: 4px; }
  input[type="text"],
  input[type="number"],
  input[type="date"],
  select {
    width: 100%;
    height: 38px;
    padding: 6px 10px;
    border: 1px solid var(--border);
    border-radius: 6px;
    font-family: var(--sans);
    font-size: 13.5px;
    color: var(--text);
    background: #ffffff;
  }
  input[type="number"] { font-family: var(--mono); font-variant-numeric: tabular-nums; }
  input:focus, select:focus {
    outline: none;
    border-color: var(--primary);
    box-shadow: 0 0 0 2px rgba(15, 76, 92, 0.14);
  }
  input.is-missing, select.is-missing { border-color: #d97706; background: #fffdf5; }
  input[readonly], select.is-locked {
    background: #f1f5f9;
    color: #334155;
    border-color: #cbd5e1;
    cursor: not-allowed;
  }
  .unit-box {
    height: 38px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: var(--mono);
    font-size: 12px;
    font-weight: 600;
    color: var(--primary);
    background: #f1f5f9;
    border-radius: 6px;
    padding: 0 8px;
    text-align: center;
  }
  .guide-col { padding-top: 6px; display: flex; flex-direction: column; gap: 3px; }
  .guide-text { font-size: 12.5px; color: var(--text-muted); }
  .warn-text { font-size: 12px; font-weight: 600; color: #b45309; }

  /* Checkbox row */
  .checkbox-wrap {
    min-height: 38px;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 6px 10px;
    border: 1px solid var(--border);
    border-radius: 6px;
    background: #ffffff;
    cursor: pointer;
    font-size: 13px;
    font-weight: 500;
  }
  .checkbox-wrap.is-locked { background: #f1f5f9; cursor: not-allowed; }
  .checkbox-wrap input[type="checkbox"] { width: 16px; height: 16px; accent-color: var(--primary); margin: 0; }

  /* Crop Mix Table */
  .crop-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
    margin-bottom: 10px;
  }
  .table-scroll { overflow-x: auto; }
  .crop-table { width: 100%; min-width: 780px; border-collapse: collapse; margin-bottom: 10px; }
  .crop-table th {
    text-align: left;
    font-size: 12px;
    font-weight: 600;
    color: var(--text-muted);
    padding: 8px 8px;
    background: #f8fafc;
    border-top: 1px solid var(--border-light);
    border-bottom: 1px solid var(--border-light);
  }
  .crop-table td { padding: 8px 8px; border-bottom: 1px solid #f1f5f9; vertical-align: middle; }
  .crop-footer { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; font-size: 13px; }

  /* Sign-off Grid */
  .signoff-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
  .signoff-field { display: flex; flex-direction: column; gap: 6px; }
  .signoff-field label { font-size: 13px; font-weight: 600; color: var(--text); }

  /* Action Bar */
  .action-bar {
    background: var(--surface);
    border: 1px solid var(--border-light);
    border-radius: 8px;
    padding: 18px 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
    margin-bottom: 24px;
  }
  .action-group { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }

  /* Toast & Modal */
  .toast {
    position: fixed;
    right: 20px;
    bottom: 20px;
    background: #0f172a;
    color: #ffffff;
    padding: 11px 16px;
    border-radius: 8px;
    font-size: 13px;
    font-weight: 500;
    box-shadow: 0 10px 25px rgba(15, 23, 42, 0.18);
    z-index: 60;
    display: none;
  }
  .toast.show { display: block; }

  .modal-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(15, 23, 42, 0.45);
    display: none;
    align-items: center;
    justify-content: center;
    padding: 16px;
    z-index: 70;
  }
  .modal-backdrop.open { display: flex; }
  .modal-box {
    background: #ffffff;
    border: 1px solid var(--border-light);
    border-radius: 8px;
    max-width: 520px;
    width: 100%;
    padding: 22px;
    box-shadow: 0 20px 40px rgba(15, 23, 42, 0.2);
  }
  .modal-title { margin: 0 0 8px; font-size: 16px; font-weight: 700; color: var(--text); }
  .modal-desc { margin: 0 0 12px; font-size: 13px; color: var(--text-muted); }
  .modal-list { max-height: 210px; overflow-y: auto; margin: 0 0 16px; padding-left: 18px; font-size: 12.5px; color: #92400e; }
  .modal-actions { display: flex; justify-content: flex-end; gap: 10px; }

  .print-only { display: none; }

  @media (max-width: 900px) {
    .field-row { grid-template-columns: 1fr; gap: 6px; }
    .unit-box { justify-content: flex-start; width: fit-content; height: 28px; }
    .signoff-grid { grid-template-columns: 1fr; }
  }

  /* A4 Portrait Print / Offline Handwriting Form */
  @page { size: A4 portrait; margin: 12mm 13mm; }
  @media print {
    body { background: #ffffff !important; color: #000000 !important; font-size: 10pt; line-height: 1.35; }
    .no-print { display: none !important; }
    .print-only { display: block !important; }
    .topbar { background: #ffffff !important; color: #0f4c5c !important; border-bottom: 2px solid #0f4c5c !important; }
    .topbar-inner { padding: 0 0 6px 0 !important; }
    .brand { font-size: 14pt !important; color: #0f4c5c !important; }
    .container { max-width: 100% !important; padding: 0 !important; }
    .print-doc-meta { margin: 6px 0 10px 0; font-size: 8.5pt; color: #334155; border-bottom: 1px solid #cbd5e1; padding-bottom: 5px; }

    .section-card {
      border: 1px solid #94a3b8 !important;
      border-radius: 0 !important;
      padding: 10px 12px !important;
      margin-bottom: 10px !important;
      break-inside: avoid;
      page-break-inside: avoid;
      background: #ffffff !important;
    }
    .section-head { padding-bottom: 5px !important; margin-bottom: 8px !important; border-bottom: 1px solid #94a3b8 !important; }
    .section-title { font-size: 11pt !important; color: #0f4c5c !important; }
    .section-desc { font-size: 8.5pt !important; color: #475569 !important; }

    .field-grid { gap: 6px !important; }
    .field-row {
      grid-template-columns: 180px 170px 54px 1fr !important;
      gap: 8px !important;
      padding-bottom: 6px !important;
      border-bottom: 1px solid #e2e8f0 !important;
      align-items: center !important;
    }
    .field-label-col { padding-top: 0 !important; }
    .field-label { font-size: 9.2pt !important; }
    .field-key { font-size: 7.8pt !important; color: #475569 !important; }

    input[type="text"],
    input[type="number"],
    input[type="date"],
    select {
      height: 24px !important;
      padding: 1px 4px !important;
      border: none !important;
      border-bottom: 1px solid #334155 !important;
      border-radius: 0 !important;
      background: #ffffff !important;
      color: #000000 !important;
      font-size: 9pt !important;
      appearance: none !important;
      -webkit-appearance: none !important;
      box-shadow: none !important;
    }
    .unit-box {
      height: 22px !important;
      background: #ffffff !important;
      border: 1px solid #cbd5e1 !important;
      border-radius: 2px !important;
      color: #0f172a !important;
      font-size: 8pt !important;
    }
    .guide-col { padding-top: 0 !important; }
    .guide-text { font-size: 8pt !important; color: #475569 !important; }
    .warn-text { display: none !important; }

    .screen-checkbox { display: none !important; }
    .print-checkbox-row {
      display: flex !important;
      align-items: center;
      gap: 12px;
      font-size: 9pt;
      min-height: 24px;
      border-bottom: 1px solid #334155;
    }
    .print-select-options { display: block !important; font-size: 7.2pt; color: #475569; margin-top: 2px; line-height: 1.2; }

    .table-scroll { overflow: visible !important; }
    .crop-table { min-width: 0 !important; width: 100% !important; }
    .crop-table th, .crop-table td { padding: 4px 5px !important; border: 1px solid #cbd5e1 !important; font-size: 8.5pt !important; }
    .crop-table input { border-bottom: none !important; height: 20px !important; }
    .signoff-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 10px 16px !important; }
    .print-signature-box {
      display: flex !important;
      align-items: flex-end;
      justify-content: space-between;
      border: 1px solid #64748b;
      height: 44px;
      padding: 4px 8px;
      margin-top: 8px;
      font-size: 8.5pt;
      color: #475569;
    }
  }
</style>
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <div class="brand" id="ui-brand"></div>
      <nav class="nav-links no-print">
        <a href="#sec-1" id="nav-1"></a>
        <a href="#sec-3" id="nav-2"></a>
        <a href="#sec-5" id="nav-3"></a>
        <a href="#sec-8" id="nav-4"></a>
      </nav>
    </div>
  </header>

  <main class="container">
    <div class="print-only print-doc-meta" id="ui-print-meta"></div>

    <div class="toolbar no-print">
      <div class="toolbar-meta">
        <strong id="ui-doc-sub"></strong>
        <span class="toolbar-sub" id="ui-doc-tagline"></span>
      </div>
      <div class="toolbar-actions">
        <button type="button" class="btn btn-subtle" id="btn-lang"></button>
        <button type="button" class="btn btn-subtle" id="btn-reset"></button>
      </div>
    </div>

    <div id="validation-banner" class="status-banner status-warn no-print">
      <div id="validation-banner-text"></div>
    </div>

    <!-- 01 -->
    <section class="section-card" id="sec-1">
      <div class="section-head">
        <h2 class="section-title" id="sec1-title"></h2>
        <p class="section-desc" id="sec1-desc"></p>
      </div>
      <div class="field-grid" id="sec1-fields"></div>
    </section>

    <!-- 02 -->
    <section class="section-card" id="sec-2">
      <div class="section-head">
        <h2 class="section-title" id="sec2-title"></h2>
        <p class="section-desc" id="sec2-desc"></p>
      </div>
      <div id="preset-banner" class="status-banner status-info no-print"></div>
      <div class="field-grid" id="sec2-fields"></div>
    </section>

    <!-- 03 -->
    <section class="section-card" id="sec-3">
      <div class="section-head">
        <h2 class="section-title" id="sec3-title"></h2>
        <p class="section-desc" id="sec3-desc"></p>
      </div>
      <div class="crop-head">
        <div>
          <strong id="crop-title"></strong>
          <div class="guide-text" id="crop-guide"></div>
        </div>
        <button type="button" class="btn no-print" id="btn-add-crop"></button>
      </div>
      <div class="table-scroll">
        <table class="crop-table">
          <thead>
            <tr>
              <th style="width:36px;">#</th>
              <th id="th-crop-name"></th>
              <th id="th-crop-ratio" style="width:130px;"></th>
              <th id="th-crop-density" style="width:155px;"></th>
              <th id="th-crop-water" style="width:175px;"></th>
              <th id="th-crop-night" style="width:160px;"></th>
              <th class="no-print" style="width:76px;"></th>
            </tr>
          </thead>
          <tbody id="crop-tbody"></tbody>
        </table>
      </div>
      <div class="crop-footer">
        <span class="mono" id="crop-sum-display"></span>
        <span class="warn-text no-print" id="crop-warn-display"></span>
      </div>
    </section>

    <!-- 04 -->
    <section class="section-card" id="sec-4">
      <div class="section-head">
        <h2 class="section-title" id="sec4-title"></h2>
        <p class="section-desc" id="sec4-desc"></p>
      </div>
      <div class="field-grid" id="sec4-fields"></div>
    </section>

    <!-- 05 -->
    <section class="section-card" id="sec-5">
      <div class="section-head">
        <h2 class="section-title" id="sec5-title"></h2>
        <p class="section-desc" id="sec5-desc"></p>
      </div>
      <div class="field-grid" id="sec5-fields"></div>
    </section>

    <!-- 06 -->
    <section class="section-card" id="sec-6">
      <div class="section-head">
        <h2 class="section-title" id="sec6-title"></h2>
        <p class="section-desc" id="sec6-desc"></p>
      </div>
      <div class="field-grid" id="sec6-fields"></div>
    </section>

    <!-- 07 -->
    <section class="section-card" id="sec-7">
      <div class="section-head">
        <h2 class="section-title" id="sec7-title"></h2>
        <p class="section-desc" id="sec7-desc"></p>
      </div>
      <div class="field-grid" id="sec7-fields"></div>
    </section>

    <!-- 08 -->
    <section class="section-card" id="sec-8">
      <div class="section-head">
        <h2 class="section-title" id="sec8-title"></h2>
        <p class="section-desc" id="sec8-desc"></p>
      </div>
      <div class="signoff-grid">
        <div class="signoff-field">
          <label for="f-respondent_name" id="lbl-resp-name"></label>
          <input type="text" id="f-respondent_name" />
        </div>
        <div class="signoff-field">
          <label for="f-respondent_org" id="lbl-resp-org"></label>
          <input type="text" id="f-respondent_org" />
        </div>
        <div class="signoff-field">
          <label for="f-respondent_contact" id="lbl-resp-contact"></label>
          <input type="text" id="f-respondent_contact" />
        </div>
        <div class="signoff-field">
          <label for="f-respondent_date" id="lbl-resp-date"></label>
          <input type="date" id="f-respondent_date" />
        </div>
      </div>
      <div class="print-only print-signature-box">
        <span id="lbl-resp-sign"></span>
        <span>(Sign / Stamp)</span>
      </div>
    </section>

    <!-- Bottom Toolbar -->
    <div class="action-bar no-print">
      <div class="action-group">
        <button type="button" class="btn btn-primary" id="btn-save-json"></button>
        <button type="button" class="btn" id="btn-save-csv"></button>
        <button type="button" class="btn" id="btn-load-json"></button>
        <input type="file" id="file-json-input" accept=".json,application/json" style="display:none" />
      </div>
      <div class="action-group">
        <button type="button" class="btn" id="btn-print"></button>
      </div>
    </div>
  </main>

  <div class="toast no-print" id="toast"></div>

  <div class="modal-backdrop no-print" id="warn-modal" role="dialog" aria-modal="true">
    <div class="modal-box">
      <h3 class="modal-title" id="modal-title"></h3>
      <p class="modal-desc" id="modal-desc"></p>
      <ul class="modal-list" id="modal-list"></ul>
      <div class="modal-actions">
        <button type="button" class="btn" id="modal-review"></button>
        <button type="button" class="btn btn-primary" id="modal-proceed"></button>
      </div>
    </div>
  </div>

<script>
(function() {
  const CFG = ${safeJsonForHtml(embeddedConfig)};
  let state = JSON.parse(JSON.stringify(CFG.initialData));
  let lang = CFG.initialLang || 'ko';
  let pendingExportType = null;
  let isSendingJson = false;

  function T() { return CFG.uiCopy[lang]; }
  function F(k) {
    const s = CFG.fieldSpecs[k];
    return {
      label: lang === 'ko' ? s.label_ko : s.label_en,
      unit: lang === 'ko' ? s.unit_ko : s.unit_en,
      guide: lang === 'ko' ? s.guide_ko : s.guide_en,
      placeholder: lang === 'ko' ? s.placeholder_ko : s.placeholder_en
    };
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
  }

  function sanitizeSlug(name) {
    const t = String(name || '').trim();
    if (!t) return 'untitled';
    return t.replace(/[\\\\/:*?"<>|]/g, '_').replace(/\\s+/g, '_').replace(/_+/g, '_').replace(/^_+|_+$/g, '') || 'untitled';
  }

  function validate() {
    const missing = new Set();
    const issues = [];
    const req = [
      ['geo_site_name', '프로젝트/부지명', 'Project / Site Name'],
      ['ref_design_code', '설계 기준', 'Design Code'],
      ['W_site', '부지 폭', 'Site Width'],
      ['L_site', '부지 길이', 'Site Length'],
      ['gh_area_m2', '온실 바닥면적', 'Greenhouse Floor Area'],
      ['elevation_m', '부지 표고', 'Site Elevation'],
      ['geo_wind_ms', '설계 풍속', 'Design Wind Speed'],
      ['geo_snow_kpa', '지상 적설하중', 'Ground Snow Load'],
      ['geo_rain_2yr_mm', '2년 빈도 강우량', '2-yr Rainfall'],
      ['geo_rain_10yr_mm', '10년 빈도 강우량', '10-yr Rainfall'],
      ['geo_temp_min_c', '외기 최저온도', 'Min Outdoor Temp'],
      ['geo_temp_max_c', '외기 최고온도', 'Max Outdoor Temp'],
      ['geo_soil_type', '토질 유형', 'Soil Type'],
      ['design_summer_temp_c', '하절기 설계 외기온도', 'Summer Design Temp'],
      ['design_summer_rh_pct', '하절기 설계 외기습도', 'Summer Design RH'],
      ['max_solar_wm2', '최대 일사량', 'Max Solar Irradiance'],
      ['design_winter_min_temp_c', '동절기 설계 최저외기온도', 'Winter Design Min Temp'],
      ['arch_span_m', '스팬 폭', 'Arch Span Width'],
      ['arch_section_m', '섹션 간격', 'Section Spacing'],
      ['eave_height_m', '측고', 'Eave Height'],
      ['roof_height_m', '지붕고', 'Roof Height'],
      ['arch_gutter_per_span', 'Span당 재배 거터 수', 'Gutters per Span'],
      ['load_dead_kpa', '고정하중 기준', 'Dead Load'],
      ['load_crop_kpa', '작물하중 기준', 'Crop Load'],
      ['load_maint_kpa', '유지보수 활하중 기준', 'Maintenance Live Load'],
      ['gust_factor', '돌풍 계수', 'Gust Factor'],
      ['ref_raw_buffer_days', '원수 탱크 비상 저류 일수', 'Raw Buffer Days'],
      ['ref_runoff_coeff', '지붕 유출 계수', 'Runoff Coefficient'],
      ['ref_first_flush_mm', '초기우수 배제 두께', 'First Flush Depth'],
      ['ref_irrig_hours_day', '일일 가동 관수 시간', 'Daily Irrigation Hours'],
      ['ref_pump_safety_factor', '관수 펌프 안전율', 'Pump Safety Factor'],
      ['ref_pipe_max_vel_ms', '메인 배관 최대 허용 유속', 'Max Pipe Velocity'],
      ['ref_t_in_cool_c', '실내 냉방 설계 온도', 'Indoor Cooling Design Temp'],
      ['ref_rh_in_cool_pct', '실내 냉방 설계 습도', 'Indoor Cooling Design RH'],
      ['ref_t_target_cool_c', '냉방 목표 온도', 'Cooling Target Temp'],
      ['ref_rh_target_cool_pct', '냉방 목표 습도', 'Cooling Target RH'],
      ['ref_screen1_shade_ratio', '상부 스크린 차광률', 'Upper Screen Shade Ratio'],
      ['ref_tau_glass', '피복재(유리) 투과율', 'Glass Transmittance'],
      ['ref_f_heat', '일사 열획득 전환 계수', 'Solar Heat Factor'],
      ['q_cond_sensible_wm2', '외피 전도 현열 부하', 'Conduction Sensible Load'],
      ['ref_crop_transp_wm2', '작물 증산 잠열 부하', 'Crop Transpiration Latent Load'],
      ['ref_hp_unit_rt', '히트펌프 1대당 정격 용량', 'HP Unit Capacity'],
      ['ref_hp_redundancy', '히트펌프 예비 대수', 'HP Redundancy'],
      ['ref_vent_area_ratio', '천창 환기창 개구 면적비', 'Vent Area Ratio'],
      ['ref_vent_max_angle', '천창 최대 개방 각도', 'Max Vent Angle'],
      ['ref_u_value_wm2k', '외피 평균 열관류율', 'Envelope U-Value'],
      ['ref_infiltration_ach', '틈새 환기 횟수', 'Infiltration ACH'],
      ['ref_heat_safety_factor', '보일러 용량 안전율', 'Heating Safety Factor'],
      ['ref_buffer_tank_hr', '온수 축열조 버퍼 시간', 'Buffer Tank Hours'],
      ['ref_buffer_dt_c', '축열조 설계 온도차', 'Buffer Tank Delta-T'],
      ['ref_emer_load_kw', '비상 필수 부하', 'Emergency Essential Load'],
      ['ref_emer_hours', '비상 운전 지속 시간', 'Emergency Runtime Hours'],
      ['ref_gen_load_factor', '비상발전기 부하율', 'Generator Load Factor'],
      ['ref_fuel_spec_l_kwh', '발전기 비연료 소비율', 'Fuel Spec Consumption']
    ];
    req.forEach(([k, lko, len]) => {
      if (!String(state[k] ?? '').trim()) {
        missing.add(k);
        issues.push(lang === 'ko' ? (lko + ' (' + k + ') 값이 비어 있습니다.') : (len + ' (' + k + ') is required.'));
      }
    });

    const tMin = parseFloat(state.geo_temp_min_c);
    const tMax = parseFloat(state.geo_temp_max_c);
    if (!isNaN(tMin) && !isNaN(tMax) && tMin >= tMax) {
      issues.push(lang === 'ko' ? '외기 최저온도는 최고온도보다 낮아야 합니다.' : 'Min temp must be lower than max temp.');
    }
    const r2 = parseFloat(state.geo_rain_2yr_mm);
    const r10 = parseFloat(state.geo_rain_10yr_mm);
    if (!isNaN(r2) && !isNaN(r10) && r10 < r2) {
      issues.push(lang === 'ko' ? '10년 빈도 강우량은 2년 빈도 강우량 이상이어야 합니다.' : '10-yr rainfall must be >= 2-yr rainfall.');
    }
    const eave = parseFloat(state.eave_height_m);
    const roof = parseFloat(state.roof_height_m);
    if (!isNaN(eave) && !isNaN(roof) && roof <= eave) {
      issues.push(lang === 'ko' ? '지붕고는 측고보다 높아야 합니다.' : 'Roof height must exceed eave height.');
    }

    let cropSum = 0;
    let badCrop = false;
    if (!state.crop_mix || state.crop_mix.length === 0) {
      badCrop = true;
      issues.push(lang === 'ko' ? '작물 배합 계획을 1개 이상 입력해 주세요.' : 'Add at least one crop entry.');
    } else {
      state.crop_mix.forEach(c => {
        const p = parseFloat(c.area_ratio_pct);
        const d = parseFloat(c.plant_density);
        const w = parseFloat(c.water_unit_l_plant_day);
        const tn = parseFloat(c.target_night_temp_c);
        if (!String(c.crop_name || '').trim() || isNaN(p) || isNaN(d) || isNaN(w) || isNaN(tn)) {
          badCrop = true;
        }
        if (!isNaN(p)) cropSum += p;
      });
      if (badCrop) {
        issues.push(lang === 'ko' ? 'crop_mix 행의 작물명·비율·재식밀도·관수원단위·야간목표온도를 모두 입력해 주세요.' : 'Complete all 5 fields for every crop_mix row.');
      } else if (Math.abs(cropSum - 100) > 0.01) {
        issues.push(lang === 'ko' ? ('작물 비율 합계가 ' + cropSum.toFixed(1) + '%입니다 (100% 권장).') : ('Crop ratio sum is ' + cropSum.toFixed(1) + '% (100% expected).'));
      }
    }
    return { missing, issues, cropSum, badCrop };
  }

  function getFilteredPresets(code) {
    if (!code || code === 'ALL') return CFG.regionPresets;
    return CFG.regionPresets.filter(p => p.key === 'CUSTOM' || p.design_code === code);
  }

  function handleDesignCodeChange(code) {
    state.ref_design_code = code;
    const allowed = getFilteredPresets(code);
    if (!allowed.some(p => p.key === state.region_preset)) {
      state.region_preset = 'CUSTOM';
    }
    render();
  }

  function applyPreset(presetKey) {
    state.region_preset = presetKey;
    const found = CFG.regionPresets.find(p => p.key === presetKey);
    if (found && found.values) {
      Object.assign(state, found.values);
      if (!state.ref_design_code && found.design_code) {
        state.ref_design_code = found.design_code;
      }
    }
    render();
  }

  function renderPrintCheckbox(el, checked) {
    el.textContent = (checked ? '☑ TRUE' : '☐ TRUE') + '   /   ' + (!checked ? '☑ FALSE' : '☐ FALSE');
  }

  function createFieldRow(spec) {
    const f = F(spec.key);
    const { missing } = validate();
    const isMissing = missing.has(spec.key);
    const isLocked = spec.lockable && state.region_preset !== 'CUSTOM';
    const defVal = CFG.fieldDefaults[spec.key];
    const isDefault = defVal !== undefined && String(state[spec.key] ?? '').trim() === defVal;

    const row = document.createElement('div');
    row.className = 'field-row';
    row.dataset.rowKey = spec.key;

    const labelCol = document.createElement('div');
    labelCol.className = 'field-label-col';
    const labelWrap = document.createElement('div');
    labelWrap.className = 'field-label-wrap';
    const lbl = document.createElement('label');
    lbl.className = 'field-label';
    lbl.htmlFor = 'field-' + spec.key;
    lbl.textContent = f.label;
    labelWrap.appendChild(lbl);

    if (defVal !== undefined) {
      const badge = document.createElement('span');
      badge.className = 'tag-default no-print';
      badge.dataset.defaultBadge = spec.key;
      badge.textContent = T().defaultBadge;
      badge.style.display = isDefault ? 'inline-block' : 'none';
      labelWrap.appendChild(badge);
    }
    if (spec.autoOptional) {
      const ab = document.createElement('span');
      ab.className = 'tag-auto no-print';
      ab.textContent = T().autoBadge;
      labelWrap.appendChild(ab);
    }

    const keyEl = document.createElement('span');
    keyEl.className = 'field-key';
    keyEl.textContent = spec.key;
    labelCol.appendChild(labelWrap);
    labelCol.appendChild(keyEl);

    const inputCol = document.createElement('div');
    inputCol.className = 'field-input-col';

    if (spec.type === 'select') {
      const sel = document.createElement('select');
      sel.id = 'field-' + spec.key;
      if (isMissing) sel.classList.add('is-missing');
      if (isLocked) { sel.classList.add('is-locked'); sel.disabled = true; }
      (spec.options || []).forEach(opt => {
        const o = document.createElement('option');
        o.value = opt.value;
        o.textContent = lang === 'ko' ? opt.label_ko : opt.label_en;
        if (String(state[spec.key]) === opt.value) o.selected = true;
        sel.appendChild(o);
      });
      if (spec.groups && spec.groups.length > 0) {
        spec.groups.forEach(g => {
          const og = document.createElement('optgroup');
          og.label = lang === 'ko' ? g.label_ko : g.label_en;
          g.items.forEach(opt => {
            const o = document.createElement('option');
            o.value = opt.key;
            o.textContent = lang === 'ko' ? opt.label_ko : opt.label_en;
            if (state[spec.key] === opt.key) o.selected = true;
            og.appendChild(o);
          });
          sel.appendChild(og);
        });
      }
      sel.addEventListener('change', (e) => {
        if (spec.key === 'region_preset') {
          applyPreset(e.target.value);
        } else if (spec.key === 'ref_design_code') {
          handleDesignCodeChange(e.target.value);
        } else {
          state[spec.key] = e.target.value;
          updateValidationUI();
        }
      });
      inputCol.appendChild(sel);

      const printOpts = document.createElement('div');
      printOpts.className = 'print-only print-select-options';
      const allPrintVals = (spec.allKeys || (spec.options || []).map(o => o.value)).filter(Boolean);
      const optNames = allPrintVals.map(v => (String(state[spec.key]) === v ? '[v] ' : '[ ] ') + v).join('  ');
      printOpts.textContent = T().printSelectChoicesLabel + ': ' + optNames;
      inputCol.appendChild(printOpts);
    } else if (spec.type === 'checkbox') {
      const printBox = document.createElement('div');
      printBox.className = 'print-only print-checkbox-row';
      renderPrintCheckbox(printBox, Boolean(state[spec.key]));

      const wrap = document.createElement('label');
      wrap.className = 'checkbox-wrap screen-checkbox' + (isLocked ? ' is-locked' : '');
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.id = 'field-' + spec.key;
      cb.checked = Boolean(state[spec.key]);
      if (isLocked) cb.disabled = true;
      const txt = document.createElement('span');
      const trueLbl = spec.key === 'water_reg_flag' ? T().waterRegTrue : T().hailTrue;
      const falseLbl = spec.key === 'water_reg_flag' ? T().waterRegFalse : T().hailFalse;
      txt.textContent = cb.checked ? trueLbl : falseLbl;
      cb.addEventListener('change', (e) => {
        state[spec.key] = e.target.checked;
        txt.textContent = e.target.checked ? trueLbl : falseLbl;
        renderPrintCheckbox(printBox, state[spec.key]);
        updateValidationUI();
      });
      wrap.appendChild(cb);
      wrap.appendChild(txt);
      inputCol.appendChild(wrap);
      inputCol.appendChild(printBox);
    } else {
      const inp = document.createElement('input');
      inp.id = 'field-' + spec.key;
      inp.type = spec.type;
      if (spec.step) inp.step = spec.step;
      inp.value = state[spec.key] ?? '';
      inp.placeholder = f.placeholder;
      if (isMissing) inp.classList.add('is-missing');
      if (isLocked) inp.readOnly = true;
      inp.addEventListener('input', (e) => {
        state[spec.key] = e.target.value;
        if (spec.key === 'W_site' || spec.key === 'L_site') {
          const w = parseFloat(state.W_site);
          const l = parseFloat(state.L_site);
          if (!isNaN(w) && !isNaN(l) && w > 0 && l > 0) {
            state.gh_area_m2 = String(Math.round(w * l * 100) / 100);
            const ghEl = document.getElementById('field-gh_area_m2');
            if (ghEl) ghEl.value = state.gh_area_m2;
          }
        }
        updateValidationUI();
      });
      inputCol.appendChild(inp);
    }

    const unitCol = document.createElement('div');
    unitCol.className = 'unit-box';
    unitCol.textContent = f.unit;

    const guideCol = document.createElement('div');
    guideCol.className = 'guide-col';
    const guideText = document.createElement('span');
    guideText.className = 'guide-text';
    guideText.textContent = f.guide;
    guideCol.appendChild(guideText);
    if (isMissing) {
      const wt = document.createElement('span');
      wt.className = 'warn-text';
      wt.textContent = '▲ ' + T().missingTag;
      guideCol.appendChild(wt);
    }

    row.appendChild(labelCol);
    row.appendChild(inputCol);
    row.appendChild(unitCol);
    row.appendChild(guideCol);
    return row;
  }

  function renderSections() {
    const t = T();
    document.documentElement.lang = lang;
    document.getElementById('ui-brand').textContent = t.brandTitle;
    document.getElementById('nav-1').textContent = t.nav1;
    document.getElementById('nav-2').textContent = t.nav2;
    document.getElementById('nav-3').textContent = t.nav3;
    document.getElementById('nav-4').textContent = t.nav4;
    document.getElementById('ui-doc-sub').textContent = t.docSubtitle;
    document.getElementById('ui-doc-tagline').textContent = t.docTagline;
    document.getElementById('ui-print-meta').textContent = t.printHeaderNote + ' | Ref: ' + (state.geo_site_name || 'N/A');
    document.getElementById('btn-lang').textContent = t.langToggleLabel;
    document.getElementById('btn-reset').textContent = t.resetBtn;
    const saveJsonBtn = document.getElementById('btn-save-json');
    saveJsonBtn.textContent = isSendingJson ? t.savingAndSendingJson : t.saveJsonBtn;
    saveJsonBtn.disabled = isSendingJson;
    document.getElementById('btn-save-csv').textContent = t.saveCsvBtn;
    document.getElementById('btn-load-json').textContent = t.loadJsonBtn;
    document.getElementById('btn-print').textContent = t.printPdfBtn;

    for (let i = 1; i <= 8; i++) {
      document.getElementById('sec' + i + '-title').textContent = t['sec' + i + 'Title'];
      document.getElementById('sec' + i + '-desc').textContent = t['sec' + i + 'Desc'];
    }

    // 01
    const sec1 = document.getElementById('sec1-fields');
    sec1.innerHTML = '';
    const customPreset = CFG.regionPresets[0];
    const filteredPresets = getFilteredPresets(state.ref_design_code);
    const activeGroups = (!state.ref_design_code || state.ref_design_code === 'ALL'
      ? CFG.regionGroups
      : CFG.regionGroups.filter(g => g.design_code === state.ref_design_code)
    ).map(g => ({
      label_ko: g.label_ko,
      label_en: g.label_en,
      items: CFG.regionPresets.filter(p => p.design_code === g.design_code)
    })).filter(g => g.items.length > 0);
    [
      { key: 'geo_site_name', type: 'text' },
      { key: 'ref_design_code', type: 'select', options: CFG.designCodes },
      {
        key: 'region_preset',
        type: 'select',
        options: [{ value: customPreset.key, label_ko: customPreset.label_ko, label_en: customPreset.label_en }],
        groups: activeGroups,
        allKeys: filteredPresets.map(p => p.key)
      },
      { key: 'W_site', type: 'number', step: 'any' },
      { key: 'L_site', type: 'number', step: 'any' },
      { key: 'gh_area_m2', type: 'number', step: 'any' },
      { key: 'elevation_m', type: 'number', step: 'any', lockable: true },
      { key: 'water_reg_flag', type: 'checkbox' }
    ].forEach(s => sec1.appendChild(createFieldRow(s)));

    // 02
    const presetBanner = document.getElementById('preset-banner');
    presetBanner.innerHTML = '';
    const pSpan = document.createElement('span');
    if (state.region_preset === 'CUSTOM') {
      pSpan.textContent = t.presetCustomBanner;
      presetBanner.appendChild(pSpan);
    } else {
      pSpan.textContent = t.presetLockedText.replace('{preset}', state.region_preset);
      const swBtn = document.createElement('button');
      swBtn.type = 'button';
      swBtn.className = 'btn';
      swBtn.textContent = t.switchToCustomBtn;
      swBtn.addEventListener('click', () => {
        state.region_preset = 'CUSTOM';
        render();
      });
      presetBanner.appendChild(pSpan);
      presetBanner.appendChild(swBtn);
    }

    const sec2 = document.getElementById('sec2-fields');
    sec2.innerHTML = '';
    [
      { key: 'geo_wind_ms', type: 'number', step: 'any', lockable: true },
      { key: 'geo_snow_kpa', type: 'number', step: 'any', lockable: true },
      { key: 'geo_rain_2yr_mm', type: 'number', step: 'any', lockable: true },
      { key: 'geo_rain_10yr_mm', type: 'number', step: 'any', lockable: true },
      { key: 'geo_temp_min_c', type: 'number', step: 'any', lockable: true },
      { key: 'geo_temp_max_c', type: 'number', step: 'any', lockable: true },
      { key: 'geo_soil_type', type: 'select', options: CFG.soilTypes, lockable: true },
      { key: 'geo_hail_tornado_risk', type: 'checkbox', lockable: true },
      { key: 'design_summer_temp_c', type: 'number', step: 'any', lockable: true },
      { key: 'design_summer_rh_pct', type: 'number', step: 'any', lockable: true },
      { key: 'max_solar_wm2', type: 'number', step: 'any', lockable: true },
      { key: 'design_winter_min_temp_c', type: 'number', step: 'any', lockable: true }
    ].forEach(s => sec2.appendChild(createFieldRow(s)));

    // 03 Crop Mix
    document.getElementById('crop-title').textContent = t.cropTableTitle;
    document.getElementById('crop-guide').textContent = t.cropTableGuide;
    document.getElementById('th-crop-name').textContent = t.cropNameCol;
    document.getElementById('th-crop-ratio').textContent = t.cropRatioCol;
    document.getElementById('th-crop-density').textContent = t.cropDensityCol;
    document.getElementById('th-crop-water').textContent = t.cropWaterCol;
    document.getElementById('th-crop-night').textContent = t.cropNightTempCol;
    document.getElementById('btn-add-crop').textContent = t.cropAddBtn;
    renderCropRows();

    // 04
    const sec4 = document.getElementById('sec4-fields');
    sec4.innerHTML = '';
    [
      { key: 'arch_span_m', type: 'number', step: 'any' },
      { key: 'arch_section_m', type: 'number', step: 'any' },
      { key: 'eave_height_m', type: 'number', step: 'any' },
      { key: 'roof_height_m', type: 'number', step: 'any' },
      { key: 'arch_gutter_per_span', type: 'number', step: 'any' },
      { key: 'arch_gutter_orthogonal', type: 'select', options: CFG.gutterOptions },
      { key: 'load_dead_kpa', type: 'number', step: 'any' },
      { key: 'load_crop_kpa', type: 'number', step: 'any' },
      { key: 'load_maint_kpa', type: 'number', step: 'any' },
      { key: 'gust_factor', type: 'number', step: 'any' }
    ].forEach(s => sec4.appendChild(createFieldRow(s)));

    // 05
    const sec5 = document.getElementById('sec5-fields');
    sec5.innerHTML = '';
    [
      { key: 'ref_raw_buffer_days', type: 'number', step: 'any' },
      { key: 'ref_runoff_coeff', type: 'number', step: 'any' },
      { key: 'ref_first_flush_mm', type: 'number', step: 'any' },
      { key: 'mep_rain_pond_m3', type: 'number', step: 'any', autoOptional: true },
      { key: 'ref_irrig_hours_day', type: 'number', step: 'any' },
      { key: 'ref_pump_safety_factor', type: 'number', step: 'any' },
      { key: 'ref_pipe_max_vel_ms', type: 'number', step: 'any' }
    ].forEach(s => sec5.appendChild(createFieldRow(s)));

    // 06
    const sec6 = document.getElementById('sec6-fields');
    sec6.innerHTML = '';
    [
      { key: 'ref_t_in_cool_c', type: 'number', step: 'any' },
      { key: 'ref_rh_in_cool_pct', type: 'number', step: 'any' },
      { key: 'ref_t_target_cool_c', type: 'number', step: 'any' },
      { key: 'ref_rh_target_cool_pct', type: 'number', step: 'any' },
      { key: 'ref_screen1_shade_ratio', type: 'number', step: 'any' },
      { key: 'ref_tau_glass', type: 'number', step: 'any' },
      { key: 'ref_f_heat', type: 'number', step: 'any' },
      { key: 'q_cond_sensible_wm2', type: 'number', step: 'any' },
      { key: 'ref_crop_transp_wm2', type: 'number', step: 'any' },
      { key: 'ref_hp_unit_rt', type: 'number', step: 'any' },
      { key: 'ref_hp_redundancy', type: 'number', step: 'any' },
      { key: 'ref_vent_area_ratio', type: 'number', step: 'any' },
      { key: 'ref_vent_max_angle', type: 'number', step: 'any' }
    ].forEach(s => sec6.appendChild(createFieldRow(s)));

    // 07
    const sec7 = document.getElementById('sec7-fields');
    sec7.innerHTML = '';
    [
      { key: 'arch_env_area_m2', type: 'number', step: 'any', autoOptional: true },
      { key: 'ref_u_value_wm2k', type: 'number', step: 'any' },
      { key: 'ref_infiltration_ach', type: 'number', step: 'any' },
      { key: 'ref_t_target_heat_c', type: 'number', step: 'any', autoOptional: true },
      { key: 'ref_heat_safety_factor', type: 'number', step: 'any' },
      { key: 'ref_buffer_tank_hr', type: 'number', step: 'any' },
      { key: 'ref_buffer_dt_c', type: 'number', step: 'any' },
      { key: 'ref_emer_load_kw', type: 'number', step: 'any' },
      { key: 'ref_emer_hours', type: 'number', step: 'any' },
      { key: 'ref_gen_load_factor', type: 'number', step: 'any' },
      { key: 'ref_fuel_spec_l_kwh', type: 'number', step: 'any' }
    ].forEach(s => sec7.appendChild(createFieldRow(s)));

    // 08
    document.getElementById('lbl-resp-name').textContent = t.respName;
    document.getElementById('lbl-resp-org').textContent = t.respOrg;
    document.getElementById('lbl-resp-contact').textContent = t.respContact;
    document.getElementById('lbl-resp-date').textContent = t.respDate;
    document.getElementById('lbl-resp-sign').textContent = t.respSignature;

    ['respondent_name', 'respondent_org', 'respondent_contact', 'respondent_date'].forEach(k => {
      const el = document.getElementById('f-' + k);
      el.value = state[k] || '';
      el.oninput = (e) => { state[k] = e.target.value; };
    });

    updateValidationUI();
  }

  function renderCropRows() {
    const tbody = document.getElementById('crop-tbody');
    tbody.innerHTML = '';
    const t = T();
    state.crop_mix.forEach((row, idx) => {
      const tr = document.createElement('tr');
      const tdIdx = document.createElement('td');
      tdIdx.className = 'mono';
      tdIdx.textContent = String(idx + 1);

      const makeInp = (type, prop, ph) => {
        const td = document.createElement('td');
        const inp = document.createElement('input');
        inp.type = type;
        if (type === 'number') inp.step = 'any';
        inp.value = row[prop] || '';
        inp.placeholder = ph;
        inp.addEventListener('input', (e) => {
          state.crop_mix[idx][prop] = e.target.value;
          updateValidationUI();
        });
        td.appendChild(inp);
        return td;
      };

      const tdDel = document.createElement('td');
      tdDel.className = 'no-print';
      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn btn-danger-outline';
      delBtn.textContent = t.cropRemoveBtn;
      delBtn.disabled = state.crop_mix.length <= 1;
      delBtn.addEventListener('click', () => {
        if (state.crop_mix.length > 1) {
          state.crop_mix.splice(idx, 1);
          renderCropRows();
          updateValidationUI();
        }
      });
      tdDel.appendChild(delBtn);

      tr.appendChild(tdIdx);
      tr.appendChild(makeInp('text', 'crop_name', lang === 'ko' ? '예: Tomato' : 'e.g. Tomato'));
      tr.appendChild(makeInp('number', 'area_ratio_pct', '100'));
      tr.appendChild(makeInp('number', 'plant_density', '2.5'));
      tr.appendChild(makeInp('number', 'water_unit_l_plant_day', '2.2'));
      tr.appendChild(makeInp('number', 'target_night_temp_c', '17.0'));
      tr.appendChild(tdDel);
      tbody.appendChild(tr);
    });
  }

  function updateValidationUI() {
    const t = T();
    const { missing, issues, cropSum, badCrop } = validate();
    const banner = document.getElementById('validation-banner');
    const txt = document.getElementById('validation-banner-text');

    if (issues.length === 0) {
      banner.className = 'status-banner status-ok no-print';
      txt.textContent = t.validationAllOk;
    } else {
      banner.className = 'status-banner status-warn no-print';
      txt.textContent = t.validationSummaryText.replace('{count}', String(issues.length));
    }

    document.querySelectorAll('.field-row').forEach(row => {
      const key = row.dataset.rowKey;
      if (!key) return;
      const inp = document.getElementById('field-' + key);
      const isM = missing.has(key);
      if (inp) inp.classList.toggle('is-missing', isM);

      const badge = row.querySelector('[data-default-badge]');
      if (badge) {
        const defVal = CFG.fieldDefaults[key];
        badge.style.display = (defVal !== undefined && String(state[key] ?? '').trim() === defVal) ? 'inline-block' : 'none';
      }

      const guideCol = row.querySelector('.guide-col');
      const oldWarn = guideCol.querySelector('.warn-text');
      if (isM && !oldWarn) {
        const wt = document.createElement('span');
        wt.className = 'warn-text';
        wt.textContent = '▲ ' + t.missingTag;
        guideCol.appendChild(wt);
      } else if (!isM && oldWarn) {
        oldWarn.remove();
      }
    });

    const sumEl = document.getElementById('crop-sum-display');
    const warnEl = document.getElementById('crop-warn-display');
    sumEl.textContent = t.cropSumLabel + ': ' + cropSum.toFixed(1) + '%';
    if (!badCrop && Math.abs(cropSum - 100) <= 0.01) {
      warnEl.textContent = '✓ ' + t.cropSumOk;
      warnEl.style.color = '#166534';
    } else {
      warnEl.textContent = '▲ ' + t.cropSumWarn;
      warnEl.style.color = '#b45309';
    }

    document.getElementById('ui-print-meta').textContent = t.printHeaderNote + ' | Ref: ' + (state.geo_site_name || 'N/A');
  }

  function render() { renderSections(); }

  function toNumOrNull(v) {
    const s = String(v ?? '').trim();
    if (!s) return null;
    const n = Number(s);
    return isFinite(n) ? n : null;
  }

  function doDownload(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function performExport(type) {
    const slug = sanitizeSlug(state.geo_site_name);
    if (type === 'json') {
      if (isSendingJson) return;
      const payload = {
        schema_version: '2.0',
        form_type: 'greenhouse_pre_feed_site_input',
        exported_at: new Date().toISOString(),
        geo_site_name: String(state.geo_site_name || '').trim(),
        ref_design_code: state.ref_design_code,
        region_preset: state.region_preset,
        W_site: toNumOrNull(state.W_site),
        L_site: toNumOrNull(state.L_site),
        gh_area_m2: toNumOrNull(state.gh_area_m2),
        elevation_m: toNumOrNull(state.elevation_m),
        water_reg_flag: Boolean(state.water_reg_flag),
        geo_wind_ms: toNumOrNull(state.geo_wind_ms),
        geo_snow_kpa: toNumOrNull(state.geo_snow_kpa),
        geo_rain_2yr_mm: toNumOrNull(state.geo_rain_2yr_mm),
        geo_rain_10yr_mm: toNumOrNull(state.geo_rain_10yr_mm),
        geo_temp_min_c: toNumOrNull(state.geo_temp_min_c),
        geo_temp_max_c: toNumOrNull(state.geo_temp_max_c),
        geo_soil_type: state.geo_soil_type,
        geo_hail_tornado_risk: Boolean(state.geo_hail_tornado_risk),
        design_summer_temp_c: toNumOrNull(state.design_summer_temp_c),
        design_summer_rh_pct: toNumOrNull(state.design_summer_rh_pct),
        max_solar_wm2: toNumOrNull(state.max_solar_wm2),
        design_winter_min_temp_c: toNumOrNull(state.design_winter_min_temp_c),
        crop_mix: state.crop_mix
          .filter(c => c.crop_name.trim() || c.area_ratio_pct.trim() || c.plant_density.trim() || c.water_unit_l_plant_day.trim() || c.target_night_temp_c.trim())
          .map(c => ({
            crop_name: c.crop_name.trim(),
            area_ratio_pct: toNumOrNull(c.area_ratio_pct),
            plant_density: toNumOrNull(c.plant_density),
            water_unit_l_plant_day: toNumOrNull(c.water_unit_l_plant_day),
            target_night_temp_c: toNumOrNull(c.target_night_temp_c)
          })),
        arch_span_m: toNumOrNull(state.arch_span_m),
        arch_section_m: toNumOrNull(state.arch_section_m),
        eave_height_m: toNumOrNull(state.eave_height_m),
        roof_height_m: toNumOrNull(state.roof_height_m),
        arch_gutter_per_span: toNumOrNull(state.arch_gutter_per_span),
        arch_gutter_orthogonal: toNumOrNull(state.arch_gutter_orthogonal),
        load_dead_kpa: toNumOrNull(state.load_dead_kpa),
        load_crop_kpa: toNumOrNull(state.load_crop_kpa),
        load_maint_kpa: toNumOrNull(state.load_maint_kpa),
        gust_factor: toNumOrNull(state.gust_factor),
        ref_raw_buffer_days: toNumOrNull(state.ref_raw_buffer_days),
        ref_runoff_coeff: toNumOrNull(state.ref_runoff_coeff),
        ref_first_flush_mm: toNumOrNull(state.ref_first_flush_mm),
        mep_rain_pond_m3: toNumOrNull(state.mep_rain_pond_m3),
        ref_irrig_hours_day: toNumOrNull(state.ref_irrig_hours_day),
        ref_pump_safety_factor: toNumOrNull(state.ref_pump_safety_factor),
        ref_pipe_max_vel_ms: toNumOrNull(state.ref_pipe_max_vel_ms),
        ref_t_in_cool_c: toNumOrNull(state.ref_t_in_cool_c),
        ref_rh_in_cool_pct: toNumOrNull(state.ref_rh_in_cool_pct),
        ref_t_target_cool_c: toNumOrNull(state.ref_t_target_cool_c),
        ref_rh_target_cool_pct: toNumOrNull(state.ref_rh_target_cool_pct),
        ref_screen1_shade_ratio: toNumOrNull(state.ref_screen1_shade_ratio),
        ref_tau_glass: toNumOrNull(state.ref_tau_glass),
        ref_f_heat: toNumOrNull(state.ref_f_heat),
        q_cond_sensible_wm2: toNumOrNull(state.q_cond_sensible_wm2),
        ref_crop_transp_wm2: toNumOrNull(state.ref_crop_transp_wm2),
        ref_hp_unit_rt: toNumOrNull(state.ref_hp_unit_rt),
        ref_hp_redundancy: toNumOrNull(state.ref_hp_redundancy),
        ref_vent_area_ratio: toNumOrNull(state.ref_vent_area_ratio),
        ref_vent_max_angle: toNumOrNull(state.ref_vent_max_angle),
        arch_env_area_m2: toNumOrNull(state.arch_env_area_m2),
        ref_u_value_wm2k: toNumOrNull(state.ref_u_value_wm2k),
        ref_infiltration_ach: toNumOrNull(state.ref_infiltration_ach),
        ref_t_target_heat_c: toNumOrNull(state.ref_t_target_heat_c),
        ref_heat_safety_factor: toNumOrNull(state.ref_heat_safety_factor),
        ref_buffer_tank_hr: toNumOrNull(state.ref_buffer_tank_hr),
        ref_buffer_dt_c: toNumOrNull(state.ref_buffer_dt_c),
        ref_emer_load_kw: toNumOrNull(state.ref_emer_load_kw),
        ref_emer_hours: toNumOrNull(state.ref_emer_hours),
        ref_gen_load_factor: toNumOrNull(state.ref_gen_load_factor),
        ref_fuel_spec_l_kwh: toNumOrNull(state.ref_fuel_spec_l_kwh),
        respondent: {
          name: String(state.respondent_name || '').trim(),
          organization: String(state.respondent_org || '').trim(),
          contact: String(state.respondent_contact || '').trim(),
          date: String(state.respondent_date || '').trim()
        }
      };
      const fname = 'site_input_' + slug + '.json';
      doDownload(fname, JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');

      const saveJsonBtn = document.getElementById('btn-save-json');
      isSendingJson = true;
      if (saveJsonBtn) {
        saveJsonBtn.disabled = true;
        saveJsonBtn.textContent = T().savingAndSendingJson;
      }

      try {
        if (window.location.protocol === 'file:') {
          throw new Error('Local file protocol cannot call /api/send-email');
        }
        const res = await fetch('/api/send-email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            filename: fname,
            payload: payload,
            respondent: payload.respondent
          })
        });
        const data = await res.json().catch(() => null);
        if (res.ok && data && data.ok) {
          showToast(T().toastSavedAndEmailed);
        } else {
          showToast(T().toastSavedLocalEmailFailed);
        }
      } catch (_err) {
        showToast(T().toastSavedLocalEmailFailed);
      } finally {
        isSendingJson = false;
        if (saveJsonBtn) {
          saveJsonBtn.disabled = false;
          saveJsonBtn.textContent = T().saveJsonBtn;
        }
      }
    } else if (type === 'csv') {
      const esc = (v) => {
        const s = v === null || v === undefined ? '' : String(v);
        return /[",\\n\\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
      };
      const rows = [
        ['Section', 'Variable_Key', 'Label', 'Value', 'Unit'],
        ['01. Project & Site', 'geo_site_name', 'Project / Site Name', state.geo_site_name, '-'],
        ['01. Project & Site', 'ref_design_code', 'Design Code', state.ref_design_code, '-'],
        ['01. Project & Site', 'region_preset', 'Region Preset', state.region_preset, '-'],
        ['01. Project & Site', 'W_site', 'Site Width', state.W_site, 'm'],
        ['01. Project & Site', 'L_site', 'Site Length', state.L_site, 'm'],
        ['01. Project & Site', 'gh_area_m2', 'Greenhouse Floor Area', state.gh_area_m2, 'm2'],
        ['01. Project & Site', 'elevation_m', 'Site Elevation', state.elevation_m, 'm'],
        ['01. Project & Site', 'water_reg_flag', 'Groundwater Regulation Zone', state.water_reg_flag ? 'TRUE' : 'FALSE', 'BOOL'],
        ['02. Weather & Soil', 'geo_wind_ms', 'Design Wind Speed', state.geo_wind_ms, 'm/s'],
        ['02. Weather & Soil', 'geo_snow_kpa', 'Ground Snow Load', state.geo_snow_kpa, 'kN/m2'],
        ['02. Weather & Soil', 'geo_rain_2yr_mm', '2-yr Rainfall', state.geo_rain_2yr_mm, 'mm'],
        ['02. Weather & Soil', 'geo_rain_10yr_mm', '10-yr Rainfall', state.geo_rain_10yr_mm, 'mm'],
        ['02. Weather & Soil', 'geo_temp_min_c', 'Min Outdoor Temp', state.geo_temp_min_c, 'degC'],
        ['02. Weather & Soil', 'geo_temp_max_c', 'Max Outdoor Temp', state.geo_temp_max_c, 'degC'],
        ['02. Weather & Soil', 'geo_soil_type', 'Soil Type', state.geo_soil_type, '-'],
        ['02. Weather & Soil', 'geo_hail_tornado_risk', 'Hail / Tornado Risk', state.geo_hail_tornado_risk ? 'TRUE' : 'FALSE', 'BOOL'],
        ['02. Weather & Soil', 'design_summer_temp_c', 'Summer Design Outdoor Temp', state.design_summer_temp_c, 'degC'],
        ['02. Weather & Soil', 'design_summer_rh_pct', 'Summer Design Outdoor RH', state.design_summer_rh_pct, '%'],
        ['02. Weather & Soil', 'max_solar_wm2', 'Max Solar Irradiance', state.max_solar_wm2, 'W/m2'],
        ['02. Weather & Soil', 'design_winter_min_temp_c', 'Winter Design Min Temp', state.design_winter_min_temp_c, 'degC']
      ];
      state.crop_mix.forEach((c, idx) => {
        if (c.crop_name.trim() || c.area_ratio_pct.trim()) {
          rows.push(['03. Crop Mix', 'crop_mix[' + idx + '].crop_name', 'Crop ' + (idx + 1) + ' Name', c.crop_name.trim(), '-']);
          rows.push(['03. Crop Mix', 'crop_mix[' + idx + '].area_ratio_pct', 'Crop ' + (idx + 1) + ' Area Ratio', c.area_ratio_pct.trim(), '%']);
          rows.push(['03. Crop Mix', 'crop_mix[' + idx + '].plant_density', 'Crop ' + (idx + 1) + ' Plant Density', c.plant_density.trim(), 'plants/m2']);
          rows.push(['03. Crop Mix', 'crop_mix[' + idx + '].water_unit_l_plant_day', 'Crop ' + (idx + 1) + ' Water Unit', c.water_unit_l_plant_day.trim(), 'L/plant*day']);
          rows.push(['03. Crop Mix', 'crop_mix[' + idx + '].target_night_temp_c', 'Crop ' + (idx + 1) + ' Target Night Temp', c.target_night_temp_c.trim(), 'degC']);
        }
      });
      [
        ['04. Structure & Loads', 'arch_span_m', state.arch_span_m, 'm'],
        ['04. Structure & Loads', 'arch_section_m', state.arch_section_m, 'm'],
        ['04. Structure & Loads', 'eave_height_m', state.eave_height_m, 'm'],
        ['04. Structure & Loads', 'roof_height_m', state.roof_height_m, 'm'],
        ['04. Structure & Loads', 'arch_gutter_per_span', state.arch_gutter_per_span, 'rows/span'],
        ['04. Structure & Loads', 'arch_gutter_orthogonal', state.arch_gutter_orthogonal, '1/0'],
        ['04. Structure & Loads', 'load_dead_kpa', state.load_dead_kpa, 'kN/m2'],
        ['04. Structure & Loads', 'load_crop_kpa', state.load_crop_kpa, 'kN/m2'],
        ['04. Structure & Loads', 'load_maint_kpa', state.load_maint_kpa, 'kN/m2'],
        ['04. Structure & Loads', 'gust_factor', state.gust_factor, '-'],
        ['05. Plumbing & Rainwater', 'ref_raw_buffer_days', state.ref_raw_buffer_days, 'days'],
        ['05. Plumbing & Rainwater', 'ref_runoff_coeff', state.ref_runoff_coeff, '-'],
        ['05. Plumbing & Rainwater', 'ref_first_flush_mm', state.ref_first_flush_mm, 'mm'],
        ['05. Plumbing & Rainwater', 'mep_rain_pond_m3', state.mep_rain_pond_m3, 'm3'],
        ['05. Plumbing & Rainwater', 'ref_irrig_hours_day', state.ref_irrig_hours_day, 'h/day'],
        ['05. Plumbing & Rainwater', 'ref_pump_safety_factor', state.ref_pump_safety_factor, '-'],
        ['05. Plumbing & Rainwater', 'ref_pipe_max_vel_ms', state.ref_pipe_max_vel_ms, 'm/s'],
        ['06. HVAC & Screen', 'ref_t_in_cool_c', state.ref_t_in_cool_c, 'degC'],
        ['06. HVAC & Screen', 'ref_rh_in_cool_pct', state.ref_rh_in_cool_pct, '%'],
        ['06. HVAC & Screen', 'ref_t_target_cool_c', state.ref_t_target_cool_c, 'degC'],
        ['06. HVAC & Screen', 'ref_rh_target_cool_pct', state.ref_rh_target_cool_pct, '%'],
        ['06. HVAC & Screen', 'ref_screen1_shade_ratio', state.ref_screen1_shade_ratio, '-'],
        ['06. HVAC & Screen', 'ref_tau_glass', state.ref_tau_glass, '-'],
        ['06. HVAC & Screen', 'ref_f_heat', state.ref_f_heat, '-'],
        ['06. HVAC & Screen', 'q_cond_sensible_wm2', state.q_cond_sensible_wm2, 'W/m2'],
        ['06. HVAC & Screen', 'ref_crop_transp_wm2', state.ref_crop_transp_wm2, 'W/m2'],
        ['06. HVAC & Screen', 'ref_hp_unit_rt', state.ref_hp_unit_rt, 'RT/unit'],
        ['06. HVAC & Screen', 'ref_hp_redundancy', state.ref_hp_redundancy, 'units'],
        ['06. HVAC & Screen', 'ref_vent_area_ratio', state.ref_vent_area_ratio, '%'],
        ['06. HVAC & Screen', 'ref_vent_max_angle', state.ref_vent_max_angle, 'deg'],
        ['07. Heating & Power', 'arch_env_area_m2', state.arch_env_area_m2, 'm2'],
        ['07. Heating & Power', 'ref_u_value_wm2k', state.ref_u_value_wm2k, 'W/m2*K'],
        ['07. Heating & Power', 'ref_infiltration_ach', state.ref_infiltration_ach, '1/h'],
        ['07. Heating & Power', 'ref_t_target_heat_c', state.ref_t_target_heat_c, 'degC'],
        ['07. Heating & Power', 'ref_heat_safety_factor', state.ref_heat_safety_factor, '-'],
        ['07. Heating & Power', 'ref_buffer_tank_hr', state.ref_buffer_tank_hr, 'h'],
        ['07. Heating & Power', 'ref_buffer_dt_c', state.ref_buffer_dt_c, 'degC'],
        ['07. Heating & Power', 'ref_emer_load_kw', state.ref_emer_load_kw, 'kW'],
        ['07. Heating & Power', 'ref_emer_hours', state.ref_emer_hours, 'h'],
        ['07. Heating & Power', 'ref_gen_load_factor', state.ref_gen_load_factor, '-'],
        ['07. Heating & Power', 'ref_fuel_spec_l_kwh', state.ref_fuel_spec_l_kwh, 'L/kWh']
      ].forEach(([sec, key, val, unit]) => {
        const spec = CFG.fieldSpecs[key];
        const lbl = spec ? (lang === 'ko' ? spec.label_ko : spec.label_en) : key;
        rows.push([sec, key, lbl, val, unit]);
      });
      rows.push(['08. Sign-off', 'respondent_name', 'Prepared By', state.respondent_name, '-']);
      rows.push(['08. Sign-off', 'respondent_org', 'Organization', state.respondent_org, '-']);
      rows.push(['08. Sign-off', 'respondent_contact', 'Contact', state.respondent_contact, '-']);
      rows.push(['08. Sign-off', 'respondent_date', 'Date', state.respondent_date, 'YYYY-MM-DD']);
      const fname = 'site_input_' + slug + '.csv';
      doDownload(fname, '\\uFEFF' + rows.map(r => r.map(esc).join(',')).join('\\r\\n'), 'text/csv;charset=utf-8');
      showToast(T().toastSavedCsvText.replace('{name}', fname));
    }
  }

  function triggerExport(type) {
    const { issues } = validate();
    if (issues.length > 0) {
      pendingExportType = type;
      const t = T();
      document.getElementById('modal-title').textContent = t.warnModalTitle;
      document.getElementById('modal-desc').textContent = t.warnModalDesc;
      document.getElementById('modal-review').textContent = t.warnModalReview;
      document.getElementById('modal-proceed').textContent = t.warnModalProceed;
      const list = document.getElementById('modal-list');
      list.innerHTML = '';
      issues.forEach(msg => {
        const li = document.createElement('li');
        li.textContent = msg;
        list.appendChild(li);
      });
      document.getElementById('warn-modal').classList.add('open');
      return;
    }
    performExport(type);
  }

  document.getElementById('btn-lang').addEventListener('click', () => {
    lang = lang === 'ko' ? 'en' : 'ko';
    render();
  });

  document.getElementById('btn-reset').addEventListener('click', () => {
    state = JSON.parse(JSON.stringify(CFG.defaultTemplate));
    state.respondent_date = new Date().toISOString().slice(0, 10);
    render();
    showToast(T().toastReset);
  });

  document.getElementById('btn-add-crop').addEventListener('click', () => {
    state.crop_mix.push({
      id: 'crop-' + Date.now(),
      crop_name: '',
      area_ratio_pct: '',
      plant_density: '',
      water_unit_l_plant_day: '',
      target_night_temp_c: ''
    });
    renderCropRows();
    updateValidationUI();
  });

  document.getElementById('btn-save-json').addEventListener('click', () => triggerExport('json'));
  document.getElementById('btn-save-csv').addEventListener('click', () => triggerExport('csv'));
  document.getElementById('btn-print').addEventListener('click', () => window.print());

  document.getElementById('modal-review').addEventListener('click', () => {
    document.getElementById('warn-modal').classList.remove('open');
    pendingExportType = null;
  });
  document.getElementById('modal-proceed').addEventListener('click', () => {
    document.getElementById('warn-modal').classList.remove('open');
    if (pendingExportType) {
      performExport(pendingExportType);
      pendingExportType = null;
    }
  });

  document.getElementById('btn-load-json').addEventListener('click', () => {
    document.getElementById('file-json-input').click();
  });

  document.getElementById('file-json-input').addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const obj = JSON.parse(String(reader.result));
        const s = (v) => (v === null || v === undefined ? '' : String(v));
        const sDef = (v, k) => (v === null || v === undefined || String(v).trim() === '') ? (CFG.defaultTemplate[k] ?? '') : String(v);
        const resp = obj.respondent || {};
        let importedCode = s(obj.ref_design_code) || 'ALL';
        if (importedCode === 'KDS_41') importedCode = 'KDS_41_12_00';
        if (importedCode === 'Eurocode') importedCode = 'NEN_EN_13031_1';

        const next = JSON.parse(JSON.stringify(CFG.defaultTemplate));
        next.geo_site_name = s(obj.geo_site_name);
        next.ref_design_code = importedCode;
        next.region_preset = s(obj.region_preset) || 'CUSTOM';
        next.W_site = s(obj.W_site);
        next.L_site = s(obj.L_site);
        next.gh_area_m2 = s(obj.gh_area_m2) || ((next.W_site && next.L_site) ? String(Number(next.W_site) * Number(next.L_site)) : '');
        next.elevation_m = s(obj.elevation_m);
        next.water_reg_flag = obj.water_reg_flag === true || String(obj.water_reg_flag).toUpperCase() === 'TRUE';

        [
          'geo_wind_ms','geo_snow_kpa','geo_rain_2yr_mm','geo_rain_10yr_mm','geo_temp_min_c','geo_temp_max_c',
          'geo_soil_type','design_summer_temp_c','design_summer_rh_pct','max_solar_wm2','design_winter_min_temp_c',
          'arch_span_m','arch_section_m','eave_height_m','roof_height_m','load_dead_kpa','load_crop_kpa','load_maint_kpa',
          'mep_rain_pond_m3','arch_env_area_m2','ref_t_target_heat_c'
        ].forEach(k => { next[k] = s(obj[k]); });

        Object.keys(CFG.fieldDefaults).forEach(k => {
          next[k] = sDef(obj[k], k);
        });

        next.geo_hail_tornado_risk = obj.geo_hail_tornado_risk === true || String(obj.geo_hail_tornado_risk).toUpperCase() === 'TRUE';
        next.crop_mix = Array.isArray(obj.crop_mix) && obj.crop_mix.length > 0
          ? obj.crop_mix.map((c, i) => ({
              id: 'c-' + i,
              crop_name: s(c.crop_name),
              area_ratio_pct: s(c.area_ratio_pct),
              plant_density: s(c.plant_density),
              water_unit_l_plant_day: s(c.water_unit_l_plant_day),
              target_night_temp_c: s(c.target_night_temp_c)
            }))
          : next.crop_mix;

        next.respondent_name = s(resp.name || obj.respondent_name);
        next.respondent_org = s(resp.organization || obj.respondent_org);
        next.respondent_contact = s(resp.contact || obj.respondent_contact);
        next.respondent_date = s(resp.date || obj.respondent_date) || new Date().toISOString().slice(0, 10);

        state = next;
        render();
        showToast(T().toastLoaded);
      } catch (err) {
        showToast(T().toastLoadError);
      }
      e.target.value = '';
    };
    reader.readAsText(file, 'utf-8');
  });

  render();
})();
<\/script>
</body>
</html>`;
}
