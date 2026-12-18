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

export type CoolDistMode = 'fcu_chiller' | 'air_duct_hp' | 'hybrid' | 'none';

export type WaterSourceType = 'municipal' | 'groundwater' | 'hybrid';

export type DrainSterilMethod = 'uv_c' | 'ozone' | 'uv_ozone' | 'heat';

export type CropPresetKey =
  | 'strawberry'
  | 'tomato'
  | 'cherry_tomato'
  | 'paprika'
  | 'cucumber'
  | 'melon'
  | 'lettuce'
  | 'custom';

export interface CropPresetSpec {
  key: CropPresetKey;
  label: string;
  label_en: string;
  density: string;
  water_l_plant: string;
  water_l_m2_day: string;
  target_temp_heat_c: string;
  target_day_temp_c: string;
  target_rh_pct: string;
  gutter_per_span: number;
  load_kpa_per_gutter: number;
}

export const CROP_PRESETS: Record<CropPresetKey, CropPresetSpec> = {
  strawberry: {
    key: 'strawberry',
    label: '딸기 (Strawberry)',
    label_en: 'Strawberry (딸기)',
    density: '10.0',
    water_l_plant: '0.55',
    water_l_m2_day: '5.50',
    target_temp_heat_c: '10.0',
    target_day_temp_c: '23.0',
    target_rh_pct: '70',
    gutter_per_span: 6,
    load_kpa_per_gutter: 0.04, // 6열 = 0.24 kN/m²
  },
  tomato: {
    key: 'tomato',
    label: '토마토 (Tomato, 완숙)',
    label_en: 'Tomato, Beefsteak (토마토)',
    density: '2.67',
    water_l_plant: '2.50',
    water_l_m2_day: '6.68',
    target_temp_heat_c: '14.0',
    target_day_temp_c: '25.0',
    target_rh_pct: '72',
    gutter_per_span: 5,
    load_kpa_per_gutter: 0.064, // 5열 = 0.32 kN/m²
  },
  cherry_tomato: {
    key: 'cherry_tomato',
    label: '방울토마토 (Cherry Tomato)',
    label_en: 'Cherry Tomato (방울토마토)',
    density: '3.0',
    water_l_plant: '2.20',
    water_l_m2_day: '6.60',
    target_temp_heat_c: '14.0',
    target_day_temp_c: '25.0',
    target_rh_pct: '72',
    gutter_per_span: 5,
    load_kpa_per_gutter: 0.06, // 5열 = 0.30 kN/m²
  },
  paprika: {
    key: 'paprika',
    label: '파프리카 (Paprika / Sweet Pepper)',
    label_en: 'Paprika / Sweet Pepper (파프리카)',
    density: '3.2',
    water_l_plant: '2.80',
    water_l_m2_day: '8.96',
    target_temp_heat_c: '16.0',
    target_day_temp_c: '26.0',
    target_rh_pct: '75',
    gutter_per_span: 5,
    load_kpa_per_gutter: 0.064, // 5열 = 0.32 kN/m²
  },
  cucumber: {
    key: 'cucumber',
    label: '오이 (Cucumber)',
    label_en: 'Cucumber (오이)',
    density: '2.2',
    water_l_plant: '3.00',
    water_l_m2_day: '6.60',
    target_temp_heat_c: '16.0',
    target_day_temp_c: '26.0',
    target_rh_pct: '75',
    gutter_per_span: 5,
    load_kpa_per_gutter: 0.064, // 5열 = 0.32 kN/m²
  },
  melon: {
    key: 'melon',
    label: '멜론 (Melon)',
    label_en: 'Melon (멜론)',
    density: '2.5',
    water_l_plant: '2.50',
    water_l_m2_day: '6.25',
    target_temp_heat_c: '17.0',
    target_day_temp_c: '27.0',
    target_rh_pct: '70',
    gutter_per_span: 5,
    load_kpa_per_gutter: 0.056, // 5열 = 0.28 kN/m²
  },
  lettuce: {
    key: 'lettuce',
    label: '엽채류/상추 (Lettuce, 수경)',
    label_en: 'Lettuce, Hydroponic (엽채류/상추)',
    density: '22.0',
    water_l_plant: '0.25',
    water_l_m2_day: '5.50',
    target_temp_heat_c: '12.0',
    target_day_temp_c: '22.0',
    target_rh_pct: '70',
    gutter_per_span: 8,
    load_kpa_per_gutter: 0.025, // 8열 = 0.20 kN/m²
  },
  custom: {
    key: 'custom',
    label: '직접 입력 (Custom)',
    label_en: 'Custom Crop (직접 입력)',
    density: '2.5',
    water_l_plant: '1.50',
    water_l_m2_day: '3.75',
    target_temp_heat_c: '12.0',
    target_day_temp_c: '24.0',
    target_rh_pct: '70',
    gutter_per_span: 5,
    load_kpa_per_gutter: 0.04, // 5열 = 0.20 kN/m²
  },
};

export const CROP_PRESET_ORDER: CropPresetKey[] = [
  'strawberry',
  'tomato',
  'cherry_tomato',
  'paprika',
  'cucumber',
  'melon',
  'lettuce',
  'custom',
];

export interface CropMixItem {
  id: string;
  preset_key: CropPresetKey;
  crop_name: string;
  area_m2: string;
  plant_density: string;
  water_unit_l_plant_day: string;
  water_l_m2_day: string;
  target_night_temp_c: string;
  target_day_temp_c: string;
  target_rh_pct: string;
  gutter_per_span: string;
  load_kpa_per_gutter: string;
}

