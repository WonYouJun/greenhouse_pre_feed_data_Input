import type { Lang } from './formSchema';

export interface FieldText {
  label_ko: string;
  label_en: string;
  unit_ko: string;
  unit_en: string;
  guide_ko: string;
  guide_en: string;
  placeholder_ko: string;
  placeholder_en: string;
}

export const FIELD_SPECS = {
  // 01. Project, Site & Design Code
  geo_site_name: {
    label_ko: '프로젝트 / 부지명',
    label_en: 'Project / Site Name',
    unit_ko: 'TEXT',
    unit_en: 'TEXT',
    guide_ko: '예: McKinney Greenhouse Phase 1 / 김제 스마트팜 1단지',
    guide_en: 'e.g. McKinney Greenhouse Phase 1',
    placeholder_ko: '프로젝트 또는 부지 명칭 입력',
    placeholder_en: 'Enter project or site name',
  },
  ref_design_code: {
    label_ko: '적용 설계 기준',
    label_en: 'Reference Design Code',
    unit_ko: 'CODE',
    unit_en: 'CODE',
    guide_ko: '기준 선택 시 대표 지역 프리셋이 해당 국가 기준으로 자동 필터링됨',
    guide_en: 'Filters Region Preset options to the selected national/structural code',
    placeholder_ko: '',
    placeholder_en: '',
  },
  region_preset: {
    label_ko: '대표 지역 프리셋',
    label_en: 'Region Preset',
    unit_ko: 'PRESET',
    unit_en: 'PRESET',
    guide_ko: '대표 지역 선택 시 섹션 02·표고 자동 채움 · 직접 수정 시 CUSTOM 선택',
    guide_en: 'Auto-fills Section 02 & elevation · Choose CUSTOM for manual input',
    placeholder_ko: '',
    placeholder_en: '',
  },
  W_site: {
    label_ko: '부지 폭 (가로)',
    label_en: 'Site Width',
    unit_ko: 'm',
    unit_en: 'm',
    guide_ko: '예: 120.0 (유효 가용 부지 폭, 온실 바닥면적 자동 연동)',
    guide_en: 'e.g. 120.0 (Usable width; auto-updates arch_area_total_m2)',
    placeholder_ko: '예: 120.0',
    placeholder_en: 'e.g. 120.0',
  },
  L_site: {
    label_ko: '부지 길이 (세로)',
    label_en: 'Site Length',
    unit_ko: 'm',
    unit_en: 'm',
    guide_ko: '예: 200.0 (유효 가용 부지 길이, 온실 바닥면적 자동 연동)',
    guide_en: 'e.g. 200.0 (Usable length; auto-updates arch_area_total_m2)',
    placeholder_ko: '예: 200.0',
    placeholder_en: 'e.g. 200.0',
  },
  gh_area_m2: {
    label_ko: '온실 바닥면적',
    label_en: 'Greenhouse Floor Area',
    unit_ko: 'm²',
    unit_en: 'm²',
    guide_ko: 'site_width_m × site_length_m 입력 시 자동 계산 (필요 시 실제 온실 면적으로 수정 가능)',
    guide_en: 'Auto-linked to site_width_m × site_length_m (editable if footprint differs)',
    placeholder_ko: '자동(site_width_m × site_length_m)',
    placeholder_en: 'Auto (site_width_m × site_length_m)',
  },
  elevation_m: {
    label_ko: '부지 표고 (해발고도)',
    label_en: 'Site Elevation (ASL)',
    unit_ko: 'm',
    unit_en: 'm',
    guide_ko: '예: 192 (해발 m, 대기압·공조 및 배수 설계 참고)',
    guide_en: 'e.g. 192 (Meters above mean sea level)',
    placeholder_ko: '예: 192',
    placeholder_en: 'e.g. 192',
  },
  water_reg_flag: {
    label_ko: '지하수 규제 구역 여부',
    label_en: 'Groundwater Regulation Zone',
    unit_ko: 'BOOL',
    unit_en: 'BOOL',
    guide_ko: '지하수 취수량 제한·인허가 규제 구역(예: NTGCD 등) 해당 시 체크',
    guide_en: 'Check TRUE if site falls under groundwater extraction restrictions',
    placeholder_ko: '',
    placeholder_en: '',
  },

  // 02. Weather, Load & Geotechnical
  geo_wind_ms: {
    label_ko: '설계 기본 풍속',
    label_en: 'Design Wind Speed',
    unit_ko: 'm/s',
    unit_en: 'm/s',
    guide_ko: '예: 49.2 (ASCE 3초 돌풍 또는 KDS 10분 평균 기준)',
    guide_en: 'e.g. 49.2 (Basic wind speed per chosen design code)',
    placeholder_ko: '예: 49.2',
    placeholder_en: 'e.g. 49.2',
  },
  geo_snow_kpa: {
    label_ko: '지상 적설하중',
    label_en: 'Ground Snow Load',
    unit_ko: 'kN/m²',
    unit_en: 'kN/m²',
    guide_ko: '예: 0.24 ~ 0.50 (무적설 지역은 0 입력, 1 kN/m² ≈ 20.89 psf)',
    guide_en: 'e.g. 0.24 ~ 0.50 (Enter 0 if snow-free)',
    placeholder_ko: '예: 0.24',
    placeholder_en: 'e.g. 0.24',
  },
  wind_snow_code_source: {
    label_ko: '설계 풍속·적설하중 출처 (규준명)',
    label_en: 'Wind & Snow Code / Hazard Source',
    unit_ko: 'CODE',
    unit_en: 'CODE',
    guide_ko: '구조 모듈 연동용 출처 명기 (예: ASCE 7-22 Hazard Tool, KDS 41 12 00, NEN-EN 13031-1, JGHA)',
    guide_en: 'Source standard linked to Structure module (e.g. ASCE 7-22 Hazard Tool, KDS 41 12 00, JGHA)',
    placeholder_ko: '예: ASCE 7-22 / KDS 41 12 00',
    placeholder_en: 'e.g. ASCE 7-22 / KDS 41 12 00',
  },
  geo_rain_2yr_mm: {
    label_ko: '2년 빈도 강우량',
    label_en: '2-Year Return Rainfall',
    unit_ko: 'mm',
    unit_en: 'mm',
    guide_ko: '24시간 누적 기준(mm) — 프리셋 적용 중에도 표준지침 별첨-3·WAMIS 확정값 직접 수정 가능',
    guide_en: '24-hr depth (mm) — Editable even with a preset active for official MOE/KWRA or WAMIS values',
    placeholder_ko: '예: 137.4',
    placeholder_en: 'e.g. 137.4',
  },
  geo_rain_10yr_mm: {
    label_ko: '10년 빈도 강우량',
    label_en: '10-Year Return Rainfall',
    unit_ko: 'mm',
    unit_en: 'mm',
    guide_ko: '24시간 누적 기준(mm) — 프리셋 적용 중에도 표준지침 별첨-3·WAMIS 확정값 직접 수정 가능',
    guide_en: '24-hr depth (mm) — Editable even with a preset active for official MOE/KWRA or WAMIS values',
    placeholder_ko: '예: 252.1',
    placeholder_en: 'e.g. 252.1',
  },
  geo_temp_min_c: {
    label_ko: '외기 최저온도 (극값)',
    label_en: 'Extreme Min Outdoor Temp',
    unit_ko: '℃',
    unit_en: '℃',
    guide_ko: '예: -10.0 (역대 극값 또는 동절기 최저 기온)',
    guide_en: 'e.g. -10.0 (Historical/extreme ambient minimum)',
    placeholder_ko: '예: -10.0',
    placeholder_en: 'e.g. -10.0',
  },
  geo_temp_max_c: {
    label_ko: '외기 최고온도 (극값)',
    label_en: 'Extreme Max Outdoor Temp',
    unit_ko: '℃',
    unit_en: '℃',
    guide_ko: '예: 39.5 (역대 극값 또는 하절기 최고 기온)',
    guide_en: 'e.g. 39.5 (Historical/extreme ambient maximum)',
    placeholder_ko: '예: 39.5',
    placeholder_en: 'e.g. 39.5',
  },
  geo_soil_type: {
    label_ko: '토질 유형',
    label_en: 'Soil / Geotechnical Type',
    unit_ko: 'TYPE',
    unit_en: 'TYPE',
    guide_ko: '예: 일반토(normal) 또는 팽창성 점토(vertisols) 등 지반조사 결과 선택',
    guide_en: 'e.g. normal or vertisols (expansive clay) per geotech report',
    placeholder_ko: '',
    placeholder_en: '',
  },
  geo_hail_tornado_risk: {
    label_ko: '우박 · 돌풍 위험 지역 여부',
    label_en: 'Hail / Tornado Risk Zone',
    unit_ko: 'BOOL',
    unit_en: 'BOOL',
    guide_ko: '우박 피해 빈발 또는 토네이도·돌풍 위험 구역 해당 시 체크 (TRUE)',
    guide_en: 'Check TRUE if site is in an elevated hail or tornado risk zone',
    placeholder_ko: '',
    placeholder_en: '',
  },
  design_summer_temp_c: {
    label_ko: '하절기 설계 외기온도',
    label_en: 'Summer Design Outdoor Temp',
    unit_ko: '℃',
    unit_en: '℃',
    guide_ko: '예: 35.0 ~ 38.5 (냉방·히트펌프 용량 산정용 1% 또는 0.4% TAC 외기온도)',
    guide_en: 'e.g. 35.0 ~ 38.5 (Cooling design dry-bulb temperature)',
    placeholder_ko: '예: 35.0',
    placeholder_en: 'e.g. 35.0',
  },
  design_summer_rh_pct: {
    label_ko: '하절기 설계 외기습도',
    label_en: 'Summer Design Outdoor RH',
    unit_ko: '%',
    unit_en: '%',
    guide_ko: '예: 55 ~ 75 (하절기 설계 기준 상대습도)',
    guide_en: 'e.g. 55 ~ 75 (Summer design relative humidity)',
    placeholder_ko: '예: 65',
    placeholder_en: 'e.g. 65',
  },
  max_solar_wm2: {
    label_ko: '최대 일사량',
    label_en: 'Max Solar Irradiance',
    unit_ko: 'W/m²',
    unit_en: 'W/m²',
    guide_ko: '예: 900 ~ 1050 (수평면 피크 일사량 기준)',
    guide_en: 'e.g. 900 ~ 1050 (Peak horizontal solar irradiance)',
    placeholder_ko: '예: 950',
    placeholder_en: 'e.g. 950',
  },
  design_winter_min_temp_c: {
    label_ko: '동절기 설계 최저외기온도',
    label_en: 'Winter Design Min Outdoor Temp',
    unit_ko: '℃',
    unit_en: '℃',
    guide_ko: '예: -12.0 ~ -8.0 (난방·보일러 부하 산정용 99.6% TAC 최저외기온도)',
    guide_en: 'e.g. -12.0 ~ -8.0 (Heating design dry-bulb minimum)',
    placeholder_ko: '예: -10.0',
    placeholder_en: 'e.g. -10.0',
  },

  // 04. Module 1: Structure & Loads
  arch_span_m: {
    label_ko: '스팬 폭 (연동 폭)',
    label_en: 'Arch Span Width',
    unit_ko: 'm',
    unit_en: 'm',
    guide_ko: '예: 8.0, 9.6, 12.8 (표준 벤로/광폭형 아치 1연동 폭)',
    guide_en: 'e.g. 8.0, 9.6, 12.8 (Single bay arch/truss span width)',
    placeholder_ko: '예: 9.6',
    placeholder_en: 'e.g. 9.6',
  },
  arch_section_m: {
    label_ko: '섹션 간격 (기둥 간격)',
    label_en: 'Section / Bay Spacing',
    unit_ko: 'm',
    unit_en: 'm',
    guide_ko: '예: 4.0, 4.5, 5.0 (길이 방향 주 기둥 간격)',
    guide_en: 'e.g. 4.0, 4.5, 5.0 (Longitudinal column spacing)',
    placeholder_ko: '예: 4.5',
    placeholder_en: 'e.g. 4.5',
  },
  eave_height_m: {
    label_ko: '측고 (거터 높이)',
    label_en: 'Eave / Gutter Height',
    unit_ko: 'm',
    unit_en: 'm',
    guide_ko: '예: 5.5 ~ 7.0 (거터 하단까지) · 딸기 벤로형 표준: 측고 6.0 m / 용마루 7.2 m (다설·보고서 확장 시 6.5 / 7.7 m, 지붕 피크 약 1.2 m)',
    guide_en: 'e.g. 5.5 ~ 7.0 (to gutter bottom) · Venlo strawberry std: eave 6.0 m / ridge 7.2 m (heavy snow/report: 6.5 / 7.7 m, roof peak ~1.2 m)',
    placeholder_ko: '예: 6.0',
    placeholder_en: 'e.g. 6.0',
  },
  roof_height_m: {
    label_ko: '지붕고 (용마루 높이)',
    label_en: 'Roof Ridge Height',
    unit_ko: 'm',
    unit_en: 'm',
    guide_ko: '예: 7.8 ~ 9.8 (지붕 최고점, 측고 초과 필수) · 딸기 벤로형 표준: 용마루 7.2 m (다설·확장 시 7.7 m, 지붕 피크 약 1.2 m)',
    guide_en: 'e.g. 7.8 ~ 9.8 (roof apex; must exceed eave) · Venlo strawberry std: ridge 7.2 m (heavy snow/report: 7.7 m, roof peak ~1.2 m)',
    placeholder_ko: '예: 7.2',
    placeholder_en: 'e.g. 7.2',
  },
  arch_truss_height_m: {
    label_ko: '트러스 유효 높이',
    label_en: 'Truss Effective Depth',
    unit_ko: 'm',
    unit_en: 'm',
    guide_ko: '상현재 중심(도심)부터 하현재 중심(도심)까지의 거리 (Center-to-Center, m). 외경 총 높이(out-to-out)가 아니며, 스팬(arch_span_m) 변경 시 자동 권장값이 계산됩니다. (직접 입력 시 OVERRIDE)',
    guide_en: 'Center-to-center distance between top and bottom chord centroids (m), NOT out-to-out depth. Auto-calculated from arch_span_m unless manually overridden.',
    placeholder_ko: 'AUTO (스팬 연동)',
    placeholder_en: 'AUTO (from span)',
  },
  arch_col_spec: {
    label_ko: '기둥 단면 규격',
    label_en: 'Column Section Spec',
    unit_ko: 'SPEC',
    unit_en: 'SPEC',
    guide_ko: '공란(null) = 국가별 표준 자동선정 (설계기준 카탈로그에서 하중 등급별 자동 매칭)',
    guide_en: 'Blank (null) = AUTO selection from governing design code catalog',
    placeholder_ko: 'AUTO (자동선정)',
    placeholder_en: 'AUTO (Catalog)',
  },
  arch_truss_spec: {
    label_ko: '트러스 상·하현재 규격',
    label_en: 'Truss Chord Section Spec',
    unit_ko: 'SPEC',
    unit_en: 'SPEC',
    guide_ko: '공란(null) = 국가별 표준 자동선정',
    guide_en: 'Blank (null) = AUTO selection from governing design code catalog',
    placeholder_ko: 'AUTO (자동선정)',
    placeholder_en: 'AUTO (Catalog)',
  },
  arch_truss_web_spec: {
    label_ko: '트러스 래티스(웨브) 규격',
    label_en: 'Truss Web / Lattice Spec',
    unit_ko: 'SPEC',
    unit_en: 'SPEC',
    guide_ko: '공란(null) = 트러스 상·하현재 규격에 맞춰 자동매칭',
    guide_en: 'Blank (null) = AUTO matched to selected truss chord grade',
    placeholder_ko: 'AUTO (자동매칭)',
    placeholder_en: 'AUTO (Matched)',
  },
  arch_tie_beam_spec: {
    label_ko: '하현재 연결보 규격 (Tie Beam)',
    label_en: 'Tie Beam Spec (하현재 연결보)',
    unit_ko: 'SPEC',
    unit_en: 'SPEC',
    guide_ko: '섹션 간 트러스 하현재 연결 부재 (선택 입력 · 공란 시 null/자동)',
    guide_en: 'Longitudinal bottom-chord tie beam between bays (optional · blank = null/AUTO)',
    placeholder_ko: 'AUTO (자동선정)',
    placeholder_en: 'AUTO (Catalog)',
  },
  arch_purlin_spec: {
    label_ko: '중도리 규격 (Purlin)',
    label_en: 'Purlin Spec (중도리)',
    unit_ko: 'SPEC',
    unit_en: 'SPEC',
    guide_ko: '지붕 섹션 간 중도리 부재 규격 (선택 입력 · 공란 시 null/자동)',
    guide_en: 'Roof purlin member spec between bays (optional · blank = null/AUTO)',
    placeholder_ko: 'AUTO (자동선정)',
    placeholder_en: 'AUTO (Catalog)',
  },
  arch_side_girt_spec: {
    label_ko: '측벽 가로바 규격 (Side Girt)',
    label_en: 'Side Girt Spec (측벽 가로바)',
    unit_ko: 'SPEC',
    unit_en: 'SPEC',
    guide_ko: '측벽 기둥 간 가로바 부재 규격 (선택 입력 · 공란 시 null/자동)',
    guide_en: 'Side-wall horizontal girt member spec (optional · blank = null/AUTO)',
    placeholder_ko: 'AUTO (자동선정)',
    placeholder_en: 'AUTO (Catalog)',
  },
  arch_gutter_hanging: {
    label_ko: '행잉 거터 적용 여부 (트러스 현수형)',
    label_en: 'Hanging Gutter Applied (Truss-Suspended)',
    unit_ko: 'BOOL',
    unit_en: 'BOOL',
    guide_ko:
      '체크(TRUE) 시 재배 거터가 트러스에 매달린 행잉 거터로 간주되어 작물하중(ref_ll_crop_kpa)에 자동 반영됩니다. 해제(FALSE) 시 바닥/스탠드 지지형으로 간주되어 트러스·기둥 작물하중에서 제외됩니다. (지붕 물받이 4m 간격과는 별도 부재)',
    guide_en:
      'If checked (TRUE), cultivation gutters are truss-suspended and auto-included in crop load (ref_ll_crop_kpa). If unchecked (FALSE), floor/stand-supported gutters are excluded from truss/column crop load (separate from 4m-spacing roof gutters).',
    placeholder_ko: '',
    placeholder_en: '',
  },
  arch_gutter_per_span: {
    label_ko: 'Span당 재배 거터 수',
    label_en: 'Cultivation Gutters per Span',
    unit_ko: '열/span',
    unit_en: 'rows/span',
    guide_ko: '공란(null) = AUTO/DEFAULT — 비워두면 등록 작물 중 최대 거터 수가 자동 적용됩니다. 직접 입력 시 OVERRIDE로 저장됩니다.',
    guide_en: 'Blank (null) = AUTO/DEFAULT — Uses max gutters across crop_mix. Enter a value to OVERRIDE.',
    placeholder_ko: 'AUTO (작물 연동)',
    placeholder_en: 'AUTO (from crops)',
  },
  arch_gutter_orthogonal: {
    label_ko: '거터-트러스 직교 여부',
    label_en: 'Gutter-Truss Orthogonal',
    unit_ko: 'CODE',
    unit_en: 'CODE',
    guide_ko: '기본값: 1 (1: 직교 배치 / 0: 트러스와 평행 배치)',
    guide_en: 'Default: 1 (1: Orthogonal to truss / 0: Parallel)',
    placeholder_ko: '',
    placeholder_en: '',
  },
  load_dead_kpa: {
    label_ko: '고정하중 기준',
    label_en: 'Dead Load Basis',
    unit_ko: 'kN/m²',
    unit_en: 'kN/m²',
    guide_ko: '예: 0.25 ~ 0.35 (구조체 자중 + 피복재 + 스크린/설비 고정하중)',
    guide_en: 'e.g. 0.25 ~ 0.35 (Structure + cladding + fixed equipment)',
    placeholder_ko: '예: 0.25',
    placeholder_en: 'e.g. 0.25',
  },
  ref_ll_crop_kpa: {
    label_ko: '작물하중 기준',
    label_en: 'Crop Load Basis',
    unit_ko: 'kN/m²',
    unit_en: 'kN/m²',
    guide_ko: '공란(null) = AUTO/DEFAULT — 비워두면 등록 작물 중 최대(거터 수 × 열당 하중)이 자동 적용됩니다. 직접 입력 시 OVERRIDE로 저장됩니다.',
    guide_en: 'Blank (null) = AUTO/DEFAULT — Uses max (gutters × load/gutter) across crop_mix. Enter a value to OVERRIDE.',
    placeholder_ko: 'AUTO (작물 연동)',
    placeholder_en: 'AUTO (from crops)',
  },
  load_maint_kpa: {
    label_ko: '유지보수 활하중 기준',
    label_en: 'Maintenance Live Load',
    unit_ko: 'kN/m²',
    unit_en: 'kN/m²',
    guide_ko: '예: 0.20 ~ 0.50 (지붕 점검·보수용 집중/등분포 활하중)',
    guide_en: 'e.g. 0.20 ~ 0.50 (Roof maintenance / service live load)',
    placeholder_ko: '예: 0.25',
    placeholder_en: 'e.g. 0.25',
  },
  gust_factor: {
    label_ko: '돌풍 계수',
    label_en: 'Gust Effect Factor',
    unit_ko: '-',
    unit_en: '-',
    guide_ko: '기본값: 1.0 (ASCE/KDS 가스트 영향 계수)',
    guide_en: 'Default: 1.0 (Wind gust effect factor)',
    placeholder_ko: '1.0',
    placeholder_en: '1.0',
  },
  ref_q_env_kpa: {
    label_ko: '설계 환경하중 (OVERRIDE)',
    label_en: 'Design Environmental Load',
    unit_ko: 'kN/m²',
    unit_en: 'kN/m²',
    guide_ko: '공란(null) = max(유효 적설 S_eff, 풍압 W) 자동 산정',
    guide_en: 'Blank (null) = AUTO max(S_eff, W) per governing code',
    placeholder_ko: 'AUTO (max(S, W))',
    placeholder_en: 'AUTO (max(S, W))',
  },
  ref_fa_col_mpa: {
    label_ko: '기둥 허용응력 (f_a)',
    label_en: 'Column Allowable Stress',
    unit_ko: 'MPa',
    unit_en: 'MPa',
    guide_ko: '기본값: 80.0 (좌굴 감소를 반영한 기둥 압축 허용응력)',
    guide_en: 'Default: 80.0 (Allowable compressive stress incl. buckling)',
    placeholder_ko: '80.0',
    placeholder_en: '80.0',
  },
  ref_fa_truss_mpa: {
    label_ko: '트러스 상·하현재 허용응력 (f_a)',
    label_en: 'Truss Chord Allowable Stress',
    unit_ko: 'MPa',
    unit_en: 'MPa',
    guide_ko: '기본값: 120.0 (트러스 현재 허용응력 기준)',
    guide_en: 'Default: 120.0 (Allowable stress for truss chord members)',
    placeholder_ko: '120.0',
    placeholder_en: '120.0',
  },

  // 05. Module 2: Plumbing, Rainwater & Tri-Source Water
  water_source_type: {
    label_ko: '보충수(원수) 인입원 구분',
    label_en: 'Makeup Water Source Type',
    unit_ko: 'SOURCE',
    unit_en: 'SOURCE',
    guide_ko: '기본값: municipal (지자체 상수도 / 지하수 관정 / 병용 중 선택 — 섹션 01 지하수 규제 여부와 연동)',
    guide_en: 'Default: municipal (Municipal water, Groundwater well, or Hybrid)',
    placeholder_ko: '',
    placeholder_en: '',
  },
  water_dechlor_needed: {
    label_ko: '탈염소 전처리 필요 여부',
    label_en: 'Dechlorination Pre-Treatment Required',
    unit_ko: 'BOOL',
    unit_en: 'BOOL',
    guide_ko: '상수도 잔류염소(Cl₂) 제거용 활성탄·탈염소 필터 반영 필요 시 체크 (TRUE)',
    guide_en: 'Check TRUE if activated carbon / dechlorination filter is required for municipal supply',
    placeholder_ko: '',
    placeholder_en: '',
  },
  water_ro_needed: {
    label_ko: 'RO 역삼투 정수 설비 필요 여부',
    label_en: 'RO Water Purification Required',
    unit_ko: 'BOOL',
    unit_en: 'BOOL',
    guide_ko: '원수 고경도·고EC·나트륨(Na⁺) 저감용 RO 정수 설비 필요 시 체크 (TRUE)',
    guide_en: 'Check TRUE if Reverse Osmosis (RO) purification is required for high EC/hardness raw water',
    placeholder_ko: '',
    placeholder_en: '',
  },
  rain_capture_share_pct: {
    label_ko: '지붕 우수 포집 활용 목표율',
    label_en: 'Roof Rainwater Utilization Target',
    unit_ko: '%',
    unit_en: '%',
    guide_ko: '기본값: 40% (용수 3원화 중 지붕 우수 저류조 포집·활용 목표 비중, 0~100%)',
    guide_en: 'Default: 40% (Target share of total water demand met by captured roof rainwater)',
    placeholder_ko: '40',
    placeholder_en: '40',
  },
  drain_reuse_pct: {
    label_ko: '배액 재순환(회수) 목표율',
    label_en: 'Drain Water Recirculation Target',
    unit_ko: '%',
    unit_en: '%',
    guide_ko: '기본값: 85% (양액 배액 발생량 중 살균·여과 후 재순환 회수 목표치, 0~100%)',
    guide_en: 'Default: 85% (Target recovery rate of drain solution after sterilization)',
    placeholder_ko: '85',
    placeholder_en: '85',
  },
  drain_steril_method: {
    label_ko: '배액 재순환 살균 방식',
    label_en: 'Drain Recirculation Sterilization',
    unit_ko: 'TYPE',
    unit_en: 'TYPE',
    guide_ko: '기본값: uv_c (UV-C 자외선 / 오존(O₃) / UV-C+오존 복합 / 가열 살균 선택)',
    guide_en: 'Default: uv_c (UV-C, Ozone, Combined UV-C+Ozone, or Heat pasteurization)',
    placeholder_ko: '',
    placeholder_en: '',
  },
  ref_raw_buffer_days: {
    label_ko: '원수 탱크 비상 저류 일수',
    label_en: 'Raw Water Tank Buffer Days',
    unit_ko: '일',
    unit_en: 'days',
    guide_ko: '기본값: 3 (단수·비상 시 원수 탱크 최소 확보 일수)',
    guide_en: 'Default: 3 (Minimum emergency raw water storage days)',
    placeholder_ko: '3',
    placeholder_en: '3',
  },
  ref_runoff_coeff: {
    label_ko: '지붕 유출 계수',
    label_en: 'Roof Runoff Coefficient',
    unit_ko: '-',
    unit_en: '-',
    guide_ko: '기본값: 0.95 (유리/피복 지붕 우수 포집 효율 계수)',
    guide_en: 'Default: 0.95 (Greenhouse roof rainwater runoff coefficient)',
    placeholder_ko: '0.95',
    placeholder_en: '0.95',
  },
  ref_first_flush_mm: {
    label_ko: '초기우수 배제 두께',
    label_en: 'First Flush Diversion Depth',
    unit_ko: 'mm',
    unit_en: 'mm',
    guide_ko: '기본값: 1.5 (초기 강우 오염수 배제 기준 깊이)',
    guide_en: 'Default: 1.5 (Initial roof-wash diversion rainfall depth)',
    placeholder_ko: '1.5',
    placeholder_en: '1.5',
  },
  mep_rain_pond_m3: {
    label_ko: '우수저류조 설계 용량',
    label_en: 'Rainwater Pond Design Volume',
    unit_ko: 'm³',
    unit_en: 'm³',
    guide_ko: '공란 허용 — 비워두면 2년 빈도 강우 포집량으로 자동 산정됨',
    guide_en: 'Optional — Leave blank for auto-sizing via 2-yr storm capture',
    placeholder_ko: '자동(2yr 포집량)',
    placeholder_en: 'Auto (2yr capture)',
  },
  ref_irrig_hours_day: {
    label_ko: '일일 가동 관수 시간',
    label_en: 'Daily Irrigation Operating Hours',
    unit_ko: 'h/day',
    unit_en: 'h/day',
    guide_ko: '기본값: 8 (관수 펌프·메인 배관 유량 산정용 일일 운전 시간)',
    guide_en: 'Default: 8 (Daily irrigation operating hours for pump sizing)',
    placeholder_ko: '8',
    placeholder_en: '8',
  },
  ref_pump_safety_factor: {
    label_ko: '관수 펌프 안전율',
    label_en: 'Irrigation Pump Safety Factor',
    unit_ko: '-',
    unit_en: '-',
    guide_ko: '기본값: 1.15 (유량/양정 손실 고려 안전 계수)',
    guide_en: 'Default: 1.15 (Pump capacity safety factor)',
    placeholder_ko: '1.15',
    placeholder_en: '1.15',
  },
  ref_pipe_max_vel_ms: {
    label_ko: '메인 배관 최대 허용 유속',
    label_en: 'Main Pipe Max Allowable Velocity',
    unit_ko: 'm/s',
    unit_en: 'm/s',
    guide_ko: '기본값: 1.5 (주 공급 배관 관경 산정 기준 최대 유속)',
    guide_en: 'Default: 1.5 (Max flow velocity for main header sizing)',
    placeholder_ko: '1.5',
    placeholder_en: '1.5',
  },

  // 06. Module 3: HVAC, Heat Pump & Screen
  cool_dist_mode: {
    label_ko: '냉방·제습 분배 방식',
    label_en: 'Cooling & Dehum Distribution Mode',
    unit_ko: 'MODE',
    unit_en: 'MODE',
    guide_ko: '기본값: hybrid (칠러 FCU / 공기열 VRF / 하이브리드 / none: 기계 냉방·제습 미도입)',
    guide_en: 'Default: hybrid (FCU Chiller, Air-Source VRF, Hybrid, or none: no mechanical cooling)',
    placeholder_ko: '',
    placeholder_en: '',
  },
  cool_chiller_share_pct: {
    label_ko: '칠러(FCU) 부하 분담률',
    label_en: 'Chiller (FCU) Load Share',
    unit_ko: '%',
    unit_en: '%',
    guide_ko: '기본값: 70% (하이브리드 병용 시 칠러 분담률; 나머지는 에어튜브 HP 분담)',
    guide_en: 'Default: 70% (Hybrid chiller share; remainder allocated to Air-Tube HP)',
    placeholder_ko: '70',
    placeholder_en: '70',
  },
  chiller_unit_rt: {
    label_ko: '히트펌프 칠러 단위 규격',
    label_en: 'Heat Pump Chiller Unit Spec',
    unit_ko: 'RT',
    unit_en: 'RT',
    guide_ko: '미국 LG전자 상용 인버터 스크롤/열회수형 칠러 라인업 기준 (기본값: 50 RT)',
    guide_en: 'US LG commercial chiller lineup basis (Default: 50 RT)',
    placeholder_ko: '',
    placeholder_en: '',
  },
  air_hp_unit_rt: {
    label_ko: '공기열 히트펌프(VRF) 단위 규격',
    label_en: 'Air-Source HP (VRF) Unit Spec',
    unit_ko: 'RT',
    unit_en: 'RT',
    guide_ko: '미국 LG전자 Multi V i VRF 상용 라인업 기준 (기본값: 44 RT)',
    guide_en: 'US LG Multi V i VRF commercial lineup basis (Default: 44 RT)',
    placeholder_ko: '',
    placeholder_en: '',
  },
  hvac_n_plus_1: {
    label_ko: 'N+1 이중화(예비기 1대) 반영 여부',
    label_en: 'N+1 Redundancy (1 Standby Unit)',
    unit_ko: 'BOOL',
    unit_en: 'BOOL',
    guide_ko: '기본값: TRUE (장비 1대 고장·정비 대비 N+1 예비기 포함)',
    guide_en: 'Default: TRUE (Include 1 standby unit for N+1 equipment redundancy)',
    placeholder_ko: '',
    placeholder_en: '',
  },
  ref_t_in_cool_c: {
    label_ko: '실내 냉방 설계 온도',
    label_en: 'Indoor Cooling Design Temp',
    unit_ko: '℃',
    unit_en: '℃',
    guide_ko: '기본값: 27 (하절기 실내 허용 설계 기준 온도)',
    guide_en: 'Default: 27 (Indoor cooling design air temperature)',
    placeholder_ko: '27',
    placeholder_en: '27',
  },
  ref_rh_in_cool_pct: {
    label_ko: '실내 냉방 설계 습도',
    label_en: 'Indoor Cooling Design RH',
    unit_ko: '%',
    unit_en: '%',
    guide_ko: '기본값: 75 (하절기 실내 설계 상대습도)',
    guide_en: 'Default: 75 (Indoor cooling design relative humidity)',
    placeholder_ko: '75',
    placeholder_en: '75',
  },
  ref_t_target_cool_c: {
    label_ko: '냉방 목표 온도',
    label_en: 'Cooling Target Temperature',
    unit_ko: '℃',
    unit_en: '℃',
    guide_ko: '기본값: 25 (재배 환경 냉방 제어 목표 온도)',
    guide_en: 'Default: 25 (Target indoor temperature during cooling)',
    placeholder_ko: '25',
    placeholder_en: '25',
  },
  ref_rh_target_cool_pct: {
    label_ko: '냉방 목표 습도',
    label_en: 'Cooling Target RH',
    unit_ko: '%',
    unit_en: '%',
    guide_ko: '기본값: 70 (재배 환경 냉방/제습 목표 상대습도)',
    guide_en: 'Default: 70 (Target indoor relative humidity during cooling)',
    placeholder_ko: '70',
    placeholder_en: '70',
  },
  ref_screen1_shade_ratio: {
    label_ko: '상부 스크린 차광률',
    label_en: 'Upper Screen Shading Ratio',
    unit_ko: '-',
    unit_en: '-',
    guide_ko: '기본값: 0.5 (50% 차광 스크린 기준, 0~1 소수 입력)',
    guide_en: 'Default: 0.5 (50% shading ratio, 0.0 to 1.0)',
    placeholder_ko: '0.5',
    placeholder_en: '0.5',
  },
  glass_type: {
    label_ko: '4mm 유리 종류',
    label_en: '4mm Glass Type',
    unit_ko: '-',
    unit_en: '-',
    guide_ko:
      '기본값: low_iron_flat (일반유리 / 저철분 일반유리 / 저철분 강화유리 / 산광강화유리 중 선택). ※ 유리 종류 및 AR 코팅(단면/양면) 사양에 따라 자재 단가 차이가 크므로, FEED 단계 BOQ 단가 반영 필요',
    guide_en:
      'Default: low_iron_flat (Select 4mm glazing — Regular / Low Iron / Low Iron Tempered / Diffused Tempered Glass). * Material unit cost varies significantly by glass type and AR coating (1-side/2-sides); reflect in FEED-stage BOQ unit pricing.',
    placeholder_ko: '',
    placeholder_en: '',
  },
  glass_ar_coating: {
    label_ko: '유리 AR 코팅 (반사방지)',
    label_en: 'Glass AR Coating',
    unit_ko: '-',
    unit_en: '-',
    guide_ko:
      '기본값: none (무코팅 τ=0.91 / 산광 강화 1면 AR τ=0.94 / 산광 강화 2면 AR τ=0.97 — 1면·2면 AR 선택 시 유리 종류가 산광강화유리로 자동 전환되고 단품 광투과율이 갱신됨). ※ 유리 종류 및 AR 코팅(단면/양면) 사양에 따라 자재 단가 차이가 크므로, FEED 단계 BOQ 단가 반영 필요',
    guide_en:
      'Default: none (None τ=0.91 / One Side AR Diffused Tempered τ=0.94 / Two Sides AR Diffused Tempered τ=0.97 — selecting 1-side or 2-sides AR auto-switches glass_type to diffused and updates glass_base_tau). * Material unit cost varies significantly by glass type and AR coating (1-side/2-sides); reflect in FEED-stage BOQ unit pricing.',
    placeholder_ko: '',
    placeholder_en: '',
  },
  glass_base_tau: {
    label_ko: '유리 단품 광투과율',
    label_en: 'Glass Base Transmittance',
    unit_ko: '-',
    unit_en: '-',
    guide_ko:
      '기본값: 0.91 (4mm 유리 단품 광투과율 — AR 코팅 변경 시 0.91/0.94/0.97 자동 갱신, 필요 시 직접 수정 가능)',
    guide_en:
      'Default: 0.91 (4mm bare glass light transmittance — auto-syncs to 0.91/0.94/0.97 with AR coating; manual override supported)',
    placeholder_ko: '0.91',
    placeholder_en: '0.91',
  },
  ref_tau_glass: {
    label_ko: '피복재(유리) 투과율',
    label_en: 'Cladding (Glass) Transmittance',
    unit_ko: '-',
    unit_en: '-',
    guide_ko: '기본값: 0.75 (온실 지붕 피복재 일사 투과율)',
    guide_en: 'Default: 0.75 (Solar transmittance of roof cladding)',
    placeholder_ko: '0.75',
    placeholder_en: '0.75',
  },
  ref_f_heat: {
    label_ko: '일사 열획득 전환 계수',
    label_en: 'Solar Heat Gain Conversion Factor',
    unit_ko: '-',
    unit_en: '-',
    guide_ko: '기본값: 0.6 (투과 일사 중 실내 현열 부하 전환 비율)',
    guide_en: 'Default: 0.6 (Fraction of transmitted solar converted to heat)',
    placeholder_ko: '0.6',
    placeholder_en: '0.6',
  },
  q_cond_sensible_wm2: {
    label_ko: '외피 전도 현열 부하',
    label_en: 'Envelope Conduction Sensible Load',
    unit_ko: 'W/m²',
    unit_en: 'W/m²',
    guide_ko: '기본값: 25 (바닥면적 기준 외피 전도 현열 유입량)',
    guide_en: 'Default: 25 (Floor-area basis envelope conduction sensible gain)',
    placeholder_ko: '25',
    placeholder_en: '25',
  },
  ref_crop_transp_wm2: {
    label_ko: '작물 증산 잠열 부하',
    label_en: 'Crop Transpiration Latent Load',
    unit_ko: 'W/m²',
    unit_en: 'W/m²',
    guide_ko: '기본값: 120 (작물 증발산으로 인한 잠열 부하 기준)',
    guide_en: 'Default: 120 (Latent cooling load from crop transpiration)',
    placeholder_ko: '120',
    placeholder_en: '120',
  },
  ref_vent_area_ratio: {
    label_ko: '천창 환기창 개구 면적비',
    label_en: 'Roof Vent Opening Area Ratio',
    unit_ko: '%',
    unit_en: '%',
    guide_ko: '기본값: 20 (온실 바닥면적 대비 천창 유효 개구 면적비)',
    guide_en: 'Default: 20 (Roof vent opening area ratio vs floor area)',
    placeholder_ko: '20',
    placeholder_en: '20',
  },
  ref_vent_max_angle: {
    label_ko: '천창 최대 개방 각도',
    label_en: 'Max Roof Vent Opening Angle',
    unit_ko: '°',
    unit_en: '°',
    guide_ko: '기본값: 40 (랙&피니언 천창 최대 개방 각도)',
    guide_en: 'Default: 40 (Maximum roof vent opening angle in degrees)',
    placeholder_ko: '40',
    placeholder_en: '40',
  },

  // 07. Module 4: Heating, Boiler & Emergency Power
  arch_env_area_m2: {
    label_ko: '외피 전체 면적',
    label_en: 'Total Envelope Surface Area',
    unit_ko: 'm²',
    unit_en: 'm²',
    guide_ko: '공란 허용 — 비워두면 바닥면적 × 1.24 기준으로 자동 산정됨',
    guide_en: 'Optional — Leave blank for auto-estimate (Floor Area × 1.24)',
    placeholder_ko: '자동(바닥×1.24)',
    placeholder_en: 'Auto (Floor×1.24)',
  },
  ref_u_value_wm2k: {
    label_ko: '외피 평균 열관류율 (U-value)',
    label_en: 'Mean Envelope U-Value',
    unit_ko: 'W/m²·K',
    unit_en: 'W/m²·K',
    guide_ko: '기본값: 3.2 (보온 스크린 전개 기준 외피 평균 열관류율)',
    guide_en: 'Default: 3.2 (Effective envelope heat transfer coefficient)',
    placeholder_ko: '3.2',
    placeholder_en: '3.2',
  },
  ref_infiltration_ach: {
    label_ko: '틈새 환기 횟수 (ACH)',
    label_en: 'Infiltration Air Changes (ACH)',
    unit_ko: 'h⁻¹',
    unit_en: 'h⁻¹',
    guide_ko: '기본값: 0.4 (시간당 외기 침입 틈새 환기 횟수)',
    guide_en: 'Default: 0.4 (Air changes per hour due to infiltration)',
    placeholder_ko: '0.4',
    placeholder_en: '0.4',
  },
  ref_t_target_heat_c: {
    label_ko: '난방 목표 온도',
    label_en: 'Heating Target Temperature',
    unit_ko: '℃',
    unit_en: '℃',
    guide_ko: '공란 허용 — 비워두면 crop_mix 야간 목표온도 최대값으로 자동 적용됨',
    guide_en: 'Optional — Leave blank to auto-apply max crop_mix night target',
    placeholder_ko: '자동(작물 최대값)',
    placeholder_en: 'Auto (Crop Max)',
  },
  ref_heat_safety_factor: {
    label_ko: '보일러 용량 안전율',
    label_en: 'Boiler Capacity Safety Factor',
    unit_ko: '-',
    unit_en: '-',
    guide_ko: '기본값: 1.2 (배관 손실·예열 여유율 반영 안전 계수)',
    guide_en: 'Default: 1.2 (Heating plant sizing safety factor)',
    placeholder_ko: '1.2',
    placeholder_en: '1.2',
  },
  ref_buffer_tank_hr: {
    label_ko: '온수 축열조 저장 시간',
    label_en: 'Hot Water Buffer Tank Duration',
    unit_ko: 'h',
    unit_en: 'h',
    guide_ko: '기본값: 3 (피크 부하 대응 온수 축열조 저장 시간)',
    guide_en: 'Default: 3 (Thermal buffer tank storage hours)',
    placeholder_ko: '3',
    placeholder_en: '3',
  },
  ref_buffer_dt_c: {
    label_ko: '축열조 설계 온도차 (ΔT)',
    label_en: 'Buffer Tank Design Delta-T',
    unit_ko: '℃',
    unit_en: '℃',
    guide_ko: '기본값: 20 (축열조 공급-환수 설계 온도차)',
    guide_en: 'Default: 20 (Supply-return design temperature difference)',
    placeholder_ko: '20',
    placeholder_en: '20',
  },
  ref_emer_load_kw: {
    label_ko: '비상 필수 부하',
    label_en: 'Emergency Essential Load',
    unit_ko: 'kW',
    unit_en: 'kW',
    guide_ko: '기본값: 250 (정전 시 비상발전기 가동 필수 설비 전력 부하)',
    guide_en: 'Default: 250 (Critical electrical load during grid outage)',
    placeholder_ko: '250',
    placeholder_en: '250',
  },
  ref_emer_hours: {
    label_ko: '비상 운전 지속 시간',
    label_en: 'Emergency Runtime Duration',
    unit_ko: 'h',
    unit_en: 'h',
    guide_ko: '기본값: 72 (연료 탱크 용량 산정용 비상 연속 운전 시간)',
    guide_en: 'Default: 72 (Required continuous backup runtime hours)',
    placeholder_ko: '72',
    placeholder_en: '72',
  },
  ref_gen_load_factor: {
    label_ko: '비상발전기 부하율',
    label_en: 'Emergency Generator Load Factor',
    unit_ko: '-',
    unit_en: '-',
    guide_ko: '기본값: 0.8 (비상발전기 정격 대비 운전 부하율)',
    guide_en: 'Default: 0.8 (Generator sizing operating load factor)',
    placeholder_ko: '0.8',
    placeholder_en: '0.8',
  },
  ref_fuel_spec_l_kwh: {
    label_ko: '발전기 비연료 소비율',
    label_en: 'Specific Fuel Consumption',
    unit_ko: 'L/kWh',
    unit_en: 'L/kWh',
    guide_ko: '기본값: 0.27 (디젤 발전기 kWh당 연료 소비량)',
    guide_en: 'Default: 0.27 (Diesel fuel consumption per kWh generated)',
    placeholder_ko: '0.27',
    placeholder_en: '0.27',
  },

  // 08. Module 5: Energy, Buffer & CO2 Balance (31 MOD5_KEYS)
  heat_source_mode: {
    label_ko: '열원 구성 방식',
    label_en: 'Heat Source Mode',
    unit_ko: 'MODE',
    unit_en: 'MODE',
    guide_ko: '기본값: hybrid_hp_boiler (히트펌프+보일러 병용 / 보일러 단독 선택)',
    guide_en: 'Default: hybrid_hp_boiler (HP + Boiler hybrid or Boiler only)',
    placeholder_ko: '',
    placeholder_en: '',
  },
  heat_buffer_mode: {
    label_ko: '축열·축냉조 운전 모드',
    label_en: 'Thermal Buffer Mode',
    unit_ko: 'MODE',
    unit_en: 'MODE',
    guide_ko: '기본값: shift (주·야간 부하 시프트 / peak: 단시간 피크 완충)',
    guide_en: 'Default: shift (Day/night load shift or peak-shaving)',
    placeholder_ko: '',
    placeholder_en: '',
  },
  hp_heat_cap_kw: {
    label_ko: '히트펌프 난방 설비용량',
    label_en: 'HP Heating Capacity',
    unit_ko: 'kW',
    unit_en: 'kW',
    guide_ko: '공란(null) = AUTO (모듈 ③ 연동) · boiler_only 선택 시 0 고정',
    guide_en: 'Blank (null) = AUTO (from Mod 3) · Fixed 0 if boiler_only',
    placeholder_ko: 'AUTO (모듈③ 연동)',
    placeholder_en: 'AUTO (from Mod 3)',
  },
  boiler_heat_cap_kw: {
    label_ko: '보일러 난방 설비용량',
    label_en: 'Boiler Heating Capacity',
    unit_ko: 'kW',
    unit_en: 'kW',
    guide_ko: '공란(null) = AUTO (모듈 ④ 연동 · 모듈 ⑥ 난방 코일 기준과 공유)',
    guide_en: 'Blank (null) = AUTO (from Mod 4 · shared with Mod 6 heating coil)',
    placeholder_ko: 'AUTO (모듈④ 연동)',
    placeholder_en: 'AUTO (from Mod 4)',
  },
  hp_cool_cap_kw: {
    label_ko: '히트펌프 냉방 설비용량',
    label_en: 'HP Cooling Capacity',
    unit_ko: 'kW',
    unit_en: 'kW',
    guide_ko: '공란(null) = AUTO (모듈 ③ 냉방 부하 연동 · 모듈 ⑥ 냉방 코일 기준)',
    guide_en: 'Blank (null) = AUTO (from Mod 3 · shared with Mod 6 cooling coil)',
    placeholder_ko: 'AUTO (모듈③ 연동)',
    placeholder_en: 'AUTO (from Mod 3)',
  },
  buffer_shift_heat_h: {
    label_ko: '축열(난방) 시프트 시간',
    label_en: 'Heat Buffer Shift Hours',
    unit_ko: 'h',
    unit_en: 'h',
    guide_ko: '기본값: 14.0 (주·야간 열 시프트 기준 — 모듈 ④ 피크 유지용과 별도)',
    guide_en: 'Default: 14.0 (Load shift duration — distinct from Mod 4 peak buffer)',
    placeholder_ko: '14.0',
    placeholder_en: '14.0',
  },
  buffer_dt_heat_k: {
    label_ko: '축열(난방) 설계 ΔT',
    label_en: 'Heat Buffer Design ΔT',
    unit_ko: 'K',
    unit_en: 'K',
    guide_ko: '기본값: 15.0 (온수 축열조 성층화 설계 온도차)',
    guide_en: 'Default: 15.0 (Stratified hot buffer temperature difference)',
    placeholder_ko: '15.0',
    placeholder_en: '15.0',
  },
  buffer_shift_cold_h: {
    label_ko: '축냉(냉방) 시프트 시간',
    label_en: 'Cold Buffer Shift Hours',
    unit_ko: 'h',
    unit_en: 'h',
    guide_ko: '기본값: 7.0 (주간 피크 냉방 대응 축냉 저장 시간)',
    guide_en: 'Default: 7.0 (Chilled water buffer shift duration)',
    placeholder_ko: '7.0',
    placeholder_en: '7.0',
  },
  buffer_dt_cold_k: {
    label_ko: '축냉(냉방) 설계 ΔT',
    label_en: 'Cold Buffer Design ΔT',
    unit_ko: 'K',
    unit_en: 'K',
    guide_ko: '기본값: 6.0 (냉수 축냉조 공급-환수 온도차)',
    guide_en: 'Default: 6.0 (Chilled buffer supply-return temperature difference)',
    placeholder_ko: '6.0',
    placeholder_en: '6.0',
  },
  buffer_tank_height_m: {
    label_ko: '축열·축냉조 설계 높이',
    label_en: 'Buffer Tank Height',
    unit_ko: 'm',
    unit_en: 'm',
    guide_ko: '기본값: 10.0 (축열·축냉조 수직 탱크 높이 기준, 직경 자동 산정)',
    guide_en: 'Default: 10.0 (Vertical buffer tank height for diameter sizing)',
    placeholder_ko: '10.0',
    placeholder_en: '10.0',
  },
  heat_buffer_vol_m3_override: {
    label_ko: '온수 축열조 용량 (OVERRIDE)',
    label_en: 'Heat Buffer Volume Override',
    unit_ko: 'm³',
    unit_en: 'm³',
    guide_ko: '공란(null) = AUTO (시프트 시간·ΔT 기반 자동 계산)',
    guide_en: 'Blank (null) = AUTO (calculated from shift hours & ΔT)',
    placeholder_ko: 'AUTO',
    placeholder_en: 'AUTO',
  },
  cold_buffer_vol_m3_override: {
    label_ko: '냉수 축냉조 용량 (OVERRIDE)',
    label_en: 'Cold Buffer Volume Override',
    unit_ko: 'm³',
    unit_en: 'm³',
    guide_ko: '공란(null) = AUTO (시프트 시간·ΔT 기반 자동 계산)',
    guide_en: 'Blank (null) = AUTO (calculated from shift hours & ΔT)',
    placeholder_ko: 'AUTO',
    placeholder_en: 'AUTO',
  },
  annual_heat_demand_kwh_m2: {
    label_ko: '연간 난방 열수요',
    label_en: 'Annual Heating Demand',
    unit_ko: 'kWh/m²·yr',
    unit_en: 'kWh/m²·yr',
    guide_ko: '기본값: 228.6 (서산 LBA 기준 연간 단위 난방 부하)',
    guide_en: 'Default: 228.6 (Seosan LBA annual unit heating demand)',
    placeholder_ko: '228.6',
    placeholder_en: '228.6',
  },
  annual_cool_demand_kwh_m2: {
    label_ko: '연간 냉방 열수요',
    label_en: 'Annual Cooling Demand',
    unit_ko: 'kWh/m²·yr',
    unit_en: 'kWh/m²·yr',
    guide_ko: '기본값: 62.3 (서산 LBA 기준 연간 단위 냉방 부하)',
    guide_en: 'Default: 62.3 (Seosan LBA annual unit cooling demand)',
    placeholder_ko: '62.3',
    placeholder_en: '62.3',
  },
  hp_heat_share_ratio: {
    label_ko: 'HP 난방 열량 분담률',
    label_en: 'HP Heating Share Ratio',
    unit_ko: '-',
    unit_en: '-',
    guide_ko: '기본값: 0.683 (0~1 소수; boiler_only 시 0 고정)',
    guide_en: 'Default: 0.683 (0–1 ratio; fixed 0 when boiler_only)',
    placeholder_ko: '0.683',
    placeholder_en: '0.683',
  },
  hp_cop_heating: {
    label_ko: '히트펌프 난방 COP',
    label_en: 'HP Heating COP',
    unit_ko: '-',
    unit_en: '-',
    guide_ko: '기본값: 2.97 (연간 평균 난방 성능계수)',
    guide_en: 'Default: 2.97 (Seasonal average heating COP)',
    placeholder_ko: '2.97',
    placeholder_en: '2.97',
  },
  hp_cop_cooling: {
    label_ko: '히트펌프 냉방 COP',
    label_en: 'HP Cooling COP',
    unit_ko: '-',
    unit_en: '-',
    guide_ko: '기본값: 5.54 (연간 평균 냉방 성능계수)',
    guide_en: 'Default: 5.54 (Seasonal average cooling COP)',
    placeholder_ko: '5.54',
    placeholder_en: '5.54',
  },
  boiler_thermal_eff: {
    label_ko: '보일러 열효율',
    label_en: 'Boiler Thermal Efficiency',
    unit_ko: '-',
    unit_en: '-',
    guide_ko: '기본값: 0.89 (저위발열량 LHV 기준 콘덴싱 보일러 효율)',
    guide_en: 'Default: 0.89 (Condensing boiler efficiency, LHV basis)',
    placeholder_ko: '0.89',
    placeholder_en: '0.89',
  },
  lng_lhv_mj_kg: {
    label_ko: 'LNG 저위발열량 (LHV)',
    label_en: 'LNG Lower Heating Value',
    unit_ko: 'MJ/kg',
    unit_en: 'MJ/kg',
    guide_ko: '기본값: 49.0 (연료 질량 환산 기준 발열량)',
    guide_en: 'Default: 49.0 (LNG mass-basis lower heating value)',
    placeholder_ko: '49.0',
    placeholder_en: '49.0',
  },
  elec_base_kwh_m2: {
    label_ko: '연간 기본 전력 사용량',
    label_en: 'Annual Base Electricity',
    unit_ko: 'kWh/m²·yr',
    unit_en: 'kWh/m²·yr',
    guide_ko: '기본값: 26.0 (관수·스크린·제어·작업등 등 일반 전력)',
    guide_en: 'Default: 26.0 (Pumps, screens, controls, auxiliary power)',
    placeholder_ko: '26.0',
    placeholder_en: '26.0',
  },
  elec_fans_kwh_m2: {
    label_ko: '연간 순환·공조 팬 전력',
    label_en: 'Annual Fan Electricity',
    unit_ko: 'kWh/m²·yr',
    unit_en: 'kWh/m²·yr',
    guide_ko: '기본값: 12.5 (모듈 ⑥ 활성화 시 계산기에서 팬 전력 연동 참고)',
    guide_en: 'Default: 12.5 (Circulation/AHU fan annual electricity)',
    placeholder_ko: '12.5',
    placeholder_en: '12.5',
  },
  elec_lights_kwh_m2: {
    label_ko: '연간 보광등 전력 (OVERRIDE)',
    label_en: 'Annual Grow-Light Electricity',
    unit_ko: 'kWh/m²·yr',
    unit_en: 'kWh/m²·yr',
    guide_ko: '공란(null) = 미적용/0 (LED 보광등 도입 시에만 직접 입력)',
    guide_en: 'Blank (null) = 0 / Not applied (enter only if grow lights used)',
    placeholder_ko: 'AUTO (0 / 미적용)',
    placeholder_en: 'AUTO (0 / None)',
  },
  liquid_co2_cap_kg_h_ha: {
    label_ko: '액화 CO₂ 피크 시비 용량',
    label_en: 'Liquid CO₂ Peak Capacity',
    unit_ko: 'kg/h·ha',
    unit_en: 'kg/h·ha',
    guide_ko: '기본값: 270.0 (ha당 최대 시간당 액화 CO₂ 공급 능력)',
    guide_en: 'Default: 270.0 (Peak liquid CO₂ dosing rate per hectare)',
    placeholder_ko: '270.0',
    placeholder_en: '270.0',
  },
  boiler_co2_factor_kg_kwh: {
    label_ko: '보일러 CO₂ 발생 계수',
    label_en: 'Boiler CO₂ Emission Factor',
    unit_ko: 'kg/kWh',
    unit_en: 'kg/kWh',
    guide_ko: '기본값: 0.20 (보일러 열출력 kWh당 포집 가능 CO₂)',
    guide_en: 'Default: 0.20 (Recoverable CO₂ per kWh(th) boiler output)',
    placeholder_ko: '0.20',
    placeholder_en: '0.20',
  },
  boiler_co2_util_ratio: {
    label_ko: '보일러 CO₂ 활용률',
    label_en: 'Boiler CO₂ Utilization Ratio',
    unit_ko: '-',
    unit_en: '-',
    guide_ko: '기본값: 1.0 (0~1, 주간 배가스 포집·시비 실효 활용 비율)',
    guide_en: 'Default: 1.0 (0–1, effective flue-gas CO₂ utilization ratio)',
    placeholder_ko: '1.0',
    placeholder_en: '1.0',
  },
  annual_co2_gross_kg_m2: {
    label_ko: '연간 총 CO₂ 수요량',
    label_en: 'Annual Gross CO₂ Demand',
    unit_ko: 'kg/m²·yr',
    unit_en: 'kg/m²·yr',
    guide_ko: '기본값: 39.8 (작물 광합성 유지용 연간 총 시비 수요)',
    guide_en: 'Default: 39.8 (Annual total crop CO₂ enrichment demand)',
    placeholder_ko: '39.8',
    placeholder_en: '39.8',
  },
  liquid_co2_import_kg_m2_override: {
    label_ko: '액화 CO₂ 외부 구매량 (OVERRIDE)',
    label_en: 'Liquid CO₂ Import Override',
    unit_ko: 'kg/m²·yr',
    unit_en: 'kg/m²·yr',
    guide_ko: '공란(null) = AUTO (총 수요량 − 보일러 포집 CO₂ 차액 자동 계산)',
    guide_en: 'Blank (null) = AUTO (gross demand minus boiler CO₂ recovery)',
    placeholder_ko: 'AUTO',
    placeholder_en: 'AUTO',
  },
  tariff_currency: {
    label_ko: 'OPEX 단가 통화',
    label_en: 'OPEX Tariff Currency',
    unit_ko: 'CODE',
    unit_en: 'CODE',
    guide_ko: '기본값: KRW (모듈 ⑤ 에너지 단가 및 모듈 ⑦ 용수·하수 단가 공통 적용)',
    guide_en: 'Default: KRW (Shared across Mod 5 energy & Mod 7 water tariffs)',
    placeholder_ko: '',
    placeholder_en: '',
  },
  tariff_elec_per_kwh: {
    label_ko: '전력 요금 단가 (선택)',
    label_en: 'Electricity Tariff (Optional)',
    unit_ko: '원/kWh',
    unit_en: 'KRW/kWh',
    guide_ko: '공란(null) = 미산정 · US_MD_RISINGSUN 참고: 산업용 평균 $0.1421/kWh (상업용 $0.1674/kWh 참고)',
    guide_en: 'Blank (null) = Omitted · US_MD_RISINGSUN ref: industrial avg $0.1421/kWh (commercial $0.1674/kWh ref)',
    placeholder_ko: '선택 입력 (공란=미산정)',
    placeholder_en: 'Optional (blank=omit)',
  },
  tariff_lng_per_kg: {
    label_ko: 'LNG 연료 단가 (선택)',
    label_en: 'LNG Fuel Tariff (Optional)',
    unit_ko: '원/kg',
    unit_en: 'KRW/kg',
    guide_ko: '공란(null) = 미산정 · US_MD_RISINGSUN 참고: $0.64/kg ($13.20~$15.34/Mcf, LHV 49 MJ/kg 환산 약 $0.59~$0.69/kg)',
    guide_en: 'Blank (null) = Omitted · US_MD_RISINGSUN ref: $0.64/kg ($13.20–$15.34/Mcf, LHV 49 MJ/kg ≈ $0.59–$0.69/kg)',
    placeholder_ko: '선택 입력 (공란=미산정)',
    placeholder_en: 'Optional (blank=omit)',
  },
  tariff_co2_per_kg: {
    label_ko: '액화 CO₂ 구매 단가 (선택)',
    label_en: 'Liquid CO₂ Tariff (Optional)',
    unit_ko: '원/kg',
    unit_en: 'KRW/kg',
    guide_ko: '공란(null) = 미산정 · US_MD_RISINGSUN 참고: $0.72/kg (북미 벌크 $650~$780/MT 중앙값)',
    guide_en: 'Blank (null) = Omitted · US_MD_RISINGSUN ref: $0.72/kg (North America bulk $650–$780/MT median)',
    placeholder_ko: '선택 입력 (공란=미산정)',
    placeholder_en: 'Optional (blank=omit)',
  },

  // 09. Module 6: Semi-Closed (ModulAir) (30 MOD6_KEYS)
  semi_closed_enabled: {
    label_ko: '반밀폐형(ModulAir) 적용 여부',
    label_en: 'Semi-Closed (ModulAir) Enabled',
    unit_ko: 'BOOL',
    unit_en: 'BOOL',
    guide_ko: '체크 해제 시 모듈 ⑥ 하위 항목이 비활성화되며 모듈 ⑦ 패드 용수도 0으로 처리됨',
    guide_en: 'Unchecking disables Mod 6 sub-inputs and sets Mod 7 pad water to 0',
    placeholder_ko: '',
    placeholder_en: '',
  },
  sc_duct_pitch_m: {
    label_ko: '에어덕트 설치 피치',
    label_en: 'Air Duct Pitch',
    unit_ko: 'm',
    unit_en: 'm',
    guide_ko: '공란(null) = AUTO (스팬 폭 / 거터 수 기준 자동 산정)',
    guide_en: 'Blank (null) = AUTO (derived from span width / gutter count)',
    placeholder_ko: 'AUTO (span/거터)',
    placeholder_en: 'AUTO (span/gutter)',
  },
  sc_duct_run_sides: {
    label_ko: '덕트 분배 방향',
    label_en: 'Duct Distribution Sides',
    unit_ko: 'sides',
    unit_en: 'sides',
    guide_ko: '기본값: 2 (중앙 통로 기준 양측 분배 / 1: 편측 분배)',
    guide_en: 'Default: 2 (Dual-side from central corridor / 1: Single-side)',
    placeholder_ko: '',
    placeholder_en: '',
  },
  sc_central_corridor_w_m: {
    label_ko: '중앙 작업 통로 폭',
    label_en: 'Central Corridor Width',
    unit_ko: 'm',
    unit_en: 'm',
    guide_ko: '기본값: 4.0 (덕트 길이 차감 기준 중앙 메인 통로 폭)',
    guide_en: 'Default: 4.0 (Central main corridor width subtracted from duct run)',
    placeholder_ko: '4.0',
    placeholder_en: '4.0',
  },
  sc_duct_count_override: {
    label_ko: '덕트 총 본수 (OVERRIDE)',
    label_en: 'Total Duct Count Override',
    unit_ko: '본',
    unit_en: 'ea',
    guide_ko: '공란(null) = AUTO (부지 폭 및 덕트 피치 기준 자동 산정)',
    guide_en: 'Blank (null) = AUTO (calculated from width and duct pitch)',
    placeholder_ko: 'AUTO',
    placeholder_en: 'AUTO',
  },
  sc_duct_od_mm: {
    label_ko: '에어덕트 외경 (OD)',
    label_en: 'Air Duct Outer Diameter',
    unit_ko: 'mm',
    unit_en: 'mm',
    guide_ko: '기본값: 800 (필름 튜브 명목 외경)',
    guide_en: 'Default: 800 (Nominal outer diameter of air-tube film)',
    placeholder_ko: '800',
    placeholder_en: '800',
  },
  sc_duct_id_mm: {
    label_ko: '에어덕트 유효 내경 (ID)',
    label_en: 'Air Duct Inner Diameter',
    unit_ko: 'mm',
    unit_en: 'mm',
    guide_ko: '기본값: 730 (유속·압력손실 산정용 유효 내경, OD 미만 필수)',
    guide_en: 'Default: 730 (Effective ID for velocity/ΔP; must be < OD)',
    placeholder_ko: '730',
    placeholder_en: '730',
  },
  sc_duct_friction_f: {
    label_ko: '덕트 마찰계수 (Darcy f)',
    label_en: 'Duct Friction Factor (f)',
    unit_ko: '-',
    unit_en: '-',
    guide_ko: '기본값: 0.025 (타공 필름 덕트 상당 마찰계수)',
    guide_en: 'Default: 0.025 (Perforated film duct friction factor)',
    placeholder_ko: '0.025',
    placeholder_en: '0.025',
  },
  sc_design_vent_rate_m3_m2h: {
    label_ko: '설계 단위 환기 풍량',
    label_en: 'Design Ventilation Rate',
    unit_ko: 'm³/m²·h',
    unit_en: 'm³/m²·h',
    guide_ko: '기본값: 60.0 (바닥면적당 최대 설계 풍량)',
    guide_en: 'Default: 60.0 (Peak design airflow per floor area)',
    placeholder_ko: '60.0',
    placeholder_en: '60.0',
  },
  sc_fan_total_eff: {
    label_ko: '축류 팬 종합 효율',
    label_en: 'Axial Fan Total Efficiency',
    unit_ko: '-',
    unit_en: '-',
    guide_ko: '기본값: 0.52 (팬 + 모터 + 인버터 종합 효율)',
    guide_en: 'Default: 0.52 (Combined fan + motor + VFD efficiency)',
    placeholder_ko: '0.52',
    placeholder_en: '0.52',
  },
  sc_dp_coil_pa: {
    label_ko: '열교환 코일 압력손실',
    label_en: 'Heat Exchanger Coil ΔP',
    unit_ko: 'Pa',
    unit_en: 'Pa',
    guide_ko: '기본값: 90 (공조실 냉난방 코일 통과 정압 손실)',
    guide_en: 'Default: 90 (Air-side pressure drop across coils)',
    placeholder_ko: '90',
    placeholder_en: '90',
  },
  sc_dp_nozzle_pa: {
    label_ko: '덕트 노즐·분배 압력손실',
    label_en: 'Duct Nozzle / Outlet ΔP',
    unit_ko: 'Pa',
    unit_en: 'Pa',
    guide_ko: '기본값: 120 (덕트 인입·타공 노즐 토출 손실)',
    guide_en: 'Default: 120 (Inlet transition and perforation outlet ΔP)',
    placeholder_ko: '120',
    placeholder_en: '120',
  },
  sc_dp_pad_pa_override: {
    label_ko: '쿨링패드 압력손실 (OVERRIDE)',
    label_en: 'Cooling Pad ΔP Override',
    unit_ko: 'Pa',
    unit_en: 'Pa',
    guide_ko: '공란(null) = AUTO (패드 두께·면풍속 기반 자동 계산)',
    guide_en: 'Blank (null) = AUTO (derived from thickness & face velocity)',
    placeholder_ko: 'AUTO',
    placeholder_en: 'AUTO',
  },
  sc_fan_motor_margin: {
    label_ko: '팬 모터 정격 여유율',
    label_en: 'Fan Motor Safety Margin',
    unit_ko: '-',
    unit_en: '-',
    guide_ko: '기본값: 1.35 (축동력 대비 정격 모터 선정 여유 계수)',
    guide_en: 'Default: 1.35 (Motor sizing safety margin over shaft kW)',
    placeholder_ko: '1.35',
    placeholder_en: '1.35',
  },
  sc_fan_rated_kw_override: {
    label_ko: '팬 1대당 정격 kW (OVERRIDE)',
    label_en: 'Rated Fan kW/Unit Override',
    unit_ko: 'kW/대',
    unit_en: 'kW/ea',
    guide_ko: '공란(null) = AUTO (축동력 × 여유율 기반 자동 선정)',
    guide_en: 'Blank (null) = AUTO (shaft kW × safety margin)',
    placeholder_ko: 'AUTO',
    placeholder_en: 'AUTO',
  },
  sc_fan_eflh_yr: {
    label_ko: '팬 연간 등가가동시간 (EFLH)',
    label_en: 'Fan Annual EFLH',
    unit_ko: 'h/yr',
    unit_en: 'h/yr',
    guide_ko: '기본값: 1180 (연간 팬 전력량 추정용 등가 전부하 시간)',
    guide_en: 'Default: 1180 (Equivalent full-load hours per year)',
    placeholder_ko: '1180',
    placeholder_en: '1180',
  },
  sc_pad_thickness_mm: {
    label_ko: '쿨링패드 두께',
    label_en: 'Cooling Pad Thickness',
    unit_ko: 'mm',
    unit_en: 'mm',
    guide_ko: '기본값: 300 (CELdek 기준 100 / 150 / 200 / 300 mm)',
    guide_en: 'Default: 300 (CELdek standard 100 / 150 / 200 / 300 mm)',
    placeholder_ko: '',
    placeholder_en: '',
  },
  sc_pad_eff_override: {
    label_ko: '패드 포화효율 (OVERRIDE)',
    label_en: 'Pad Saturation Eff. Override',
    unit_ko: '-',
    unit_en: '-',
    guide_ko: '공란(null) = AUTO (패드 두께별 표준 포화효율 자동 적용)',
    guide_en: 'Blank (null) = AUTO (thickness-based standard saturation eff.)',
    placeholder_ko: 'AUTO',
    placeholder_en: 'AUTO',
  },
  sc_pad_face_vel_target_ms: {
    label_ko: '패드 목표 면풍속',
    label_en: 'Pad Target Face Velocity',
    unit_ko: 'm/s',
    unit_en: 'm/s',
    guide_ko: '기본값: 2.0 (설계 면적 산정용 패드 통과 권장 풍속)',
    guide_en: 'Default: 2.0 (Target air face velocity across cooling pad)',
    placeholder_ko: '2.0',
    placeholder_en: '2.0',
  },
  sc_pad_wall_count: {
    label_ko: '패드 설치 벽면 수',
    label_en: 'Pad Wall Count',
    unit_ko: '면',
    unit_en: 'walls',
    guide_ko: '공란(null) = AUTO (공조실 배치 수 sc_chamber_count와 연동)',
    guide_en: 'Blank (null) = AUTO (linked to climate chamber count)',
    placeholder_ko: 'AUTO (공조실 수 연동)',
    placeholder_en: 'AUTO (chambers)',
  },
  sc_pad_h_m_override: {
    label_ko: '패드 유효 높이 (OVERRIDE)',
    label_en: 'Pad Height Override',
    unit_ko: 'm',
    unit_en: 'm',
    guide_ko: '공란(null) = AUTO (필요 패드 면적 / 벽면 폭 기반 자동 계산)',
    guide_en: 'Blank (null) = AUTO (required pad area / wall length)',
    placeholder_ko: 'AUTO',
    placeholder_en: 'AUTO',
  },
  sc_pad_flush_ratio: {
    label_ko: '패드 블리드(Flush) 비율',
    label_en: 'Pad Bleed / Flush Ratio',
    unit_ko: '-',
    unit_en: '-',
    guide_ko: '기본값: 0.10 (증발량 대비 스케일 방지용 배출 비율)',
    guide_en: 'Default: 0.10 (Blowdown/bleed fraction vs evaporation)',
    placeholder_ko: '0.10',
    placeholder_en: '0.10',
  },
  sc_cool_shr: {
    label_ko: '냉방 코일 현열비 (SHR)',
    label_en: 'Cooling Coil SHR',
    unit_ko: '-',
    unit_en: '-',
    guide_ko: '기본값: 0.70 (냉방 코일 전체 부하 중 현열 비율)',
    guide_en: 'Default: 0.70 (Sensible heat ratio across cooling coil)',
    placeholder_ko: '0.70',
    placeholder_en: '0.70',
  },
  sc_winter_flow_ratio: {
    label_ko: '동절기 풍량 비율',
    label_en: 'Winter Airflow Ratio',
    unit_ko: '-',
    unit_en: '-',
    guide_ko: '기본값: 0.30 (설계 풍량 대비 동절기 순환·제습 풍량 비율)',
    guide_en: 'Default: 0.30 (Winter circulation flow fraction vs peak)',
    placeholder_ko: '0.30',
    placeholder_en: '0.30',
  },
  sc_night_cool_flow_ratio: {
    label_ko: '야간 냉방 풍량 비율',
    label_en: 'Night Cooling Airflow Ratio',
    unit_ko: '-',
    unit_en: '-',
    guide_ko: '기본값: 0.35 (설계 풍량 대비 야간 냉방/제습 운전 비율)',
    guide_en: 'Default: 0.35 (Night cooling flow fraction vs peak)',
    placeholder_ko: '0.35',
    placeholder_en: '0.35',
  },
  sc_chamber_count: {
    label_ko: '공조 코리도(챔버) 개수',
    label_en: 'Climate Chamber Count',
    unit_ko: '면',
    unit_en: 'ea',
    guide_ko: '기본값: 2 (양단 설치 / 1: 편측 단독 공조실)',
    guide_en: 'Default: 2 (Dual ends / 1: Single-end climate chamber)',
    placeholder_ko: '',
    placeholder_en: '',
  },
  sc_chamber_depth_m: {
    label_ko: '공조 코리도 깊이',
    label_en: 'Climate Chamber Depth',
    unit_ko: 'm',
    unit_en: 'm',
    guide_ko: '기본값: 4.0 (공조실 내부 폭/깊이 치수)',
    guide_en: 'Default: 4.0 (Depth of each climate corridor)',
    placeholder_ko: '4.0',
    placeholder_en: '4.0',
  },
  sc_chamber_footprint_mode: {
    label_ko: '공조실 면적 산입 방식',
    label_en: 'Chamber Footprint Mode',
    unit_ko: 'MODE',
    unit_en: 'MODE',
    guide_ko: '기본값: inside (온실 외곽 내 포함 / outside: 외측 별도 증축)',
    guide_en: 'Default: inside (within total footprint / outside: extension)',
    placeholder_ko: '',
    placeholder_en: '',
  },
  sc_chamber_diffused_glass: {
    label_ko: '공조실 산란유리 적용',
    label_en: 'Chamber Diffused Glass',
    unit_ko: 'BOOL',
    unit_en: 'BOOL',
    guide_ko: '기본값: TRUE (공조 코리도 벽체/지붕 저철분 산란유리 적용)',
    guide_en: 'Default: TRUE (Diffused glass glazing on climate chamber)',
    placeholder_ko: '',
    placeholder_en: '',
  },
  sc_louver_vel_target_ms: {
    label_ko: '양압 배출 루버 목표 풍속',
    label_en: 'Overpressure Louver Velocity',
    unit_ko: 'm/s',
    unit_en: 'm/s',
    guide_ko: '기본값: 2.5 (과압 배출용 지붕/측벽 루버 면적 산정 풍속)',
    guide_en: 'Default: 2.5 (Target velocity for overpressure relief louvers)',
    placeholder_ko: '2.5',
    placeholder_en: '2.5',
  },

  // 10. Module 7: Integrated Water Balance (20 MOD7_KEYS)
  wb_general_m3_m2_yr: {
    label_ko: '일반·세척 용수 원단위',
    label_en: 'General Water Use Intensity',
    unit_ko: 'm³/m²·yr',
    unit_en: 'm³/m²·yr',
    guide_ko: '기본값: 0.30 (작업동·화장실·세척·방제 등 일반 용수)',
    guide_en: 'Default: 0.30 (Domestic, washdown, utility water per floor area)',
    placeholder_ko: '0.30',
    placeholder_en: '0.30',
  },
  wb_irrig_annual_factor: {
    label_ko: '연간 관수 부하율',
    label_en: 'Annual Irrigation Load Factor',
    unit_ko: '-',
    unit_en: '-',
    guide_ko: '기본값: 0.55 (피크 일일 관수량 × 365일 대비 연간 실효 비율)',
    guide_en: 'Default: 0.55 (Ratio of annual avg to peak daily irrigation)',
    placeholder_ko: '0.55',
    placeholder_en: '0.55',
  },
  wb_irrig_gross_m3_m2_override: {
    label_ko: '연간 총 관수량 (OVERRIDE)',
    label_en: 'Annual Gross Irrigation Override',
    unit_ko: 'm³/m²·yr',
    unit_en: 'm³/m²·yr',
    guide_ko: '공란(null) = AUTO (crop_mix 피크 관수량 × 부하율 자동 계산)',
    guide_en: 'Blank (null) = AUTO (crop_mix peak × annual load factor)',
    placeholder_ko: 'AUTO',
    placeholder_en: 'AUTO',
  },
  wb_drain_ratio: {
    label_ko: '관수 배액 발생률',
    label_en: 'Irrigation Drain Ratio',
    unit_ko: '-',
    unit_en: '-',
    guide_ko: '기본값: 0.25 (총 관수량 중 배액으로 배출되는 비율)',
    guide_en: 'Default: 0.25 (Fraction of gross irrigation draining out)',
    placeholder_ko: '0.25',
    placeholder_en: '0.25',
  },
  wb_drain_recirc_eff: {
    label_ko: '배액 재순환 회수 효율',
    label_en: 'Drain Recirculation Efficiency',
    unit_ko: '-',
    unit_en: '-',
    guide_ko: '기본값: 0.85 (살균·여과 후 재사용되는 배액 효율)',
    guide_en: 'Default: 0.85 (Effective reuse ratio after drain sterilization)',
    placeholder_ko: '0.85',
    placeholder_en: '0.85',
  },
  wb_pad_equiv_h_yr: {
    label_ko: '패드 연간 등가가동시간',
    label_en: 'Pad Equivalent Full-Load Hours',
    unit_ko: 'h/yr',
    unit_en: 'h/yr',
    guide_ko: '기본값: 650 (반밀폐형 비활성 시 0 자동 처리)',
    guide_en: 'Default: 650 (Auto 0 when semi-closed is disabled)',
    placeholder_ko: '650',
    placeholder_en: '650',
  },
  wb_pad_peak_hours_day: {
    label_ko: '패드 피크 일일 가동시간',
    label_en: 'Pad Peak Hours per Day',
    unit_ko: 'h/day',
    unit_en: 'h/day',
    guide_ko: '기본값: 8.0 (피크일 패드 증발 용수 산정 기준)',
    guide_en: 'Default: 8.0 (Operating hours on peak cooling day)',
    placeholder_ko: '8.0',
    placeholder_en: '8.0',
  },
  wb_pad_flush_ratio_override: {
    label_ko: '패드 블리드 비율 (OVERRIDE)',
    label_en: 'Pad Flush Ratio Override',
    unit_ko: '-',
    unit_en: '-',
    guide_ko: '공란(null) = AUTO (모듈 ⑥ sc_pad_flush_ratio 자동 참조)',
    guide_en: 'Blank (null) = AUTO (linked to Mod 6 sc_pad_flush_ratio)',
    placeholder_ko: 'AUTO (모듈⑥ 참조)',
    placeholder_en: 'AUTO (from Mod 6)',
  },
  wb_pad_annual_m3_m2_override: {
    label_ko: '패드 연간 용수량 (OVERRIDE)',
    label_en: 'Pad Annual Water Override',
    unit_ko: 'm³/m²·yr',
    unit_en: 'm³/m²·yr',
    guide_ko: '공란(null) = AUTO (증발량·가동시간 기반 자동 계산)',
    guide_en: 'Blank (null) = AUTO (calculated from pad sizing & EFLH)',
    placeholder_ko: 'AUTO',
    placeholder_en: 'AUTO',
  },
  wb_cond_recovery_eff: {
    label_ko: '에어쿨러 응축수 회수율',
    label_en: 'Air-Cooler Condensate Recovery Eff.',
    unit_ko: '-',
    unit_en: '-',
    guide_ko: '기본값: 0.90 (냉각 코일 응축수 회수 비율; 실내 결로수 [B] 제외)',
    guide_en: 'Default: 0.90 (Coil condensate recovery; excludes roof drip [B])',
    placeholder_ko: '0.90',
    placeholder_en: '0.90',
  },
  wb_cond_shr_annual: {
    label_ko: '연간 실효 SHR (OVERRIDE)',
    label_en: 'Annual Effective SHR Override',
    unit_ko: '-',
    unit_en: '-',
    guide_ko: '공란(null) = AUTO (모듈 ⑥ sc_cool_shr 자동 참조)',
    guide_en: 'Blank (null) = AUTO (linked to Mod 6 sc_cool_shr)',
    placeholder_ko: 'AUTO (모듈⑥ 참조)',
    placeholder_en: 'AUTO (from Mod 6)',
  },
  wb_cond_annual_m3_m2_override: {
    label_ko: '응축수 연간 회수량 (OVERRIDE)',
    label_en: 'Annual Condensate Recovery Override',
    unit_ko: 'm³/m²·yr',
    unit_en: 'm³/m²·yr',
    guide_ko: '공란(null) = AUTO (서산 LBA 예시값: 0.05 m³/m²·yr)',
    guide_en: 'Blank (null) = AUTO (Seosan LBA preset: 0.05 m³/m²·yr)',
    placeholder_ko: 'AUTO',
    placeholder_en: 'AUTO',
  },
  wb_annual_rain_mm: {
    label_ko: '연간 강수량',
    label_en: 'Annual Rainfall Depth',
    unit_ko: 'mm/yr',
    unit_en: 'mm/yr',
    guide_ko: '기본값: 1200 ([A] 지붕 외부 채널 우수 포집량 산정 기준)',
    guide_en: 'Default: 1200 (Roof gutter [A] external rainwater capture)',
    placeholder_ko: '1200',
    placeholder_en: '1200',
  },
  wb_rain_days_yr: {
    label_ko: '연간 강우 일수',
    label_en: 'Annual Rainy Days',
    unit_ko: '일/yr',
    unit_en: 'days/yr',
    guide_ko: '기본값: 60 (초기우수 배제 횟수 계산용 연간 강우 일수)',
    guide_en: 'Default: 60 (Used for annual first-flush diversion losses)',
    placeholder_ko: '60',
    placeholder_en: '60',
  },
  wb_rain_util_eff: {
    label_ko: '우수 포집·활용 효율',
    label_en: 'Rainwater Utilization Efficiency',
    unit_ko: '-',
    unit_en: '-',
    guide_ko: '기본값: 0.65 (저류조 월류·손실 반영 실효 활용 계수)',
    guide_en: 'Default: 0.65 (Net usable share after tank overflow losses)',
    placeholder_ko: '0.65',
    placeholder_en: '0.65',
  },
  wb_ro_enabled: {
    label_ko: 'RO 역삼투압 정밀정수 반영',
    label_en: 'RO Purification Enabled',
    unit_ko: 'BOOL',
    unit_en: 'BOOL',
    guide_ko: '기본값: FALSE (체크 시 원수 취수량에 RO 농축수 손실 반영)',
    guide_en: 'Default: FALSE (Accounts for RO concentrate reject loss)',
    placeholder_ko: '',
    placeholder_en: '',
  },
  wb_ro_recovery_ratio: {
    label_ko: 'RO 회수율',
    label_en: 'RO Recovery Ratio',
    unit_ko: '-',
    unit_en: '-',
    guide_ko: '기본값: 0.75 (0~1, 생산수/원수 비율; RO 비활성 시 입력 제외)',
    guide_en: 'Default: 0.75 (0–1 permeate/feed ratio; disabled if RO off)',
    placeholder_ko: '0.75',
    placeholder_en: '0.75',
  },
  wb_raw_tank_actual_days_target: {
    label_ko: '원수탱크 실효 저류 목표일수',
    label_en: 'Raw Tank Target Storage Days',
    unit_ko: '일',
    unit_en: 'days',
    guide_ko: '공란(null) = AUTO (모듈 ② ref_raw_buffer_days 기준 연동)',
    guide_en: 'Blank (null) = AUTO (linked to Mod 2 ref_raw_buffer_days)',
    placeholder_ko: 'AUTO (모듈② 참조)',
    placeholder_en: 'AUTO (from Mod 2)',
  },
  wb_tariff_external_per_m3: {
    label_ko: '외부 보충수 단가 (선택)',
    label_en: 'External Water Tariff (Optional)',
    unit_ko: '원/m³',
    unit_en: 'KRW/m³',
    guide_ko: '공란(null) = 미산정 (통화=모듈⑤ 동일) · US_MD_RISINGSUN 참고: FY2027 상수도 종량제 $1.72~$3.12/m³ 중앙값 $2.42/m³',
    guide_en: 'Blank (null) = Omitted (Mod 5 currency) · US_MD_RISINGSUN ref: MD FY2027 water $1.72–$3.12/m³ (median $2.42/m³)',
    placeholder_ko: '선택 입력 (공란=미산정)',
    placeholder_en: 'Optional (blank=omit)',
  },
  wb_tariff_wastewater_per_m3: {
    label_ko: '하수·폐수 처리 단가 (선택)',
    label_en: 'Wastewater Tariff (Optional)',
    unit_ko: '원/m³',
    unit_en: 'KRW/m³',
    guide_ko: '공란(null) = 미산정 · US_MD_RISINGSUN 참고: FY2027 하수·폐수 $2.70~$5.07/m³ 중앙값 $3.89/m³ (관개 전용 계량기 분리 및 기본료·할증 별도)',
    guide_en: 'Blank (null) = Omitted · US_MD_RISINGSUN ref: MD FY2027 sewer $2.70–$5.07/m³ (median $3.89/m³; irrigation meter separation & base/surcharge extra)',
    placeholder_ko: '선택 입력 (공란=미산정)',
    placeholder_en: 'Optional (blank=omit)',
  },
} satisfies Record<string, FieldText>;

