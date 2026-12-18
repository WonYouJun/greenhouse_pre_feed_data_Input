export type Lang = 'ko' | 'en';

export type DesignCode =
  | ''
  | 'ALL'
  | 'ASCE_7_22'
  | 'KDS_41_12_00'
  | 'JP_BCJ'
  | 'NEN_EN_13031_1';

export type RegionPresetKey =
  | 'CUSTOM'
  | 'US_TX_MCKINNEY'
  | 'US_TX_COMMERCE'
  | 'US_TX_SEALY'
  | 'US_MD_RISINGSUN'
  | 'US_CA_AZ_DESERT'
  | 'US_MI_OH_MIDWEST'
  | 'US_FL_SOUTH'
  | 'KR_NONSAN'
  | 'KR_GIMPO'
  | 'KR_DAEGWALLYEONG'
  | 'KR_JEJU'
  | 'KR_BUSAN'
  | 'JP_HOKKAIDO'
  | 'JP_TOHOKU_NIIGATA'
  | 'JP_KANTO_SHIZUOKA'
  | 'JP_AICHI_KYUSHU'
  | 'NL_WESTLAND';

export type SoilTypeKey =
  | ''
  | 'normal'
  | 'vertisols'
  | 'sandy'
  | 'rock_gravel'
  | 'soft_clay';

export interface CropMixItem {
  id: string;
  crop_name: string;
  area_ratio_pct: string;
  plant_density: string;
  water_unit_l_plant_day: string;
  target_night_temp_c: string;
}

export interface SiteFormData {
  // 01. Project, Site & Design Code
  geo_site_name: string;
  ref_design_code: DesignCode;
  region_preset: RegionPresetKey;
  W_site: string;
  L_site: string;
  gh_area_m2: string;
  elevation_m: string;
  water_reg_flag: boolean;

  // 02. Weather, Load & Geotechnical
  geo_wind_ms: string;
  geo_snow_kpa: string;
  geo_rain_2yr_mm: string;
  geo_rain_10yr_mm: string;
  geo_temp_min_c: string;
  geo_temp_max_c: string;
  geo_soil_type: SoilTypeKey;
  geo_hail_tornado_risk: boolean;
  design_summer_temp_c: string;
  design_summer_rh_pct: string;
  max_solar_wm2: string;
  design_winter_min_temp_c: string;

  // 03. Crop Mix & Irrigation / Night Target
  crop_mix: CropMixItem[];

  // 04. Module 1: Structure & Loads
  arch_span_m: string;
  arch_section_m: string;
  eave_height_m: string;
  roof_height_m: string;
  arch_gutter_per_span: string;
  arch_gutter_orthogonal: string; // '1' | '0'
  load_dead_kpa: string;
  load_crop_kpa: string;
  load_maint_kpa: string;
  gust_factor: string;

  // 05. Module 2: Plumbing, Rainwater & Piping
  ref_raw_buffer_days: string;
  ref_runoff_coeff: string;
  ref_first_flush_mm: string;
  mep_rain_pond_m3: string; // optional auto
  ref_irrig_hours_day: string;
  ref_pump_safety_factor: string;
  ref_pipe_max_vel_ms: string;

  // 06. Module 3: HVAC, Heat Pump & Screen
  ref_t_in_cool_c: string;
  ref_rh_in_cool_pct: string;
  ref_t_target_cool_c: string;
  ref_rh_target_cool_pct: string;
  ref_screen1_shade_ratio: string;
  ref_tau_glass: string;
  ref_f_heat: string;
  q_cond_sensible_wm2: string;
  ref_crop_transp_wm2: string;
  ref_hp_unit_rt: string;
  ref_hp_redundancy: string;
  ref_vent_area_ratio: string;
  ref_vent_max_angle: string;

  // 07. Module 4: Heating, Boiler & Emergency Power
  arch_env_area_m2: string; // optional auto
  ref_u_value_wm2k: string;
  ref_infiltration_ach: string;
  ref_t_target_heat_c: string; // optional auto
  ref_heat_safety_factor: string;
  ref_buffer_tank_hr: string;
  ref_buffer_dt_c: string;
  ref_emer_load_kw: string;
  ref_emer_hours: string;
  ref_gen_load_factor: string;
  ref_fuel_spec_l_kwh: string;

  // 08. Respondent & Sign-off
  respondent_name: string;
  respondent_org: string;
  respondent_contact: string;
  respondent_date: string;
}

export const FIELD_DEFAULTS: Partial<Record<keyof SiteFormData, string>> = {
  arch_gutter_per_span: '5',
  arch_gutter_orthogonal: '1',
  gust_factor: '1.0',
  ref_raw_buffer_days: '3',
  ref_runoff_coeff: '0.95',
  ref_first_flush_mm: '1.5',
  ref_irrig_hours_day: '8',
  ref_pump_safety_factor: '1.15',
  ref_pipe_max_vel_ms: '1.5',
  ref_t_in_cool_c: '27',
  ref_rh_in_cool_pct: '75',
  ref_t_target_cool_c: '25',
  ref_rh_target_cool_pct: '70',
  ref_screen1_shade_ratio: '0.5',
  ref_tau_glass: '0.75',
  ref_f_heat: '0.6',
  q_cond_sensible_wm2: '25',
  ref_crop_transp_wm2: '120',
  ref_hp_unit_rt: '100',
  ref_hp_redundancy: '1',
  ref_vent_area_ratio: '20',
  ref_vent_max_angle: '40',
  ref_u_value_wm2k: '3.2',
  ref_infiltration_ach: '0.4',
  ref_heat_safety_factor: '1.2',
  ref_buffer_tank_hr: '3',
  ref_buffer_dt_c: '20',
  ref_emer_load_kw: '250',
  ref_emer_hours: '72',
  ref_gen_load_factor: '0.8',
  ref_fuel_spec_l_kwh: '0.27',
};

export interface RegionGroupSpec {
  design_code: Exclude<DesignCode, '' | 'ALL'>;
  label_ko: string;
  label_en: string;
}

export interface RegionPresetSpec {
  key: RegionPresetKey;
  design_code?: Exclude<DesignCode, '' | 'ALL'>;
  label_ko: string;
  label_en: string;
  note_ko: string;
  note_en: string;
  values?: {
    elevation_m: string;
    geo_wind_ms: string;
    geo_snow_kpa: string;
    geo_rain_2yr_mm: string;
    geo_rain_10yr_mm: string;
    geo_temp_min_c: string;
    geo_temp_max_c: string;
    geo_soil_type: SoilTypeKey;
    geo_hail_tornado_risk: boolean;
    design_summer_temp_c: string;
    design_summer_rh_pct: string;
    max_solar_wm2: string;
    design_winter_min_temp_c: string;
  };
}

export const DESIGN_CODE_OPTIONS: Array<{
  value: DesignCode;
  label_ko: string;
  label_en: string;
}> = [
  { value: 'ALL', label_ko: 'ALL : 전체 지역 보기', label_en: 'ALL : Show All Regions' },
  {
    value: 'ASCE_7_22',
    label_ko: 'ASCE_7_22 : [미국] ASCE 7-22 (3초 순간풍속 / LRFD)',
    label_en: 'ASCE_7_22 : [USA] ASCE 7-22 (3-sec Gust / LRFD)',
  },
  {
    value: 'KDS_41_12_00',
    label_ko: 'KDS_41_12_00 : [한국] KDS 41 12 00 / 내재해형 온실',
    label_en: 'KDS_41_12_00 : [Korea] KDS 41 12 00 / Disaster-Resistant Greenhouse',
  },
  {
    value: 'JP_BCJ',
    label_ko: 'JP_BCJ : [일본] 건축기준법 / 시설원예 구조안전기준',
    label_en: 'JP_BCJ : [Japan] Building Standard Law / Greenhouse Structural Standard',
  },
  {
    value: 'NEN_EN_13031_1',
    label_ko: 'NEN_EN_13031_1 : [네덜란드] NEN-EN 13031-1 (Venlo)',
    label_en: 'NEN_EN_13031_1 : [Netherlands] NEN-EN 13031-1 (Venlo)',
  },
];

export const REGION_GROUPS: RegionGroupSpec[] = [
  { design_code: 'ASCE_7_22', label_ko: '미국 — ASCE 7-22', label_en: 'USA — ASCE 7-22' },
  { design_code: 'KDS_41_12_00', label_ko: '한국 — KDS 41 12 00', label_en: 'South Korea — KDS 41 12 00' },
  { design_code: 'JP_BCJ', label_ko: '일본 — JP_BCJ', label_en: 'Japan — JP_BCJ' },
  { design_code: 'NEN_EN_13031_1', label_ko: '네덜란드 — NEN-EN 13031-1', label_en: 'Netherlands — NEN-EN 13031-1' },
];

