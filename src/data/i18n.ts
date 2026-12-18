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
    guide_en: 'e.g. 120.0 (Usable width; auto-updates gh_area_m2)',
    placeholder_ko: '예: 120.0',
    placeholder_en: 'e.g. 120.0',
  },
  L_site: {
    label_ko: '부지 길이 (세로)',
    label_en: 'Site Length',
    unit_ko: 'm',
    unit_en: 'm',
    guide_ko: '예: 200.0 (유효 가용 부지 길이, 온실 바닥면적 자동 연동)',
    guide_en: 'e.g. 200.0 (Usable length; auto-updates gh_area_m2)',
    placeholder_ko: '예: 200.0',
    placeholder_en: 'e.g. 200.0',
  },
  gh_area_m2: {
    label_ko: '온실 바닥면적',
    label_en: 'Greenhouse Floor Area',
    unit_ko: 'm²',
    unit_en: 'm²',
    guide_ko: 'W_site × L_site 입력 시 자동 계산 (필요 시 실제 온실 면적으로 수정 가능)',
    guide_en: 'Auto-linked to W_site × L_site (editable if footprint differs)',
    placeholder_ko: '자동(W_site × L_site)',
    placeholder_en: 'Auto (W_site × L_site)',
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
    guide_ko: '예: 94 (지붕 거터 및 우수 저류조 1차 검토용 24hr 기준)',
    guide_en: 'e.g. 94 (24-hr 2-year storm depth for pond sizing)',
    placeholder_ko: '예: 94',
    placeholder_en: 'e.g. 94',
  },
  geo_rain_10yr_mm: {
    label_ko: '10년 빈도 강우량',
    label_en: '10-Year Return Rainfall',
    unit_ko: 'mm',
    unit_en: 'mm',
    guide_ko: '예: 147 (비상 배수 및 우수관로 용량 검토용 24hr 기준)',
    guide_en: 'e.g. 147 (24-hr 10-year storm depth for overflow)',
    placeholder_ko: '예: 147',
    placeholder_en: 'e.g. 147',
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
    guide_ko: '예: 5.5 ~ 7.0 (지반면에서 거터 하단까지 높이)',
    guide_en: 'e.g. 5.5 ~ 7.0 (Floor to gutter bottom height)',
    placeholder_ko: '예: 6.0',
    placeholder_en: 'e.g. 6.0',
  },
  roof_height_m: {
    label_ko: '지붕고 (용마루 높이)',
    label_en: 'Roof Ridge Height',
    unit_ko: 'm',
    unit_en: 'm',
    guide_ko: '예: 7.8 ~ 9.8 (지반면에서 지붕 최고점까지 높이, 측고 초과 필수)',
    guide_en: 'e.g. 7.8 ~ 9.8 (Floor to roof apex; must exceed eave height)',
    placeholder_ko: '예: 8.4',
    placeholder_en: 'e.g. 8.4',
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
    label_ko: '온수 축열조 버퍼 시간',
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
    cropGutterLabel: string;
    cropGutterLoadLabel: string;
    cropGutterLoadFormula: (gutters: number, unitLoad: number, loadKpa: number) => string;
    cropAutoStructLabel: string;
    cropAutoStructValue: (gutters: number, loadKpa: number) => string;
    cropAddBtn: string;
    cropRemoveBtn: string;
    cropSumLabel: string;
    cropGhAreaLabel: string;
    cropOverrideBadge: string;
    cropAreaSummaryNote: (ghArea: number, cropArea: number) => string;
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
    presetLockedBanner: (preset: string) => string;
    presetCustomBanner: string;
    switchToCustomBtn: string;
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
  }