export const UI_COPY: Record<
  Lang,
  {
    brandTitle: string;
    docSubtitle: string;
    docTagline: string;
    nav1: string;
    nav2: string;
    nav3: string;
    nav4: string;
    nav5: string;
    langToggleLabel: string;
    resetBtn: string;
    loadJsonBtn: string;
    saveJsonBtn: string;
    saveCsvBtn: string;
    printPdfBtn: string;
    sec1Title: string;
    sec1Desc: string;
    sec2Title: string;
    sec2Desc: string;
    sec3Title: string;
    sec3Desc: string;
    sec4Title: string;
    sec4Desc: string;
    sec5Title: string;
    sec5Desc: string;
    sec6Title: string;
    sec6Desc: string;
    sec7Title: string;
    sec7Desc: string;
    sec8Title: string;
    sec8Desc: string;
    sec9Title: string;
    sec9Desc: string;
    sec10Title: string;
    sec10Desc: string;
    sec11Title: string;
    sec11Desc: string;
    mod4BufferNote: string;
    mod5PresetSeosan: string;
    mod5PresetRestore: string;
    mod5BoilerOnlyBanner: string;
    mod5DisabledBoilerOnly: string;
    mod5GroupA: string;
    mod5GroupB: string;
    mod5GroupC: string;
    mod5GroupD: string;
    mod5GroupE: string;
    mod6PresetSeosan: string;
    mod6PresetTexas: string;
    mod6PresetRestore: string;
    mod6DisabledBanner: string;
    mod6DisabledBadge: string;
    mod6EnabledTrue: string;
    mod6EnabledFalse: string;
    mod6DiffusedTrue: string;
    mod6DiffusedFalse: string;
    mod6GroupA: string;
    mod6GroupB: string;
    mod6GroupC: string;
    mod6GroupD: string;
    mod6CoilHeatLabel: string;
    mod6CoilCoolLabel: string;
    mod6CoilHeatNote: string;
    mod6CoilCoolNote: string;
    mod7PresetSeosan: string;
    mod7PresetRestore: string;
    mod7SemiClosedOffNotice: string;
    mod7ExclusionNotice: string;
    mod7RoTrue: string;
    mod7RoFalse: string;
    mod7RoDisabledBadge: string;
    mod7GroupA: string;
    mod7GroupB: string;
    mod7GroupC: string;
    mod7GroupD: string;
    mod7GroupE: string;
    mod7GroupF: string;
    structSpecCatalogHint: (label: string) => string;
    structSpecAutoOption: string;
    structSpecCustomOption: string;
    structSpecCustomPlaceholder: string;
    cropTableTitle: string;
    cropTableGuide: string;
    cropSelectLabel: string;
    cropCustomNamePlaceholder: string;
    cropAreaLabel: string;
    cropDensityLabel: string;
    cropWaterLabel: string;
    cropWaterM2Label: string;
    cropNightTempLabel: string;
    cropDayTempLabel: string;
    cropRhLabel: string;
    targetEnvTitle: string;
    targetEnvSummerTitle: string;
    targetEnvWinterTitle: string;
    targetEnvDayLabel: string;
    targetEnvNightLabel: string;
    targetEnvWinterNightLabel: string;
    targetEnvWinterNightHint: string;
    targetEnvWinterNightMinLabel: string;
    targetEnvWinterNightMinHint: string;
    targetEnvWinterPredawnLabel: string;
    targetEnvWinterPredawnHint: string;
    targetEnvPredawnToggleLabel: string;
    targetEnvPredawnToggleOn: string;
    targetEnvPredawnToggleOff: string;
    targetEnvPredawnToggleHint: string;
    targetEnvPredawnLeadLabel: string;
    targetEnvPredawnLeadPlaceholder: string;
    targetEnvPredawnLeadUnit: string;
    targetEnvPeriodCol: string;
    targetEnvTempCol: string;
    targetEnvRhCol: string;
    targetEnvSummaryLabel: string;
    targetEnvExampleHint: (
      sdT: string,
      sdR: string,
      snT: string,
      snR: string,
      wdT: string,
      wdR: string,
      wnStdT: string,
      wnStdR: string,
      wnT: string,
      wnR: string,
      wpT: string,
      wpR: string
    ) => string;
    cropGutterLabel: string;
    cropGutterLoadLabel: string;
    cropGutterLoadFormula: (gutters: number, unitLoad: number, loadKpa: number) => string;
    cropAutoStructLabel: string;
    cropAutoStructValue: (gutters: number, loadKpa: number) => string;
    cropAutoStructFloorExcludedNote: string;
    gutterHangingTrue: string;
    gutterHangingFalse: string;
    gutterFloorSupportedBadge: string;
    autoCropLoadFloorExcludedPreview: string;
    cropAddBtn: string;
    cropRemoveBtn: string;
    cropSumLabel: string;
    cropGhAreaLabel: string;
    cropOverrideBadge: string;
    cropAreaSummaryNote: (ghArea: number, cropArea: number) => string;
    cropEqualSplitBtn: string;
    cropProportionalFitBtn: string;
    cropAreaMismatchNotice: (cropSum: number, ghArea: number) => string;
    cropEqualSplitToast: string;
    cropProportionalFitToast: string;
    missingTag: string;
    defaultBadge: string;
    autoBadge: string;
    autoDefaultBadge: string;
    overrideBadge: string;
    resetToAutoBtn: string;
    autoGutterPreview: (val: number, crop: string) => string;
    autoCropLoadPreview: (val: number, crop: string) => string;
    overrideGutterHint: (val: number) => string;
    overrideCropLoadHint: (val: number) => string;
    autoTrussHeightPreview: (val: number, spanM: number | null) => string;
    overrideTrussHeightHint: (val: number) => string;
    structGradeLabels: Record<'light' | 'standard' | 'heavy' | 'extra_heavy', string>;
    autoStructSpecPreview: (spec: string, reqAreaMm2: number, gradeLabel: string) => string;
    overrideStructSpecHint: (spec: string, gradeLabel: string) => string;
    autoTieBeamPreview: string;
    autoPurlinPreview: string;
    autoSideGirtPreview: string;
    overrideSecondarySpecHint: (recommendedSpec: string) => string;
    strawberryHeightBtn: string;
    strawberryHeightToast: string;
    presetLockedBanner: (preset: string) => string;
    presetCustomBanner: string;
    switchToCustomBtn: string;
    kdsDefaultLoadBadge: string;
    kdsRegionalLoadNotice: string;
    rainProvisionalBadge: string;
    rainOfficialBadge: string;
    rainOfficialCheckboxLabel: string;
    rainSourceRefLabel: string;
    rainSourceRefPlaceholder: string;
    validationSummaryTitle: (count: number) => string;
    validationAllOk: string;
    hailTrue: string;
    hailFalse: string;
    waterRegTrue: string;
    waterRegFalse: string;
    waterDechlorTrue: string;
    waterDechlorFalse: string;
    waterRoTrue: string;
    waterRoFalse: string;
    triWaterBasisBanner: string;
    hvacNPlus1True: string;
    hvacNPlus1False: string;
    hvacNPlus1Excluded: string;
    hvacExcludedBadge: string;
    hvacNoneBanner: string;
    hvacFixedShareBadge: (pct: number) => string;
    hvacDisabledByModeNote: string;
    hvacNoneOptionNote: string;
    coolingAreaBasisBanner: string;
    airTubeShareLabel: (pct: number) => string;
    glassCostNotice: string;
    glassBaseTauResetBtn: (tau: string) => string;
    screenConfigTitle: string;
    screenConfigDesc: string;
    screenConfigOptionalBadge: string;
    screenConfigFilledBadge: (count: number) => string;
    screenConfigClearBtn: string;
    screenLayerGable: string;
    screenLayerDeckUpper: string;
    screenLayerDeckMiddle: string;
    screenLayerDeckLower: string;
    screenModelLabel: string;
    screenModelPlaceholder: string;
    screenControlLabel: string;
    screenControlPlaceholder: string;
    screenShadePctLabel: string;
    screenShadePctPlaceholder: string;
    screenEnergySavingPctLabel: string;
    screenEnergySavingPctPlaceholder: string;
    respName: string;
    respOrg: string;
    respContact: string;
    respDate: string;
    respSignature: string;
    printHeaderNote: string;
    printSelectChoicesLabel: string;
    toastLoaded: string;
    toastLoadError: string;
    toastSavedJson: (name: string) => string;
    toastSavedAndEmailed: string;
    toastSavedLocalEmailFailed: string;
    savingAndSendingJson: string;
    emailModalTitle: string;
    emailModalMessage: string;
    emailModalDetail: (filename: string) => string;
    emailModalClose: string;
    toastSavedCsv: (name: string) => string;
    toastReset: string;
    warnModalTitle: string;
    warnModalDesc: string;
    warnModalReview: string;
    warnModalProceed: string;
    versionBadge: string;
    legacyMigrationNotice: (versionLabel: string, groups: string[], semiClosedOff: boolean) => string;
    dismissBtn: string;
    agreenPresetBtn: string;
    agreenPresetMemo: string;
    agreenPresetToast: string;
  }