export const REGION_PRESETS: RegionPresetSpec[] = [
  {
    key: 'CUSTOM',
    label_ko: 'CUSTOM (직접 입력)',
    label_en: 'CUSTOM (Manual Input)',
    note_ko: '직접 입력 모드: 기상청·ASCE Hazard Tool·지반조사 보고서의 부지별 실제 값을 직접 입력·수정합니다.',
    note_en: 'Manual input mode: Enter site-specific weather, load, and geotechnical values from official reports.',
  },
  // [미국 — ASCE 7-22]
  {
    key: 'US_TX_MCKINNEY',
    design_code: 'ASCE_7_22',
    label_ko: 'US_TX_MCKINNEY · 텍사스 McKinney (한파·우박·NTGCD)',
    label_en: 'US_TX_MCKINNEY · Texas McKinney (Freeze · Hail · NTGCD)',
    note_ko: '북부 텍사스 McKinney 기준 기본값 (팽창성 점토 Vertisols 및 우박·돌풍 위험 포함).',
    note_en: 'North Texas McKinney baseline defaults (Vertisols expansive clay & convective hail/tornado risk).',
    values: {
      elevation_m: '192',
      geo_wind_ms: '49.2',
      geo_snow_kpa: '0.24',
      geo_rain_2yr_mm: '94',
      geo_rain_10yr_mm: '147',
      geo_temp_min_c: '-10.0',
      geo_temp_max_c: '39.5',
      geo_soil_type: 'vertisols',
      geo_hail_tornado_risk: true,
      design_summer_temp_c: '38.5',
      design_summer_rh_pct: '55',
      max_solar_wm2: '980',
      design_winter_min_temp_c: '-8.0',
    },
  },
  {
    key: 'US_TX_COMMERCE',
    design_code: 'ASCE_7_22',
    label_ko: 'US_TX_COMMERCE · 텍사스 Commerce (한파·우박·Non-GCD)',
    label_en: 'US_TX_COMMERCE · Texas Commerce (Freeze · Hail · Non-GCD)',
    note_ko: '북동부 텍사스 Commerce 기준 기본값 (Vertisols 지반 및 우박·돌풍 위험 포함).',
    note_en: 'Northeast Texas Commerce baseline defaults (Vertisols clay & severe storm risk).',
    values: {
      elevation_m: '169',
      geo_wind_ms: '48.3',
      geo_snow_kpa: '0.24',
      geo_rain_2yr_mm: '102',
      geo_rain_10yr_mm: '158',
      geo_temp_min_c: '-9.5',
      geo_temp_max_c: '39.0',
      geo_soil_type: 'vertisols',
      geo_hail_tornado_risk: true,
      design_summer_temp_c: '38.0',
      design_summer_rh_pct: '58',
      max_solar_wm2: '970',
      design_winter_min_temp_c: '-7.5',
    },
  },
  {
    key: 'US_TX_SEALY',
    design_code: 'ASCE_7_22',
    label_ko: 'US_TX_SEALY · 텍사스 Sealy (허리케인·온화·고습)',
    label_en: 'US_TX_SEALY · Texas Sealy (Hurricane · Mild · Humid)',
    note_ko: '텍사스 걸프 연안 인근 Sealy 기준 기본값 (허리케인 풍속 및 집중호우 반영).',
    note_en: 'Texas Gulf-inland Sealy baseline defaults (elevated hurricane wind speed & intense rainfall).',
    values: {
      elevation_m: '62',
      geo_wind_ms: '55.9',
      geo_snow_kpa: '0.00',
      geo_rain_2yr_mm: '122',
      geo_rain_10yr_mm: '203',
      geo_temp_min_c: '-3.0',
      geo_temp_max_c: '38.0',
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '37.0',
      design_summer_rh_pct: '72',
      max_solar_wm2: '950',
      design_winter_min_temp_c: '-2.0',
    },
  },
  {
    key: 'US_MD_RISINGSUN',
    design_code: 'ASCE_7_22',
    label_ko: 'US_MD_RISINGSUN · 메릴랜드 Rising Sun (동북부 다설·한랭)',
    label_en: 'US_MD_RISINGSUN · Maryland Rising Sun (Northeast Snow · Cold)',
    note_ko: '미국 동북부 메릴랜드 Rising Sun 기준 기본값 (동절기 적설 및 한랭 조건 반영).',
    note_en: 'US Northeast Maryland Rising Sun baseline defaults (winter snow load & cold ambient profile).',
    values: {
      elevation_m: '120',
      geo_wind_ms: '49.2',
      geo_snow_kpa: '1.20',
      geo_rain_2yr_mm: '82',
      geo_rain_10yr_mm: '128',
      geo_temp_min_c: '-16.0',
      geo_temp_max_c: '34.0',
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '33.0',
      design_summer_rh_pct: '65',
      max_solar_wm2: '900',
      design_winter_min_temp_c: '-14.0',
    },
  },
  {
    key: 'US_CA_AZ_DESERT',
    design_code: 'ASCE_7_22',
    label_ko: 'US_CA_AZ_DESERT · 캘리포니아/애리조나 (고온·건조)',
    label_en: 'US_CA_AZ_DESERT · California / Arizona (Hot · Arid)',
    note_ko: '미국 남서부 사막권 고온·건조 지역 기본값 (무적설·고온 냉방 부하 조건 반영).',
    note_en: 'US Southwest desert baseline defaults (snow-free, high ambient cooling load, sandy profile).',
    values: {
      elevation_m: '330',
      geo_wind_ms: '44.7',
      geo_snow_kpa: '0.00',
      geo_rain_2yr_mm: '25',
      geo_rain_10yr_mm: '52',
      geo_temp_min_c: '-1.0',
      geo_temp_max_c: '45.0',
      geo_soil_type: 'sandy',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '44.0',
      design_summer_rh_pct: '25',
      max_solar_wm2: '1050',
      design_winter_min_temp_c: '0.0',
    },
  },
  {
    key: 'US_MI_OH_MIDWEST',
    design_code: 'ASCE_7_22',
    label_ko: 'US_MI_OH_MIDWEST · 미시간/오하이오 (중서부 다설·약광)',
    label_en: 'US_MI_OH_MIDWEST · Michigan / Ohio (Midwest Snow · Low Light)',
    note_ko: '미국 중서부 미시간/오하이오 기준 기본값 (다설 하중 및 극한 동절기 저온 반영).',
    note_en: 'US Midwest Michigan/Ohio baseline defaults (heavy snow load & severe winter minimum).',
    values: {
      elevation_m: '240',
      geo_wind_ms: '47.0',
      geo_snow_kpa: '1.44',
      geo_rain_2yr_mm: '68',
      geo_rain_10yr_mm: '105',
      geo_temp_min_c: '-21.0',
      geo_temp_max_c: '33.0',
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: true,
      design_summer_temp_c: '32.0',
      design_summer_rh_pct: '62',
      max_solar_wm2: '880',
      design_winter_min_temp_c: '-19.0',
    },
  },
  {
    key: 'US_FL_SOUTH',
    design_code: 'ASCE_7_22',
    label_ko: 'US_FL_SOUTH · 플로리다 (허리케인·고온다습)',
    label_en: 'US_FL_SOUTH · South Florida (Hurricane · Hot & Humid)',
    note_ko: '미국 플로리다 남부 기준 기본값 (초강력 허리케인 풍속 및 집중호우 조건 반영).',
    note_en: 'South Florida baseline defaults (high-velocity hurricane wind speed & intense storm rainfall).',
    values: {
      elevation_m: '5',
      geo_wind_ms: '71.5',
      geo_snow_kpa: '0.00',
      geo_rain_2yr_mm: '140',
      geo_rain_10yr_mm: '235',
      geo_temp_min_c: '4.0',
      geo_temp_max_c: '36.5',
      geo_soil_type: 'sandy',
      geo_hail_tornado_risk: true,
      design_summer_temp_c: '35.5',
      design_summer_rh_pct: '80',
      max_solar_wm2: '980',
      design_winter_min_temp_c: '5.0',
    },
  },

  // [한국 — KDS 41 12 00]
  {
    key: 'KR_NONSAN',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_NONSAN · 충남 논산 (일반 내륙 표준)',
    label_en: 'KR_NONSAN · Nonsan, Chungnam (Standard Inland)',
    note_ko: '한국 충남 논산 일반 내륙 표준 기본값 (KDS 41 12 00 / 내재해형 온실 기준 참고).',
    note_en: 'South Korea Nonsan inland baseline defaults (KDS 41 12 00 reference).',
    values: {
      elevation_m: '22',
      geo_wind_ms: '26.0',
      geo_snow_kpa: '0.50',
      geo_rain_2yr_mm: '110',
      geo_rain_10yr_mm: '175',
      geo_temp_min_c: '-14.0',
      geo_temp_max_c: '35.5',
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '34.5',
      design_summer_rh_pct: '68',
      max_solar_wm2: '900',
      design_winter_min_temp_c: '-12.0',
    },
  },
  {
    key: 'KR_GIMPO',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_GIMPO · 경기 김포 (수도권)',
    label_en: 'KR_GIMPO · Gimpo, Gyeonggi (Capital Region)',
    note_ko: '한국 경기 김포 수도권 평야지대 기본값 (충적 연약점토 지반 가능성 반영).',
    note_en: 'South Korea Gimpo capital plain baseline defaults (potential alluvial soft clay).',
    values: {
      elevation_m: '14',
      geo_wind_ms: '28.0',
      geo_snow_kpa: '0.50',
      geo_rain_2yr_mm: '120',
      geo_rain_10yr_mm: '195',
      geo_temp_min_c: '-16.0',
      geo_temp_max_c: '35.5',
      geo_soil_type: 'soft_clay',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '34.5',
      design_summer_rh_pct: '70',
      max_solar_wm2: '890',
      design_winter_min_temp_c: '-14.0',
    },
  },
  {
    key: 'KR_DAEGWALLYEONG',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_DAEGWALLYEONG · 강원 대관령 (폭설 취약)',
    label_en: 'KR_DAEGWALLYEONG · Daegwallyeong, Gangwon (Heavy Snow)',
    note_ko: '한국 강원 대관령 고랭지 폭설 취약 지역 기본값 (고표고·고적설하중·한랭 조건 반영).',
    note_en: 'South Korea Daegwallyeong alpine baseline defaults (high elevation, heavy snow & cold).',
    values: {
      elevation_m: '772',
      geo_wind_ms: '32.0',
      geo_snow_kpa: '3.00',
      geo_rain_2yr_mm: '115',
      geo_rain_10yr_mm: '190',
      geo_temp_min_c: '-23.0',
      geo_temp_max_c: '30.0',
      geo_soil_type: 'rock_gravel',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '29.0',
      design_summer_rh_pct: '72',
      max_solar_wm2: '930',
      design_winter_min_temp_c: '-21.0',
    },
  },
  {
    key: 'KR_JEJU',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_JEJU · 제주 (강풍·태풍 취약)',
    label_en: 'KR_JEJU · Jeju Island (High Wind · Typhoon)',
    note_ko: '한국 제주 태풍·강풍 취약 지역 기본값 (고풍속·집중호우·화산암반 지반 참고).',
    note_en: 'South Korea Jeju Island baseline defaults (severe typhoon wind, heavy rain & volcanic rock/gravel).',
    values: {
      elevation_m: '35',
      geo_wind_ms: '40.0',
      geo_snow_kpa: '0.50',
      geo_rain_2yr_mm: '145',
      geo_rain_10yr_mm: '240',
      geo_temp_min_c: '-2.0',
      geo_temp_max_c: '34.0',
      geo_soil_type: 'rock_gravel',
      geo_hail_tornado_risk: true,
      design_summer_temp_c: '33.0',
      design_summer_rh_pct: '78',
      max_solar_wm2: '920',
      design_winter_min_temp_c: '-1.0',
    },
  },
  {
    key: 'KR_BUSAN',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_BUSAN · 부산/남해안 (강풍 취약)',
    label_en: 'KR_BUSAN · Busan / South Coast (High Wind)',
    note_ko: '한국 부산 및 남해안 태풍·강풍 취약 지역 기본값 (해안 설계풍속 및 집중호우 반영).',
    note_en: 'South Korea Busan/South Coast baseline defaults (coastal typhoon wind & heavy rain).',
    values: {
      elevation_m: '18',
      geo_wind_ms: '38.0',
      geo_snow_kpa: '0.50',
      geo_rain_2yr_mm: '135',
      geo_rain_10yr_mm: '220',
      geo_temp_min_c: '-6.0',
      geo_temp_max_c: '35.0',
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '34.0',
      design_summer_rh_pct: '74',
      max_solar_wm2: '910',
      design_winter_min_temp_c: '-5.0',
    },
  },

  // [일본 — JP_BCJ]
  {
    key: 'JP_HOKKAIDO',
    design_code: 'JP_BCJ',
    label_ko: 'JP_HOKKAIDO · 홋카이도 (다설·한랭)',
    label_en: 'JP_HOKKAIDO · Hokkaido (Heavy Snow · Cold)',
    note_ko: '일본 홋카이도 다설·한랭 지역 기본값 (일본 시설원예 구조안전기준 다설구역 참고).',
    note_en: 'Japan Hokkaido baseline defaults (heavy snow load & cold climate per JP_BCJ).',
    values: {
      elevation_m: '30',
      geo_wind_ms: '34.0',
      geo_snow_kpa: '2.80',
      geo_rain_2yr_mm: '78',
      geo_rain_10yr_mm: '125',
      geo_temp_min_c: '-20.0',
      geo_temp_max_c: '31.0',
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '30.0',
      design_summer_rh_pct: '68',
      max_solar_wm2: '860',
      design_winter_min_temp_c: '-18.0',
    },
  },
  {
    key: 'JP_TOHOKU_NIIGATA',
    design_code: 'JP_BCJ',
    label_ko: 'JP_TOHOKU_NIIGATA · 도호쿠/니가타 (다설)',
    label_en: 'JP_TOHOKU_NIIGATA · Tohoku / Niigata (Heavy Snow)',
    note_ko: '일본 도호쿠/니가타 다설 지역 기본값 (적설하중 및 충적 연약지반 조건 참고).',
    note_en: 'Japan Tohoku/Niigata baseline defaults (heavy snow load & soft alluvial soil).',
    values: {
      elevation_m: '25',
      geo_wind_ms: '34.0',
      geo_snow_kpa: '2.50',
      geo_rain_2yr_mm: '95',
      geo_rain_10yr_mm: '150',
      geo_temp_min_c: '-10.0',
      geo_temp_max_c: '34.5',
      geo_soil_type: 'soft_clay',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '33.5',
      design_summer_rh_pct: '72',
      max_solar_wm2: '880',
      design_winter_min_temp_c: '-8.0',
    },
  },
  {
    key: 'JP_KANTO_SHIZUOKA',
    design_code: 'JP_BCJ',
    label_ko: 'JP_KANTO_SHIZUOKA · 간토/시즈오카 (표준 온난)',
    label_en: 'JP_KANTO_SHIZUOKA · Kanto / Shizuoka (Standard Mild)',
    note_ko: '일본 간토/시즈오카 표준 온난 지역 기본값 (일반 적설·강우 및 표준 풍속 참고).',
    note_en: 'Japan Kanto/Shizuoka baseline defaults (standard mild climate & wind/snow profile).',
    values: {
      elevation_m: '40',
      geo_wind_ms: '34.0',
      geo_snow_kpa: '0.60',
      geo_rain_2yr_mm: '125',
      geo_rain_10yr_mm: '200',
      geo_temp_min_c: '-4.0',
      geo_temp_max_c: '36.5',
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '35.5',
      design_summer_rh_pct: '70',
      max_solar_wm2: '910',
      design_winter_min_temp_c: '-3.0',
    },
  },
  {
    key: 'JP_AICHI_KYUSHU',
    design_code: 'JP_BCJ',
    label_ko: 'JP_AICHI_KYUSHU · 아이치/규슈 (태풍·고온다습)',
    label_en: 'JP_AICHI_KYUSHU · Aichi / Kyushu (Typhoon · Hot & Humid)',
    note_ko: '일본 아이치/규슈 태풍·고온다습 지역 기본값 (태풍 강풍 및 호우 조건 반영).',
    note_en: 'Japan Aichi/Kyushu baseline defaults (typhoon wind, heavy rainfall & humid summer).',
    values: {
      elevation_m: '15',
      geo_wind_ms: '38.0',
      geo_snow_kpa: '0.40',
      geo_rain_2yr_mm: '145',
      geo_rain_10yr_mm: '235',
      geo_temp_min_c: '-3.0',
      geo_temp_max_c: '37.5',
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: true,
      design_summer_temp_c: '36.5',
      design_summer_rh_pct: '76',
      max_solar_wm2: '930',
      design_winter_min_temp_c: '-2.0',
    },
  },

  // [네덜란드 — NEN-EN 13031-1]
  {
    key: 'NL_WESTLAND',
    design_code: 'NEN_EN_13031_1',
    label_ko: 'NL_WESTLAND · Westland (Venlo 온실 표준)',
    label_en: 'NL_WESTLAND · Westland (Venlo Greenhouse Standard)',
    note_ko: '네덜란드 Westland Venlo 온실 표준 기본값 (NEN-EN 13031-1 및 연약 점성토 지반 반영).',
    note_en: 'Netherlands Westland Venlo standard defaults (NEN-EN 13031-1 & soft clay/peat profile).',
    values: {
      elevation_m: '1',
      geo_wind_ms: '27.0',
      geo_snow_kpa: '0.70',
      geo_rain_2yr_mm: '48',
      geo_rain_10yr_mm: '72',
      geo_temp_min_c: '-10.0',
      geo_temp_max_c: '32.0',
      geo_soil_type: 'soft_clay',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '30.5',
      design_summer_rh_pct: '65',
      max_solar_wm2: '820',
      design_winter_min_temp_c: '-10.0',
    },
  },
];