export function createCropFromPreset(
  presetKey: CropPresetKey,
  areaM2: string,
  id?: string
): CropMixItem {
  const preset = CROP_PRESETS[presetKey] || CROP_PRESETS.custom;
  return {
    id: id || `crop-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    preset_key: preset.key,
    crop_name: preset.key === 'custom' ? '' : preset.label,
    area_m2: areaM2,
    plant_density: preset.density,
    water_unit_l_plant_day: preset.water_l_plant,
    water_l_m2_day: preset.water_l_m2_day,
    target_night_temp_c: preset.target_temp_heat_c,
    target_day_temp_c: preset.target_day_temp_c,
    target_rh_pct: preset.target_rh_pct,
    gutter_per_span: String(preset.gutter_per_span),
    load_kpa_per_gutter: String(preset.load_kpa_per_gutter),
  };
}

export const DEFAULT_CROPS: Array<{
  preset_key: CropPresetKey;
  area_m2: string;
  density: string;
  water_l_plant: string;
  water_l_m2_day: string;
  target_temp_heat_c: string;
  target_day_temp_c: string;
  target_rh_pct: string;
  gutter_per_span: number;
  load_kpa_per_gutter: number;
}> = [
  {
    preset_key: 'strawberry',
    area_m2: '35000',
    density: '10.0',
    water_l_plant: '0.55',
    water_l_m2_day: '5.50',
    target_temp_heat_c: '10.0',
    target_day_temp_c: '23.0',
    target_rh_pct: '70',
    gutter_per_span: 6,
    load_kpa_per_gutter: 0.04,
  },
  {
    preset_key: 'tomato',
    area_m2: '15000',
    density: '2.67',
    water_l_plant: '2.50',
    water_l_m2_day: '6.68',
    target_temp_heat_c: '14.0',
    target_day_temp_c: '25.0',
    target_rh_pct: '72',
    gutter_per_span: 5,
    load_kpa_per_gutter: 0.064,
  },
];

export function createDefaultCrops(): CropMixItem[] {
  return DEFAULT_CROPS.map((item, idx) => ({
    id: `crop-default-${idx + 1}`,
    preset_key: item.preset_key,
    crop_name: CROP_PRESETS[item.preset_key].label,
    area_m2: item.area_m2,
    plant_density: item.density,
    water_unit_l_plant_day: item.water_l_plant,
    water_l_m2_day: item.water_l_m2_day,
    target_night_temp_c: item.target_temp_heat_c,
    target_day_temp_c: item.target_day_temp_c,
    target_rh_pct: item.target_rh_pct,
    gutter_per_span: String(item.gutter_per_span),
    load_kpa_per_gutter: String(item.load_kpa_per_gutter),
  }));
}

export function inferCropPresetKey(name: unknown): CropPresetKey {
  const normalized = String(name ?? '').trim().toLowerCase();
  if (!normalized) return 'custom';
  if (normalized.includes('방울토마토') || normalized.includes('cherry')) {
    return 'cherry_tomato';
  }
  if (normalized.includes('딸기') || normalized.includes('strawberry')) {
    return 'strawberry';
  }
  if (normalized.includes('토마토') || normalized.includes('tomato')) {
    return 'tomato';
  }
  if (
    normalized.includes('파프리카') ||
    normalized.includes('paprika') ||
    normalized.includes('sweet pepper')
  ) {
    return 'paprika';
  }
  if (normalized.includes('오이') || normalized.includes('cucumber')) {
    return 'cucumber';
  }
  if (normalized.includes('멜론') || normalized.includes('melon')) {
    return 'melon';
  }
  if (
    normalized.includes('상추') ||
    normalized.includes('엽채') ||
    normalized.includes('lettuce')
  ) {
    return 'lettuce';
  }
  return 'custom';
}

export function getCropRowLoadKpa(row: CropMixItem): {
  gutters: number;
  unitLoad: number;
  loadKpa: number;
} {
  const preset = CROP_PRESETS[row.preset_key] || CROP_PRESETS.custom;
  const gRaw = parseFloat(String(row.gutter_per_span ?? '').trim());
  const gutters = Number.isFinite(gRaw) && gRaw > 0 ? gRaw : preset.gutter_per_span;
  const uRaw = parseFloat(String(row.load_kpa_per_gutter ?? '').trim());
  const unitLoad = Number.isFinite(uRaw) && uRaw >= 0 ? uRaw : preset.load_kpa_per_gutter;
  const loadKpa = Math.round(gutters * unitLoad * 1000) / 1000;
  return { gutters, unitLoad, loadKpa };
}

export interface AutoStructCropValues {
  gutterPerSpan: number;
  cropLoadKpa: number;
  gutterSourceCrop: string;
  loadSourceCrop: string;
}

export function computeAutoStructCropValues(crops: CropMixItem[]): AutoStructCropValues {
  if (!Array.isArray(crops) || crops.length === 0) {
    return {
      gutterPerSpan: 5,
      cropLoadKpa: 0.2,
      gutterSourceCrop: '',
      loadSourceCrop: '',
    };
  }

  let maxGutter = 0;
  let maxLoad = 0;
  let gutterSourceCrop = '';
  let loadSourceCrop = '';

  crops.forEach((row) => {
    const preset = CROP_PRESETS[row.preset_key] || CROP_PRESETS.custom;
    const label =
      row.preset_key === 'custom'
        ? row.crop_name.trim() || preset.label
        : preset.label;
    const { gutters, loadKpa } = getCropRowLoadKpa(row);

    if (gutters > maxGutter) {
      maxGutter = gutters;
      gutterSourceCrop = label;
    }
    if (loadKpa > maxLoad) {
      maxLoad = loadKpa;
      loadSourceCrop = label;
    }
  });

  return {
    gutterPerSpan: maxGutter > 0 ? maxGutter : 5,
    cropLoadKpa: Math.round((maxLoad > 0 ? maxLoad : 0.2) * 1000) / 1000,
    gutterSourceCrop,
    loadSourceCrop,
  };
}

export function isCropPresetDefault(row: CropMixItem): boolean {
  if (row.preset_key === 'custom') return false;
  const preset = CROP_PRESETS[row.preset_key];
  if (!preset) return false;
  const eqNum = (a: string, b: string | number) => {
    const na = parseFloat(String(a ?? '').trim());
    const nb = typeof b === 'number' ? b : parseFloat(b);
    return Number.isFinite(na) && Number.isFinite(nb) && Math.abs(na - nb) < 1e-6;
  };
  return (
    eqNum(row.plant_density, preset.density) &&
    eqNum(row.water_unit_l_plant_day, preset.water_l_plant) &&
    eqNum(row.water_l_m2_day, preset.water_l_m2_day) &&
    eqNum(row.target_night_temp_c, preset.target_temp_heat_c) &&
    eqNum(row.target_day_temp_c, preset.target_day_temp_c) &&
    eqNum(row.target_rh_pct, preset.target_rh_pct) &&
    eqNum(row.gutter_per_span, preset.gutter_per_span) &&
    eqNum(row.load_kpa_per_gutter, preset.load_kpa_per_gutter)
  );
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
  wind_snow_code_source: string;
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
  arch_gutter_per_span: string; // blank = null (AUTO/DEFAULT from crop_mix)
  arch_gutter_orthogonal: string; // '1' | '0'
  load_dead_kpa: string;
  ref_ll_crop_kpa: string; // blank = null (AUTO/DEFAULT from crop_mix)
  load_maint_kpa: string;
  gust_factor: string;

  // 05. Module 2: Plumbing, Rainwater & Piping (Tri-Source Water Supply)
  water_source_type: WaterSourceType;
  water_dechlor_needed: boolean;
  water_ro_needed: boolean;
  rain_capture_share_pct: string;
  drain_reuse_pct: string;
  drain_steril_method: DrainSterilMethod;
  ref_raw_buffer_days: string;
  ref_runoff_coeff: string;
  ref_first_flush_mm: string;
  mep_rain_pond_m3: string; // optional auto
  ref_irrig_hours_day: string;
  ref_pump_safety_factor: string;
  ref_pipe_max_vel_ms: string;

  // 06. Module 3: HVAC, Heat Pump & Screen
  cool_dist_mode: CoolDistMode;
  cool_chiller_share_pct: string;
  chiller_unit_rt: string;
  air_hp_unit_rt: string;
  hvac_n_plus_1: boolean;
  ref_t_in_cool_c: string;
  ref_rh_in_cool_pct: string;
  ref_t_target_cool_c: string;
  ref_rh_target_cool_pct: string;
  ref_screen1_shade_ratio: string;
  ref_tau_glass: string;
  ref_f_heat: string;
  q_cond_sensible_wm2: string;
  ref_crop_transp_wm2: string;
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
  wind_snow_code_source: 'ASCE 7-22 / KDS 41 12 00',
  arch_gutter_orthogonal: '1',
  gust_factor: '1.0',
  water_source_type: 'municipal',
  rain_capture_share_pct: '40',
  drain_reuse_pct: '85',
  drain_steril_method: 'uv_c',
  ref_raw_buffer_days: '3',
  ref_runoff_coeff: '0.95',
  ref_first_flush_mm: '1.5',
  ref_irrig_hours_day: '8',
  ref_pump_safety_factor: '1.15',
  ref_pipe_max_vel_ms: '1.5',
  cool_dist_mode: 'hybrid',
  cool_chiller_share_pct: '70',
  chiller_unit_rt: '50',
  air_hp_unit_rt: '44',
  ref_t_in_cool_c: '27',
  ref_rh_in_cool_pct: '75',
  ref_t_target_cool_c: '25',
  ref_rh_target_cool_pct: '70',
  ref_screen1_shade_ratio: '0.5',
  ref_tau_glass: '0.75',
  ref_f_heat: '0.6',
  q_cond_sensible_wm2: '25',
  ref_crop_transp_wm2: '120',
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
    label_ko: 'JP_BCJ : [일본] 건축기준법 / JGHA 시설원예 구조안전기준',
    label_en: 'JP_BCJ : [Japan] Building Standard Law / JGHA Structural Standard',
  },
  {
    value: 'NEN_EN_13031_1',
    label_ko: 'NEN_EN_13031_1 : [네덜란드/유럽] NEN-EN 13031-1 (Venlo)',
    label_en: 'NEN_EN_13031_1 : [Netherlands/EU] NEN-EN 13031-1 (Venlo)',
  },
];

export function getDefaultWindSnowCodeSource(designCode: DesignCode): string {
  switch (designCode) {
    case 'ASCE_7_22':
      return 'ASCE 7-22 (3-sec Gust / Hazard Tool)';
    case 'KDS_41_12_00':
      return 'KDS 41 12 00 / 농림축산식품부 내재해형 규격';
    case 'JP_BCJ':
      return '일본 건축기준법 / JGHA 시설원예 구조안전기준';
    case 'NEN_EN_13031_1':
      return 'NEN-EN 13031-1 (Eurocode)';
    default:
      return FIELD_DEFAULTS.wind_snow_code_source!;
  }
}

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

export const COOL_DIST_MODE_OPTIONS: Array<{
  value: CoolDistMode;
  label_ko: string;
  label_en: string;
}> = [
  {
    value: 'fcu_chiller',
    label_ko: 'fcu_chiller : 팬코일유닛(FCU) / AHU 방식 → 히트펌프 칠러(물 배관)',
    label_en: 'fcu_chiller : FCU / AHU → Heat Pump Chiller (Hydronic)',
  },
  {
    value: 'air_duct_hp',
    label_ko: 'air_duct_hp : 에어튜브 / 덕트 방식 → 공기열 히트펌프 VRF/DX(냉매 배관)',
    label_en: 'air_duct_hp : Air Tube / Duct → Air-Source VRF/DX HP (Refrigerant)',
  },
  {
    value: 'hybrid',
    label_ko: 'hybrid : 하이브리드 병용 (FCU 칠러 + 에어튜브 히트펌프)',
    label_en: 'hybrid : Hybrid (FCU Chiller + Air-Tube Heat Pump)',
  },
  {
    value: 'none',
    label_ko: 'none : 사용 안함 (자연환기/스크린/포그만 사용, 기계 냉방·제습 미도입)',
    label_en: 'none : None (Natural Vent / Screen / Fog Only — No Mechanical Cooling)',
  },
];

export const CHILLER_UNIT_RT_OPTIONS: Array<{
  value: string;
  label_ko: string;
  label_en: string;
}> = [
  { value: '17', label_ko: '17 RT', label_en: '17 RT' },
  { value: '20', label_ko: '20 RT', label_en: '20 RT' },
  { value: '33', label_ko: '33 RT', label_en: '33 RT' },
  { value: '40', label_ko: '40 RT', label_en: '40 RT' },
  { value: '50', label_ko: '50 RT (기본값)', label_en: '50 RT (Default)' },
  { value: '60', label_ko: '60 RT (단일 최대)', label_en: '60 RT (Single Unit Max)' },
  { value: '90', label_ko: '90 RT (2026 열회수형 모듈러 조합)', label_en: '90 RT (2026 Heat-Recovery Modular Combo)' },
];

export const AIR_HP_UNIT_RT_OPTIONS: Array<{
  value: string;
  label_ko: string;
  label_en: string;
}> = [
  { value: '10', label_ko: '10 RT', label_en: '10 RT' },
  { value: '16', label_ko: '16 RT', label_en: '16 RT' },
  { value: '20', label_ko: '20 RT', label_en: '20 RT' },
  { value: '30', label_ko: '30 RT', label_en: '30 RT' },
  { value: '40', label_ko: '40 RT', label_en: '40 RT' },
  { value: '44', label_ko: '44 RT (Multi V i 최대 조합, 기본값)', label_en: '44 RT (Multi V i Max Combo, Default)' },
  { value: '45', label_ko: '45 RT (기존 보고서 환산 기준)', label_en: '45 RT (Legacy Report Basis)' },
];

export const WATER_SOURCE_OPTIONS: Array<{
  value: WaterSourceType;
  label_ko: string;
  label_en: string;
}> = [
  {
    value: 'municipal',
    label_ko: 'municipal : 지자체 상수도 인입',
    label_en: 'municipal : Municipal Water Supply',
  },
  {
    value: 'groundwater',
    label_ko: 'groundwater : 지하수 관정 취수',
    label_en: 'groundwater : Groundwater Well',
  },
  {
    value: 'hybrid',
    label_ko: 'hybrid : 상수도 + 지하수 병용',
    label_en: 'hybrid : Municipal + Groundwater Hybrid',
  },
];

export const DRAIN_STERIL_METHOD_OPTIONS: Array<{
  value: DrainSterilMethod;
  label_ko: string;
  label_en: string;
}> = [
  {
    value: 'uv_c',
    label_ko: 'uv_c : UV-C 자외선 살균',
    label_en: 'uv_c : UV-C Ultraviolet Sterilization',
  },
  {
    value: 'ozone',
    label_ko: 'ozone : 오존(O₃) 산화 살균',
    label_en: 'ozone : Ozone (O₃) Oxidation Sterilization',
  },
  {
    value: 'uv_ozone',
    label_ko: 'uv_ozone : UV-C + 오존 복합 살균',
    label_en: 'uv_ozone : Combined UV-C + Ozone',
  },
  {
    value: 'heat',
    label_ko: 'heat : 가열(열교환) 살균',
    label_en: 'heat : Heat Pasteurization',
  },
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
    wind_snow_code_source: FIELD_DEFAULTS.wind_snow_code_source!,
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

    crop_mix: createDefaultCrops(),

    arch_span_m: '',
    arch_section_m: '',
    eave_height_m: '',
    roof_height_m: '',
    arch_gutter_per_span: '',
    arch_gutter_orthogonal: FIELD_DEFAULTS.arch_gutter_orthogonal!,
    load_dead_kpa: '',
    ref_ll_crop_kpa: '',
    load_maint_kpa: '',
    gust_factor: FIELD_DEFAULTS.gust_factor!,

    water_source_type: 'municipal',
    water_dechlor_needed: true,
    water_ro_needed: false,
    rain_capture_share_pct: FIELD_DEFAULTS.rain_capture_share_pct!,
    drain_reuse_pct: FIELD_DEFAULTS.drain_reuse_pct!,
    drain_steril_method: 'uv_c',
    ref_raw_buffer_days: FIELD_DEFAULTS.ref_raw_buffer_days!,
    ref_runoff_coeff: FIELD_DEFAULTS.ref_runoff_coeff!,
    ref_first_flush_mm: FIELD_DEFAULTS.ref_first_flush_mm!,
    mep_rain_pond_m3: '',
    ref_irrig_hours_day: FIELD_DEFAULTS.ref_irrig_hours_day!,
    ref_pump_safety_factor: FIELD_DEFAULTS.ref_pump_safety_factor!,
    ref_pipe_max_vel_ms: FIELD_DEFAULTS.ref_pipe_max_vel_ms!,

    cool_dist_mode: 'hybrid',
    cool_chiller_share_pct: FIELD_DEFAULTS.cool_chiller_share_pct!,
    chiller_unit_rt: FIELD_DEFAULTS.chiller_unit_rt!,
    air_hp_unit_rt: FIELD_DEFAULTS.air_hp_unit_rt!,
    hvac_n_plus_1: true,
    ref_t_in_cool_c: FIELD_DEFAULTS.ref_t_in_cool_c!,
    ref_rh_in_cool_pct: FIELD_DEFAULTS.ref_rh_in_cool_pct!,
    ref_t_target_cool_c: FIELD_DEFAULTS.ref_t_target_cool_c!,
    ref_rh_target_cool_pct: FIELD_DEFAULTS.ref_rh_target_cool_pct!,
    ref_screen1_shade_ratio: FIELD_DEFAULTS.ref_screen1_shade_ratio!,
    ref_tau_glass: FIELD_DEFAULTS.ref_tau_glass!,
    ref_f_heat: FIELD_DEFAULTS.ref_f_heat!,
    q_cond_sensible_wm2: FIELD_DEFAULTS.q_cond_sensible_wm2!,
    ref_crop_transp_wm2: FIELD_DEFAULTS.ref_crop_transp_wm2!,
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
  cropTotalAreaM2: number;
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
  checkRequired('wind_snow_code_source', 2, '설계 풍속·적설하중 출처', 'Wind & Snow Code Source');
  checkRequired('geo_rain_2yr_mm', 2, '2년 빈도 강우량', '2-yr Rainfall');
  checkRequired('geo_rain_10yr_mm', 2, '10년 빈도 강우량', '10-yr Rainfall');
  checkRequired('geo_temp_min_c', 2, '외기 최저온도', 'Min Outdoor Temp');
  checkRequired('geo_temp_max_c', 2, '외기 최고온도', 'Max Outdoor Temp');
  checkRequired('geo_soil_type', 2, '토질 유형', 'Soil Type');
  checkRequired('design_summer_temp_c', 2, '하절기 설계 외기온도', 'Summer Design Temp');
  checkRequired('design_summer_rh_pct', 2, '하절기 설계 외기습도', 'Summer Design RH');
  checkRequired('max_solar_wm2', 2, '최대 일사량', 'Max Solar Irradiance');
  checkRequired('design_winter_min_temp_c', 2, '동절기 설계 최저외기온도', 'Winter Design Min Temp');

  // 04 (arch_gutter_per_span & ref_ll_crop_kpa are optional AUTO/DEFAULT — blank = null)
  checkRequired('arch_span_m', 4, '스팬 폭', 'Arch Span Width');
  checkRequired('arch_section_m', 4, '섹션 간격', 'Bay / Section Spacing');
  checkRequired('eave_height_m', 4, '측고', 'Eave Height');
  checkRequired('roof_height_m', 4, '지붕고', 'Roof Ridge Height');
  if (data.arch_gutter_per_span.trim() !== '') {
    const gNum = parseFloat(data.arch_gutter_per_span);
    if (Number.isNaN(gNum) || gNum <= 0) {
      issues.push({
        field: 'arch_gutter_per_span',
        section: 4,
        message_ko: 'Span당 재배 거터 수 (arch_gutter_per_span) OVERRIDE 값은 0보다 커야 합니다.',
        message_en: 'Gutters per Span (arch_gutter_per_span) override must be greater than 0.',
        severity: 'logic',
      });
    }
  }
  checkRequired('load_dead_kpa', 4, '고정하중 기준', 'Dead Load');
  if (data.ref_ll_crop_kpa.trim() !== '') {
    const llNum = parseFloat(data.ref_ll_crop_kpa);
    if (Number.isNaN(llNum) || llNum < 0) {
      issues.push({
        field: 'ref_ll_crop_kpa',
        section: 4,
        message_ko: '작물하중 기준 (ref_ll_crop_kpa) OVERRIDE 값은 0 이상이어야 합니다.',
        message_en: 'Crop Load (ref_ll_crop_kpa) override must be 0 or greater.',
        severity: 'logic',
      });
    }
  }
  checkRequired('load_maint_kpa', 4, '유지보수 활하중 기준', 'Maintenance Live Load');
  checkRequired('gust_factor', 4, '돌풍 계수', 'Gust Factor');

  // 05 (mep_rain_pond_m3 is optional auto)
  const rainShareNum = parseFloat(data.rain_capture_share_pct);
  if (
    !String(data.rain_capture_share_pct ?? '').trim() ||
    Number.isNaN(rainShareNum) ||
    rainShareNum < 0 ||
    rainShareNum > 100
  ) {
    missingFields.add('rain_capture_share_pct');
    issues.push({
      field: 'rain_capture_share_pct',
      section: 5,
      message_ko: '지붕 우수 포집 활용률 (rain_capture_share_pct)은 0~100% 사이여야 합니다.',
      message_en: 'Rainwater capture utilization (rain_capture_share_pct) must be between 0 and 100%.',
      severity: 'logic',
    });
  }
  const drainReuseNum = parseFloat(data.drain_reuse_pct);
  if (
    !String(data.drain_reuse_pct ?? '').trim() ||
    Number.isNaN(drainReuseNum) ||
    drainReuseNum < 0 ||
    drainReuseNum > 100
  ) {
    missingFields.add('drain_reuse_pct');
    issues.push({
      field: 'drain_reuse_pct',
      section: 5,
      message_ko: '배액 재순환 목표율 (drain_reuse_pct)은 0~100% 사이여야 합니다.',
      message_en: 'Drain recirculation target (drain_reuse_pct) must be between 0 and 100%.',
      severity: 'logic',
    });
  }
  checkRequired('ref_raw_buffer_days', 5, '원수 탱크 비상 저류 일수', 'Raw Buffer Days');
  checkRequired('ref_runoff_coeff', 5, '지붕 유출 계수', 'Runoff Coefficient');
  checkRequired('ref_first_flush_mm', 5, '초기우수 배제 두께', 'First Flush Depth');
  checkRequired('ref_irrig_hours_day', 5, '일일 가동 관수 시간', 'Irrigation Hours/Day');
  checkRequired('ref_pump_safety_factor', 5, '관수 펌프 안전율', 'Pump Safety Factor');
  checkRequired('ref_pipe_max_vel_ms', 5, '메인 배관 최대 허용 유속', 'Max Pipe Velocity');

  // 06
  checkRequired('cool_dist_mode', 6, '냉방·제습 분배 방식', 'Cooling Distribution Mode');
  if (data.cool_dist_mode === 'hybrid') {
    const shareNum = parseFloat(data.cool_chiller_share_pct);
    if (
      !String(data.cool_chiller_share_pct ?? '').trim() ||
      Number.isNaN(shareNum) ||
      shareNum < 0 ||
      shareNum > 100
    ) {
      missingFields.add('cool_chiller_share_pct');
      issues.push({
        field: 'cool_chiller_share_pct',
        section: 6,
        message_ko: '칠러(FCU) 부하 분담률 (cool_chiller_share_pct)은 0~100% 사이여야 합니다.',
        message_en: 'Chiller (FCU) load share (cool_chiller_share_pct) must be between 0 and 100%.',
        severity: 'logic',
      });
    }
  }
  checkRequired('ref_t_in_cool_c', 6, '실내 냉방 설계 온도', 'Indoor Cooling Design Temp');
  checkRequired('ref_rh_in_cool_pct', 6, '실내 냉방 설계 습도', 'Indoor Cooling Design RH');
  checkRequired('ref_t_target_cool_c', 6, '냉방 목표 온도', 'Cooling Target Temp');
  checkRequired('ref_rh_target_cool_pct', 6, '냉방 목표 습도', 'Cooling Target RH');
  checkRequired('ref_screen1_shade_ratio', 6, '상부 스크린 차광률', 'Upper Screen Shade Ratio');
  checkRequired('ref_tau_glass', 6, '피복재(유리) 투과율', 'Glass Transmittance');
  checkRequired('ref_f_heat', 6, '일사 열획득 전환 계수', 'Solar Heat Gain Factor');
  checkRequired('q_cond_sensible_wm2', 6, '외피 전도 현열 부하', 'Conduction Sensible Load');
  checkRequired('ref_crop_transp_wm2', 6, '작물 증산 잠열 부하', 'Crop Transpiration Latent Load');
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
  let cropTotalAreaM2 = 0;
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
      const effectiveName =
        row.preset_key === 'custom'
          ? row.crop_name.trim()
          : CROP_PRESETS[row.preset_key]?.label || row.crop_name.trim();
      const area = parseFloat(row.area_m2);
      const dens = parseFloat(row.plant_density);
      const water = parseFloat(row.water_unit_l_plant_day);
      const waterM2 = parseFloat(row.water_l_m2_day);
      const tNight = parseFloat(row.target_night_temp_c);
      const tDay = parseFloat(row.target_day_temp_c);
      const tRh = parseFloat(row.target_rh_pct);
      const gutter = parseFloat(row.gutter_per_span);
      if (
        !effectiveName ||
        !row.area_m2.trim() ||
        Number.isNaN(area) ||
        area < 0 ||
        !row.plant_density.trim() ||
        Number.isNaN(dens) ||
        dens < 0 ||
        !row.water_unit_l_plant_day.trim() ||
        Number.isNaN(water) ||
        water < 0 ||
        !row.water_l_m2_day.trim() ||
        Number.isNaN(waterM2) ||
        waterM2 < 0 ||
        !row.target_night_temp_c.trim() ||
        Number.isNaN(tNight) ||
        !row.target_day_temp_c.trim() ||
        Number.isNaN(tDay) ||
        !row.target_rh_pct.trim() ||
        Number.isNaN(tRh) ||
        tRh < 0 ||
        tRh > 100 ||
        !row.gutter_per_span.trim() ||
        Number.isNaN(gutter) ||
        gutter <= 0
      ) {
        hasEmptyCropRow = true;
      }
      if (!Number.isNaN(area) && area >= 0) {
        cropTotalAreaM2 += area;
      }
    });
    if (hasEmptyCropRow) {
      missingFields.add('crop_mix');
      issues.push({
        field: 'crop_mix',
        section: 3,
        message_ko: 'crop_mix 행의 작물명·재배면적·재식밀도·기준 관수량(L/㎡·일)·주야간 목표온도·목표습도·Span당 거터 수를 모두 올바르게 입력해 주세요.',
        message_en: 'Complete crop name, area (m²), density, water (L/plant·day & L/m²·day), day/night temp, target RH, and gutters per span for all crop_mix rows.',
        severity: 'missing',
      });
    } else if (cropTotalAreaM2 <= 0) {
      issues.push({
        field: 'crop_mix',
        section: 3,
        message_ko: '작물 재배면적 합계는 0 m²보다 커야 합니다.',
        message_en: 'Total crop cultivation area must be greater than 0 m².',
        severity: 'logic',
      });
    }
  }

  return { missingFields, issues, cropTotalAreaM2 };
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

export function resolveHvacExportValues(data: SiteFormData): {
  cool_dist_mode: CoolDistMode;
  cool_chiller_share_pct: number;
  chiller_unit_rt: number | null;
  air_hp_unit_rt: number | null;
  hvac_n_plus_1: boolean;
} {
  const mode: CoolDistMode =
    data.cool_dist_mode === 'fcu_chiller' ||
    data.cool_dist_mode === 'air_duct_hp' ||
    data.cool_dist_mode === 'hybrid' ||
    data.cool_dist_mode === 'none'
      ? data.cool_dist_mode
      : 'hybrid';

  if (mode === 'none') {
    return {
      cool_dist_mode: 'none',
      cool_chiller_share_pct: 0,
      chiller_unit_rt: null,
      air_hp_unit_rt: null,
      hvac_n_plus_1: false,
    };
  }

  if (mode === 'fcu_chiller') {
    return {
      cool_dist_mode: 'fcu_chiller',
      cool_chiller_share_pct: 100,
      chiller_unit_rt: toNumOrNull(data.chiller_unit_rt) ?? 50,
      air_hp_unit_rt: null,
      hvac_n_plus_1: Boolean(data.hvac_n_plus_1),
    };
  }

  if (mode === 'air_duct_hp') {
    return {
      cool_dist_mode: 'air_duct_hp',
      cool_chiller_share_pct: 0,
      chiller_unit_rt: null,
      air_hp_unit_rt: toNumOrNull(data.air_hp_unit_rt) ?? 44,
      hvac_n_plus_1: Boolean(data.hvac_n_plus_1),
    };
  }

  const rawShare = toNumOrNull(data.cool_chiller_share_pct);
  const clampedShare =
    rawShare === null ? 70 : Math.min(100, Math.max(0, rawShare));

  return {
    cool_dist_mode: 'hybrid',
    cool_chiller_share_pct: clampedShare,
    chiller_unit_rt: toNumOrNull(data.chiller_unit_rt) ?? 50,
    air_hp_unit_rt: toNumOrNull(data.air_hp_unit_rt) ?? 44,
    hvac_n_plus_1: Boolean(data.hvac_n_plus_1),
  };
}

export function buildExportPayload(data: SiteFormData) {
  const hvacExport = resolveHvacExportValues(data);
  const activeCrops = data.crop_mix.filter(
    (c) =>
      c.crop_name.trim() !== '' ||
      c.area_m2.trim() !== '' ||
      c.plant_density.trim() !== '' ||
      c.water_unit_l_plant_day.trim() !== '' ||
      c.water_l_m2_day.trim() !== '' ||
      c.target_night_temp_c.trim() !== ''
  );
  const cropAreaM2 = activeCrops.reduce((sum, c) => {
    const a = toNumOrNull(c.area_m2);
    return sum + (a !== null && a > 0 ? a : 0);
  }, 0);
  const presetSpec = REGION_PRESETS.find((p) => p.key === data.region_preset);
  const resolvedStructCode =
    data.ref_design_code && data.ref_design_code !== 'ALL'
      ? data.ref_design_code
      : presetSpec?.design_code ?? '';

  return {
    schema_version: '2.1',
    form_type: 'greenhouse_pre_feed_site_input',
    exported_at: new Date().toISOString(),
    // 01
    geo_site_name: data.geo_site_name.trim(),
    ref_design_code: data.ref_design_code,
    struct_design_code: resolvedStructCode,
    region_preset: data.region_preset,
    W_site: toNumOrNull(data.W_site),
    L_site: toNumOrNull(data.L_site),
    gh_area_m2: toNumOrNull(data.gh_area_m2),
    crop_area_m2: Math.round(cropAreaM2 * 100) / 100,
    elevation_m: toNumOrNull(data.elevation_m),
    water_reg_flag: Boolean(data.water_reg_flag),
    // 02
    geo_wind_ms: toNumOrNull(data.geo_wind_ms),
    geo_snow_kpa: toNumOrNull(data.geo_snow_kpa),
    wind_snow_code_source: data.wind_snow_code_source.trim(),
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
    crop_mix: activeCrops.map((c) => {
      const resolvedName =
        c.preset_key === 'custom'
          ? c.crop_name.trim()
          : CROP_PRESETS[c.preset_key]?.label || c.crop_name.trim();
      const areaNum = toNumOrNull(c.area_m2);
      const areaHa =
        areaNum !== null ? Math.round((areaNum / 10000) * 10000) / 10000 : null;
      const ratioPct =
        cropAreaM2 > 0 && areaNum !== null
          ? Math.round((areaNum / cropAreaM2) * 1000) / 10
          : null;
      return {
        preset_key: c.preset_key,
        name: resolvedName,
        crop_name: resolvedName,
        area_m2: areaNum,
        area_ha: areaHa,
        area_ratio_pct: ratioPct,
        density: toNumOrNull(c.plant_density),
        plant_density: toNumOrNull(c.plant_density),
        water_l_plant: toNumOrNull(c.water_unit_l_plant_day),
        water_unit_l_plant_day: toNumOrNull(c.water_unit_l_plant_day),
        water_l_m2_day: toNumOrNull(c.water_l_m2_day),
        target_temp_heat_c: toNumOrNull(c.target_night_temp_c),
        target_night_temp_c: toNumOrNull(c.target_night_temp_c),
        target_day_temp_c: toNumOrNull(c.target_day_temp_c),
        target_rh_pct: toNumOrNull(c.target_rh_pct),
        gutter_per_span: toNumOrNull(c.gutter_per_span),
        load_kpa_per_gutter: toNumOrNull(c.load_kpa_per_gutter),
        is_default_preset: isCropPresetDefault(c),
      };
    }),
    // 04
    arch_span_m: toNumOrNull(data.arch_span_m),
    arch_section_m: toNumOrNull(data.arch_section_m),
    eave_height_m: toNumOrNull(data.eave_height_m),
    roof_height_m: toNumOrNull(data.roof_height_m),
    arch_gutter_per_span: toNumOrNull(data.arch_gutter_per_span),
    arch_gutter_orthogonal: toNumOrNull(data.arch_gutter_orthogonal),
    load_dead_kpa: toNumOrNull(data.load_dead_kpa),
    ref_ll_crop_kpa: toNumOrNull(data.ref_ll_crop_kpa),
    load_crop_kpa: toNumOrNull(data.ref_ll_crop_kpa),
    load_maint_kpa: toNumOrNull(data.load_maint_kpa),
    gust_factor: toNumOrNull(data.gust_factor),
    // 05
    water_source_type: data.water_source_type,
    water_dechlor_needed: Boolean(data.water_dechlor_needed),
    water_ro_needed: Boolean(data.water_ro_needed),
    rain_capture_share_pct: (() => {
      const n = toNumOrNull(data.rain_capture_share_pct);
      if (n === null) return 40;
      return Math.min(100, Math.max(0, n));
    })(),
    drain_reuse_pct: (() => {
      const n = toNumOrNull(data.drain_reuse_pct);
      if (n === null) return 85;
      return Math.min(100, Math.max(0, n));
    })(),
    drain_steril_method: data.drain_steril_method,
    ref_raw_buffer_days: toNumOrNull(data.ref_raw_buffer_days),
    ref_runoff_coeff: toNumOrNull(data.ref_runoff_coeff),
    ref_first_flush_mm: toNumOrNull(data.ref_first_flush_mm),
    mep_rain_pond_m3: toNumOrNull(data.mep_rain_pond_m3),
    ref_irrig_hours_day: toNumOrNull(data.ref_irrig_hours_day),
    ref_pump_safety_factor: toNumOrNull(data.ref_pump_safety_factor),
    ref_pipe_max_vel_ms: toNumOrNull(data.ref_pipe_max_vel_ms),
    // 06
    cool_dist_mode: hvacExport.cool_dist_mode,
    cool_chiller_share_pct: hvacExport.cool_chiller_share_pct,
    chiller_unit_rt: hvacExport.chiller_unit_rt,
    air_hp_unit_rt: hvacExport.air_hp_unit_rt,
    hvac_n_plus_1: hvacExport.hvac_n_plus_1,
    ref_t_in_cool_c: toNumOrNull(data.ref_t_in_cool_c),
    ref_rh_in_cool_pct: toNumOrNull(data.ref_rh_in_cool_pct),
    ref_t_target_cool_c: toNumOrNull(data.ref_t_target_cool_c),
    ref_rh_target_cool_pct: toNumOrNull(data.ref_rh_target_cool_pct),
    ref_screen1_shade_ratio: toNumOrNull(data.ref_screen1_shade_ratio),
    ref_tau_glass: toNumOrNull(data.ref_tau_glass),
    ref_f_heat: toNumOrNull(data.ref_f_heat),
    q_cond_sensible_wm2: toNumOrNull(data.q_cond_sensible_wm2),
    ref_crop_transp_wm2: toNumOrNull(data.ref_crop_transp_wm2),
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
    ['02. Weather & Soil', 'wind_snow_code_source', lang === 'ko' ? '풍속·적설 설계 규준 출처' : 'Wind & Snow Code Source', data.wind_snow_code_source, 'TEXT'],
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
  const totalCropAreaCsv = data.crop_mix.reduce((sum, c) => {
    const a = Number(c.area_m2);
    return sum + (Number.isFinite(a) && a > 0 ? a : 0);
  }, 0);
  rows.push(['03. Crop Mix', 'crop_area_m2', lang === 'ko' ? '활성 작물 구획 합산 면적' : 'Active Crop Cultivation Area Total', String(Math.round(totalCropAreaCsv * 100) / 100), 'm2']);
  data.crop_mix.forEach((c, idx) => {
    const resolvedName =
      c.preset_key === 'custom'
        ? c.crop_name.trim()
        : CROP_PRESETS[c.preset_key]?.label || c.crop_name.trim();
    if (resolvedName || c.area_m2.trim()) {
      const aNum = Number(c.area_m2);
      const pctStr =
        totalCropAreaCsv > 0 && Number.isFinite(aNum)
          ? ((aNum / totalCropAreaCsv) * 100).toFixed(1)
          : '';
      rows.push(['03. Crop Mix', `crop_mix[${idx}].preset_key`, `Crop ${idx + 1} Preset Key`, c.preset_key, '-']);
      rows.push(['03. Crop Mix', `crop_mix[${idx}].crop_name`, `Crop ${idx + 1} Name`, resolvedName, '-']);
      rows.push(['03. Crop Mix', `crop_mix[${idx}].area_m2`, `Crop ${idx + 1} Area`, c.area_m2.trim(), 'm2']);
      rows.push(['03. Crop Mix', `crop_mix[${idx}].area_ratio_pct`, `Crop ${idx + 1} Area Ratio`, pctStr, '%']);
      rows.push(['03. Crop Mix', `crop_mix[${idx}].plant_density`, `Crop ${idx + 1} Plant Density`, c.plant_density.trim(), 'plants/m2']);
      rows.push(['03. Crop Mix', `crop_mix[${idx}].water_unit_l_plant_day`, `Crop ${idx + 1} Water Unit`, c.water_unit_l_plant_day.trim(), 'L/plant*day']);
      rows.push(['03. Crop Mix', `crop_mix[${idx}].water_l_m2_day`, `Crop ${idx + 1} Daily Water (m2)`, c.water_l_m2_day.trim(), 'L/m2*day']);
      rows.push(['03. Crop Mix', `crop_mix[${idx}].target_night_temp_c`, `Crop ${idx + 1} Target Night Temp`, c.target_night_temp_c.trim(), 'degC']);
      rows.push(['03. Crop Mix', `crop_mix[${idx}].target_day_temp_c`, `Crop ${idx + 1} Target Day Temp`, c.target_day_temp_c.trim(), 'degC']);
      rows.push(['03. Crop Mix', `crop_mix[${idx}].target_rh_pct`, `Crop ${idx + 1} Target RH`, c.target_rh_pct.trim(), '%']);
      rows.push(['03. Crop Mix', `crop_mix[${idx}].gutter_per_span`, `Crop ${idx + 1} Gutters per Span`, c.gutter_per_span.trim(), 'rows/span']);
      rows.push(['03. Crop Mix', `crop_mix[${idx}].load_kpa_per_gutter`, `Crop ${idx + 1} Load per Gutter`, c.load_kpa_per_gutter.trim(), 'kN/m2*row']);
    }
  });

  // 04 ~ 07
  rows.push(
    ['04. Structure & Loads', 'arch_span_m', lang === 'ko' ? '스팬 폭' : 'Arch Span Width', data.arch_span_m, 'm'],
    ['04. Structure & Loads', 'arch_section_m', lang === 'ko' ? '섹션 간격' : 'Bay / Section Spacing', data.arch_section_m, 'm'],
    ['04. Structure & Loads', 'eave_height_m', lang === 'ko' ? '측고' : 'Eave Height', data.eave_height_m, 'm'],
    ['04. Structure & Loads', 'roof_height_m', lang === 'ko' ? '지붕고' : 'Roof Ridge Height', data.roof_height_m, 'm'],
    ['04. Structure & Loads', 'arch_gutter_per_span', lang === 'ko' ? 'Span당 재배 거터 수 (공란=AUTO)' : 'Gutters per Span (blank=AUTO)', data.arch_gutter_per_span, 'rows/span'],
    ['04. Structure & Loads', 'arch_gutter_orthogonal', lang === 'ko' ? '거터-트러스 직교 여부' : 'Gutter-Truss Orthogonal', data.arch_gutter_orthogonal, '1=Orth/0=Par'],
    ['04. Structure & Loads', 'load_dead_kpa', lang === 'ko' ? '고정하중 기준' : 'Dead Load', data.load_dead_kpa, 'kN/m2'],
    ['04. Structure & Loads', 'ref_ll_crop_kpa', lang === 'ko' ? '작물하중 기준 (공란=AUTO)' : 'Crop Load (blank=AUTO)', data.ref_ll_crop_kpa, 'kN/m2'],
    ['04. Structure & Loads', 'load_maint_kpa', lang === 'ko' ? '유지보수 활하중 기준' : 'Maintenance Live Load', data.load_maint_kpa, 'kN/m2'],
    ['04. Structure & Loads', 'gust_factor', lang === 'ko' ? '돌풍 계수' : 'Gust Factor', data.gust_factor, '-'],

    ['05. Plumbing & Rainwater', 'water_source_type', lang === 'ko' ? '원수(보충수) 인입원' : 'Makeup Water Source', data.water_source_type, '-'],
    ['05. Plumbing & Rainwater', 'water_dechlor_needed', lang === 'ko' ? '탈염소 전처리 필요 여부' : 'Dechlorination Required', data.water_dechlor_needed ? 'TRUE' : 'FALSE', 'BOOL'],
    ['05. Plumbing & Rainwater', 'water_ro_needed', lang === 'ko' ? 'RO 역삼투 정수 필요 여부' : 'RO Treatment Required', data.water_ro_needed ? 'TRUE' : 'FALSE', 'BOOL'],
    ['05. Plumbing & Rainwater', 'rain_capture_share_pct', lang === 'ko' ? '지붕 우수 포집 활용 목표율' : 'Rainwater Capture Share Target', data.rain_capture_share_pct, '%'],
    ['05. Plumbing & Rainwater', 'drain_reuse_pct', lang === 'ko' ? '배액 재순환 목표율' : 'Drain Recirculation Target', data.drain_reuse_pct, '%'],
    ['05. Plumbing & Rainwater', 'drain_steril_method', lang === 'ko' ? '배액 살균 방식' : 'Drain Sterilization Method', data.drain_steril_method, '-'],
    ['05. Plumbing & Rainwater', 'ref_raw_buffer_days', lang === 'ko' ? '원수 탱크 비상 저류 일수' : 'Raw Water Buffer Days', data.ref_raw_buffer_days, 'days'],
    ['05. Plumbing & Rainwater', 'ref_runoff_coeff', lang === 'ko' ? '지붕 유출 계수' : 'Roof Runoff Coefficient', data.ref_runoff_coeff, '-'],
    ['05. Plumbing & Rainwater', 'ref_first_flush_mm', lang === 'ko' ? '초기우수 배제 두께' : 'First Flush Depth', data.ref_first_flush_mm, 'mm'],
    ['05. Plumbing & Rainwater', 'mep_rain_pond_m3', lang === 'ko' ? '우수저류조 설계 용량' : 'Rainwater Pond Capacity', data.mep_rain_pond_m3, 'm3'],
    ['05. Plumbing & Rainwater', 'ref_irrig_hours_day', lang === 'ko' ? '일일 가동 관수 시간' : 'Daily Irrigation Hours', data.ref_irrig_hours_day, 'h/day'],
    ['05. Plumbing & Rainwater', 'ref_pump_safety_factor', lang === 'ko' ? '관수 펌프 안전율' : 'Pump Safety Factor', data.ref_pump_safety_factor, '-'],
    ['05. Plumbing & Rainwater', 'ref_pipe_max_vel_ms', lang === 'ko' ? '메인 배관 최대 허용 유속' : 'Main Pipe Max Velocity', data.ref_pipe_max_vel_ms, 'm/s'],

    ...(() => {
      const h = resolveHvacExportValues(data);
      return [
        ['06. HVAC & Screen', 'cool_dist_mode', lang === 'ko' ? '냉방·제습 분배 방식' : 'Cooling Distribution Mode', h.cool_dist_mode, '-'] as [string, string, string, string, string],
        ['06. HVAC & Screen', 'cool_chiller_share_pct', lang === 'ko' ? '칠러(FCU) 부하 분담률' : 'Chiller (FCU) Load Share', String(h.cool_chiller_share_pct), '%'] as [string, string, string, string, string],
        ['06. HVAC & Screen', 'chiller_unit_rt', lang === 'ko' ? '히트펌프 칠러 단위 규격' : 'Heat Pump Chiller Unit Spec', h.chiller_unit_rt === null ? '' : String(h.chiller_unit_rt), 'RT'] as [string, string, string, string, string],
        ['06. HVAC & Screen', 'air_hp_unit_rt', lang === 'ko' ? '공기열 히트펌프(VRF) 단위 규격' : 'Air-Source HP (VRF) Unit Spec', h.air_hp_unit_rt === null ? '' : String(h.air_hp_unit_rt), 'RT'] as [string, string, string, string, string],
        ['06. HVAC & Screen', 'hvac_n_plus_1', lang === 'ko' ? 'N+1 이중화(예비기 1대) 반영 여부' : 'N+1 Redundancy (1 Standby Unit)', h.hvac_n_plus_1 ? 'TRUE' : 'FALSE', 'BOOL'] as [string, string, string, string, string],
      ];
    })(),
    ['06. HVAC & Screen', 'ref_t_in_cool_c', lang === 'ko' ? '실내 냉방 설계 온도' : 'Indoor Cooling Design Temp', data.ref_t_in_cool_c, 'degC'],
    ['06. HVAC & Screen', 'ref_rh_in_cool_pct', lang === 'ko' ? '실내 냉방 설계 습도' : 'Indoor Cooling Design RH', data.ref_rh_in_cool_pct, '%'],
    ['06. HVAC & Screen', 'ref_t_target_cool_c', lang === 'ko' ? '냉방 목표 온도' : 'Cooling Target Temp', data.ref_t_target_cool_c, 'degC'],
    ['06. HVAC & Screen', 'ref_rh_target_cool_pct', lang === 'ko' ? '냉방 목표 습도' : 'Cooling Target RH', data.ref_rh_target_cool_pct, '%'],
    ['06. HVAC & Screen', 'ref_screen1_shade_ratio', lang === 'ko' ? '상부 스크린 차광률' : 'Upper Screen Shade Ratio', data.ref_screen1_shade_ratio, '-'],
    ['06. HVAC & Screen', 'ref_tau_glass', lang === 'ko' ? '피복재(유리) 투과율' : 'Glass Transmittance', data.ref_tau_glass, '-'],
    ['06. HVAC & Screen', 'ref_f_heat', lang === 'ko' ? '일사 열획득 전환 계수' : 'Solar Heat Conversion Factor', data.ref_f_heat, '-'],
    ['06. HVAC & Screen', 'q_cond_sensible_wm2', lang === 'ko' ? '외피 전도 현열 부하' : 'Envelope Conduction Sensible Load', data.q_cond_sensible_wm2, 'W/m2'],
    ['06. HVAC & Screen', 'ref_crop_transp_wm2', lang === 'ko' ? '작물 증산 잠열 부하' : 'Crop Transpiration Latent Load', data.ref_crop_transp_wm2, 'W/m2'],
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

  const validCropPresets = new Set<string>(CROP_PRESET_ORDER);
  const wSite = str(obj.W_site);
  const lSite = str(obj.L_site);
  let ghArea = str(obj.gh_area_m2);
  if (!ghArea && wSite && lSite) {
    const areaNum = Number(wSite) * Number(lSite);
    if (Number.isFinite(areaNum) && areaNum > 0) ghArea = String(areaNum);
  }

  let cropMix: CropMixItem[] = [];
  if (Array.isArray(obj.crop_mix)) {
    cropMix = obj.crop_mix.map((item, idx) => {
      const rec = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>;
      const rawName = str(rec.name ?? rec.crop_name);
      const rawPresetKey = str(rec.preset_key);
      const presetKey: CropPresetKey = validCropPresets.has(rawPresetKey)
        ? (rawPresetKey as CropPresetKey)
        : inferCropPresetKey(rawName);
      const preset = CROP_PRESETS[presetKey];

      let areaM2 = str(rec.area_m2);
      if (!areaM2 && rec.area_ratio_pct !== undefined && rec.area_ratio_pct !== null) {
        const pctNum = Number(rec.area_ratio_pct);
        const ghNum = Number(ghArea);
        if (Number.isFinite(pctNum) && Number.isFinite(ghNum) && ghNum > 0) {
          areaM2 = String(Math.round((pctNum / 100) * ghNum));
        } else {
          areaM2 = str(rec.area_ratio_pct);
        }
      }

      const density = strOrDefault(rec.density ?? rec.plant_density, preset.density);
      const water = strOrDefault(
        rec.water_l_plant ?? rec.water_unit_l_plant_day,
        preset.water_l_plant
      );
      const computedWaterM2 = (() => {
        const d = Number(density);
        const w = Number(water);
        if (Number.isFinite(d) && Number.isFinite(w) && d >= 0 && w >= 0) {
          return (d * w).toFixed(2);
        }
        return preset.water_l_m2_day;
      })();
      const waterM2 = strOrDefault(rec.water_l_m2_day, computedWaterM2);
      const targetTemp = strOrDefault(
        rec.target_temp_heat_c ?? rec.target_night_temp_c,
        preset.target_temp_heat_c
      );
      const targetDayTemp = strOrDefault(rec.target_day_temp_c, preset.target_day_temp_c);
      const targetRh = strOrDefault(rec.target_rh_pct, preset.target_rh_pct);
      const gutterPerSpan = strOrDefault(
        rec.gutter_per_span,
        String(preset.gutter_per_span)
      );
      const loadPerGutter = strOrDefault(
        rec.load_kpa_per_gutter,
        String(preset.load_kpa_per_gutter)
      );

      return {
        id: `crop-import-${Date.now()}-${idx}`,
        preset_key: presetKey,
        crop_name: presetKey === 'custom' ? rawName : preset.label,
        area_m2: areaM2,
        plant_density: density,
        water_unit_l_plant_day: water,
        water_l_m2_day: waterM2,
        target_night_temp_c: targetTemp,
        target_day_temp_c: targetDayTemp,
        target_rh_pct: targetRh,
        gutter_per_span: gutterPerSpan,
        load_kpa_per_gutter: loadPerGutter,
      };
    });
  }
  if (cropMix.length === 0) {
    cropMix = defaults.crop_mix;
  }

  const resp = (obj.respondent && typeof obj.respondent === 'object'
    ? obj.respondent
    : {}) as Record<string, unknown>;

  const resolvedDesignCode = (validCodes.has(codeRaw) ? codeRaw : 'ALL') as DesignCode;

  return {
    geo_site_name: str(obj.geo_site_name),
    ref_design_code: resolvedDesignCode,
    region_preset: (validPresets.has(presetRaw) ? presetRaw : 'CUSTOM') as RegionPresetKey,
    W_site: wSite,
    L_site: lSite,
    gh_area_m2: ghArea,
    elevation_m: str(obj.elevation_m),
    water_reg_flag:
      obj.water_reg_flag === true || String(obj.water_reg_flag).toUpperCase() === 'TRUE',

    geo_wind_ms: str(obj.geo_wind_ms),
    geo_snow_kpa: str(obj.geo_snow_kpa),
    wind_snow_code_source: strOrDefault(
      obj.wind_snow_code_source,
      getDefaultWindSnowCodeSource(resolvedDesignCode)
    ),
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
    arch_gutter_per_span: str(obj.arch_gutter_per_span),
    arch_gutter_orthogonal: strOrDefault(obj.arch_gutter_orthogonal, defaults.arch_gutter_orthogonal),
    load_dead_kpa: str(obj.load_dead_kpa),
    ref_ll_crop_kpa: str(obj.ref_ll_crop_kpa ?? obj.load_crop_kpa),
    load_maint_kpa: str(obj.load_maint_kpa),
    gust_factor: strOrDefault(obj.gust_factor, defaults.gust_factor),

    water_source_type: ((): WaterSourceType => {
      const w = str(obj.water_source_type);
      if (w === 'municipal' || w === 'groundwater' || w === 'hybrid') return w;
      return 'municipal';
    })(),
    water_dechlor_needed:
      obj.water_dechlor_needed === undefined || obj.water_dechlor_needed === null
        ? true
        : obj.water_dechlor_needed === true ||
          String(obj.water_dechlor_needed).toUpperCase() === 'TRUE',
    water_ro_needed:
      obj.water_ro_needed === true || String(obj.water_ro_needed).toUpperCase() === 'TRUE',
    rain_capture_share_pct: ((): string => {
      const n = Number(obj.rain_capture_share_pct);
      if (
        obj.rain_capture_share_pct !== undefined &&
        obj.rain_capture_share_pct !== null &&
        Number.isFinite(n)
      ) {
        return String(Math.min(100, Math.max(0, n)));
      }
      return defaults.rain_capture_share_pct;
    })(),
    drain_reuse_pct: ((): string => {
      const n = Number(obj.drain_reuse_pct);
      if (
        obj.drain_reuse_pct !== undefined &&
        obj.drain_reuse_pct !== null &&
        Number.isFinite(n)
      ) {
        return String(Math.min(100, Math.max(0, n)));
      }
      return defaults.drain_reuse_pct;
    })(),
    drain_steril_method: ((): DrainSterilMethod => {
      const m = str(obj.drain_steril_method);
      if (m === 'uv_c' || m === 'ozone' || m === 'uv_ozone' || m === 'heat') return m;
      return 'uv_c';
    })(),
    ref_raw_buffer_days: strOrDefault(obj.ref_raw_buffer_days, defaults.ref_raw_buffer_days),
    ref_runoff_coeff: strOrDefault(obj.ref_runoff_coeff, defaults.ref_runoff_coeff),
    ref_first_flush_mm: strOrDefault(obj.ref_first_flush_mm, defaults.ref_first_flush_mm),
    mep_rain_pond_m3: str(obj.mep_rain_pond_m3),
    ref_irrig_hours_day: strOrDefault(obj.ref_irrig_hours_day, defaults.ref_irrig_hours_day),
    ref_pump_safety_factor: strOrDefault(obj.ref_pump_safety_factor, defaults.ref_pump_safety_factor),
    ref_pipe_max_vel_ms: strOrDefault(obj.ref_pipe_max_vel_ms, defaults.ref_pipe_max_vel_ms),

    cool_dist_mode: ((): CoolDistMode => {
      const m = str(obj.cool_dist_mode);
      if (m === 'fcu_chiller' || m === 'air_duct_hp' || m === 'hybrid' || m === 'none') return m;
      return 'hybrid';
    })(),
    cool_chiller_share_pct: ((): string => {
      const m = str(obj.cool_dist_mode);
      if (m === 'none' || m === 'air_duct_hp') return '0';
      if (m === 'fcu_chiller') return '100';
      const n = Number(obj.cool_chiller_share_pct);
      if (obj.cool_chiller_share_pct !== undefined && obj.cool_chiller_share_pct !== null && Number.isFinite(n)) {
        return String(Math.min(100, Math.max(0, n)));
      }
      return defaults.cool_chiller_share_pct;
    })(),
    chiller_unit_rt: ((): string => {
      const raw = str(obj.chiller_unit_rt).trim();
      if (CHILLER_UNIT_RT_OPTIONS.some((o) => o.value === raw)) return raw;
      return defaults.chiller_unit_rt;
    })(),
    air_hp_unit_rt: ((): string => {
      const raw = str(obj.air_hp_unit_rt).trim();
      if (AIR_HP_UNIT_RT_OPTIONS.some((o) => o.value === raw)) return raw;
      return defaults.air_hp_unit_rt;
    })(),
    hvac_n_plus_1: ((): boolean => {
      const m = str(obj.cool_dist_mode);
      if (m === 'none') return false;
      if (obj.hvac_n_plus_1 === undefined || obj.hvac_n_plus_1 === null) return true;
      return obj.hvac_n_plus_1 === true || String(obj.hvac_n_plus_1).toUpperCase() === 'TRUE';
    })(),

    ref_t_in_cool_c: strOrDefault(obj.ref_t_in_cool_c, defaults.ref_t_in_cool_c),
    ref_rh_in_cool_pct: strOrDefault(obj.ref_rh_in_cool_pct, defaults.ref_rh_in_cool_pct),
    ref_t_target_cool_c: strOrDefault(obj.ref_t_target_cool_c, defaults.ref_t_target_cool_c),
    ref_rh_target_cool_pct: strOrDefault(obj.ref_rh_target_cool_pct, defaults.ref_rh_target_cool_pct),
    ref_screen1_shade_ratio: strOrDefault(obj.ref_screen1_shade_ratio, defaults.ref_screen1_shade_ratio),
    ref_tau_glass: strOrDefault(obj.ref_tau_glass, defaults.ref_tau_glass),
    ref_f_heat: strOrDefault(obj.ref_f_heat, defaults.ref_f_heat),
    q_cond_sensible_wm2: strOrDefault(obj.q_cond_sensible_wm2, defaults.q_cond_sensible_wm2),
    ref_crop_transp_wm2: strOrDefault(obj.ref_crop_transp_wm2, defaults.ref_crop_transp_wm2),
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