> = {
  ko: {
    brandTitle: '스마트팜 통합 개념설계(Pre-FEED) 부지·기준 입력 양식',
    docSubtitle: 'Smart Farm Pre-FEED Site & Basis Input Form',
    docTagline: '외부 발주처 · 기상·지반 조사 담당자 · 구조/MEP 기술사 회신 전용 단독 데이터 시트 (설계 수식/결과 없음)',
    nav1: '01–02. 부지·기상',
    nav2: '03–04. 작물·골조',
    nav3: '05–07. MEP·설비',
    nav4: '08–10. 모듈⑤·⑥·⑦',
    nav5: '11. 작성자·서명',
    langToggleLabel: 'English',
    resetBtn: '양식 초기화',
    loadJsonBtn: '기존 JSON 불러와서 수정',
    saveJsonBtn: 'JSON 파일로 저장 (회신용)',
    saveCsvBtn: 'CSV 파일로 저장 (엑셀용)',
    printPdfBtn: '인쇄 / PDF 저장 (오프라인 작성용)',
    sec1Title: '01. 프로젝트 · 부지 · 설계 기준',
    sec1Desc: '프로젝트 명칭, 적용 설계 기준, 대표 지역 프리셋, 부지 치수(온실 바닥면적 자동 연동) 및 지하수 규제 여부를 입력합니다.',
    sec2Title: '02. 기상 · 하중 · 지반 조건',
    sec2Desc: '부지 기상 극값, 설계 온습도·일사량, 적설·강우·풍속 기준 및 지반조사 결과를 입력합니다.',
    sec3Title: '03. 작물 조건 및 계절·주야간 목표 환경 (crop_mix / target_env)',
    sec3Desc: '대표 작물 프리셋(7종) 선택 시 재식밀도·일일 관수·계절별 주야간 목표 온습도가 자동 입력되며, 직접 수정하거나 작물 행을 추가·삭제할 수 있습니다.',
    sec4Title: '04. 모듈 ① 골조 · 하중 (Structure & Loads)',
    sec4Desc: '온실 기본 모듈 치수(스팬·간격·측고·지붕고·트러스 높이), 단면 규격(공란=국가별 자동선정), 거터 배치 및 구조 하중·허용응력 기준을 입력합니다.',
    sec5Title: '05. 모듈 ② 용수 3원화 · 수질 · 급배수 배관 (water_* / ref_*)',
    sec5Desc: '원수 인입·전처리(탈염소/RO), 지붕 우수 포집 활용률, 배액 재순환(UV-C/오존) 목표치 및 관수 배관 기준을 입력합니다.',
    sec6Title: '06. 모듈 ③ 공조 · 히트펌프 · 스크린 (ref_*)',
    sec6Desc: '냉방 설계/목표 온습도, 스크린·유리 투과율, 현열·잠열 부하, 히트펌프 및 천창 환기 기준을 입력합니다.',
    sec7Title: '07. 모듈 ④ 난방 · 열원 · 비상전원 (arch_env / ref_*)',
    sec7Desc: '외피 면적(공란 시 자동), 열관류율, 틈새 환기, 보일러·축열조 및 비상발전기 기준을 입력합니다.',
    sec8Title: '08. 모듈 ⑤ 축열·축냉조 · 에너지 · CO₂ 수지 설계',
    sec8Desc: '열원 구성, 주·야간 축열·축냉조, 연간 에너지 수요·COP·효율, CO₂ 시비 수지 설계 및 선택형 OPEX 단가(31개 키)를 입력합니다.',
    sec9Title: '09. 모듈 ⑥ 반밀폐형(ModulAir) 공조 설비 설계 (sc_*)',
    sec9Desc: '반밀폐형 온실 적용 여부와 덕트 기하학, 축류 팬·정압, 단열 쿨링패드·열교환 코일, 공조 코리도·루버 기준(30개 키)을 입력합니다.',
    sec10Title: '10. 모듈 ⑦ 용수 순환 · 재이용 수지 설계 (wb_*)',
    sec10Desc: '일반·관수·배액 순환, 쿨링패드 증발·Flush, 에어쿨러 응축수 회수, 지붕 우수 포집([A] 채널), RO 정수 및 용수 단가(20개 키)를 입력합니다.',
    sec11Title: '11. 작성자 정보 및 확인 서명 (회신 / 오프라인 출력용)',
    sec11Desc: '회신 담당자 정보를 기입해 주세요. 인쇄/PDF 저장 시 하단 결재·서명란으로 출력됩니다.',
    mod4BufferNote:
      '※ 모듈 ⑤(축열·축냉조 시프트 시간/ΔT)와 별도 기준(피크 유지용)으로 관리됩니다. 주·야간 시프트 설계는 모듈 ⑤ 값을 우선 확인하세요.',
    mod5PresetSeosan: 'VAN DER HOEVEN 예시값 적용',
    mod5PresetRestore: '기본값 복원',
    mod5BoilerOnlyBanner:
      '보일러 단독(boiler_only) 모드 선택됨 — 히트펌프 난방 용량(hp_heat_cap_kw) 및 난방 분담률(hp_heat_share_ratio)은 0으로 고정되어 입력 제외됩니다.',
    mod5DisabledBoilerOnly: 'boiler_only 선택으로 0 고정',
    mod5GroupA: 'A. 열원 구성 · 축열·축냉조 운전 모드 · 설비 용량',
    mod5GroupB: 'B. 온수 축열조 · 냉수 축냉조 (시프트 설계)',
    mod5GroupC: 'C. 연간 에너지 수요 · 성능계수(COP) · 전력',
    mod5GroupD: 'D. CO₂ 시비 · 포집 수지 설계',
    mod5GroupE: 'E. 선택형 OPEX 에너지 · CO₂ 단가 (모듈 ⑦ 공통 통화)',
    mod6PresetSeosan: 'VAN DER HOEVEN 예시값 적용',
    mod6PresetTexas: '텍사스 5ha 예시',
    mod6PresetRestore: '기본값 복원',
    mod6DisabledBanner:
      '반밀폐형(ModulAir) 비활성화됨 — 아래 하위 입력 항목은 모두 disabled 처리되며, 모듈 ⑦의 단열 쿨링패드 용수량도 자동으로 0 m³/yr로 계산됩니다.',
    mod6DisabledBadge: '반밀폐형 비활성',
    mod6EnabledTrue: 'TRUE (반밀폐형 ModulAir 시스템 적용)',
    mod6EnabledFalse: 'FALSE (일반 온실 — 모듈 ⑥ 미적용)',
    mod6DiffusedTrue: 'TRUE (산란유리 적용)',
    mod6DiffusedFalse: 'FALSE (일반 투명유리)',
    mod6GroupA: 'A. 배치 · 덕트 기하학',
    mod6GroupB: 'B. 풍량 · 정압 · 축류 팬',
    mod6GroupC: 'C. 단열 쿨링패드 · 공조실 열교환 코일',
    mod6GroupD: 'D. 공조 코리도 · 양압 배출 루버',
    mod6CoilHeatLabel: '난방 코일 총용량 (읽기전용 AUTO 연동)',
    mod6CoilCoolLabel: '냉방 코일 총용량 (읽기전용 AUTO 연동)',
    mod6CoilHeatNote: '모듈 ⑤ boiler_heat_cap_kw 연동 (공란 시 모듈 ④ 보일러 부하 자동 산정)',
    mod6CoilCoolNote: '모듈 ③→⑤ hp_cool_cap_kw 연동 (공란 시 모듈 ③ 냉방 부하 자동 산정)',
    mod7PresetSeosan: 'VAN DER HOEVEN 예시값 적용',
    mod7PresetRestore: '기본값 복원',
    mod7SemiClosedOffNotice:
      '안내: 모듈 ⑥ semi_closed_enabled = FALSE 상태입니다. 계산기에서 단열 쿨링패드 증발·Flush 용수량은 자동으로 0으로 산정됩니다.',
    mod7ExclusionNotice:
      '※ 범위 안내: 연간 우수는 [A] 지붕 외부 채널 포집분만 산정하며, 실내 유리 결로수 [B] 및 농약·방제 폐수는 통합 용수 수지에서 제외됩니다.',
    mod7RoTrue: 'TRUE (RO 정밀정수 반영)',
    mod7RoFalse: 'FALSE (RO 정수 미반영)',
    mod7RoDisabledBadge: 'RO 미적용',
    mod7GroupA: 'A. 일반 용수 · 관수 · 배액 순환',
    mod7GroupB: 'B. 단열 쿨링패드 증발 · Flush',
    mod7GroupC: 'C. 에어쿨러 응축수 회수',
    mod7GroupD: 'D. 연간 우수 포집 ([A] 지붕 외부 채널 전용)',
    mod7GroupE: 'E. 역삼투압(RO) 정밀정수 · 원수탱크 검증',
    mod7GroupF: 'F. 선택형 용수 · 하수 단가 (OPEX 추정)',
    structSpecCatalogHint: (label) => `적용 카탈로그: ${label} (공란=자동선정)`,
    structSpecAutoOption: 'AUTO (국가별 표준 자동선정)',
    structSpecCustomOption: '직접 입력 (Custom)',
    structSpecCustomPlaceholder: '단면 규격 직접 입력',
    cropTableTitle: '복합 작물 구획 및 재배 조건 입력 카드 (crop_mix)',
    cropTableGuide: '대표 작물 선택 시 기준값(DEFAULT)이 자동 채워지며, 구획별 면적(m²/ha), 기준 관수량(L/m²·일), 계절·주야간 목표 온·습도를 수정할 수 있습니다.',
    cropSelectLabel: '작물 프리셋 선택',
    cropCustomNamePlaceholder: '작물명 입력 (예: 블루베리)',
    cropAreaLabel: '구획 재배면적 (m²)',
    cropDensityLabel: '재식밀도 (주/m²)',
    cropWaterLabel: '개체 관수 (L/주·일)',
    cropWaterM2Label: '기준 관수량 (L/m²·일)',
    cropNightTempLabel: '야간 목표온도 (℃)',
    cropDayTempLabel: '주간 목표온도 (℃)',
    cropRhLabel: '목표 실내습도 (%)',
    targetEnvTitle: '계절 · 시간대별 목표 온도 · 상대습도 (target_env)',
    targetEnvSummerTitle: '여름철 (Summer)',
    targetEnvWinterTitle: '겨울철 (Winter)',
    targetEnvDayLabel: '주간',
    targetEnvNightLabel: '야간',
    targetEnvWinterNightLabel: '야간 (표준)',
    targetEnvWinterNightHint: '평시 야간 표준 관리 기준 (예: 16°C)',
    targetEnvWinterNightMinLabel: '야간 (최저/심야)',
    targetEnvWinterNightMinHint: '최대 난방 부하(kW) 산정 기준 (예: 14°C)',
    targetEnvWinterPredawnLabel: '야간 (일출 전 · 조조가온)',
    targetEnvWinterPredawnHint: '일출 전 승온·결로 방지 및 피크 예열 기준 (예: 20°C)',
    targetEnvPredawnToggleLabel: '조조가온 적용 여부',
    targetEnvPredawnToggleOn: '적용 (기본 ON)',
    targetEnvPredawnToggleOff: '미적용',
    targetEnvPredawnToggleHint: '적용 시 winter_predawn 온도를 예열·결로 방지 기준으로 활용',
    targetEnvPredawnLeadLabel: '예열 시작 시점 (선택)',
    targetEnvPredawnLeadPlaceholder: '일출 전 분 단위, 예: 90~110분 전',
    targetEnvPredawnLeadUnit: '분 전',
    targetEnvPeriodCol: '구분',
    targetEnvTempCol: '목표 온도 (°C)',
    targetEnvRhCol: '목표 상대습도 (%)',
    targetEnvSummaryLabel: 'JSON 통합 목표 환경 기준 (target_env · 면적 가중)',
    targetEnvExampleHint: (sdT, sdR, snT, snR, wdT, wdR, wnStdT, wnStdR, wnT, wnR, wpT, wpR) =>
      `기준 예시: 여름 주 ${sdT}°C/${sdR}% · 야 ${snT}°C/${snR}% | 겨울 주 ${wdT}°C/${wdR}% · 야(표준) ${wnStdT}°C/${wnStdR}% · 최저 ${wnT}°C/${wnR}% · 일출전 ${wpT}°C/${wpR}%`,
    cropGutterLabel: 'Span당 거터 수 (개/span)',
    cropGutterLoadLabel: '작물별 산정 하중 (자동)',
    cropGutterLoadFormula: (gutters, unitLoad, loadKpa) =>
      `${gutters}열 × ${unitLoad} = ${loadKpa.toFixed(3)} kN/m²`,
    cropAutoStructLabel: '모듈 ① 구조 자동 연동 기준 (최대값)',
    cropAutoStructValue: (gutters, loadKpa) =>
      `거터 수 ${gutters} 열/span · 작물하중 ${loadKpa.toFixed(3)} kN/m²`,
    cropAutoStructFloorExcludedNote: '(행잉 거터 미적용 시 트러스 작물하중 0.000 kN/m²)',
    gutterHangingTrue: 'TRUE (행잉 거터 적용 · 트러스 현수형)',
    gutterHangingFalse: 'FALSE (미적용 · 바닥/스탠드 지지형)',
    gutterFloorSupportedBadge: '바닥 지지형 · 트러스 하중 제외',
    autoCropLoadFloorExcludedPreview:
      '자동 미리보기: 0.000 kN/m² (바닥 지지형 · 트러스 하중 제외) · JSON: null',
    cropAddBtn: '+ 작물 구획 추가',
    cropRemoveBtn: '삭제',
    cropSumLabel: '활성 작물 합산 면적 (crop_area_m2)',
    cropGhAreaLabel: '총 온실 바닥면적 (arch_area_total_m2)',
    cropOverrideBadge: 'OVERRIDE',
    cropAreaSummaryNote: (ghArea, cropArea) =>
      `총 온실 면적 ${ghArea.toLocaleString()} m² 대비 작물 구획 ${((cropArea / ghArea) * 100).toFixed(1)}%`,
    cropEqualSplitBtn: '면적 등배분 초기화',
    cropProportionalFitBtn: '비율 유지 맞춤',
    cropAreaMismatchNotice: (cropSum, ghArea) =>
      `작물 구획 합계(${cropSum.toLocaleString()} m²)가 총 온실 바닥면적(${ghArea.toLocaleString()} m²)과 다릅니다. 불러온 값을 유지 중이며, 필요 시 아래 버튼으로 맞출 수 있습니다.`,
    cropEqualSplitToast: '작물 구획 면적을 총 온실 바닥면적 기준으로 등배분했습니다.',
    cropProportionalFitToast: '기존 작물 비율을 유지하여 총 온실 바닥면적에 맞췄습니다.',
    missingTag: '미입력 · 회신 전 확인 필요',
    defaultBadge: 'DEFAULT',
    autoBadge: 'AUTO (공란 허용)',
    autoDefaultBadge: 'AUTO/DEFAULT',
    overrideBadge: 'OVERRIDE',
    resetToAutoBtn: '자동값(AUTO) 복귀',
    autoGutterPreview: (val, crop) =>
      `자동 미리보기: ${val} 열/span${crop ? ` (최대: ${crop})` : ''} · JSON: null`,
    autoCropLoadPreview: (val, crop) =>
      `자동 미리보기: ${val.toFixed(3)} kN/m²${crop ? ` (최대: ${crop})` : ''} · JSON: null`,
    overrideGutterHint: (val) =>
      `수동 입력(OVERRIDE) 저장됨 · 작물 자동값: ${val} 열/span`,
    overrideCropLoadHint: (val) =>
      `수동 입력(OVERRIDE) 저장됨 · 작물 자동값: ${val.toFixed(3)} kN/m²`,
    autoTrussHeightPreview: (val, spanM) =>
      `AUTO: ${val.toFixed(2)} m${spanM !== null ? ` (스팬 ${spanM} m 기준)` : ' (기본 8.0 m 기준)'}${val === 0.5 ? ' · 보수적 검토 시 0.45 m 참고' : ''} · JSON: ${val.toFixed(2)}`,
    overrideTrussHeightHint: (val) =>
      `수동 입력(OVERRIDE) 저장됨 · 스팬 연동 권장값: ${val.toFixed(2)} m`,
    structGradeLabels: {
      light: '경하중 등급',
      standard: '표준 등급',
      heavy: '고하중 등급',
      extra_heavy: '초고하중 등급',
    },
    autoStructSpecPreview: (spec, reqAreaMm2, gradeLabel) =>
      `자동 선정 미리보기: ${spec} (필요 ${reqAreaMm2.toLocaleString()} mm² / ${gradeLabel}) · JSON: null`,
    overrideStructSpecHint: (spec, gradeLabel) =>
      `수동 입력(OVERRIDE) 저장됨 · 자동 선정값: ${spec} (${gradeLabel})`,
    autoTieBeamPreview: '자동 권장: SHS 60x60x2.3t (4~5m 간격 표준) · JSON: null',
    autoPurlinPreview: '자동 권장: AL-Profile (KS D 6759) 또는 SHS 50x50x2.3t · JSON: null',
    autoSideGirtPreview: '자동 권장: RHS 60x30x2.3t (측벽 유리 표준) · JSON: null',
    overrideSecondarySpecHint: (recommendedSpec) =>
      `수동 입력(OVERRIDE) 저장됨 · 자동 권장: ${recommendedSpec}`,
    strawberryHeightBtn: '딸기 벤로 표준 높이 적용 (측고 6.0 / 용마루 7.2 m)',
    strawberryHeightToast: '딸기 벤로 표준 높이(측고 6.0 m / 용마루 7.2 m)를 적용했습니다.',
    presetLockedBanner: (preset) =>
      `현재 [${preset}] 대표 지역 프리셋 기본값이 자동 적용되어 있습니다. 직접 입력·수정이 필요하면 상단 지역 프리셋에서 [CUSTOM]을 선택하세요.`,
    presetCustomBanner:
      '직접 입력(CUSTOM) 모드 활성화됨 — 기상청, ASCE 7 Hazard Tool, 지반조사 보고서 등 실제 부지 기준값을 직접 입력·수정할 수 있습니다.',
    switchToCustomBtn: '현재 값 유지하며 직접 수정(CUSTOM)으로 전환',
    kdsDefaultLoadBadge: 'DEFAULT · KDS 확인',
    kdsRegionalLoadNotice:
      '신규 추가 ASOS 지점의 설계 기본풍속(geo_wind_speed_ms)과 지상 적설하중(geo_snow_load_kpa)은 10년 관측 최댓값으로 덮어쓰지 않고 KDS 41 12 00 인근 권역 기본값(DEFAULT)을 적용했습니다. 부지별 KDS 41 12 00 기준 지도 및 농식품부 내재해형 규격(별표 1)을 확인해 필요 시 직접 수정하세요.',
    rainProvisionalBadge:
      '10년 일강수량 기반 Gumbel 분포 지점빈도해석(모멘트법, MoM) 임시 추정치(극한 호우 과대추정 가능) — 표준지침 별첨-3 또는 WAMIS 확정값 교체 권장',
    rainOfficialBadge:
      '공식 확정값 적용됨 (MOE_KWRA_2019_APPENDIX_OFFICIAL · 표준지침 별첨-3 / WAMIS)',
    rainOfficialCheckboxLabel:
      '공식 확정값 사용 (「홍수량 산정 표준지침(2019)」 별첨-3 또는 WAMIS 확정)',
    rainSourceRefLabel: '확률강우량 근거 메모 (rain_source_ref, 선택)',
    rainSourceRefPlaceholder: '예: 홍수량 산정 표준지침(2019) 별첨-3 / WAMIS 홍성지점',
    validationSummaryTitle: (count) => `회신 전 확인 필요: 미입력 또는 점검 항목 ${count}건`,
    validationAllOk: '모든 필수 입력 항목 및 기본 정합성 검사가 완료되었습니다.',
    hailTrue: 'TRUE (우박·돌풍 위험 지역 해당)',
    hailFalse: 'FALSE (일반 지역)',
    waterRegTrue: 'TRUE (지하수 취수 규제 구역 해당)',
    waterRegFalse: 'FALSE (일반 / 규제 없음)',
    waterDechlorTrue: 'TRUE (탈염소 전처리 필터 필요)',
    waterDechlorFalse: 'FALSE (탈염소 불필요)',
    waterRoTrue: 'TRUE (RO 역삼투 정수 설비 필요)',
    waterRoFalse: 'FALSE (RO 정수 불필요)',
    triWaterBasisBanner:
      '용수 3원화 기준: ① 보충 원수(상수도/지하수 + 탈염소·RO) + ② 지붕 우수 포집 활용 + ③ 양액 배액 재순환(UV-C/오존 살균) 비중을 설정합니다.',
    hvacNPlus1True: 'TRUE (N+1 예비기 1대 반영)',
    hvacNPlus1False: 'FALSE (예비기 미반영 / N대 기준)',
    hvacNPlus1Excluded: 'FALSE (기계 냉방 미도입으로 입력 제외)',
    hvacExcludedBadge: '기계 냉방 미도입으로 입력 제외',
    hvacNoneBanner:
      '기계 냉방·제습 미도입(none) 선택됨 — 아래 4개 장비 항목은 자동으로 비활성화되며, JSON 저장 시 0 / null / false로 출력됩니다.',
    hvacFixedShareBadge: (pct) => `모드 연동 고정 (${pct}%)`,
    hvacDisabledByModeNote: '선택한 분배 방식에서는 미사용 (JSON: null)',
    hvacNoneOptionNote: '미적용 (null)',
    coolingAreaBasisBanner:
      '안내: 냉방·제습 부하 산정 기준 면적은 기존과 동일하게 작업동·기계실을 제외한 「재배면적(crop_area_m2)」을 기준으로 합니다.',
    airTubeShareLabel: (pct) => `에어튜브(HP): ${pct}%`,
    glassCostNotice:
      '※ 유리 종류 및 AR 코팅(단면/양면) 사양에 따라 자재 단가 차이가 크므로, FEED 단계 BOQ 단가 반영 필요',
    glassBaseTauResetBtn: (tau) => `코팅 기준값(${tau}) 복원`,
    screenConfigTitle: '스크린 구성 (개요 3번 연동, 선택)',
    screenConfigDesc:
      '보고서 개요 3번 스크린 사양표 연동용 선택 입력입니다. 미입력 시 생략/공란으로 처리되며, 기존 상부 스크린 차광률(ref_screen1_shade_ratio) 및 모듈 ③ 냉방 계산은 변경되지 않습니다.',
    screenConfigOptionalBadge: '선택 입력 · 미입력 시 생략',
    screenConfigFilledBadge: (count) => `${count}/4 입력됨`,
    screenConfigClearBtn: '스크린 구성 비우기',
    screenLayerGable: '측벽 스크린 (gable)',
    screenLayerDeckUpper: '상부 스크린 (deckUpper)',
    screenLayerDeckMiddle: '중부 스크린 (deckMiddle)',
    screenLayerDeckLower: '하부 스크린 (deckLower)',
    screenModelLabel: '모델 / 유형',
    screenModelPlaceholder: '예: Svensson Harmony 3845 O / Luxous 1147 FR',
    screenControlLabel: '제어 조건',
    screenControlPlaceholder: '예: 일사 450 W/m² 이상 차광 / 야간 보온',
    screenShadePctLabel: '차광률 (%)',
    screenShadePctPlaceholder: '예: 38',
    screenEnergySavingPctLabel: '에너지 절감 (%)',
    screenEnergySavingPctPlaceholder: '예: 45',
    respName: '작성자 성명 (Prepared By)',
    respOrg: '소속 회사 / 기관 (Organization)',
    respContact: '연락처 / 이메일 (Contact)',
    respDate: '작성일 (Date)',
    respSignature: '확인 서명 (Signature)',
    printHeaderNote: '※ 본 양식은 오프라인 수기 작성 또는 디지털 회신(JSON/CSV)용 스마트팜 통합 개념설계(Pre-FEED) 입력 시트입니다.',
    printSelectChoicesLabel: '선택지',
    toastLoaded: '기존 JSON 데이터를 성공적으로 불러왔습니다.',
    toastLoadError: 'JSON 파일을 읽을 수 없습니다. 유효한 양식 파일인지 확인해 주세요.',
    toastSavedJson: (name) => `회신용 JSON 저장 완료: ${name}`,
    toastSavedAndEmailed: '엔지니어에게 메일을 보냈습니다.',
    toastSavedLocalEmailFailed: '로컬 JSON 저장 완료 (이메일 자동 전송 실패 — 파일을 직접 회신해 주세요)',
    savingAndSendingJson: 'JSON 저장 및 이메일 회신 중...',
    emailModalTitle: '메일 발송 완료',
    emailModalMessage: '엔지니어에게 메일을 보냈습니다.',
    emailModalDetail: (filename) => `로컬 PC에 "${filename}" 파일이 저장되었으며, 담당 엔지니어(youjwon@gmail.com) 앞으로 자동 회신 메일이 발송되었습니다.`,
    emailModalClose: '확인',
    toastSavedCsv: (name) => `엑셀용 CSV 저장 완료: ${name}`,
    toastReset: '모든 입력값이 초기 상태로 재설정되었습니다.',
    warnModalTitle: '미입력 또는 확인이 필요한 항목이 있습니다',
    warnModalDesc: '아래 항목이 비어 있거나 점검이 필요합니다. 그대로 파일을 저장하시겠습니까, 아니면 돌아가서 입력하시겠습니까?',
    warnModalReview: '돌아가서 확인하기',
    warnModalProceed: '그래도 파일 저장',
    versionBadge: 'Form v2.2 · Calculator v26 Sync',
    legacyMigrationNotice: (versionLabel, groups, semiClosedOff) => {
      const groupStr = groups.length > 0 ? `모듈 ${groups.join('/')}` : '신규 모듈 ①/⑤/⑥/⑦';
      const scNote = semiClosedOff ? ' (semi_closed_enabled → FALSE)' : '';
      return `구버전 JSON(${versionLabel}) 감지: 누락된 ${groupStr} 항목을 기본값/AUTO(null)로 보완했습니다.${scNote}`;
    },
    dismissBtn: '닫기',
    agreenPresetBtn: '에이그린 A단지(1단지) 도면 프리셋 적용',
    agreenPresetMemo:
      '※ 도면 참고 (2.pdf · 1단지 재배동): 원수탱크 500T×2기(1,000 m³), 축열탱크 500T×1기(500 m³), 관리동 1층 2,448 m²(32×76.5 m) / 옥외설비 864 m²(32×27 m)',
    agreenPresetToast:
      '에이그린 A단지(1단지) 도면 프리셋 적용 완료 (19,656 m² · 완숙 토마토 단일 · KR_NONSAN / KDS_41_12_00).',
  },
  en: {
    brandTitle: 'Smart Farm Pre-FEED Site & Basis Input Form',
    docSubtitle: '스마트팜 통합 개념설계(Pre-FEED) 부지·기준 입력 양식',
    docTagline: 'Standalone Engineering Data Sheet for Clients, Geotech, Structural & MEP Engineers (Input & Validation Only)',
    nav1: '01–02. Site & Climate',
    nav2: '03–04. Crops & Frame',
    nav3: '05–07. MEP Systems',
    nav4: '08–10. Mod 5–7',
    nav5: '11. Sign-off',
    langToggleLabel: '한국어',
    resetBtn: 'Reset Form',
    loadJsonBtn: 'Load Existing JSON',
    saveJsonBtn: 'Save as JSON (Reply)',
    saveCsvBtn: 'Save as CSV (Excel)',
    printPdfBtn: 'Print / Save PDF (Offline)',
    sec1Title: '01. Project, Site & Design Code',
    sec1Desc: 'Enter project info, governing code, region preset, site dimensions (auto-links floor area), and groundwater regulation status.',
    sec2Title: '02. Meteorological, Load & Geotechnical Conditions',
    sec2Desc: 'Enter site climate extremes, summer/winter design conditions, solar peak, wind/snow/rain loads, and soil type.',
    sec3Title: '03. Crop Parameters & Seasonal Target Climate (crop_mix / target_env)',
    sec3Desc: 'Select a crop preset (7 crops + Custom) to auto-fill density, irrigation, and seasonal target temp & RH, or override and add/remove crop cards.',
    sec4Title: '04. Module 1: Structure & Loads',
    sec4Desc: 'Specify baseline module geometry (span, bay spacing, eave/ridge/truss depth), member section specs (blank=AUTO), gutter layout, and structural loads/allowable stresses.',
    sec5Title: '05. Module 2: Tri-Source Water, Quality & Piping (water_* / ref_*)',
    sec5Desc: 'Specify makeup water source & pretreatment (dechlor/RO), rainwater capture target, drain recirculation (UV-C/Ozone), and piping criteria.',
    sec6Title: '06. Module 3: HVAC, Heat Pump & Screen (ref_*)',
    sec6Desc: 'Specify cooling design/target setpoints, shading/transmittance ratios, sensible/latent loads, heat pumps, and roof vents.',
    sec7Title: '07. Module 4: Heating, Boiler & Emergency Power (arch_env / ref_*)',
    sec7Desc: 'Specify envelope area (blank = auto), U-value, infiltration ACH, boiler/buffer tank, and backup generator parameters.',
    sec8Title: '08. Module 5: Energy, Buffer & CO₂ Balance',
    sec8Desc: 'Configure heat source mode, day/night thermal shift buffers, annual energy/COP/efficiency, CO₂ balance, and optional OPEX tariffs (31 keys).',
    sec9Title: '09. Module 6: Semi-Closed (ModulAir) Duct · Fan · Pad · Chamber (sc_*)',
    sec9Desc: 'Configure semi-closed enable toggle, air duct geometry, axial fans & pressure drops, cooling pad & coils, and climate corridor/louvers (30 keys).',
    sec10Title: '10. Module 7: Integrated Water Balance · Rain · Condensate (wb_*)',
    sec10Desc: 'Configure general/irrigation/drain balance, pad evaporation & flush, condensate recovery, roof rainwater [A], RO treatment, and water tariffs (20 keys).',
    sec11Title: '11. Respondent Information & Sign-off (Reply / Print)',
    sec11Desc: 'Provide preparer details. Rendered as an official A4 sign-off block when printed or saved as PDF.',
    mod4BufferNote:
      '※ Managed separately as a peak-retention buffer from Module 5 (thermal load-shift hours/ΔT). Refer to Module 5 for day/night shift tank sizing.',
    mod5PresetSeosan: 'Apply VAN DER HOEVEN Example',
    mod5PresetRestore: 'Restore Defaults',
    mod5BoilerOnlyBanner:
      'Boiler-only mode (boiler_only) selected — HP heating capacity (hp_heat_cap_kw) and share ratio (hp_heat_share_ratio) are fixed at 0.',
    mod5DisabledBoilerOnly: 'Fixed 0 (boiler_only)',
    mod5GroupA: 'A. Heat Source Mode · Buffer Mode · Equipment Capacity',
    mod5GroupB: 'B. Hot / Cold Load-Shift Buffer Tanks',
    mod5GroupC: 'C. Annual Energy Demand · COP · Electricity',
    mod5GroupD: 'D. CO₂ Enrichment & Recovery Balance',
    mod5GroupE: 'E. Optional OPEX Energy & CO₂ Tariffs (Shared with Mod 7)',
    mod6PresetSeosan: 'Apply VAN DER HOEVEN Example',
    mod6PresetTexas: 'Texas 5ha Example',
    mod6PresetRestore: 'Restore Defaults',
    mod6DisabledBanner:
      'Semi-Closed (ModulAir) disabled — All sub-inputs below are disabled and Mod 7 cooling pad water demand is automatically set to 0.',
    mod6DisabledBadge: 'Semi-Closed Disabled',
    mod6EnabledTrue: 'TRUE (Semi-Closed ModulAir Enabled)',
    mod6EnabledFalse: 'FALSE (Conventional — Mod 6 Disabled)',
    mod6DiffusedTrue: 'TRUE (Diffused Glass)',
    mod6DiffusedFalse: 'FALSE (Clear Glass)',
    mod6GroupA: 'A. Layout & Air Duct Geometry',
    mod6GroupB: 'B. Airflow · Static Pressure · Axial Fans',
    mod6GroupC: 'C. Evaporative Cooling Pad · Chamber Coils',
    mod6GroupD: 'D. Climate Corridor · Overpressure Relief Louvers',
    mod6CoilHeatLabel: 'Heating Coil Total Capacity (Read-only AUTO)',
    mod6CoilCoolLabel: 'Cooling Coil Total Capacity (Read-only AUTO)',
    mod6CoilHeatNote: 'Linked to Mod 5 boiler_heat_cap_kw (blank = auto from Mod 4)',
    mod6CoilCoolNote: 'Linked to Mod 3→5 hp_cool_cap_kw (blank = auto from Mod 3)',
    mod7PresetSeosan: 'Apply VAN DER HOEVEN Example',
    mod7PresetRestore: 'Restore Defaults',
    mod7SemiClosedOffNotice:
      'Note: Mod 6 semi_closed_enabled = FALSE. Evaporative cooling pad water demand & flush are automatically set to 0 in the calculator.',
    mod7ExclusionNotice:
      '※ Scope Note: Rainwater capture counts [A] external roof gutters only. Interior glass condensation [B] and pesticide wastewater are excluded from the water balance.',
    mod7RoTrue: 'TRUE (RO Purification Enabled)',
    mod7RoFalse: 'FALSE (RO Disabled)',
    mod7RoDisabledBadge: 'RO Disabled',
    mod7GroupA: 'A. General Water · Irrigation · Drain Recirculation',
    mod7GroupB: 'B. Cooling Pad Evaporation & Flush',
    mod7GroupC: 'C. Air-Cooler Condensate Recovery',
    mod7GroupD: 'D. Annual Rainwater Capture ([A] External Roof Channels Only)',
    mod7GroupE: 'E. RO Purification & Raw Tank Verification',
    mod7GroupF: 'F. Optional Water & Wastewater Tariffs (OPEX)',
    structSpecCatalogHint: (label) => `Catalog: ${label} (blank = AUTO)`,
    structSpecAutoOption: 'AUTO (Code Standard Selection)',
    structSpecCustomOption: 'Custom Input',
    structSpecCustomPlaceholder: 'Enter custom section spec',
    cropTableTitle: 'Multi-Crop Zone & Cultivation Cards (crop_mix)',
    cropTableGuide: 'Selecting a crop preset fills DEFAULT parameters; edit zone area (m²/ha), daily water (L/m²·day), and seasonal day/night target temp & RH.',
    cropSelectLabel: 'Crop Preset',
    cropCustomNamePlaceholder: 'Enter crop name (e.g. Blueberry)',
    cropAreaLabel: 'Zone Area (m²)',
    cropDensityLabel: 'Plant Density (plants/m²)',
    cropWaterLabel: 'Per-Plant Water (L/plant·day)',
    cropWaterM2Label: 'Daily Water Basis (L/m²·day)',
    cropNightTempLabel: 'Night Target Temp (℃)',
    cropDayTempLabel: 'Day Target Temp (℃)',
    cropRhLabel: 'Target Indoor RH (%)',
    targetEnvTitle: 'Seasonal Target Temperature & Relative Humidity (target_env)',
    targetEnvSummerTitle: 'Summer (여름철)',
    targetEnvWinterTitle: 'Winter (겨울철)',
    targetEnvDayLabel: 'Day',
    targetEnvNightLabel: 'Night',
    targetEnvWinterNightLabel: 'Night (Standard)',
    targetEnvWinterNightHint: 'Normal night standard control basis (e.g. 16°C)',
    targetEnvWinterNightMinLabel: 'Night (Min / Deep Night)',
    targetEnvWinterNightMinHint: 'Peak heating load (kW) sizing basis (e.g. 14°C)',
    targetEnvWinterPredawnLabel: 'Night (Pre-Dawn · Early Heating)',
    targetEnvWinterPredawnHint: 'Pre-sunrise heating, anti-condensation & peak warm-up basis (e.g. 20°C)',
    targetEnvPredawnToggleLabel: 'Early-Morning Heating',
    targetEnvPredawnToggleOn: 'Enabled (Default ON)',
    targetEnvPredawnToggleOff: 'Disabled',
    targetEnvPredawnToggleHint: 'Uses winter_predawn temp for pre-sunrise warm-up & dew control',
    targetEnvPredawnLeadLabel: 'Warm-up Lead Time (Optional)',
    targetEnvPredawnLeadPlaceholder: 'Minutes before sunrise, e.g. 90–110',
    targetEnvPredawnLeadUnit: 'min',
    targetEnvPeriodCol: 'Period',
    targetEnvTempCol: 'Target Temp (°C)',
    targetEnvRhCol: 'Target RH (%)',
    targetEnvSummaryLabel: 'Exported JSON Target Climate Basis (target_env · Area-Weighted)',
    targetEnvExampleHint: (sdT, sdR, snT, snR, wdT, wdR, wnStdT, wnStdR, wnT, wnR, wpT, wpR) =>
      `Preset ref: Summer D ${sdT}°C/${sdR}% · N ${snT}°C/${snR}% | Winter D ${wdT}°C/${wdR}% · N(Std) ${wnStdT}°C/${wnStdR}% · Min ${wnT}°C/${wnR}% · Pre-dawn ${wpT}°C/${wpR}%`,
    cropGutterLabel: 'Gutters per Span (rows/span)',
    cropGutterLoadLabel: 'Calculated Crop Load (Auto)',
    cropGutterLoadFormula: (gutters, unitLoad, loadKpa) =>
      `${gutters} rows × ${unitLoad} = ${loadKpa.toFixed(3)} kN/m²`,
    cropAutoStructLabel: 'Module 1 Auto Struct Basis (Max)',
    cropAutoStructValue: (gutters, loadKpa) =>
      `Gutters ${gutters} rows/span · Crop Load ${loadKpa.toFixed(3)} kN/m²`,
    cropAutoStructFloorExcludedNote: '(Truss crop load 0.000 kN/m² when hanging gutter is off)',
    gutterHangingTrue: 'TRUE (Hanging Gutter · Truss-Suspended)',
    gutterHangingFalse: 'FALSE (Not Applied · Floor/Stand-Supported)',
    gutterFloorSupportedBadge: 'Floor-Supported · Excluded from Truss Load',
    autoCropLoadFloorExcludedPreview:
      'Auto preview: 0.000 kN/m² (Floor-supported · excluded from truss load) · JSON: null',
    cropAddBtn: '+ Add Crop Zone',
    cropRemoveBtn: 'Remove',
    cropSumLabel: 'Active Crop Zone Total (crop_area_m2)',
    cropGhAreaLabel: 'Total Greenhouse Area (arch_area_total_m2)',
    cropOverrideBadge: 'OVERRIDE',
    cropAreaSummaryNote: (ghArea, cropArea) =>
      `${((cropArea / ghArea) * 100).toFixed(1)}% of Total Greenhouse Floor Area (${ghArea.toLocaleString()} m²)`,
    cropEqualSplitBtn: 'Equal Area Split',
    cropProportionalFitBtn: 'Fit Keeping Ratios',
    cropAreaMismatchNotice: (cropSum, ghArea) =>
      `Crop zone total (${cropSum.toLocaleString()} m²) differs from greenhouse floor area (${ghArea.toLocaleString()} m²). Imported values are preserved; use the quick-fix actions to align.`,
    cropEqualSplitToast: 'Crop zone areas equally distributed to match greenhouse floor area.',
    cropProportionalFitToast: 'Crop zone areas scaled proportionally to match greenhouse floor area.',
    missingTag: 'Required before submission',
    defaultBadge: 'DEFAULT',
    autoBadge: 'AUTO (Optional)',
    autoDefaultBadge: 'AUTO/DEFAULT',
    overrideBadge: 'OVERRIDE',
    resetToAutoBtn: 'Reset to AUTO',
    autoGutterPreview: (val, crop) =>
      `Auto preview: ${val} rows/span${crop ? ` (Max: ${crop})` : ''} · JSON: null`,
    autoCropLoadPreview: (val, crop) =>
      `Auto preview: ${val.toFixed(3)} kN/m²${crop ? ` (Max: ${crop})` : ''} · JSON: null`,
    overrideGutterHint: (val) =>
      `Manual OVERRIDE saved · Crop auto value: ${val} rows/span`,
    overrideCropLoadHint: (val) =>
      `Manual OVERRIDE saved · Crop auto value: ${val.toFixed(3)} kN/m²`,
    autoTrussHeightPreview: (val, spanM) =>
      `AUTO: ${val.toFixed(2)} m${spanM !== null ? ` (for ${spanM} m span)` : ' (default 8.0 m span)'}${val === 0.5 ? ' · conservative check: 0.45 m' : ''} · JSON: ${val.toFixed(2)}`,
    overrideTrussHeightHint: (val) =>
      `Manual OVERRIDE saved · Recommended by span: ${val.toFixed(2)} m`,
    structGradeLabels: {
      light: 'Light Grade',
      standard: 'Standard Grade',
      heavy: 'Heavy Grade',
      extra_heavy: 'Extra-Heavy Grade',
    },
    autoStructSpecPreview: (spec, reqAreaMm2, gradeLabel) =>
      `Auto preview: ${spec} (Req. ${reqAreaMm2.toLocaleString()} mm² / ${gradeLabel}) · JSON: null`,
    overrideStructSpecHint: (spec, gradeLabel) =>
      `Manual OVERRIDE saved · Auto value: ${spec} (${gradeLabel})`,
    autoTieBeamPreview: 'Auto recommended: SHS 60x60x2.3t (4–5 m bay standard) · JSON: null',
    autoPurlinPreview: 'Auto recommended: AL-Profile (KS D 6759) or SHS 50x50x2.3t · JSON: null',
    autoSideGirtPreview: 'Auto recommended: RHS 60x30x2.3t (side-wall glass standard) · JSON: null',
    overrideSecondarySpecHint: (recommendedSpec) =>
      `Manual OVERRIDE saved · Auto recommended: ${recommendedSpec}`,
    strawberryHeightBtn: 'Apply Venlo Strawberry Standard Height (Eave 6.0 / Ridge 7.2 m)',
    strawberryHeightToast: 'Applied Venlo strawberry standard heights (Eave 6.0 m / Ridge 7.2 m).',
    presetLockedBanner: (preset) =>
      `Region preset [${preset}] defaults are automatically applied and locked. Select [CUSTOM] in Region Preset above to enable manual editing.`,
    presetCustomBanner:
      'CUSTOM manual input mode active — Enter or edit site-specific parameters directly from official meteorological and geotechnical reports.',
    switchToCustomBtn: 'Keep values & switch to CUSTOM',
    kdsDefaultLoadBadge: 'DEFAULT · Verify KDS',
    kdsRegionalLoadNotice:
      'For newly added ASOS stations, Design Wind Speed (geo_wind_speed_ms) and Ground Snow Load (geo_snow_load_kpa) are NOT overwritten with 10-yr ASOS observation maxima—regional KDS 41 12 00 DEFAULT reference values are applied. Verify against official KDS 41 12 00 maps and edit directly if needed.',
    rainProvisionalBadge:
      'Provisional 10-yr daily rainfall estimate via Gumbel point frequency analysis (MoM; may overestimate extreme storms) — replace with MOE/KWRA 2019 Appendix-3 or WAMIS official value.',
    rainOfficialBadge:
      'Official confirmed rainfall applied (MOE_KWRA_2019_APPENDIX_OFFICIAL)',
    rainOfficialCheckboxLabel:
      'Mark as official confirmed value (MOE/KWRA 2019 Appendix-3 or WAMIS)',
    rainSourceRefLabel: 'Rainfall source reference (rain_source_ref, optional)',
    rainSourceRefPlaceholder: 'e.g. MOE/KWRA 2019 Appendix-3 / WAMIS Hongseong',
    validationSummaryTitle: (count) => `Pre-submission check: ${count} missing or flagged item(s)`,
    validationAllOk: 'All required fields and input sanity checks are complete.',
    hailTrue: 'TRUE (Hail / Tornado Risk Zone)',
    hailFalse: 'FALSE (Standard Zone)',
    waterRegTrue: 'TRUE (Groundwater Regulated Zone)',
    waterRegFalse: 'FALSE (Standard / Unregulated)',
    waterDechlorTrue: 'TRUE (Dechlorination Filter Required)',
    waterDechlorFalse: 'FALSE (No Dechlorination Needed)',
    waterRoTrue: 'TRUE (RO Water Purification Required)',
    waterRoFalse: 'FALSE (No RO Needed)',
    triWaterBasisBanner:
      'Tri-Source Water Basis: Configure (1) Makeup Water (Municipal/Well + Dechlor/RO), (2) Roof Rainwater Utilization, and (3) Drain Recirculation (UV-C/Ozone).',
    hvacNPlus1True: 'TRUE (Include N+1 Standby Unit)',
    hvacNPlus1False: 'FALSE (N Units Only / No Standby)',
    hvacNPlus1Excluded: 'FALSE (Excluded — No Mechanical Cooling)',
    hvacExcludedBadge: 'Excluded — No Mechanical Cooling',
    hvacNoneBanner:
      'No Mechanical Cooling (none) selected — the 4 equipment fields below are disabled and exported as 0 / null / false in JSON.',
    hvacFixedShareBadge: (pct) => `Fixed by mode (${pct}%)`,
    hvacDisabledByModeNote: 'Not used in selected mode (JSON: null)',
    hvacNoneOptionNote: 'N/A (null)',
    coolingAreaBasisBanner:
      "Note: Cooling & dehumidification loads are calculated based on the active 'Cultivation Area (crop_area_m2)' (excluding packing/work areas and mechanical rooms).",
    airTubeShareLabel: (pct) => `Air Tube (HP): ${pct}%`,
    glassCostNotice:
      '※ Material unit cost varies significantly by glass type and AR coating (1-side/2-sides); reflect in FEED-stage BOQ unit pricing.',
    glassBaseTauResetBtn: (tau) => `Reset to AR preset (${tau})`,
    screenConfigTitle: 'Screen Configuration (Overview #3 Sync, Optional)',
    screenConfigDesc:
      'Optional screen schedule synced to report overview #3 (report_cover_meta.screens). Blank entries are omitted; existing ref_screen1_shade_ratio and Module 3 cooling calculations remain unchanged.',
    screenConfigOptionalBadge: 'Optional · Omitted if blank',
    screenConfigFilledBadge: (count) => `${count}/4 filled`,
    screenConfigClearBtn: 'Clear Screens',
    screenLayerGable: 'Gable Wall Screen (gable)',
    screenLayerDeckUpper: 'Upper Deck Screen (deckUpper)',
    screenLayerDeckMiddle: 'Middle Deck Screen (deckMiddle)',
    screenLayerDeckLower: 'Lower Deck Screen (deckLower)',
    screenModelLabel: 'Model / Type',
    screenModelPlaceholder: 'e.g. Svensson Harmony 3845 O / Luxous 1147 FR',
    screenControlLabel: 'Control Condition',
    screenControlPlaceholder: 'e.g. Shade > 450 W/m² / Night thermal save',
    screenShadePctLabel: 'Shade Ratio (%)',
    screenShadePctPlaceholder: 'e.g. 38',
    screenEnergySavingPctLabel: 'Energy Saving (%)',
    screenEnergySavingPctPlaceholder: 'e.g. 45',
    respName: 'Prepared By (Name)',
    respOrg: 'Organization / Company',
    respContact: 'Contact (Email / Phone)',
    respDate: 'Date',
    respSignature: 'Authorized Signature',
    printHeaderNote: 'Note: Pre-FEED baseline site data collection sheet for offline handwriting or digital JSON/CSV return.',
    printSelectChoicesLabel: 'Options',
    toastLoaded: 'Existing JSON data loaded successfully.',
    toastLoadError: 'Unable to parse JSON file. Please select a valid form JSON file.',
    toastSavedJson: (name) => `Saved JSON reply file: ${name}`,
    toastSavedAndEmailed: 'Email has been sent to the engineer.',
    toastSavedLocalEmailFailed: 'Local JSON saved (auto-email failed — please email the file manually)',
    savingAndSendingJson: 'Saving JSON & sending email...',
    emailModalTitle: 'Email Sent Successfully',
    emailModalMessage: 'Email has been sent to the engineer.',
    emailModalDetail: (filename) => `The file "${filename}" has been saved locally and automatically emailed to the engineer (youjwon@gmail.com).`,
    emailModalClose: 'OK',
    toastSavedCsv: (name) => `Saved CSV Excel file: ${name}`,
    toastReset: 'Form inputs have been reset.',
    warnModalTitle: 'Some required fields are empty or flagged',
    warnModalDesc: 'The items listed below are incomplete or require review. Would you like to review them first or save the draft file anyway?',
    warnModalReview: 'Go Back & Review',
    warnModalProceed: 'Save File Anyway',
    versionBadge: 'Form v2.2 · Calculator v26 Sync',
    legacyMigrationNotice: (versionLabel, groups, semiClosedOff) => {
      const groupStr = groups.length > 0 ? `Module ${groups.join('/')}` : 'Module ①/⑤/⑥/⑦';
      const scNote = semiClosedOff ? ' (semi_closed_enabled → FALSE)' : '';
      return `Legacy JSON (${versionLabel}) detected: missing ${groupStr} fields were filled with defaults / AUTO (null).${scNote}`;
    },
    dismissBtn: 'Dismiss',
    agreenPresetBtn: 'Apply A-Green A1 Drawing Preset',
    agreenPresetMemo:
      '※ Drawing ref (2.pdf · Unit 1): Raw water tank 500T×2 (1,000 m³), Thermal buffer tank 500T×1 (500 m³), Admin bldg 1F 2,448 m²(32×76.5 m) / Outdoor utility 864 m²(32×27 m)',
    agreenPresetToast:
      'A-Green A1 drawing preset applied (19,656 m² · Tomato single crop · KR_NONSAN / KDS_41_12_00).',
  },
};