export function getFilteredPresets(designCode: DesignCode): RegionPresetSpec[] {
  if (!designCode || designCode === 'ALL') {
    return REGION_PRESETS;
  }
  return REGION_PRESETS.filter(
    (p) => p.key === 'CUSTOM' || p.design_code === designCode
  );
}

export function getFilteredPresetGroups(designCode: DesignCode): Array<{
  group: RegionGroupSpec;
  presets: RegionPresetSpec[];
}> {
  const groups =
    !designCode || designCode === 'ALL'
      ? REGION_GROUPS
      : REGION_GROUPS.filter((g) => g.design_code === designCode);

  return groups
    .map((group) => ({
      group,
      presets: REGION_PRESETS.filter((p) => p.design_code === group.design_code),
    }))
    .filter((item) => item.presets.length > 0);
}

export const SOIL_TYPE_OPTIONS: Array<{
  value: SoilTypeKey;
  label_ko: string;
  label_en: string;
}> = [
  { value: '', label_ko: '-- 토질 유형 선택 --', label_en: '-- Select Soil Type --' },
  { value: 'normal', label_ko: '일반토 (Normal / Alluvial Soil)', label_en: 'Normal Soil (Alluvial / Standard)' },
  { value: 'vertisols', label_ko: '팽창성 점토 (Vertisols / Expansive Clay)', label_en: 'Vertisols (Expansive Clay)' },
  { value: 'sandy', label_ko: '사질토 (Sandy / Granular Soil)', label_en: 'Sandy / Granular Soil' },
  { value: 'soft_clay', label_ko: '연약 점성토 / 이탄토 (Soft Clay / Peat)', label_en: 'Soft Clay / Peat' },
  { value: 'rock_gravel', label_ko: '암반 · 자갈 (Rock / Dense Gravel)', label_en: 'Rock / Dense Gravel' },
];