> = {
  ko: {
    brandTitle: '온실 Pre-FEED 부지·기준 데이터 입력 양식',
    docSubtitle: 'Greenhouse Pre-FEED Site & Basis Data Input Form',
    docTagline: '외부 발주처 · 기상·지반 조사 담당자 · 구조/MEP 기술사 회신 전용 단독 데이터 시트 (설계 수식/결과 없음)',
    nav1: '01–02. 부지·기상',
    nav2: '03–04. 작물·골조',
    nav3: '05–07. MEP·설비',
    nav4: '08. 작성자·서명',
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
    sec3Title: '03. 작물 조건 및 관수 / 야간 목표 (crop_mix)',
    sec3Desc: '대표 작물 프리셋(7종) 선택 시 재식밀도·일일 관수·야간 목표온도가 자동 입력되며, 직접 수정하거나 작물 행을 추가·삭제할 수 있습니다.',
    sec4Title: '04. 모듈 ① 골조 · 하중 (Structure & Loads)',
    sec4Desc: '온실 기본 모듈 치수(스팬·간격·측고·지붕고), 거터 배치 및 구조 하중 기준을 입력합니다.',
    sec5Title: '05. 모듈 ② 용수 3원화 · 수질 · 급배수 배관 (water_* / ref_*)',
    sec5Desc: '원수 인입·전처리(탈염소/RO), 지붕 우수 포집 활용률, 배액 재순환(UV-C/오존) 목표치 및 관수 배관 기준을 입력합니다.',
    sec6Title: '06. 모듈 ③ 공조 · 히트펌프 · 스크린 (ref_*)',
    sec6Desc: '냉방 설계/목표 온습도, 스크린·유리 투과율, 현열·잠열 부하, 히트펌프 및 천창 환기 기준을 입력합니다.',
    sec7Title: '07. 모듈 ④ 난방 · 열원 · 비상전원 (arch_env / ref_*)',
    sec7Desc: '외피 면적(공란 시 자동), 열관류율, 틈새 환기, 보일러·축열조 및 비상발전기 기준을 입력합니다.',
    sec8Title: '08. 작성자 정보 및 확인 서명 (회신 / 오프라인 출력용)',
    sec8Desc: '회신 담당자 정보를 기입해 주세요. 인쇄/PDF 저장 시 하단 결재·서명란으로 출력됩니다.',
    cropTableTitle: '복합 작물 구획 및 재배 조건 입력 카드 (crop_mix)',
    cropTableGuide: '대표 작물 선택 시 기준값(DEFAULT)이 자동 채워지며, 구획별 면적(m²/ha), 기준 관수량(L/m²·일), 주야간 목표 온·습도를 수정할 수 있습니다.',
    cropSelectLabel: '작물 프리셋 선택',
    cropCustomNamePlaceholder: '작물명 입력 (예: 블루베리)',
    cropAreaLabel: '구획 재배면적 (m²)',
    cropDensityLabel: '재식밀도 (주/m²)',
    cropWaterLabel: '개체 관수 (L/주·일)',
    cropWaterM2Label: '기준 관수량 (L/m²·일)',
    cropNightTempLabel: '야간 목표온도 (℃)',
    cropDayTempLabel: '주간 목표온도 (℃)',
    cropRhLabel: '목표 실내습도 (%)',
    cropGutterLabel: 'Span당 거터 수 (개/span)',
    cropGutterLoadLabel: '작물별 산정 하중 (자동)',
    cropGutterLoadFormula: (gutters, unitLoad, loadKpa) =>
      `${gutters}열 × ${unitLoad} = ${loadKpa.toFixed(3)} kN/m²`,
    cropAutoStructLabel: '모듈 ① 구조 자동 연동 기준 (최대값)',
    cropAutoStructValue: (gutters, loadKpa) =>
      `거터 수 ${gutters} 열/span · 작물하중 ${loadKpa.toFixed(3)} kN/m²`,
    cropAddBtn: '+ 작물 구획 추가',
    cropRemoveBtn: '삭제',
    cropSumLabel: '활성 작물 합산 면적 (crop_area_m2)',
    cropGhAreaLabel: '총 온실 바닥면적 (gh_area_m2)',
    cropOverrideBadge: 'OVERRIDE',
    cropAreaSummaryNote: (ghArea, cropArea) =>
      `총 온실 면적 ${ghArea.toLocaleString()} m² 대비 작물 구획 ${((cropArea / ghArea) * 100).toFixed(1)}%`,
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
    presetLockedBanner: (preset) =>
      `현재 [${preset}] 대표 지역 프리셋 기본값이 자동 적용되어 있습니다. 직접 입력·수정이 필요하면 상단 지역 프리셋에서 [CUSTOM]을 선택하세요.`,
    presetCustomBanner:
      '직접 입력(CUSTOM) 모드 활성화됨 — 기상청, ASCE 7 Hazard Tool, 지반조사 보고서 등 실제 부지 기준값을 직접 입력·수정할 수 있습니다.',
    switchToCustomBtn: '현재 값 유지하며 직접 수정(CUSTOM)으로 전환',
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
    respName: '작성자 성명 (Prepared By)',
    respOrg: '소속 회사 / 기관 (Organization)',
    respContact: '연락처 / 이메일 (Contact)',
    respDate: '작성일 (Date)',
    respSignature: '확인 서명 (Signature)',
    printHeaderNote: '※ 본 양식은 오프라인 수기 작성 또는 디지털 회신(JSON/CSV)용 Pre-FEED 기초 입력 시트입니다.',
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
  },
  en: {
    brandTitle: 'Greenhouse Pre-FEED Site & Basis Data Input Form',
    docSubtitle: '온실 Pre-FEED 부지·기준 데이터 입력 양식',
    docTagline: 'Standalone Engineering Data Sheet for Clients, Geotech, Structural & MEP Engineers (Input & Validation Only)',
    nav1: '01–02. Site & Climate',
    nav2: '03–04. Crops & Frame',
    nav3: '05–07. MEP Systems',
    nav4: '08. Sign-off',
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
    sec3Title: '03. Crop Parameters, Irrigation & Night Targets (crop_mix)',
    sec3Desc: 'Select a crop preset (7 crops + Custom) to auto-fill baseline values, or override any parameter and add/remove crop cards.',
    sec4Title: '04. Module 1: Structure & Loads',
    sec4Desc: 'Specify baseline module geometry (span, bay spacing, eave/ridge heights), gutter layout, and structural loads.',
    sec5Title: '05. Module 2: Tri-Source Water, Quality & Piping (water_* / ref_*)',
    sec5Desc: 'Specify makeup water source & pretreatment (dechlor/RO), rainwater capture target, drain recirculation (UV-C/Ozone), and piping criteria.',
    sec6Title: '06. Module 3: HVAC, Heat Pump & Screen (ref_*)',
    sec6Desc: 'Specify cooling design/target setpoints, shading/transmittance ratios, sensible/latent loads, heat pumps, and roof vents.',
    sec7Title: '07. Module 4: Heating, Boiler & Emergency Power (arch_env / ref_*)',
    sec7Desc: 'Specify envelope area (blank = auto), U-value, infiltration ACH, boiler/buffer tank, and backup generator parameters.',
    sec8Title: '08. Respondent Information & Sign-off (Reply / Print)',
    sec8Desc: 'Provide preparer details. Rendered as an official A4 sign-off block when printed or saved as PDF.',
    cropTableTitle: 'Multi-Crop Zone & Cultivation Cards (crop_mix)',
    cropTableGuide: 'Selecting a crop preset fills DEFAULT parameters; edit zone area (m²/ha), daily water (L/m²·day), and target indoor temp/RH.',
    cropSelectLabel: 'Crop Preset',
    cropCustomNamePlaceholder: 'Enter crop name (e.g. Blueberry)',
    cropAreaLabel: 'Zone Area (m²)',
    cropDensityLabel: 'Plant Density (plants/m²)',
    cropWaterLabel: 'Per-Plant Water (L/plant·day)',
    cropWaterM2Label: 'Daily Water Basis (L/m²·day)',
    cropNightTempLabel: 'Night Target Temp (℃)',
    cropDayTempLabel: 'Day Target Temp (℃)',
    cropRhLabel: 'Target Indoor RH (%)',
    cropGutterLabel: 'Gutters per Span (rows/span)',
    cropGutterLoadLabel: 'Calculated Crop Load (Auto)',
    cropGutterLoadFormula: (gutters, unitLoad, loadKpa) =>
      `${gutters} rows × ${unitLoad} = ${loadKpa.toFixed(3)} kN/m²`,
    cropAutoStructLabel: 'Module 1 Auto Struct Basis (Max)',
    cropAutoStructValue: (gutters, loadKpa) =>
      `Gutters ${gutters} rows/span · Crop Load ${loadKpa.toFixed(3)} kN/m²`,
    cropAddBtn: '+ Add Crop Zone',
    cropRemoveBtn: 'Remove',
    cropSumLabel: 'Active Crop Zone Total (crop_area_m2)',
    cropGhAreaLabel: 'Total Greenhouse Area (gh_area_m2)',
    cropOverrideBadge: 'OVERRIDE',
    cropAreaSummaryNote: (ghArea, cropArea) =>
      `${((cropArea / ghArea) * 100).toFixed(1)}% of Total Greenhouse Floor Area (${ghArea.toLocaleString()} m²)`,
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
    presetLockedBanner: (preset) =>
      `Region preset [${preset}] defaults are automatically applied and locked. Select [CUSTOM] in Region Preset above to enable manual editing.`,
    presetCustomBanner:
      'CUSTOM manual input mode active — Enter or edit site-specific parameters directly from official meteorological and geotechnical reports.',
    switchToCustomBtn: 'Keep values & switch to CUSTOM',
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
  },
};

export function getFieldText(key: keyof typeof FIELD_SPECS, lang: Lang) {
  const s = FIELD_SPECS[key];
  return {
    label: lang === 'ko' ? s.label_ko : s.label_en,
    unit: lang === 'ko' ? s.unit_ko : s.unit_en,
    guide: lang === 'ko' ? s.guide_ko : s.guide_en,
    placeholder: lang === 'ko' ? s.placeholder_ko : s.placeholder_en,
  };
}