export const DISPLAY_FIELD_CODES: Partial<Record<keyof typeof FIELD_SPECS, string>> = {
  W_site: 'site_width_m',
  L_site: 'site_length_m',
  gh_area_m2: 'arch_area_total_m2',
  elevation_m: 'geo_alt_m',
  water_reg_flag: 'geo_gcd_regulated',
  geo_wind_ms: 'geo_wind_speed_ms',
  geo_snow_kpa: 'geo_snow_load_kpa',
  geo_rain_2yr_mm: 'geo_rain_2yr_24h_mm',
  geo_rain_10yr_mm: 'geo_rain_10yr_24h_mm',
  max_solar_wm2: 'geo_solar_peak_wm2',
  design_summer_temp_c: 'geo_t_summer_peak_c',
  design_summer_rh_pct: 'geo_rh_summer_peak_pct',
  design_winter_min_temp_c: 'geo_t_winter_min_c',
  eave_height_m: 'arch_eave_h_m',
  roof_height_m: 'roof_height_m (Export: arch_roof_h_m)',
  load_dead_kpa: 'ref_dl_struct_kpa',
  load_maint_kpa: 'ref_ll_maint_kpa',
  gust_factor: 'ref_gust_factor',
};

const DISPLAY_TEXT_CODE_MAP: Record<string, string> = {
  W_site: 'site_width_m',
  L_site: 'site_length_m',
  gh_area_m2: 'arch_area_total_m2',
  elevation_m: 'geo_alt_m',
  water_reg_flag: 'geo_gcd_regulated',
  geo_wind_ms: 'geo_wind_speed_ms',
  geo_snow_kpa: 'geo_snow_load_kpa',
  geo_rain_2yr_mm: 'geo_rain_2yr_24h_mm',
  geo_rain_10yr_mm: 'geo_rain_10yr_24h_mm',
  max_solar_wm2: 'geo_solar_peak_wm2',
  design_summer_temp_c: 'geo_t_summer_peak_c',
  design_summer_rh_pct: 'geo_rh_summer_peak_pct',
  design_winter_min_temp_c: 'geo_t_winter_min_c',
  eave_height_m: 'arch_eave_h_m',
  load_dead_kpa: 'ref_dl_struct_kpa',
  load_maint_kpa: 'ref_ll_maint_kpa',
  gust_factor: 'ref_gust_factor',
};

const DISPLAY_TEXT_CODE_REGEX = new RegExp(
  `\\b(${Object.keys(DISPLAY_TEXT_CODE_MAP).join('|')})\\b`,
  'g'
);

export function getDisplayFieldCode(key: keyof typeof FIELD_SPECS): string {
  return DISPLAY_FIELD_CODES[key] ?? key;
}

export function formatDisplayCodeText(text: string): string {
  return text.replace(DISPLAY_TEXT_CODE_REGEX, (match) => DISPLAY_TEXT_CODE_MAP[match] ?? match);
}

export function getFieldText(key: keyof typeof FIELD_SPECS, lang: Lang) {
  const s = FIELD_SPECS[key];
  return {
    label: lang === 'ko' ? s.label_ko : s.label_en,
    unit: lang === 'ko' ? s.unit_ko : s.unit_en,
    guide: lang === 'ko' ? s.guide_ko : s.guide_en,
    placeholder: lang === 'ko' ? s.placeholder_ko : s.placeholder_en,
  };
}