export const GUTTER_ORTHOGONAL_OPTIONS: Array<{
  value: string;
  label_ko: string;
  label_en: string;
}> = [
  { value: '1', label_ko: '1 : 직교 (Orthogonal to Truss)', label_en: '1 : Orthogonal to Truss' },
  { value: '0', label_ko: '0 : 평행 (Parallel to Truss)', label_en: '0 : Parallel to Truss' },
];

export function createDefaultFormData(): SiteFormData {
  const today = new Date().toISOString().slice(0, 10);
  return {
    geo_site_name: '',
    ref_design_code: 'ALL',
    region_preset: 'CUSTOM',
    W_site: '',
    L_site: '',
    gh_area_m2: '',
    elevation_m: '',
    water_reg_flag: false,

    geo_wind_ms: '',
    geo_snow_kpa: '',
    geo_rain_2yr_mm: '',
    geo_rain_10yr_mm: '',
    geo_temp_min_c: '',
    geo_temp_max_c: '',
    geo_soil_type: '',
    geo_hail_tornado_risk: false,
    design_summer_temp_c: '',
    design_summer_rh_pct: '',
    max_solar_wm2: '',
    design_winter_min_temp_c: '',

    crop_mix: [
      {
        id: 'crop-1',
        crop_name: '',
        area_ratio_pct: '',
        plant_density: '',
        water_unit_l_plant_day: '',
        target_night_temp_c: '',
      },
    ],

    arch_span_m: '',
    arch_section_m: '',
    eave_height_m: '',
    roof_height_m: '',
    arch_gutter_per_span: FIELD_DEFAULTS.arch_gutter_per_span!,
    arch_gutter_orthogonal: FIELD_DEFAULTS.arch_gutter_orthogonal!,
    load_dead_kpa: '',
    load_crop_kpa: '',
    load_maint_kpa: '',
    gust_factor: FIELD_DEFAULTS.gust_factor!,

    ref_raw_buffer_days: FIELD_DEFAULTS.ref_raw_buffer_days!,
    ref_runoff_coeff: FIELD_DEFAULTS.ref_runoff_coeff!,
    ref_first_flush_mm: FIELD_DEFAULTS.ref_first_flush_mm!,
    mep_rain_pond_m3: '',
    ref_irrig_hours_day: FIELD_DEFAULTS.ref_irrig_hours_day!,
    ref_pump_safety_factor: FIELD_DEFAULTS.ref_pump_safety_factor!,
    ref_pipe_max_vel_ms: FIELD_DEFAULTS.ref_pipe_max_vel_ms!,

    ref_t_in_cool_c: FIELD_DEFAULTS.ref_t_in_cool_c!,
    ref_rh_in_cool_pct: FIELD_DEFAULTS.ref_rh_in_cool_pct!,
    ref_t_target_cool_c: FIELD_DEFAULTS.ref_t_target_cool_c!,
    ref_rh_target_cool_pct: FIELD_DEFAULTS.ref_rh_target_cool_pct!,
    ref_screen1_shade_ratio: FIELD_DEFAULTS.ref_screen1_shade_ratio!,
    ref_tau_glass: FIELD_DEFAULTS.ref_tau_glass!,
    ref_f_heat: FIELD_DEFAULTS.ref_f_heat!,
    q_cond_sensible_wm2: FIELD_DEFAULTS.q_cond_sensible_wm2!,
    ref_crop_transp_wm2: FIELD_DEFAULTS.ref_crop_transp_wm2!,
    ref_hp_unit_rt: FIELD_DEFAULTS.ref_hp_unit_rt!,
    ref_hp_redundancy: FIELD_DEFAULTS.ref_hp_redundancy!,
    ref_vent_area_ratio: FIELD_DEFAULTS.ref_vent_area_ratio!,
    ref_vent_max_angle: FIELD_DEFAULTS.ref_vent_max_angle!,

    arch_env_area_m2: '',
    ref_u_value_wm2k: FIELD_DEFAULTS.ref_u_value_wm2k!,
    ref_infiltration_ach: FIELD_DEFAULTS.ref_infiltration_ach!,
    ref_t_target_heat_c: '',
    ref_heat_safety_factor: FIELD_DEFAULTS.ref_heat_safety_factor!,
    ref_buffer_tank_hr: FIELD_DEFAULTS.ref_buffer_tank_hr!,
    ref_buffer_dt_c: FIELD_DEFAULTS.ref_buffer_dt_c!,
    ref_emer_load_kw: FIELD_DEFAULTS.ref_emer_load_kw!,
    ref_emer_hours: FIELD_DEFAULTS.ref_emer_hours!,
    ref_gen_load_factor: FIELD_DEFAULTS.ref_gen_load_factor!,
    ref_fuel_spec_l_kwh: FIELD_DEFAULTS.ref_fuel_spec_l_kwh!,

    respondent_name: '',
    respondent_org: '',
    respondent_contact: '',
    respondent_date: today,
  };
}

export interface ValidationIssue {
  field: string;
  section: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  message_ko: string;
  message_en: string;
  severity: 'missing' | 'logic';
}

export function validateFormData(data: SiteFormData): {
  missingFields: Set<string>;
  issues: ValidationIssue[];
  cropTotalPct: number;
} {
  const missingFields = new Set<string>();
  const issues: ValidationIssue[] = [];

  const checkRequired = (
    key: keyof SiteFormData,
    section: 1 | 2 | 3 | 4 | 5 | 6 | 7,
    labelKo: string,
    labelEn: string
  ) => {
    const val = String(data[key] ?? '').trim();
    if (!val) {
      missingFields.add(key);
      issues.push({
        field: key,
        section,
        message_ko: `${labelKo} (${key}) 값이 비어 있습니다.`,
        message_en: `${labelEn} (${key}) is required.`,
        severity: 'missing',
      });
    }
  };

  // 01
  checkRequired('geo_site_name', 1, '프로젝트/부지명', 'Project / Site Name');
  checkRequired('ref_design_code', 1, '설계 기준', 'Design Code');
  checkRequired('W_site', 1, '부지 폭', 'Site Width');
  checkRequired('L_site', 1, '부지 길이', 'Site Length');
  checkRequired('gh_area_m2', 1, '온실 바닥면적', 'Greenhouse Floor Area');
  checkRequired('elevation_m', 1, '부지 표고', 'Site Elevation');

  // 02
  checkRequired('geo_wind_ms', 2, '설계 풍속', 'Design Wind Speed');
  checkRequired('geo_snow_kpa', 2, '지상 적설하중', 'Ground Snow Load');
  checkRequired('geo_rain_2yr_mm', 2, '2년 빈도 강우량', '2-yr Rainfall');
  checkRequired('geo_rain_10yr_mm', 2, '10년 빈도 강우량', '10-yr Rainfall');
  checkRequired('geo_temp_min_c', 2, '외기 최저온도', 'Min Outdoor Temp');
  checkRequired('geo_temp_max_c', 2, '외기 최고온도', 'Max Outdoor Temp');
  checkRequired('geo_soil_type', 2, '토질 유형', 'Soil Type');
  checkRequired('design_summer_temp_c', 2, '하절기 설계 외기온도', 'Summer Design Temp');
  checkRequired('design_summer_rh_pct', 2, '하절기 설계 외기습도', 'Summer Design RH');
  checkRequired('max_solar_wm2', 2, '최대 일사량', 'Max Solar Irradiance');
  checkRequired('design_winter_min_temp_c', 2, '동절기 설계 최저외기온도', 'Winter Design Min Temp');

  // 04
  checkRequired('arch_span_m', 4, '스팬 폭', 'Arch Span Width');
  checkRequired('arch_section_m', 4, '섹션 간격', 'Bay / Section Spacing');
  checkRequired('eave_height_m', 4, '측고', 'Eave Height');
  checkRequired('roof_height_m', 4, '지붕고', 'Roof Ridge Height');
  checkRequired('arch_gutter_per_span', 4, 'Span당 재배 거터 수', 'Gutters per Span');
  checkRequired('load_dead_kpa', 4, '고정하중 기준', 'Dead Load');
  checkRequired('load_crop_kpa', 4, '작물하중 기준', 'Crop Load');
  checkRequired('load_maint_kpa', 4, '유지보수 활하중 기준', 'Maintenance Live Load');
  checkRequired('gust_factor', 4, '돌풍 계수', 'Gust Factor');

  // 05 (mep_rain_pond_m3 is optional auto)
  checkRequired('ref_raw_buffer_days', 5, '원수 탱크 비상 저류 일수', 'Raw Buffer Days');
  checkRequired('ref_runoff_coeff', 5, '지붕 유출 계수', 'Runoff Coefficient');
  checkRequired('ref_first_flush_mm', 5, '초기우수 배제 두께', 'First Flush Depth');
  checkRequired('ref_irrig_hours_day', 5, '일일 가동 관수 시간', 'Irrigation Hours/Day');
  checkRequired('ref_pump_safety_factor', 5, '관수 펌프 안전율', 'Pump Safety Factor');
  checkRequired('ref_pipe_max_vel_ms', 5, '메인 배관 최대 허용 유속', 'Max Pipe Velocity');

  // 06
  checkRequired('ref_t_in_cool_c', 6, '실내 냉방 설계 온도', 'Indoor Cooling Design Temp');
  checkRequired('ref_rh_in_cool_pct', 6, '실내 냉방 설계 습도', 'Indoor Cooling Design RH');
  checkRequired('ref_t_target_cool_c', 6, '냉방 목표 온도', 'Cooling Target Temp');
  checkRequired('ref_rh_target_cool_pct', 6, '냉방 목표 습도', 'Cooling Target RH');
  checkRequired('ref_screen1_shade_ratio', 6, '상부 스크린 차광률', 'Upper Screen Shade Ratio');
  checkRequired('ref_tau_glass', 6, '피복재(유리) 투과율', 'Glass Transmittance');
  checkRequired('ref_f_heat', 6, '일사 열획득 전환 계수', 'Solar Heat Gain Factor');
  checkRequired('q_cond_sensible_wm2', 6, '외피 전도 현열 부하', 'Conduction Sensible Load');
  checkRequired('ref_crop_transp_wm2', 6, '작물 증산 잠열 부하', 'Crop Transpiration Latent Load');
  checkRequired('ref_hp_unit_rt', 6, '히트펌프 1대당 정격 용량', 'HP Unit Capacity');
  checkRequired('ref_hp_redundancy', 6, '히트펌프 예비 대수', 'HP Redundancy');
  checkRequired('ref_vent_area_ratio', 6, '천창 환기창 개구 면적비', 'Vent Opening Area Ratio');
  checkRequired('ref_vent_max_angle', 6, '천창 최대 개방 각도', 'Max Vent Opening Angle');

  // 07 (arch_env_area_m2 & ref_t_target_heat_c are optional auto)
  checkRequired('ref_u_value_wm2k', 7, '외피 평균 열관류율', 'Envelope U-Value');
  checkRequired('ref_infiltration_ach', 7, '틈새 환기 횟수', 'Infiltration ACH');
  checkRequired('ref_heat_safety_factor', 7, '보일러 용량 안전율', 'Heating Safety Factor');
  checkRequired('ref_buffer_tank_hr', 7, '온수 축열조 버퍼 시간', 'Buffer Tank Hours');
  checkRequired('ref_buffer_dt_c', 7, '축열조 설계 온도차', 'Buffer Tank Delta-T');
  checkRequired('ref_emer_load_kw', 7, '비상 필수 부하', 'Emergency Essential Load');
  checkRequired('ref_emer_hours', 7, '비상 운전 지속 시간', 'Emergency Runtime Hours');
  checkRequired('ref_gen_load_factor', 7, '비상발전기 부하율', 'Generator Load Factor');
  checkRequired('ref_fuel_spec_l_kwh', 7, '발전기 비연료 소비율', 'Specific Fuel Consumption');

  // Logic checks
  const tMin = parseFloat(data.geo_temp_min_c);
  const tMax = parseFloat(data.geo_temp_max_c);
  if (!Number.isNaN(tMin) && !Number.isNaN(tMax) && tMin >= tMax) {
    issues.push({
      field: 'geo_temp_min_c',
      section: 2,
      message_ko: '외기 최저온도는 최고온도보다 낮아야 합니다.',
      message_en: 'Minimum outdoor temperature must be lower than maximum temperature.',
      severity: 'logic',
    });
  }

  const r2 = parseFloat(data.geo_rain_2yr_mm);
  const r10 = parseFloat(data.geo_rain_10yr_mm);
  if (!Number.isNaN(r2) && !Number.isNaN(r10) && r10 < r2) {
    issues.push({
      field: 'geo_rain_10yr_mm',
      section: 2,
      message_ko: '10년 빈도 강우량은 2년 빈도 강우량 이상이어야 합니다.',
      message_en: '10-year rainfall should be greater than or equal to 2-year rainfall.',
      severity: 'logic',
    });
  }

  const eave = parseFloat(data.eave_height_m);
  const roof = parseFloat(data.roof_height_m);
  if (!Number.isNaN(eave) && !Number.isNaN(roof) && roof <= eave) {
    issues.push({
      field: 'roof_height_m',
      section: 4,
      message_ko: '지붕고(roof_height_m)는 측고(eave_height_m)보다 높아야 합니다.',
      message_en: 'Roof height (roof_height_m) must be greater than eave height (eave_height_m).',
      severity: 'logic',
    });
  }

  // Crop Mix validation (Sec 03)
  let cropTotalPct = 0;
  let hasEmptyCropRow = false;
  if (data.crop_mix.length === 0) {
    missingFields.add('crop_mix');
    issues.push({
      field: 'crop_mix',
      section: 3,
      message_ko: '작물 재배 계획(crop_mix)을 최소 1개 이상 입력해 주세요.',
      message_en: 'Add at least one crop entry in crop_mix.',
      severity: 'missing',
    });
  } else {
    data.crop_mix.forEach((row) => {
      const pct = parseFloat(row.area_ratio_pct);
      const dens = parseFloat(row.plant_density);
      const water = parseFloat(row.water_unit_l_plant_day);
      const tNight = parseFloat(row.target_night_temp_c);
      if (
        !row.crop_name.trim() ||
        !row.area_ratio_pct.trim() ||
        Number.isNaN(pct) ||
        !row.plant_density.trim() ||
        Number.isNaN(dens) ||
        !row.water_unit_l_plant_day.trim() ||
        Number.isNaN(water) ||
        !row.target_night_temp_c.trim() ||
        Number.isNaN(tNight)
      ) {
        hasEmptyCropRow = true;
      }
      if (!Number.isNaN(pct)) {
        cropTotalPct += pct;
      }
    });
    if (hasEmptyCropRow) {
      missingFields.add('crop_mix');
      issues.push({
        field: 'crop_mix',
        section: 3,
        message_ko: 'crop_mix 행의 작물명·비율·재식밀도·관수원단위·야간목표온도를 모두 입력해 주세요.',
        message_en: 'Complete crop name, area ratio, plant density, water unit, and target night temp for all crop_mix rows.',
        severity: 'missing',
      });
    } else if (Math.abs(cropTotalPct - 100) > 0.01) {
      issues.push({
        field: 'crop_mix',
        section: 3,
        message_ko: `작물 재배면적 비율 합계가 현재 ${cropTotalPct.toFixed(1)}%입니다 (100% 권장).`,
        message_en: `Crop area ratio sum is ${cropTotalPct.toFixed(1)}% (100% expected).`,
        severity: 'logic',
      });
    }
  }

  return { missingFields, issues, cropTotalPct };
}

export function sanitizeFileSlug(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return 'untitled';
  return (
    trimmed
      .replace(/[\\/:*?"<>|]/g, '_')
      .replace(/\s+/g, '_')
      .replace(/_+/g, '_')
      .replace(/^_+|_+$/g, '') || 'untitled'
  );
}

function toNumOrNull(val: string): number | null {
  const t = String(val ?? '').trim();
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

export function buildExportPayload(data: SiteFormData) {
  return {
    schema_version: '2.0',
    form_type: 'greenhouse_pre_feed_site_input',
    exported_at: new Date().toISOString(),
    // 01
    geo_site_name: data.geo_site_name.trim(),
    ref_design_code: data.ref_design_code,
    region_preset: data.region_preset,
    W_site: toNumOrNull(data.W_site),
    L_site: toNumOrNull(data.L_site),
    gh_area_m2: toNumOrNull(data.gh_area_m2),
    elevation_m: toNumOrNull(data.elevation_m),
    water_reg_flag: Boolean(data.water_reg_flag),
    // 02
    geo_wind_ms: toNumOrNull(data.geo_wind_ms),
    geo_snow_kpa: toNumOrNull(data.geo_snow_kpa),
    geo_rain_2yr_mm: toNumOrNull(data.geo_rain_2yr_mm),
    geo_rain_10yr_mm: toNumOrNull(data.geo_rain_10yr_mm),
    geo_temp_min_c: toNumOrNull(data.geo_temp_min_c),
    geo_temp_max_c: toNumOrNull(data.geo_temp_max_c),
    geo_soil_type: data.geo_soil_type,
    geo_hail_tornado_risk: Boolean(data.geo_hail_tornado_risk),
    design_summer_temp_c: toNumOrNull(data.design_summer_temp_c),
    design_summer_rh_pct: toNumOrNull(data.design_summer_rh_pct),
    max_solar_wm2: toNumOrNull(data.max_solar_wm2),
    design_winter_min_temp_c: toNumOrNull(data.design_winter_min_temp_c),
    // 03
    crop_mix: data.crop_mix
      .filter(
        (c) =>
          c.crop_name.trim() !== '' ||
          c.area_ratio_pct.trim() !== '' ||
          c.plant_density.trim() !== '' ||
          c.water_unit_l_plant_day.trim() !== '' ||
          c.target_night_temp_c.trim() !== ''
      )
      .map((c) => ({
        crop_name: c.crop_name.trim(),
        area_ratio_pct: toNumOrNull(c.area_ratio_pct),
        plant_density: toNumOrNull(c.plant_density),
        water_unit_l_plant_day: toNumOrNull(c.water_unit_l_plant_day),
        target_night_temp_c: toNumOrNull(c.target_night_temp_c),
      })),
    // 04
    arch_span_m: toNumOrNull(data.arch_span_m),
    arch_section_m: toNumOrNull(data.arch_section_m),
    eave_height_m: toNumOrNull(data.eave_height_m),
    roof_height_m: toNumOrNull(data.roof_height_m),
    arch_gutter_per_span: toNumOrNull(data.arch_gutter_per_span),
    arch_gutter_orthogonal: toNumOrNull(data.arch_gutter_orthogonal),
    load_dead_kpa: toNumOrNull(data.load_dead_kpa),
    load_crop_kpa: toNumOrNull(data.load_crop_kpa),
    load_maint_kpa: toNumOrNull(data.load_maint_kpa),
    gust_factor: toNumOrNull(data.gust_factor),
    // 05
    ref_raw_buffer_days: toNumOrNull(data.ref_raw_buffer_days),
    ref_runoff_coeff: toNumOrNull(data.ref_runoff_coeff),
    ref_first_flush_mm: toNumOrNull(data.ref_first_flush_mm),
    mep_rain_pond_m3: toNumOrNull(data.mep_rain_pond_m3),
    ref_irrig_hours_day: toNumOrNull(data.ref_irrig_hours_day),
    ref_pump_safety_factor: toNumOrNull(data.ref_pump_safety_factor),
    ref_pipe_max_vel_ms: toNumOrNull(data.ref_pipe_max_vel_ms),
    // 06
    ref_t_in_cool_c: toNumOrNull(data.ref_t_in_cool_c),
    ref_rh_in_cool_pct: toNumOrNull(data.ref_rh_in_cool_pct),
    ref_t_target_cool_c: toNumOrNull(data.ref_t_target_cool_c),
    ref_rh_target_cool_pct: toNumOrNull(data.ref_rh_target_cool_pct),
    ref_screen1_shade_ratio: toNumOrNull(data.ref_screen1_shade_ratio),
    ref_tau_glass: toNumOrNull(data.ref_tau_glass),
    ref_f_heat: toNumOrNull(data.ref_f_heat),
    q_cond_sensible_wm2: toNumOrNull(data.q_cond_sensible_wm2),
    ref_crop_transp_wm2: toNumOrNull(data.ref_crop_transp_wm2),
    ref_hp_unit_rt: toNumOrNull(data.ref_hp_unit_rt),
    ref_hp_redundancy: toNumOrNull(data.ref_hp_redundancy),
    ref_vent_area_ratio: toNumOrNull(data.ref_vent_area_ratio),
    ref_vent_max_angle: toNumOrNull(data.ref_vent_max_angle),
    // 07
    arch_env_area_m2: toNumOrNull(data.arch_env_area_m2),
    ref_u_value_wm2k: toNumOrNull(data.ref_u_value_wm2k),
    ref_infiltration_ach: toNumOrNull(data.ref_infiltration_ach),
    ref_t_target_heat_c: toNumOrNull(data.ref_t_target_heat_c),
    ref_heat_safety_factor: toNumOrNull(data.ref_heat_safety_factor),
    ref_buffer_tank_hr: toNumOrNull(data.ref_buffer_tank_hr),
    ref_buffer_dt_c: toNumOrNull(data.ref_buffer_dt_c),
    ref_emer_load_kw: toNumOrNull(data.ref_emer_load_kw),
    ref_emer_hours: toNumOrNull(data.ref_emer_hours),
    ref_gen_load_factor: toNumOrNull(data.ref_gen_load_factor),
    ref_fuel_spec_l_kwh: toNumOrNull(data.ref_fuel_spec_l_kwh),
    // 08
    respondent: {
      name: data.respondent_name.trim(),
      organization: data.respondent_org.trim(),
      contact: data.respondent_contact.trim(),
      date: data.respondent_date.trim(),
    },
  };
}

export function buildCsvContent(data: SiteFormData, lang: Lang): string {
  const escapeCsv = (val: string | number | boolean | null | undefined) => {
    const str = val === null || val === undefined ? '' : String(val);
    if (/[",\n\r]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const rows: Array<[string, string, string, string, string]> = [
    ['Section', 'Variable_Key', 'Label', 'Value', 'Unit'],
    // 01
    ['01. Project & Site', 'geo_site_name', lang === 'ko' ? '프로젝트/부지명' : 'Project / Site Name', data.geo_site_name, '-'],
    ['01. Project & Site', 'ref_design_code', lang === 'ko' ? '설계 기준' : 'Design Code', data.ref_design_code, '-'],
    ['01. Project & Site', 'region_preset', lang === 'ko' ? '지역 프리셋' : 'Region Preset', data.region_preset, '-'],
    ['01. Project & Site', 'W_site', lang === 'ko' ? '부지 폭' : 'Site Width', data.W_site, 'm'],
    ['01. Project & Site', 'L_site', lang === 'ko' ? '부지 길이' : 'Site Length', data.L_site, 'm'],
    ['01. Project & Site', 'gh_area_m2', lang === 'ko' ? '온실 바닥면적' : 'Greenhouse Floor Area', data.gh_area_m2, 'm2'],
    ['01. Project & Site', 'elevation_m', lang === 'ko' ? '부지 표고' : 'Site Elevation', data.elevation_m, 'm'],
    ['01. Project & Site', 'water_reg_flag', lang === 'ko' ? '지하수 규제 구역' : 'Groundwater Regulation Zone', data.water_reg_flag ? 'TRUE' : 'FALSE', 'BOOL'],
    // 02
    ['02. Weather & Soil', 'geo_wind_ms', lang === 'ko' ? '설계 풍속' : 'Design Wind Speed', data.geo_wind_ms, 'm/s'],
    ['02. Weather & Soil', 'geo_snow_kpa', lang === 'ko' ? '지상 적설하중' : 'Ground Snow Load', data.geo_snow_kpa, 'kN/m2'],
    ['02. Weather & Soil', 'geo_rain_2yr_mm', lang === 'ko' ? '2년 빈도 강우량' : '2-yr Rainfall', data.geo_rain_2yr_mm, 'mm'],
    ['02. Weather & Soil', 'geo_rain_10yr_mm', lang === 'ko' ? '10년 빈도 강우량' : '10-yr Rainfall', data.geo_rain_10yr_mm, 'mm'],
    ['02. Weather & Soil', 'geo_temp_min_c', lang === 'ko' ? '외기 최저온도' : 'Min Outdoor Temp', data.geo_temp_min_c, 'degC'],
    ['02. Weather & Soil', 'geo_temp_max_c', lang === 'ko' ? '외기 최고온도' : 'Max Outdoor Temp', data.geo_temp_max_c, 'degC'],
    ['02. Weather & Soil', 'geo_soil_type', lang === 'ko' ? '토질 유형' : 'Soil Type', data.geo_soil_type, '-'],
    ['02. Weather & Soil', 'geo_hail_tornado_risk', lang === 'ko' ? '우박·돌풍 위험 지역 여부' : 'Hail / Tornado Risk', data.geo_hail_tornado_risk ? 'TRUE' : 'FALSE', 'BOOL'],
    ['02. Weather & Soil', 'design_summer_temp_c', lang === 'ko' ? '하절기 설계 외기온도' : 'Summer Design Outdoor Temp', data.design_summer_temp_c, 'degC'],
    ['02. Weather & Soil', 'design_summer_rh_pct', lang === 'ko' ? '하절기 설계 외기습도' : 'Summer Design Outdoor RH', data.design_summer_rh_pct, '%'],
    ['02. Weather & Soil', 'max_solar_wm2', lang === 'ko' ? '최대 일사량' : 'Max Solar Irradiance', data.max_solar_wm2, 'W/m2'],
    ['02. Weather & Soil', 'design_winter_min_temp_c', lang === 'ko' ? '동절기 설계 최저외기온도' : 'Winter Design Min Temp', data.design_winter_min_temp_c, 'degC'],
  ];

  // 03 Crop Mix
  data.crop_mix.forEach((c, idx) => {
    if (c.crop_name.trim() || c.area_ratio_pct.trim()) {
      rows.push(['03. Crop Mix', `crop_mix[${idx}].crop_name`, `Crop ${idx + 1} Name`, c.crop_name.trim(), '-']);
      rows.push(['03. Crop Mix', `crop_mix[${idx}].area_ratio_pct`, `Crop ${idx + 1} Area Ratio`, c.area_ratio_pct.trim(), '%']);
      rows.push(['03. Crop Mix', `crop_mix[${idx}].plant_density`, `Crop ${idx + 1} Plant Density`, c.plant_density.trim(), 'plants/m2']);
      rows.push(['03. Crop Mix', `crop_mix[${idx}].water_unit_l_plant_day`, `Crop ${idx + 1} Water Unit`, c.water_unit_l_plant_day.trim(), 'L/plant*day']);
      rows.push(['03. Crop Mix', `crop_mix[${idx}].target_night_temp_c`, `Crop ${idx + 1} Target Night Temp`, c.target_night_temp_c.trim(), 'degC']);
    }
  });

  // 04 ~ 07
  rows.push(
    ['04. Structure & Loads', 'arch_span_m', lang === 'ko' ? '스팬 폭' : 'Arch Span Width', data.arch_span_m, 'm'],
    ['04. Structure & Loads', 'arch_section_m', lang === 'ko' ? '섹션 간격' : 'Bay / Section Spacing', data.arch_section_m, 'm'],
    ['04. Structure & Loads', 'eave_height_m', lang === 'ko' ? '측고' : 'Eave Height', data.eave_height_m, 'm'],
    ['04. Structure & Loads', 'roof_height_m', lang === 'ko' ? '지붕고' : 'Roof Ridge Height', data.roof_height_m, 'm'],
    ['04. Structure & Loads', 'arch_gutter_per_span', lang === 'ko' ? 'Span당 재배 거터 수' : 'Gutters per Span', data.arch_gutter_per_span, 'rows/span'],
    ['04. Structure & Loads', 'arch_gutter_orthogonal', lang === 'ko' ? '거터-트러스 직교 여부' : 'Gutter-Truss Orthogonal', data.arch_gutter_orthogonal, '1=Orth/0=Par'],
    ['04. Structure & Loads', 'load_dead_kpa', lang === 'ko' ? '고정하중 기준' : 'Dead Load', data.load_dead_kpa, 'kN/m2'],
    ['04. Structure & Loads', 'load_crop_kpa', lang === 'ko' ? '작물하중 기준' : 'Crop Load', data.load_crop_kpa, 'kN/m2'],
    ['04. Structure & Loads', 'load_maint_kpa', lang === 'ko' ? '유지보수 활하중 기준' : 'Maintenance Live Load', data.load_maint_kpa, 'kN/m2'],
    ['04. Structure & Loads', 'gust_factor', lang === 'ko' ? '돌풍 계수' : 'Gust Factor', data.gust_factor, '-'],

    ['05. Plumbing & Rainwater', 'ref_raw_buffer_days', lang === 'ko' ? '원수 탱크 비상 저류 일수' : 'Raw Water Buffer Days', data.ref_raw_buffer_days, 'days'],
    ['05. Plumbing & Rainwater', 'ref_runoff_coeff', lang === 'ko' ? '지붕 유출 계수' : 'Roof Runoff Coefficient', data.ref_runoff_coeff, '-'],
    ['05. Plumbing & Rainwater', 'ref_first_flush_mm', lang === 'ko' ? '초기우수 배제 두께' : 'First Flush Depth', data.ref_first_flush_mm, 'mm'],
    ['05. Plumbing & Rainwater', 'mep_rain_pond_m3', lang === 'ko' ? '우수저류조 설계 용량' : 'Rainwater Pond Capacity', data.mep_rain_pond_m3, 'm3'],
    ['05. Plumbing & Rainwater', 'ref_irrig_hours_day', lang === 'ko' ? '일일 가동 관수 시간' : 'Daily Irrigation Hours', data.ref_irrig_hours_day, 'h/day'],
    ['05. Plumbing & Rainwater', 'ref_pump_safety_factor', lang === 'ko' ? '관수 펌프 안전율' : 'Pump Safety Factor', data.ref_pump_safety_factor, '-'],
    ['05. Plumbing & Rainwater', 'ref_pipe_max_vel_ms', lang === 'ko' ? '메인 배관 최대 허용 유속' : 'Main Pipe Max Velocity', data.ref_pipe_max_vel_ms, 'm/s'],

    ['06. HVAC & Screen', 'ref_t_in_cool_c', lang === 'ko' ? '실내 냉방 설계 온도' : 'Indoor Cooling Design Temp', data.ref_t_in_cool_c, 'degC'],
    ['06. HVAC & Screen', 'ref_rh_in_cool_pct', lang === 'ko' ? '실내 냉방 설계 습도' : 'Indoor Cooling Design RH', data.ref_rh_in_cool_pct, '%'],
    ['06. HVAC & Screen', 'ref_t_target_cool_c', lang === 'ko' ? '냉방 목표 온도' : 'Cooling Target Temp', data.ref_t_target_cool_c, 'degC'],
    ['06. HVAC & Screen', 'ref_rh_target_cool_pct', lang === 'ko' ? '냉방 목표 습도' : 'Cooling Target RH', data.ref_rh_target_cool_pct, '%'],
    ['06. HVAC & Screen', 'ref_screen1_shade_ratio', lang === 'ko' ? '상부 스크린 차광률' : 'Upper Screen Shade Ratio', data.ref_screen1_shade_ratio, '-'],
    ['06. HVAC & Screen', 'ref_tau_glass', lang === 'ko' ? '피복재(유리) 투과율' : 'Glass Transmittance', data.ref_tau_glass, '-'],
    ['06. HVAC & Screen', 'ref_f_heat', lang === 'ko' ? '일사 열획득 전환 계수' : 'Solar Heat Conversion Factor', data.ref_f_heat, '-'],
    ['06. HVAC & Screen', 'q_cond_sensible_wm2', lang === 'ko' ? '외피 전도 현열 부하' : 'Envelope Conduction Sensible Load', data.q_cond_sensible_wm2, 'W/m2'],
    ['06. HVAC & Screen', 'ref_crop_transp_wm2', lang === 'ko' ? '작물 증산 잠열 부하' : 'Crop Transpiration Latent Load', data.ref_crop_transp_wm2, 'W/m2'],
    ['06. HVAC & Screen', 'ref_hp_unit_rt', lang === 'ko' ? '히트펌프 1대당 정격 용량' : 'Heat Pump Unit Capacity', data.ref_hp_unit_rt, 'RT/unit'],
    ['06. HVAC & Screen', 'ref_hp_redundancy', lang === 'ko' ? '히트펌프 예비 대수 (N+x)' : 'Heat Pump Redundancy', data.ref_hp_redundancy, 'units'],
    ['06. HVAC & Screen', 'ref_vent_area_ratio', lang === 'ko' ? '천창 환기창 개구 면적비' : 'Roof Vent Opening Ratio', data.ref_vent_area_ratio, '%'],
    ['06. HVAC & Screen', 'ref_vent_max_angle', lang === 'ko' ? '천창 최대 개방 각도' : 'Roof Vent Max Angle', data.ref_vent_max_angle, 'deg'],

    ['07. Heating & Power', 'arch_env_area_m2', lang === 'ko' ? '외피 전체 면적' : 'Total Envelope Area', data.arch_env_area_m2, 'm2'],
    ['07. Heating & Power', 'ref_u_value_wm2k', lang === 'ko' ? '외피 평균 열관류율(U-value)' : 'Mean Envelope U-Value', data.ref_u_value_wm2k, 'W/m2*K'],
    ['07. Heating & Power', 'ref_infiltration_ach', lang === 'ko' ? '틈새 환기 횟수 (ACH)' : 'Infiltration Rate (ACH)', data.ref_infiltration_ach, '1/h'],
    ['07. Heating & Power', 'ref_t_target_heat_c', lang === 'ko' ? '난방 목표 온도' : 'Heating Target Temp', data.ref_t_target_heat_c, 'degC'],
    ['07. Heating & Power', 'ref_heat_safety_factor', lang === 'ko' ? '보일러 용량 안전율' : 'Boiler Safety Factor', data.ref_heat_safety_factor, '-'],
    ['07. Heating & Power', 'ref_buffer_tank_hr', lang === 'ko' ? '온수 축열조 버퍼 시간' : 'Buffer Tank Duration', data.ref_buffer_tank_hr, 'h'],
    ['07. Heating & Power', 'ref_buffer_dt_c', lang === 'ko' ? '축열조 설계 온도차 (dT)' : 'Buffer Tank Delta-T', data.ref_buffer_dt_c, 'degC'],
    ['07. Heating & Power', 'ref_emer_load_kw', lang === 'ko' ? '비상 필수 부하' : 'Emergency Essential Load', data.ref_emer_load_kw, 'kW'],
    ['07. Heating & Power', 'ref_emer_hours', lang === 'ko' ? '비상 운전 지속 시간' : 'Emergency Runtime Hours', data.ref_emer_hours, 'h'],
    ['07. Heating & Power', 'ref_gen_load_factor', lang === 'ko' ? '비상발전기 부하율' : 'Generator Load Factor', data.ref_gen_load_factor, '-'],
    ['07. Heating & Power', 'ref_fuel_spec_l_kwh', lang === 'ko' ? '발전기 비연료 소비율' : 'Generator Fuel Consumption', data.ref_fuel_spec_l_kwh, 'L/kWh'],

    ['08. Sign-off', 'respondent_name', lang === 'ko' ? '작성자' : 'Prepared By', data.respondent_name, '-'],
    ['08. Sign-off', 'respondent_org', lang === 'ko' ? '소속' : 'Organization', data.respondent_org, '-'],
    ['08. Sign-off', 'respondent_contact', lang === 'ko' ? '연락처' : 'Contact', data.respondent_contact, '-'],
    ['08. Sign-off', 'respondent_date', lang === 'ko' ? '작성일' : 'Date', data.respondent_date, 'YYYY-MM-DD']
  );

  return '\uFEFF' + rows.map((r) => r.map(escapeCsv).join(',')).join('\r\n');
}

export function parseImportedJson(raw: unknown): SiteFormData {
  if (!raw || typeof raw !== 'object') {
    throw new Error('Invalid JSON object');
  }
  const obj = raw as Record<string, unknown>;
  const defaults = createDefaultFormData();

  const str = (v: unknown): string => {
    if (v === null || v === undefined) return '';
    return String(v);
  };

  const strOrDefault = (v: unknown, defVal: string): string => {
    if (v === null || v === undefined || String(v).trim() === '') return defVal;
    return String(v);
  };

  const validCodes = new Set<string>([
    'ALL',
    'ASCE_7_22',
    'KDS_41_12_00',
    'JP_BCJ',
    'NEN_EN_13031_1',
  ]);
  const validPresets = new Set<string>(REGION_PRESETS.map((p) => p.key));
  const validSoils = new Set(['', 'normal', 'vertisols', 'sandy', 'rock_gravel', 'soft_clay']);

  let codeRaw = str(obj.ref_design_code);
  if (codeRaw === 'KDS_41') codeRaw = 'KDS_41_12_00';
  if (codeRaw === 'Eurocode') codeRaw = 'NEN_EN_13031_1';

  const presetRaw = str(obj.region_preset);
  const soilRaw = str(obj.geo_soil_type);

  let cropMix: CropMixItem[] = [];
  if (Array.isArray(obj.crop_mix)) {
    cropMix = obj.crop_mix.map((item, idx) => {
      const rec = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>;
      return {
        id: `crop-import-${Date.now()}-${idx}`,
        crop_name: str(rec.crop_name),
        area_ratio_pct: str(rec.area_ratio_pct),
        plant_density: str(rec.plant_density),
        water_unit_l_plant_day: str(rec.water_unit_l_plant_day),
        target_night_temp_c: str(rec.target_night_temp_c),
      };
    });
  }
  if (cropMix.length === 0) {
    cropMix = defaults.crop_mix;
  }

  const resp = (obj.respondent && typeof obj.respondent === 'object'
    ? obj.respondent
    : {}) as Record<string, unknown>;

  const wSite = str(obj.W_site);
  const lSite = str(obj.L_site);
  let ghArea = str(obj.gh_area_m2);
  if (!ghArea && wSite && lSite) {
    const areaNum = Number(wSite) * Number(lSite);
    if (Number.isFinite(areaNum) && areaNum > 0) ghArea = String(areaNum);
  }

  return {
    geo_site_name: str(obj.geo_site_name),
    ref_design_code: (validCodes.has(codeRaw) ? codeRaw : 'ALL') as DesignCode,
    region_preset: (validPresets.has(presetRaw) ? presetRaw : 'CUSTOM') as RegionPresetKey,
    W_site: wSite,
    L_site: lSite,
    gh_area_m2: ghArea,
    elevation_m: str(obj.elevation_m),
    water_reg_flag:
      obj.water_reg_flag === true || String(obj.water_reg_flag).toUpperCase() === 'TRUE',

    geo_wind_ms: str(obj.geo_wind_ms),
    geo_snow_kpa: str(obj.geo_snow_kpa),
    geo_rain_2yr_mm: str(obj.geo_rain_2yr_mm),
    geo_rain_10yr_mm: str(obj.geo_rain_10yr_mm),
    geo_temp_min_c: str(obj.geo_temp_min_c),
    geo_temp_max_c: str(obj.geo_temp_max_c),
    geo_soil_type: (validSoils.has(soilRaw) ? soilRaw : '') as SoilTypeKey,
    geo_hail_tornado_risk:
      obj.geo_hail_tornado_risk === true ||
      String(obj.geo_hail_tornado_risk).toUpperCase() === 'TRUE',
    design_summer_temp_c: str(obj.design_summer_temp_c),
    design_summer_rh_pct: str(obj.design_summer_rh_pct),
    max_solar_wm2: str(obj.max_solar_wm2),
    design_winter_min_temp_c: str(obj.design_winter_min_temp_c),

    crop_mix: cropMix,

    arch_span_m: str(obj.arch_span_m),
    arch_section_m: str(obj.arch_section_m),
    eave_height_m: str(obj.eave_height_m),
    roof_height_m: str(obj.roof_height_m),
    arch_gutter_per_span: strOrDefault(obj.arch_gutter_per_span, defaults.arch_gutter_per_span),
    arch_gutter_orthogonal: strOrDefault(obj.arch_gutter_orthogonal, defaults.arch_gutter_orthogonal),
    load_dead_kpa: str(obj.load_dead_kpa),
    load_crop_kpa: str(obj.load_crop_kpa),
    load_maint_kpa: str(obj.load_maint_kpa),
    gust_factor: strOrDefault(obj.gust_factor, defaults.gust_factor),

    ref_raw_buffer_days: strOrDefault(obj.ref_raw_buffer_days, defaults.ref_raw_buffer_days),
    ref_runoff_coeff: strOrDefault(obj.ref_runoff_coeff, defaults.ref_runoff_coeff),
    ref_first_flush_mm: strOrDefault(obj.ref_first_flush_mm, defaults.ref_first_flush_mm),
    mep_rain_pond_m3: str(obj.mep_rain_pond_m3),
    ref_irrig_hours_day: strOrDefault(obj.ref_irrig_hours_day, defaults.ref_irrig_hours_day),
    ref_pump_safety_factor: strOrDefault(obj.ref_pump_safety_factor, defaults.ref_pump_safety_factor),
    ref_pipe_max_vel_ms: strOrDefault(obj.ref_pipe_max_vel_ms, defaults.ref_pipe_max_vel_ms),

    ref_t_in_cool_c: strOrDefault(obj.ref_t_in_cool_c, defaults.ref_t_in_cool_c),
    ref_rh_in_cool_pct: strOrDefault(obj.ref_rh_in_cool_pct, defaults.ref_rh_in_cool_pct),
    ref_t_target_cool_c: strOrDefault(obj.ref_t_target_cool_c, defaults.ref_t_target_cool_c),
    ref_rh_target_cool_pct: strOrDefault(obj.ref_rh_target_cool_pct, defaults.ref_rh_target_cool_pct),
    ref_screen1_shade_ratio: strOrDefault(obj.ref_screen1_shade_ratio, defaults.ref_screen1_shade_ratio),
    ref_tau_glass: strOrDefault(obj.ref_tau_glass, defaults.ref_tau_glass),
    ref_f_heat: strOrDefault(obj.ref_f_heat, defaults.ref_f_heat),
    q_cond_sensible_wm2: strOrDefault(obj.q_cond_sensible_wm2, defaults.q_cond_sensible_wm2),
    ref_crop_transp_wm2: strOrDefault(obj.ref_crop_transp_wm2, defaults.ref_crop_transp_wm2),
    ref_hp_unit_rt: strOrDefault(obj.ref_hp_unit_rt, defaults.ref_hp_unit_rt),
    ref_hp_redundancy: strOrDefault(obj.ref_hp_redundancy, defaults.ref_hp_redundancy),
    ref_vent_area_ratio: strOrDefault(obj.ref_vent_area_ratio, defaults.ref_vent_area_ratio),
    ref_vent_max_angle: strOrDefault(obj.ref_vent_max_angle, defaults.ref_vent_max_angle),

    arch_env_area_m2: str(obj.arch_env_area_m2),
    ref_u_value_wm2k: strOrDefault(obj.ref_u_value_wm2k, defaults.ref_u_value_wm2k),
    ref_infiltration_ach: strOrDefault(obj.ref_infiltration_ach, defaults.ref_infiltration_ach),
    ref_t_target_heat_c: str(obj.ref_t_target_heat_c),
    ref_heat_safety_factor: strOrDefault(obj.ref_heat_safety_factor, defaults.ref_heat_safety_factor),
    ref_buffer_tank_hr: strOrDefault(obj.ref_buffer_tank_hr, defaults.ref_buffer_tank_hr),
    ref_buffer_dt_c: strOrDefault(obj.ref_buffer_dt_c, defaults.ref_buffer_dt_c),
    ref_emer_load_kw: strOrDefault(obj.ref_emer_load_kw, defaults.ref_emer_load_kw),
    ref_emer_hours: strOrDefault(obj.ref_emer_hours, defaults.ref_emer_hours),
    ref_gen_load_factor: strOrDefault(obj.ref_gen_load_factor, defaults.ref_gen_load_factor),
    ref_fuel_spec_l_kwh: strOrDefault(obj.ref_fuel_spec_l_kwh, defaults.ref_fuel_spec_l_kwh),

    respondent_name: str(resp.name ?? obj.respondent_name),
    respondent_org: str(resp.organization ?? obj.respondent_org),
    respondent_contact: str(resp.contact ?? obj.respondent_contact),
    respondent_date: str(resp.date ?? obj.respondent_date) || defaults.respondent_date,
  };
}
