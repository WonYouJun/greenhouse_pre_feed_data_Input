import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Globe,
  Info,
  Lock,
  Plus,
  Printer,
  RotateCcw,
  Snowflake,
  Sun,
  Trash2,
  Unlock,
  Upload,
} from 'lucide-react';
import {
  AGREEN_A1_PRESET,
  AGREEN_A1_REGION_PRESET_ID,
  AIR_HP_UNIT_RT_OPTIONS,
  CHILLER_UNIT_RT_OPTIONS,
  COOL_DIST_MODE_OPTIONS,
  CROP_PRESETS,
  CROP_PRESET_ORDER,
  DESIGN_CODE_OPTIONS,
  DRAIN_STERIL_METHOD_OPTIONS,
  FIELD_DEFAULTS,
  GLASS_AR_BASE_TAU_MAP,
  GLASS_AR_COATING_OPTIONS,
  GLASS_TYPE_OPTIONS,
  GUTTER_ORTHOGONAL_OPTIONS,
  REGION_PRESETS,
  SCREEN_LAYER_KEYS,
  SECONDARY_MEMBER_SPEC_PRESETS,
  SOIL_TYPE_OPTIONS,
  WATER_SOURCE_OPTIONS,
  adjustCropAreaOnEdit,
  buildCsvContent,
  buildExportPayload,
  calcRecommendedTrussHeightM,
  cloneTargetEnv,
  computeAggregateTargetEnv,
  computeAutoStructCropValues,
  computeAutoStructuralSpecs,
  countFilledScreenLayers,
  createCropFromPreset,
  createDefaultFormData,
  createEmptyScreenConfig,
  distributeCropAreasEqually,
  getCropRowLoadKpa,
  getDefaultWindSnowCodeSource,
  getFilteredPresetGroups,
  getFilteredPresets,
  getStructuralCatalogByDesignCode,
  inferCropPresetKey,
  isCropPresetDefault,
  parseImportedJsonWithMeta,
  parsePositiveArea,
  rebalanceCropAreasOnSiteAreaChange,
  sanitizeFileSlug,
  validateFormData,
  type CoolDistMode,
  type CropPresetKey,
  type DesignCode,
  type DrainSterilMethod,
  type GlassArCoating,
  type GlassType,
  type ImportMigrationMeta,
  type Lang,
  type RainSourceType,
  type RegionPresetKey,
  type ScreenLayerConfig,
  type ScreenLayerKey,
  type SiteFormData,
  type TargetEnvSlotKey,
  type SoilTypeKey,
  type WaterSourceType,
} from './data/formSchema';
import {
  FIELD_SPECS,
  UI_COPY,
  formatDisplayCodeText,
  getDisplayFieldCode,
  getFieldText,
} from './data/i18n';
import { ExtendedModules } from './components/ExtendedModules';

type FieldKey = keyof typeof FIELD_SPECS;

interface FieldRowProps {
  fieldKey: FieldKey;
  lang: Lang;
  isMissing: boolean;
  isLocked?: boolean;
  isDisabled?: boolean;
  disabledBadge?: string;
  isDefaultActive?: boolean;
  defaultBadgeText?: string;
  isAutoOptional?: boolean;
  isOverrideActive?: boolean;
  overrideBadgeText?: string;
  autoBadgeText?: string;
  children: React.ReactNode;
  printOptions?: string[];
  selectedValue?: string;
}

function FieldRow({
  fieldKey,
  lang,
  isMissing,
  isLocked = false,
  isDisabled = false,
  disabledBadge,
  isDefaultActive = false,
  defaultBadgeText,
  isAutoOptional = false,
  isOverrideActive = false,
  overrideBadgeText,
  autoBadgeText,
  children,
  printOptions,
  selectedValue,
}: FieldRowProps) {
  const f = getFieldText(fieldKey, lang);
  const t = UI_COPY[lang];

  return (
    <div
      className={`print-field-row grid grid-cols-1 md:grid-cols-[245px_230px_76px_1fr] gap-2.5 md:gap-3 items-start pb-3.5 border-b border-slate-100 last:border-b-0 last:pb-0 transition-opacity ${
        isDisabled ? 'opacity-60' : ''
      }`}
    >
      <div className="flex flex-col gap-0.5 pt-1.5">
        <div className="flex items-center gap-1.5 flex-wrap">
          <label
            htmlFor={`field-${fieldKey}`}
            className={`text-[13.5px] font-semibold leading-snug ${
              isDisabled ? 'text-slate-500' : 'text-slate-900'
            }`}
          >
            {f.label}
          </label>
          {isDefaultActive && !isDisabled && !isOverrideActive && (
            <span className="no-print font-mono text-[10px] font-semibold px-1.5 py-0.5 rounded-[3px] border border-[#0f4c5c]/30 bg-[#eef6f8] text-[#0f4c5c] leading-none">
              {defaultBadgeText ?? t.defaultBadge}
            </span>
          )}
          {isAutoOptional && !isOverrideActive && (
            <span className="no-print font-mono text-[10px] font-semibold px-1.5 py-0.5 rounded-[3px] border border-[#0f4c5c]/30 bg-[#eef6f8] text-[#0f4c5c] leading-none">
              {autoBadgeText ?? t.autoBadge}
            </span>
          )}
          {isOverrideActive && (
            <span className="no-print font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-[3px] border border-amber-400 bg-amber-50 text-amber-800 leading-none">
              {overrideBadgeText ?? t.overrideBadge}
            </span>
          )}
          {isDisabled && disabledBadge && (
            <span className="font-mono text-[10px] font-semibold px-1.5 py-0.5 rounded-[3px] border border-slate-300 bg-slate-100 text-slate-600 leading-none">
              {disabledBadge}
            </span>
          )}
        </div>
        <span className="font-mono text-[11.5px] text-slate-500 flex items-center gap-1.5">
          {getDisplayFieldCode(fieldKey)}
          {isLocked && <Lock className="w-3 h-3 text-slate-400 no-print" aria-hidden="true" />}
        </span>
      </div>

      <div className="flex flex-col gap-1">
        {children}
        {printOptions && printOptions.length > 0 && (
          <div className="print-only text-[7.5pt] text-slate-600 mt-0.5 leading-tight">
            {t.printSelectChoicesLabel}:{' '}
            {printOptions
              .map((opt) => `${selectedValue === opt ? '[v]' : '[ ]'} ${opt}`)
              .join('  ')}
          </div>
        )}
      </div>

      <div className="print-unit h-[38px] flex items-center justify-center font-mono text-xs font-semibold text-[#0f4c5c] bg-slate-100 rounded-md px-2 w-fit md:w-full tabular-nums">
        {f.unit}
      </div>

      <div className="flex flex-col gap-1 pt-1.5">
        <span className={`text-[12.5px] leading-snug ${isDisabled ? 'text-slate-500' : 'text-slate-600'}`}>
          {f.guide}
        </span>
        {isDisabled && disabledBadge && (
          <span className="no-print text-[11.5px] font-semibold text-slate-500">
            {disabledBadge}
          </span>
        )}
        {isMissing && !isDisabled && (
          <span className="no-print inline-flex items-center gap-1 text-xs font-semibold text-amber-700">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            {t.missingTag}
          </span>
        )}
      </div>
    </div>
  );
}

const STORAGE_KEY = 'greenhouse_prefeed_site_input_v2';

function loadInitialFormData(): SiteFormData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return parseImportedJsonWithMeta(parsed).data;
    }
  } catch {
    // Fallback cleanly to defaults
  }
  return createDefaultFormData();
}

export default function App() {
  const [lang, setLang] = useState<Lang>('ko');
  const [formData, setFormData] = useState<SiteFormData>(loadInitialFormData);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [migrationNotice, setMigrationNotice] = useState<ImportMigrationMeta | null>(null);
  const [pendingExport, setPendingExport] = useState<'json' | 'csv' | null>(null);
  const [isSendingJson, setIsSendingJson] = useState(false);
  const [emailSuccessFilename, setEmailSuccessFilename] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const customCropInputRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const toastTimerRef = useRef<number | null>(null);
  const prevHvacRef = useRef<{
    cool_chiller_share_pct: string;
    chiller_unit_rt: string;
    air_hp_unit_rt: string;
    hvac_n_plus_1: boolean;
  }>({
    cool_chiller_share_pct:
      formData.cool_dist_mode === 'hybrid'
        ? formData.cool_chiller_share_pct || FIELD_DEFAULTS.cool_chiller_share_pct!
        : FIELD_DEFAULTS.cool_chiller_share_pct!,
    chiller_unit_rt: formData.chiller_unit_rt || FIELD_DEFAULTS.chiller_unit_rt!,
    air_hp_unit_rt: formData.air_hp_unit_rt || FIELD_DEFAULTS.air_hp_unit_rt!,
    hvac_n_plus_1:
      formData.cool_dist_mode === 'none' ? true : Boolean(formData.hvac_n_plus_1),
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
    } catch {
      // Ignore storage quota / private mode failures
    }
  }, [formData]);

  const t = UI_COPY[lang];

  useEffect(() => {
    document.title = t.brandTitle;
    document.documentElement.lang = lang;
  }, [lang, t.brandTitle]);

  const validation = useMemo(() => validateFormData(formData), [formData]);
  const autoStructCrop = useMemo(
    () => computeAutoStructCropValues(formData.crop_mix),
    [formData.crop_mix]
  );
  const autoStructSpecs = useMemo(
    () => computeAutoStructuralSpecs(formData),
    [
      formData.ref_design_code,
      formData.region_preset,
      formData.arch_span_m,
      formData.arch_section_m,
      formData.arch_truss_height_m,
      formData.load_dead_kpa,
      formData.ref_ll_crop_kpa,
      formData.geo_wind_ms,
      formData.geo_snow_kpa,
      formData.gust_factor,
      formData.ref_q_env_kpa,
      formData.ref_fa_col_mpa,
      formData.ref_fa_truss_mpa,
      formData.arch_gutter_hanging,
      formData.crop_mix,
    ]
  );
  const aggregateTargetEnv = useMemo(
    () => computeAggregateTargetEnv(formData.crop_mix),
    [formData.crop_mix]
  );
  const isPresetLocked = formData.region_preset !== 'CUSTOM';
  const filteredPresets = useMemo(
    () => getFilteredPresets(formData.ref_design_code),
    [formData.ref_design_code]
  );
  const filteredPresetGroups = useMemo(
    () => getFilteredPresetGroups(formData.ref_design_code),
    [formData.ref_design_code]
  );
  const activeRegionPreset = useMemo(
    () => REGION_PRESETS.find((p) => p.key === formData.region_preset),
    [formData.region_preset]
  );
  const hasStrawberryCrop = useMemo(
    () =>
      formData.crop_mix.some(
        (c) =>
          c.preset_key === 'strawberry' ||
          inferCropPresetKey(c.crop_name) === 'strawberry'
      ),
    [formData.crop_mix]
  );
  const parsedSpanM = useMemo(() => {
    const n = parseFloat(formData.arch_span_m);
    return Number.isFinite(n) && n > 0 ? n : null;
  }, [formData.arch_span_m]);
  const recommendedTrussHeightM = useMemo(
    () => calcRecommendedTrussHeightM(parsedSpanM ?? 8.0),
    [parsedSpanM]
  );
  const customPreset = REGION_PRESETS[0];

  const showToast = (msg: string, durationMs = 3400) => {
    setToastMsg(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, durationMs);
  };

  const updateField = <K extends keyof SiteFormData>(key: K, value: SiteFormData[K]) => {
    if (
      key === 'cool_chiller_share_pct' ||
      key === 'chiller_unit_rt' ||
      key === 'air_hp_unit_rt' ||
      key === 'hvac_n_plus_1'
    ) {
      prevHvacRef.current = {
        ...prevHvacRef.current,
        [key]: value,
      };
    }
    setFormData((prev) => {
      const next = { ...prev, [key]: value };
      if (key === 'W_site' || key === 'L_site') {
        const w = parseFloat(String(next.W_site));
        const l = parseFloat(String(next.L_site));
        if (!Number.isNaN(w) && !Number.isNaN(l) && w > 0 && l > 0) {
          const areaNum = Math.round(w * l * 100) / 100;
          next.gh_area_m2 = String(areaNum);
          next.crop_mix = rebalanceCropAreasOnSiteAreaChange(next.crop_mix, areaNum);
        }
      } else if (key === 'gh_area_m2') {
        const areaNum = parsePositiveArea(String(value));
        if (areaNum !== null) {
          next.crop_mix = rebalanceCropAreasOnSiteAreaChange(next.crop_mix, areaNum);
        }
      } else if (
        (key === 'geo_rain_2yr_mm' || key === 'geo_rain_10yr_mm') &&
        String(value).trim() !== ''
      ) {
        next.rain_is_official = true;
        next.rain_source = 'MOE_KWRA_2019_APPENDIX_OFFICIAL';
      }
      return next;
    });
  };

  const handleCoolDistModeChange = (nextMode: CoolDistMode) => {
    setFormData((prev) => {
      const saved = { ...prevHvacRef.current };
      if (prev.cool_dist_mode === 'hybrid') {
        saved.cool_chiller_share_pct =
          prev.cool_chiller_share_pct || FIELD_DEFAULTS.cool_chiller_share_pct!;
        saved.chiller_unit_rt = prev.chiller_unit_rt || FIELD_DEFAULTS.chiller_unit_rt!;
        saved.air_hp_unit_rt = prev.air_hp_unit_rt || FIELD_DEFAULTS.air_hp_unit_rt!;
        saved.hvac_n_plus_1 = Boolean(prev.hvac_n_plus_1);
      } else if (prev.cool_dist_mode === 'fcu_chiller') {
        saved.chiller_unit_rt = prev.chiller_unit_rt || FIELD_DEFAULTS.chiller_unit_rt!;
        saved.hvac_n_plus_1 = Boolean(prev.hvac_n_plus_1);
      } else if (prev.cool_dist_mode === 'air_duct_hp') {
        saved.air_hp_unit_rt = prev.air_hp_unit_rt || FIELD_DEFAULTS.air_hp_unit_rt!;
        saved.hvac_n_plus_1 = Boolean(prev.hvac_n_plus_1);
      }
      prevHvacRef.current = saved;

      if (nextMode === 'none') {
        return {
          ...prev,
          cool_dist_mode: 'none',
          cool_chiller_share_pct: '0',
          hvac_n_plus_1: false,
        };
      }
      if (nextMode === 'fcu_chiller') {
        return {
          ...prev,
          cool_dist_mode: 'fcu_chiller',
          cool_chiller_share_pct: '100',
          chiller_unit_rt: saved.chiller_unit_rt,
          hvac_n_plus_1: saved.hvac_n_plus_1,
        };
      }
      if (nextMode === 'air_duct_hp') {
        return {
          ...prev,
          cool_dist_mode: 'air_duct_hp',
          cool_chiller_share_pct: '0',
          air_hp_unit_rt: saved.air_hp_unit_rt,
          hvac_n_plus_1: saved.hvac_n_plus_1,
        };
      }
      return {
        ...prev,
        cool_dist_mode: 'hybrid',
        cool_chiller_share_pct: saved.cool_chiller_share_pct,
        chiller_unit_rt: saved.chiller_unit_rt,
        air_hp_unit_rt: saved.air_hp_unit_rt,
        hvac_n_plus_1: saved.hvac_n_plus_1,
      };
    });
  };

  const handleDesignCodeChange = (code: DesignCode) => {
    const allowed = getFilteredPresets(code);
    setFormData((prev) => {
      const stillAllowed = allowed.some((p) => p.key === prev.region_preset);
      const nextPreset = stillAllowed ? prev.region_preset : 'CUSTOM';
      const presetSpec = REGION_PRESETS.find((p) => p.key === nextPreset);
      const resolvedCode =
        code !== 'ALL' ? code : presetSpec?.design_code ?? prev.ref_design_code;
      return {
        ...prev,
        ref_design_code: code,
        region_preset: nextPreset,
        wind_snow_code_source: getDefaultWindSnowCodeSource(resolvedCode),
      };
    });
  };

  const sanitizePresetNumericString = (raw: string | undefined): string => {
    if (raw === undefined || raw === null) return '';
    const trimmed = String(raw).trim();
    if (trimmed === '' || trimmed.toLowerCase() === 'nan') return '';
    const n = Number(trimmed);
    return Number.isFinite(n) ? trimmed : '';
  };

  const handlePresetChange = (presetKey: RegionPresetKey) => {
    const preset = REGION_PRESETS.find((p) => p.key === presetKey);
    setFormData((prev) => {
      if (!preset || !preset.values) {
        return { ...prev, region_preset: presetKey };
      }
      const nextCode =
        prev.ref_design_code === '' && preset.design_code
          ? preset.design_code
          : prev.ref_design_code;
      const sourceCode = preset.design_code ?? nextCode;
      const nextRainSource: RainSourceType =
        preset.rain_source ?? 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL';
      const nextRainIsOfficial = preset.rain_is_official ?? false;
      const safeValues = {
        ...preset.values,
        elevation_m: sanitizePresetNumericString(preset.values.elevation_m),
        geo_wind_ms: sanitizePresetNumericString(preset.values.geo_wind_ms),
        geo_snow_kpa: sanitizePresetNumericString(preset.values.geo_snow_kpa),
        geo_rain_2yr_mm: sanitizePresetNumericString(preset.values.geo_rain_2yr_mm),
        geo_rain_10yr_mm: sanitizePresetNumericString(preset.values.geo_rain_10yr_mm),
        geo_temp_min_c: sanitizePresetNumericString(preset.values.geo_temp_min_c),
        geo_temp_max_c: sanitizePresetNumericString(preset.values.geo_temp_max_c),
        design_summer_temp_c: sanitizePresetNumericString(preset.values.design_summer_temp_c),
        design_summer_rh_pct: sanitizePresetNumericString(preset.values.design_summer_rh_pct),
        max_solar_wm2: sanitizePresetNumericString(preset.values.max_solar_wm2),
        design_winter_min_temp_c: sanitizePresetNumericString(preset.values.design_winter_min_temp_c),
      };
      return {
        ...prev,
        region_preset: presetKey,
        ref_design_code: nextCode,
        wind_snow_code_source: getDefaultWindSnowCodeSource(sourceCode),
        ...safeValues,
        rain_source: nextRainSource,
        rain_is_official: nextRainIsOfficial,
        proxy_station_id: preset.proxy_station_id ?? null,
        rain_source_ref: '',
        ...(preset.rain_annual_mm !== undefined
          ? { wb_annual_rain_mm: String(preset.rain_annual_mm) }
          : {}),
        ...(preset.rain_days !== undefined
          ? { wb_rain_days_yr: String(preset.rain_days) }
          : {}),
        ...(preset.tariffDefaults ?? {}),
      };
    });
  };

  const handleRainOfficialToggle = (checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      rain_is_official: checked,
      rain_source: checked
        ? 'MOE_KWRA_2019_APPENDIX_OFFICIAL'
        : 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    }));
  };

  const handleApplyAgreenPreset = () => {
    const regionSpec = REGION_PRESETS.find((p) => p.key === AGREEN_A1_REGION_PRESET_ID);
    const regionCode = regionSpec?.design_code ?? 'KDS_41_12_00';
    setFormData((prev) => ({
      ...prev,
      ref_design_code: regionCode,
      region_preset: AGREEN_A1_REGION_PRESET_ID,
      wind_snow_code_source: getDefaultWindSnowCodeSource(regionCode),
      ...(regionSpec?.values ?? {}),
      rain_source: regionSpec?.rain_source ?? 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
      rain_is_official: regionSpec?.rain_is_official ?? false,
      proxy_station_id: regionSpec?.proxy_station_id ?? null,
      rain_source_ref: '',
      ...AGREEN_A1_PRESET,
      crop_mix: [
        createCropFromPreset('tomato', '19656', `crop-agreen-a1-${Date.now()}`),
      ],
    }));
    showToast(t.agreenPresetToast, 4500);
  };

  const handleAddCrop = () => {
    setFormData((prev) => {
      const ghNum = parsePositiveArea(prev.gh_area_m2);
      const nextCrops = [
        ...prev.crop_mix,
        createCropFromPreset('paprika', ghNum !== null ? '0' : '10000'),
      ];
      return {
        ...prev,
        crop_mix:
          ghNum !== null ? distributeCropAreasEqually(nextCrops, ghNum) : nextCrops,
      };
    });
  };

  const handleRemoveCrop = (id: string) => {
    setFormData((prev) => {
      if (prev.crop_mix.length <= 1) return prev;
      const remaining = prev.crop_mix.filter((c) => c.id !== id);
      const ghNum = parsePositiveArea(prev.gh_area_m2);
      return {
        ...prev,
        crop_mix:
          ghNum !== null
            ? rebalanceCropAreasOnSiteAreaChange(remaining, ghNum)
            : remaining,
      };
    });
  };

  const handleEqualSplitCrops = () => {
    const ghNum = parsePositiveArea(formData.gh_area_m2);
    if (ghNum === null) return;
    setFormData((prev) => ({
      ...prev,
      crop_mix: distributeCropAreasEqually(prev.crop_mix, ghNum),
    }));
    showToast(t.cropEqualSplitToast);
  };

  const handleProportionalFitCrops = () => {
    const ghNum = parsePositiveArea(formData.gh_area_m2);
    if (ghNum === null) return;
    setFormData((prev) => ({
      ...prev,
      crop_mix: rebalanceCropAreasOnSiteAreaChange(prev.crop_mix, ghNum),
    }));
    showToast(t.cropProportionalFitToast);
  };

  const handleCropPresetChange = (id: string, presetKey: CropPresetKey) => {
    const preset = CROP_PRESETS[presetKey] || CROP_PRESETS.custom;
    setFormData((prev) => ({
      ...prev,
      crop_mix: prev.crop_mix.map((row) => {
        if (row.id !== id) return row;
        const nextEnv = cloneTargetEnv(preset.target_env);
        return {
          ...row,
          preset_key: presetKey,
          crop_name:
            presetKey === 'custom'
              ? row.preset_key === 'custom'
                ? row.crop_name
                : ''
              : preset.label,
          plant_density: preset.density,
          water_unit_l_plant_day: preset.water_l_plant,
          water_l_m2_day: preset.water_l_m2_day,
          target_night_temp_c: nextEnv.winter_night_min.temp_c,
          target_day_temp_c: nextEnv.summer_day.temp_c,
          target_rh_pct: nextEnv.summer_day.rh_pct,
          target_env: nextEnv,
          gutter_per_span: String(preset.gutter_per_span),
          load_kpa_per_gutter: String(preset.load_kpa_per_gutter),
        };
      }),
    }));

    if (presetKey === 'custom') {
      window.requestAnimationFrame(() => {
        customCropInputRefs.current[id]?.focus();
      });
    }
  };

  const handleCropTargetEnvChange = (
    id: string,
    slot: TargetEnvSlotKey,
    field: 'temp_c' | 'rh_pct',
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      crop_mix: prev.crop_mix.map((row) => {
        if (row.id !== id) return row;
        const presetEnv =
          CROP_PRESETS[row.preset_key]?.target_env ?? CROP_PRESETS.custom.target_env;
        const baseEnv = cloneTargetEnv({
          ...presetEnv,
          ...row.target_env,
        });
        const nextEnv = {
          ...baseEnv,
          [slot]: {
            ...baseEnv[slot],
            [field]: value,
          },
        };
        return {
          ...row,
          target_env: nextEnv,
          target_night_temp_c: nextEnv.winter_night_min.temp_c,
          target_day_temp_c: nextEnv.summer_day.temp_c,
          target_rh_pct: nextEnv.summer_day.rh_pct,
        };
      }),
    }));
  };

  const handleCropPredawnOptionChange = (
    id: string,
    patch: { winter_predawn_enabled?: boolean; winter_predawn_lead_min?: string }
  ) => {
    setFormData((prev) => ({
      ...prev,
      crop_mix: prev.crop_mix.map((row) => {
        if (row.id !== id) return row;
        const presetEnv =
          CROP_PRESETS[row.preset_key]?.target_env ?? CROP_PRESETS.custom.target_env;
        const baseEnv = cloneTargetEnv({
          ...presetEnv,
          ...row.target_env,
        });
        return {
          ...row,
          target_env: {
            ...baseEnv,
            ...patch,
          },
        };
      }),
    }));
  };

  const handleCropChange = (
    id: string,
    field:
      | 'crop_name'
      | 'area_m2'
      | 'plant_density'
      | 'water_unit_l_plant_day'
      | 'water_l_m2_day'
      | 'target_night_temp_c'
      | 'target_day_temp_c'
      | 'target_rh_pct'
      | 'gutter_per_span'
      | 'load_kpa_per_gutter',
    value: string
  ) => {
    setFormData((prev) => {
      if (field === 'area_m2') {
        const ghNum = parsePositiveArea(prev.gh_area_m2);
        return {
          ...prev,
          crop_mix: adjustCropAreaOnEdit(prev.crop_mix, id, value, ghNum),
        };
      }
      return {
        ...prev,
        crop_mix: prev.crop_mix.map((row) => {
          if (row.id !== id) return row;
          const nextRow = { ...row, [field]: value };
          if (field === 'plant_density' || field === 'water_unit_l_plant_day') {
            const d = parseFloat(nextRow.plant_density);
            const w = parseFloat(nextRow.water_unit_l_plant_day);
            if (Number.isFinite(d) && Number.isFinite(w) && d >= 0 && w >= 0) {
              nextRow.water_l_m2_day = (d * w).toFixed(2);
            }
          }
          return nextRow;
        }),
      };
    });
  };

  const handleScreenChange = (
    layerKey: ScreenLayerKey,
    field: keyof ScreenLayerConfig,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      screens: {
        ...prev.screens,
        [layerKey]: {
          ...prev.screens[layerKey],
          [field]: value,
        },
      },
    }));
  };

  const handleClearScreens = () => {
    setFormData((prev) => ({
      ...prev,
      screens: createEmptyScreenConfig(),
    }));
  };

  const triggerDownload = (filename: string, content: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const executeExport = async (type: 'json' | 'csv') => {
    const slug = sanitizeFileSlug(formData.geo_site_name);
    if (type === 'json') {
      if (isSendingJson) return;
      const filename = `site_input_${slug}.json`;
      const payload = buildExportPayload(formData);
      triggerDownload(filename, JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');

      setIsSendingJson(true);
      try {
        if (window.location.protocol === 'file:') {
          throw new Error('Local file protocol cannot call /api/send-email');
        }
        const res = await fetch('/api/send-email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            filename,
            payload,
            respondent: payload.respondent,
          }),
        });
        const data = await res.json().catch(() => null);
        if (res.ok && data?.ok) {
          showToast(t.toastSavedAndEmailed);
          setEmailSuccessFilename(filename);
        } else {
          showToast(t.toastSavedLocalEmailFailed);
        }
      } catch {
        showToast(t.toastSavedLocalEmailFailed);
      } finally {
        setIsSendingJson(false);
      }
    } else {
      const filename = `site_input_${slug}.csv`;
      const csv = buildCsvContent(formData, lang);
      triggerDownload(filename, csv, 'text/csv;charset=utf-8');
      showToast(t.toastSavedCsv(filename));
    }
  };

  const handleSaveRequest = (type: 'json' | 'csv') => {
    if (type === 'json' && isSendingJson) return;
    if (validation.issues.length > 0) {
      setPendingExport(type);
      return;
    }
    void executeExport(type);
  };

  const handleJsonImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const { data: restored, meta } = parseImportedJsonWithMeta(parsed);
        prevHvacRef.current = {
          cool_chiller_share_pct:
            restored.cool_dist_mode === 'hybrid'
              ? restored.cool_chiller_share_pct || FIELD_DEFAULTS.cool_chiller_share_pct!
              : FIELD_DEFAULTS.cool_chiller_share_pct!,
          chiller_unit_rt: restored.chiller_unit_rt || FIELD_DEFAULTS.chiller_unit_rt!,
          air_hp_unit_rt: restored.air_hp_unit_rt || FIELD_DEFAULTS.air_hp_unit_rt!,
          hvac_n_plus_1:
            restored.cool_dist_mode === 'none' ? true : Boolean(restored.hvac_n_plus_1),
        };
        setFormData(restored);
        if (meta.isLegacy) {
          setMigrationNotice(meta);
          const verLabel =
            meta.detectedVersion !== null
              ? meta.detectedVersion
              : lang === 'ko'
                ? '버전 미표기'
                : 'unversioned';
          showToast(
            t.legacyMigrationNotice(verLabel, meta.missingGroups, meta.semiClosedDefaultedFalse),
            6500
          );
        } else {
          setMigrationNotice(null);
          showToast(t.toastLoaded);
        }
      } catch {
        showToast(t.toastLoadError);
      }
      e.target.value = '';
    };
    reader.readAsText(file, 'utf-8');
  };

  const handleReset = () => {
    const fresh = createDefaultFormData();
    prevHvacRef.current = {
      cool_chiller_share_pct: FIELD_DEFAULTS.cool_chiller_share_pct!,
      chiller_unit_rt: FIELD_DEFAULTS.chiller_unit_rt!,
      air_hp_unit_rt: FIELD_DEFAULTS.air_hp_unit_rt!,
      hvac_n_plus_1: true,
    };
    setFormData(fresh);
    setMigrationNotice(null);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // Ignore storage failures
    }
    showToast(t.toastReset);
  };

  const applyPresetPatch = (patch: Partial<SiteFormData>, toastMessage: string) => {
    setFormData((prev) => {
      const next = { ...prev, ...patch };
      if (patch.gh_area_m2 !== undefined && patch.crop_mix === undefined) {
        const ghNum = parsePositiveArea(patch.gh_area_m2);
        if (ghNum !== null) {
          next.crop_mix = rebalanceCropAreasOnSiteAreaChange(prev.crop_mix, ghNum);
        }
      }
      return next;
    });
    showToast(toastMessage);
  };

  const isDefaultActive = (key: keyof SiteFormData) => {
    const def = FIELD_DEFAULTS[key];
    return def !== undefined && String(formData[key] ?? '').trim() === def;
  };

  const inputBaseClass = (fieldKey: string, locked = false) => {
    const isMissing = validation.missingFields.has(fieldKey);
    if (locked) {
      return 'print-input w-full h-[38px] px-2.5 rounded-md border border-slate-300 bg-slate-100 text-slate-700 text-[13.5px] cursor-not-allowed focus:outline-none';
    }
    return `print-input w-full h-[38px] px-2.5 rounded-md border text-[13.5px] text-slate-900 bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#0f4c5c]/20 focus:border-[#0f4c5c] ${
      isMissing ? 'border-amber-500 bg-amber-50/40' : 'border-slate-300'
    }`;
  };

  const renderNumberField = (
    key: FieldKey & keyof SiteFormData,
    options?: {
      lockable?: boolean;
      isAutoOptional?: boolean;
      isDefaultOverride?: boolean;
      defaultBadgeText?: string;
      isOverrideActive?: boolean;
    }
  ) => {
    const locked = Boolean(options?.lockable && isPresetLocked);
    return (
      <FieldRow
        key={key}
        fieldKey={key}
        lang={lang}
        isMissing={validation.missingFields.has(key)}
        isLocked={locked}
        isDefaultActive={options?.isDefaultOverride ?? isDefaultActive(key)}
        defaultBadgeText={options?.defaultBadgeText}
        isAutoOptional={Boolean(options?.isAutoOptional)}
        isOverrideActive={Boolean(options?.isOverrideActive)}
      >
        <input
          id={`field-${key}`}
          type="number"
          step="any"
          readOnly={locked}
          value={String(formData[key] ?? '')}
          onChange={(e) => updateField(key, e.target.value as SiteFormData[typeof key])}
          placeholder={getFieldText(key, lang).placeholder}
          className={`${inputBaseClass(key, locked)} font-mono tabular-nums`}
        />
      </FieldRow>
    );
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900">
      {/* Top Bar: 3-Zone Contract */}
      <header className="print-header bg-[#0f4c5c] text-white border-b border-[#09323d]">
        <div className="max-w-[1180px] mx-auto px-6 py-3.5 flex items-center justify-between gap-8">
          <a
            href="#sec-1"
            className="text-[16px] md:text-[17px] font-bold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            {t.brandTitle}
          </a>

          <nav className="no-print hidden lg:flex items-center gap-5 text-[13px] font-medium text-slate-200">
            <a href="#sec-1" className="hover:text-white hover:underline whitespace-nowrap shrink-0">
              {t.nav1}
            </a>
            <a href="#sec-3" className="hover:text-white hover:underline whitespace-nowrap shrink-0">
              {t.nav2}
            </a>
            <a href="#sec-5" className="hover:text-white hover:underline whitespace-nowrap shrink-0">
              {t.nav3}
            </a>
            <a href="#sec-8" className="hover:text-white hover:underline whitespace-nowrap shrink-0">
              {t.nav4}
            </a>
            <a href="#sec-11" className="hover:text-white hover:underline whitespace-nowrap shrink-0">
              {t.nav5}
            </a>
          </nav>
        </div>
      </header>

      <main className="print-container max-w-[1180px] mx-auto px-6 py-6">
        {/* Print-only document header metadata */}
        <div className="print-only text-[8.5pt] text-slate-700 border-b border-slate-300 pb-1.5 mb-3">
          {t.printHeaderNote} | Project Ref:{' '}
          <strong className="font-mono">{formData.geo_site_name.trim() || '____________________'}</strong>
        </div>

        {/* Workspace Toolbar */}
        <div className="no-print bg-white border border-slate-200 rounded-lg px-5 py-3.5 mb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[14px] font-semibold text-slate-900">{t.docSubtitle}</span>
              <span className="inline-flex items-center px-2 py-0.5 rounded bg-[#0f4c5c]/10 border border-[#0f4c5c]/25 text-[11px] font-mono font-semibold text-[#0f4c5c] whitespace-nowrap">
                {t.versionBadge}
              </span>
            </div>
            <p className="text-[12.5px] text-slate-600 mt-0.5">{t.docTagline}</p>
          </div>
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setLang((prev) => (prev === 'ko' ? 'en' : 'ko'))}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-800 whitespace-nowrap cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-[#0f4c5c]" aria-hidden="true" />
              {t.langToggleLabel}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
              {t.resetBtn}
            </button>
          </div>
        </div>

        {/* Legacy JSON Migration Notice Banner */}
        {migrationNotice && (
          <div
            role="status"
            className="no-print rounded-lg border border-sky-300 bg-sky-50 px-4 py-3 mb-5 flex items-start justify-between gap-3 text-[13px] text-sky-950"
          >
            <div className="flex items-start gap-2.5">
              <Info className="w-4 h-4 text-sky-700 mt-0.5 shrink-0" aria-hidden="true" />
              <span className="font-medium">
                {t.legacyMigrationNotice(
                  migrationNotice.detectedVersion !== null
                    ? migrationNotice.detectedVersion
                    : lang === 'ko'
                      ? '버전 미표기'
                      : 'unversioned',
                  migrationNotice.missingGroups,
                  migrationNotice.semiClosedDefaultedFalse
                )}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMigrationNotice(null)}
              className="text-xs font-semibold text-sky-800 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.dismissBtn}
            </button>
          </div>
        )}

        {/* Live Pre-Submission Validation Summary */}
        <div
          className={`no-print rounded-lg border px-4 py-3 mb-5 flex items-start gap-3 text-[13px] ${
            validation.issues.length === 0
              ? 'bg-emerald-50/70 border-emerald-200 text-emerald-900'
              : 'bg-amber-50/80 border-amber-300 text-amber-950'
          }`}
        >
          {validation.issues.length === 0 ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" aria-hidden="true" />
          ) : (
            <AlertTriangle className="w-4 h-4 text-amber-700 mt-0.5 shrink-0" aria-hidden="true" />
          )}
          <div className="font-medium">
            {validation.issues.length === 0
              ? t.validationAllOk
              : t.validationSummaryTitle(validation.issues.length)}
          </div>
        </div>

        {/* 01. Project, Site & Design Code */}
        <section
          id="sec-1"
          className="print-section bg-white border border-slate-200 rounded-lg p-6 mb-5"
        >
          <div className="print-section-head border-b border-slate-200 pb-3 mb-4 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-2.5">
            <div>
              <h2 className="text-[16px] font-bold text-[#0f4c5c]">{t.sec1Title}</h2>
              <p className="text-[13px] text-slate-600 mt-0.5">{t.sec1Desc}</p>
            </div>
            <div className="no-print flex flex-col items-start lg:items-end gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleApplyAgreenPreset}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0f4c5c] hover:bg-[#0b3a46] text-white text-[12px] font-semibold cursor-pointer transition-colors whitespace-nowrap"
              >
                {t.agreenPresetBtn}
              </button>
              <p className="text-[11px] text-slate-500 max-w-[420px] lg:text-right leading-snug">
                {t.agreenPresetMemo}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3.5">
            <FieldRow
              fieldKey="geo_site_name"
              lang={lang}
              isMissing={validation.missingFields.has('geo_site_name')}
            >
              <input
                id="field-geo_site_name"
                type="text"
                value={formData.geo_site_name}
                onChange={(e) => updateField('geo_site_name', e.target.value)}
                placeholder={getFieldText('geo_site_name', lang).placeholder}
                className={inputBaseClass('geo_site_name')}
              />
            </FieldRow>

            <FieldRow
              fieldKey="ref_design_code"
              lang={lang}
              isMissing={validation.missingFields.has('ref_design_code')}
              printOptions={DESIGN_CODE_OPTIONS.filter((o) => o.value !== '').map((o) => o.value)}
              selectedValue={formData.ref_design_code}
            >
              <select
                id="field-ref_design_code"
                value={formData.ref_design_code}
                onChange={(e) => handleDesignCodeChange(e.target.value as DesignCode)}
                className={inputBaseClass('ref_design_code')}
              >
                {DESIGN_CODE_OPTIONS.map((opt) => (
                  <option key={opt.value || 'empty'} value={opt.value}>
                    {lang === 'ko' ? opt.label_ko : opt.label_en}
                  </option>
                ))}
              </select>
            </FieldRow>

            <FieldRow
              fieldKey="region_preset"
              lang={lang}
              isMissing={false}
              printOptions={filteredPresets.map((p) => p.key)}
              selectedValue={formData.region_preset}
            >
              <select
                id="field-region_preset"
                value={formData.region_preset}
                onChange={(e) => handlePresetChange(e.target.value as RegionPresetKey)}
                className={inputBaseClass('region_preset')}
              >
                <option value={customPreset.key}>
                  {lang === 'ko' ? customPreset.label_ko : customPreset.label_en}
                </option>
                {filteredPresetGroups.map(({ group, presets }) => (
                  <optgroup
                    key={group.design_code}
                    label={lang === 'ko' ? group.label_ko : group.label_en}
                  >
                    {presets.map((preset) => (
                      <option key={preset.key} value={preset.key}>
                        {lang === 'ko' ? preset.label_ko : preset.label_en}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </FieldRow>

            {renderNumberField('W_site')}
            {renderNumberField('L_site')}
            {renderNumberField('gh_area_m2')}
            {renderNumberField('elevation_m')}

            <FieldRow fieldKey="water_reg_flag" lang={lang} isMissing={false}>
              <label
                htmlFor="field-water_reg_flag"
                className="no-print min-h-[38px] flex items-center gap-2.5 px-2.5 py-1.5 rounded-md border border-slate-300 bg-white text-slate-900 text-[13px] font-medium cursor-pointer"
              >
                <input
                  id="field-water_reg_flag"
                  type="checkbox"
                  checked={formData.water_reg_flag}
                  onChange={(e) => updateField('water_reg_flag', e.target.checked)}
                  className="w-4 h-4 accent-[#0f4c5c]"
                />
                <span>{formData.water_reg_flag ? t.waterRegTrue : t.waterRegFalse}</span>
              </label>

              <div className="print-flex items-center gap-4 min-h-[24px] border-b border-slate-700 text-[9.5pt] font-mono">
                <span>{formData.water_reg_flag ? '☑ TRUE' : '☐ TRUE'}</span>
                <span>/</span>
                <span>{!formData.water_reg_flag ? '☑ FALSE' : '☐ FALSE'}</span>
              </div>
            </FieldRow>
          </div>
        </section>

        {/* 02. Weather, Load & Geotechnical */}
        <section
          id="sec-2"
          className="print-section bg-white border border-slate-200 rounded-lg p-6 mb-5"
        >
          <div className="print-section-head border-b border-slate-200 pb-3 mb-4">
            <h2 className="text-[16px] font-bold text-[#0f4c5c]">{t.sec2Title}</h2>
            <p className="text-[13px] text-slate-600 mt-0.5">{t.sec2Desc}</p>
          </div>

          <div
            className={`no-print rounded-md border px-3.5 py-2.5 mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 text-[12.5px] ${
              isPresetLocked
                ? 'bg-[#eef6f8] border-[#b6d8e0] text-[#0b3a46]'
                : 'bg-slate-50 border-slate-200 text-slate-700'
            }`}
          >
            <div className="flex items-start gap-2">
              {isPresetLocked ? (
                <Lock className="w-4 h-4 text-[#0f4c5c] mt-0.5 shrink-0" aria-hidden="true" />
              ) : (
                <Unlock className="w-4 h-4 text-[#0f4c5c] mt-0.5 shrink-0" aria-hidden="true" />
              )}
              <div className="flex flex-col gap-0.5">
                <span>
                  {isPresetLocked
                    ? t.presetLockedBanner(formData.region_preset)
                    : t.presetCustomBanner}
                </span>
                {isPresetLocked && activeRegionPreset && (
                  <span className="text-[11.5px] text-[#0f4c5c]/90">
                    {lang === 'ko' ? activeRegionPreset.note_ko : activeRegionPreset.note_en}
                  </span>
                )}
              </div>
            </div>

            {isPresetLocked && (
              <button
                type="button"
                onClick={() => updateField('region_preset', 'CUSTOM')}
                className="px-3 py-1.5 rounded border border-[#0f4c5c]/30 bg-white hover:bg-slate-50 text-xs font-semibold text-[#0f4c5c] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.switchToCustomBtn}
              </button>
            )}
          </div>

          <div className="flex flex-col gap-3.5">
            {(() => {
              const isKdsRegionalDefault = activeRegionPreset?.kds_load_status === 'regional_default';
              const presetWindVal = activeRegionPreset?.values?.geo_wind_ms ?? '';
              const presetSnowVal = activeRegionPreset?.values?.geo_snow_kpa ?? '';
              const isWindAtDefault =
                isKdsRegionalDefault && formData.geo_wind_ms.trim() === presetWindVal;
              const isWindOverridden =
                isKdsRegionalDefault &&
                formData.geo_wind_ms.trim() !== '' &&
                formData.geo_wind_ms.trim() !== presetWindVal;
              const isSnowAtDefault =
                isKdsRegionalDefault && formData.geo_snow_kpa.trim() === presetSnowVal;
              const isSnowOverridden =
                isKdsRegionalDefault &&
                formData.geo_snow_kpa.trim() !== '' &&
                formData.geo_snow_kpa.trim() !== presetSnowVal;
              return (
                <>
                  {renderNumberField('geo_wind_ms', {
                    isDefaultOverride: isWindAtDefault,
                    defaultBadgeText: t.kdsDefaultLoadBadge,
                    isOverrideActive: isWindOverridden,
                  })}
                  {renderNumberField('geo_snow_kpa', {
                    isDefaultOverride: isSnowAtDefault,
                    defaultBadgeText: t.kdsDefaultLoadBadge,
                    isOverrideActive: isSnowOverridden,
                  })}
                  {isKdsRegionalDefault && (
                    <div
                      role="note"
                      className="no-print flex items-start gap-2 rounded-md border border-amber-300 bg-amber-50/80 px-3.5 py-2.5 text-[12px] text-amber-950"
                    >
                      <AlertTriangle
                        className="w-4 h-4 text-amber-600 mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <div className="flex flex-col gap-0.5 leading-snug">
                        <span className="font-semibold">{t.kdsRegionalLoadNotice}</span>
                        {(activeRegionPreset?.kds_load_note_ko ||
                          activeRegionPreset?.kds_load_note_en) && (
                          <span className="text-[11.5px] text-amber-900">
                            {lang === 'ko'
                              ? activeRegionPreset.kds_load_note_ko
                              : activeRegionPreset.kds_load_note_en}
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </>
              );
            })()}
            <FieldRow
              fieldKey="wind_snow_code_source"
              lang={lang}
              isMissing={validation.missingFields.has('wind_snow_code_source')}
              isDefaultActive={isDefaultActive('wind_snow_code_source')}
            >
              <input
                id="field-wind_snow_code_source"
                type="text"
                value={formData.wind_snow_code_source}
                onChange={(e) => updateField('wind_snow_code_source', e.target.value)}
                placeholder={getFieldText('wind_snow_code_source', lang).placeholder}
                className={inputBaseClass('wind_snow_code_source')}
              />
            </FieldRow>
            {renderNumberField('geo_rain_2yr_mm')}
            {renderNumberField('geo_rain_10yr_mm')}

            <div className="rounded-md border border-slate-200 bg-slate-50/80 px-3.5 py-3 flex flex-col gap-2.5">
              {(activeRegionPreset?.proxy_note || formData.proxy_station_id) && (
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] text-slate-600">
                  {formData.proxy_station_id && (
                    <span className="font-mono font-semibold text-[#0f4c5c]">
                      proxy_station_id: {formData.proxy_station_id}
                    </span>
                  )}
                  {activeRegionPreset?.lat !== undefined && activeRegionPreset?.lon !== undefined && (
                    <span className="font-mono">
                      ({activeRegionPreset.lat.toFixed(4)}, {activeRegionPreset.lon.toFixed(4)})
                    </span>
                  )}
                  {activeRegionPreset?.proxy_note && (
                    <span>{activeRegionPreset.proxy_note}</span>
                  )}
                </div>
              )}

              {(activeRegionPreset?.rain_missing_note_ko ||
                activeRegionPreset?.rain_missing_note_en) &&
                (!formData.geo_rain_2yr_mm.trim() || !formData.geo_rain_10yr_mm.trim()) && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-md border border-amber-400 bg-amber-50 px-3 py-2 text-[12px] font-medium text-amber-950"
                  >
                    <AlertTriangle
                      className="w-4 h-4 text-amber-600 mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      {lang === 'ko'
                        ? activeRegionPreset.rain_missing_note_ko
                        : activeRegionPreset.rain_missing_note_en}
                    </span>
                  </div>
                )}

              {formData.rain_is_official ? (
                <div
                  role="status"
                  className="flex items-start gap-2 rounded-md border border-emerald-300 bg-emerald-50 px-3 py-2 text-[12px] font-medium text-emerald-900"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" aria-hidden="true" />
                  <div className="flex flex-col gap-0.5">
                    <span>{t.rainOfficialBadge}</span>
                    {formData.rain_source_ref.trim() && (
                      <span className="text-[11px] font-normal text-emerald-800">
                        {formData.rain_source_ref.trim()}
                      </span>
                    )}
                  </div>
                </div>
              ) : (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-md border border-amber-300 bg-amber-50 px-3 py-2 text-[12px] font-medium text-amber-900"
                >
                  <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{t.rainProvisionalBadge}</span>
                </div>
              )}

              <div className="no-print grid grid-cols-1 lg:grid-cols-2 gap-2.5 items-center pt-0.5">
                <label
                  htmlFor="field-rain_is_official"
                  className="min-h-[36px] flex items-center gap-2 px-2.5 py-1.5 rounded-md border border-slate-300 bg-white text-[12px] font-medium text-slate-800 cursor-pointer"
                >
                  <input
                    id="field-rain_is_official"
                    type="checkbox"
                    checked={formData.rain_is_official}
                    onChange={(e) => handleRainOfficialToggle(e.target.checked)}
                    className="w-4 h-4 accent-emerald-700 shrink-0"
                  />
                  <span>{t.rainOfficialCheckboxLabel}</span>
                </label>

                <input
                  id="field-rain_source_ref"
                  type="text"
                  value={formData.rain_source_ref}
                  onChange={(e) => updateField('rain_source_ref', e.target.value)}
                  placeholder={t.rainSourceRefPlaceholder}
                  aria-label={t.rainSourceRefLabel}
                  className="w-full h-[36px] px-2.5 rounded-md border border-slate-300 bg-white text-[12.5px] text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0f4c5c]/20 focus:border-[#0f4c5c]"
                />
              </div>

              <div className="print-flex items-center gap-4 text-[8.5pt] font-mono text-slate-700">
                <span>rain_source: {formData.rain_source}</span>
                <span>rain_is_official: {formData.rain_is_official ? 'TRUE' : 'FALSE'}</span>
              </div>
            </div>

            {renderNumberField('geo_temp_min_c')}
            {renderNumberField('geo_temp_max_c')}

            <FieldRow
              fieldKey="geo_soil_type"
              lang={lang}
              isMissing={validation.missingFields.has('geo_soil_type')}
              isLocked={isPresetLocked}
              printOptions={SOIL_TYPE_OPTIONS.filter((o) => o.value !== '').map((o) => o.value)}
              selectedValue={formData.geo_soil_type}
            >
              <select
                id="field-geo_soil_type"
                disabled={isPresetLocked}
                value={formData.geo_soil_type}
                onChange={(e) => updateField('geo_soil_type', e.target.value as SoilTypeKey)}
                className={inputBaseClass('geo_soil_type', isPresetLocked)}
              >
                {SOIL_TYPE_OPTIONS.map((opt) => (
                  <option key={opt.value || 'empty'} value={opt.value}>
                    {lang === 'ko' ? opt.label_ko : opt.label_en}
                  </option>
                ))}
              </select>
            </FieldRow>

            <FieldRow
              fieldKey="geo_hail_tornado_risk"
              lang={lang}
              isMissing={false}
              isLocked={isPresetLocked}
            >
              <label
                htmlFor="field-geo_hail_tornado_risk"
                className={`no-print min-h-[38px] flex items-center gap-2.5 px-2.5 py-1.5 rounded-md border text-[13px] font-medium ${
                  isPresetLocked
                    ? 'border-slate-300 bg-slate-100 text-slate-600 cursor-not-allowed'
                    : 'border-slate-300 bg-white text-slate-900 cursor-pointer'
                }`}
              >
                <input
                  id="field-geo_hail_tornado_risk"
                  type="checkbox"
                  disabled={isPresetLocked}
                  checked={formData.geo_hail_tornado_risk}
                  onChange={(e) => updateField('geo_hail_tornado_risk', e.target.checked)}
                  className="w-4 h-4 accent-[#0f4c5c]"
                />
                <span>{formData.geo_hail_tornado_risk ? t.hailTrue : t.hailFalse}</span>
              </label>

              <div className="print-flex items-center gap-4 min-h-[24px] border-b border-slate-700 text-[9.5pt] font-mono">
                <span>{formData.geo_hail_tornado_risk ? '☑ TRUE' : '☐ TRUE'}</span>
                <span>/</span>
                <span>{!formData.geo_hail_tornado_risk ? '☑ FALSE' : '☐ FALSE'}</span>
              </div>
            </FieldRow>

            {renderNumberField('design_summer_temp_c')}
            {renderNumberField('design_summer_rh_pct')}
            {renderNumberField('max_solar_wm2', { lockable: true })}
            {renderNumberField('design_winter_min_temp_c')}
          </div>
        </section>

        {/* 03. Crop Parameters, Irrigation & Night Targets */}
        <section
          id="sec-3"
          className="print-section bg-white border border-slate-200 rounded-lg p-6 mb-5"
        >
          <div className="print-section-head border-b border-slate-200 pb-3 mb-4">
            <h2 className="text-[16px] font-bold text-[#0f4c5c]">{t.sec3Title}</h2>
            <p className="text-[13px] text-slate-600 mt-0.5">{t.sec3Desc}</p>
          </div>

          <div className="mb-3.5">
            <h3 className="text-[14px] font-bold text-slate-900">{t.cropTableTitle}</h3>
            <p className="text-[12.5px] text-slate-600">{t.cropTableGuide}</p>
          </div>

          <div className="flex flex-col gap-3.5">
            {formData.crop_mix.map((row, idx) => {
              const isDefault = isCropPresetDefault(row);
              return (
                <div key={row.id} className="crop-card">
                  <div className="crop-card-top">
                    <div className="flex flex-wrap items-center gap-2.5 flex-1 min-w-[240px]">
                      <span className="font-mono text-xs font-bold text-[#0f4c5c] bg-white border border-slate-200 rounded px-2 py-1 tabular-nums">
                        #{idx + 1}
                      </span>

                      <select
                        aria-label={`${t.cropSelectLabel} #${idx + 1}`}
                        value={row.preset_key}
                        onChange={(e) =>
                          handleCropPresetChange(row.id, e.target.value as CropPresetKey)
                        }
                        className="print-input h-[38px] px-2.5 rounded-md border border-slate-300 bg-white text-[13.5px] font-semibold text-slate-900 min-w-[240px] max-w-[320px] focus:outline-none focus:ring-2 focus:ring-[#0f4c5c]/20 focus:border-[#0f4c5c]"
                      >
                        {CROP_PRESET_ORDER.map((presetKey) => {
                          const preset = CROP_PRESETS[presetKey];
                          return (
                            <option key={preset.key} value={preset.key}>
                              {lang === 'ko' ? preset.label : preset.label_en}
                            </option>
                          );
                        })}
                      </select>

                      {row.preset_key === 'custom' && (
                        <input
                          ref={(el) => {
                            customCropInputRefs.current[row.id] = el;
                          }}
                          type="text"
                          value={row.crop_name}
                          onChange={(e) => handleCropChange(row.id, 'crop_name', e.target.value)}
                          placeholder={t.cropCustomNamePlaceholder}
                          className={`print-input h-[38px] px-2.5 rounded-md border text-[13.5px] bg-white min-w-[200px] flex-1 max-w-[280px] focus:outline-none focus:ring-2 focus:ring-[#0f4c5c]/20 focus:border-[#0f4c5c] ${
                            !row.crop_name.trim()
                              ? 'border-amber-500 bg-amber-50/40'
                              : 'border-slate-300'
                          }`}
                        />
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={`no-print font-mono text-[10.5px] font-bold px-2 py-1 rounded-[4px] border leading-none ${
                          isDefault
                            ? 'border-[#0f4c5c]/30 bg-[#eef6f8] text-[#0f4c5c]'
                            : 'border-amber-400 bg-amber-50 text-amber-800'
                        }`}
                      >
                        {isDefault ? t.defaultBadge : t.cropOverrideBadge}
                      </span>

                      <button
                        type="button"
                        disabled={formData.crop_mix.length <= 1}
                        onClick={() => handleRemoveCrop(row.id)}
                        className="no-print inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-red-200 bg-white text-xs font-semibold text-red-700 hover:bg-red-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        {t.cropRemoveBtn}
                      </button>
                    </div>
                  </div>

                  <div className="crop-card-grid">
                    <div className="flex flex-col gap-1 sm:col-span-2">
                      <div className="flex items-center justify-between gap-2">
                        <label className="text-[12.5px] font-semibold text-slate-700">
                          {t.cropAreaLabel}
                        </label>
                        {(() => {
                          const areaNum = parseFloat(row.area_m2);
                          if (Number.isFinite(areaNum) && areaNum > 0) {
                            return (
                              <span className="font-mono text-[11.5px] font-semibold text-[#0f4c5c] tabular-nums">
                                = {(areaNum / 10000).toFixed(2)} ha
                              </span>
                            );
                          }
                          return null;
                        })()}
                      </div>
                      <input
                        type="number"
                        step="100"
                        min="0"
                        max={(() => {
                          const ghNum = parsePositiveArea(formData.gh_area_m2);
                          return ghNum !== null ? ghNum : undefined;
                        })()}
                        value={row.area_m2}
                        onChange={(e) => handleCropChange(row.id, 'area_m2', e.target.value)}
                        placeholder="0"
                        className="print-input w-full h-[38px] px-2.5 rounded-md border border-slate-300 bg-white font-mono text-[13.5px] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0f4c5c]/20 focus:border-[#0f4c5c]"
                      />
                    </div>

                    <div className="sm:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="flex flex-col gap-1">
                        <label className="text-[12.5px] font-semibold text-slate-700">
                          {t.cropDensityLabel}
                        </label>
                        <input
                          type="number"
                          step="0.01"
                          min="0"
                          value={row.plant_density}
                          onChange={(e) =>
                            handleCropChange(row.id, 'plant_density', e.target.value)
                          }
                          placeholder="2.5"
                          className="print-input w-full h-[38px] px-2.5 rounded-md border border-slate-300 bg-white font-mono text-[13.5px] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0f4c5c]/20 focus:border-[#0f4c5c]"
                        />
                      </div>

                      <div className="flex flex-col gap-1">
                        <label className="text-[12.5px] font-semibold text-slate-700">
                          {t.cropWaterLabel}
                        </label>
                        <input
                          type="number"
                          step="0.05"
                          min="0"
                          value={row.water_unit_l_plant_day}
                          onChange={(e) =>
                            handleCropChange(row.id, 'water_unit_l_plant_day', e.target.value)
                          }
                          placeholder="1.50"
                          className="print-input w-full h-[38px] px-2.5 rounded-md border border-slate-300 bg-white font-mono text-[13.5px] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0f4c5c]/20 focus:border-[#0f4c5c]"
                        />
                      </div>

                      <div className="flex flex-col gap-1">
                        <label className="text-[12.5px] font-semibold text-slate-700">
                          {t.cropWaterM2Label}
                        </label>
                        <input
                          type="number"
                          step="0.1"
                          min="0"
                          value={row.water_l_m2_day}
                          onChange={(e) =>
                            handleCropChange(row.id, 'water_l_m2_day', e.target.value)
                          }
                          placeholder="5.50"
                          className="print-input w-full h-[38px] px-2.5 rounded-md border border-slate-300 bg-white font-mono text-[13.5px] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0f4c5c]/20 focus:border-[#0f4c5c]"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-[12.5px] font-semibold text-slate-700">
                        {t.cropGutterLabel}
                      </label>
                      <input
                        type="number"
                        step="1"
                        min="1"
                        value={row.gutter_per_span}
                        onChange={(e) =>
                          handleCropChange(row.id, 'gutter_per_span', e.target.value)
                        }
                        placeholder={String(CROP_PRESETS[row.preset_key].gutter_per_span)}
                        className="print-input w-full h-[38px] px-2.5 rounded-md border border-slate-300 bg-white font-mono text-[13.5px] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0f4c5c]/20 focus:border-[#0f4c5c]"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <span className="text-[12.5px] font-semibold text-slate-700">
                        {t.cropGutterLoadLabel}
                      </span>
                      {(() => {
                        const rowLoad = getCropRowLoadKpa(row);
                        return (
                          <div className="h-[38px] px-2.5 rounded-md border border-[#b6d8e0] bg-[#eef6f8] flex items-center font-mono text-[12.5px] font-semibold text-[#0b3a46] tabular-nums">
                            {t.cropGutterLoadFormula(
                              rowLoad.gutters,
                              rowLoad.unitLoad,
                              rowLoad.loadKpa
                            )}
                          </div>
                        );
                      })()}
                    </div>
                  </div>

                  {/* Seasonal Day/Night Target Temp & RH (Summer / Winter 2-column cards) */}
                  {(() => {
                    const presetRef = CROP_PRESETS[row.preset_key]?.target_env ?? CROP_PRESETS.custom.target_env;
                    const summerRows: Array<{
                      slot: TargetEnvSlotKey;
                      label: string;
                      hint?: string;
                    }> = [
                      { slot: 'summer_day', label: t.targetEnvDayLabel },
                      { slot: 'summer_night', label: t.targetEnvNightLabel },
                    ];
                    const winterRows: Array<{
                      slot: TargetEnvSlotKey;
                      label: string;
                      hint?: string;
                    }> = [
                      { slot: 'winter_day', label: t.targetEnvDayLabel },
                      {
                        slot: 'winter_night',
                        label: t.targetEnvWinterNightLabel,
                        hint: t.targetEnvWinterNightHint,
                      },
                      {
                        slot: 'winter_night_min',
                        label: t.targetEnvWinterNightMinLabel,
                        hint: t.targetEnvWinterNightMinHint,
                      },
                      {
                        slot: 'winter_predawn',
                        label: t.targetEnvWinterPredawnLabel,
                        hint: t.targetEnvWinterPredawnHint,
                      },
                    ];

                    const renderSeasonCard = (
                      season: 'summer' | 'winter',
                      title: string,
                      rowsList: Array<{ slot: TargetEnvSlotKey; label: string; hint?: string }>
                    ) => {
                      const isSummer = season === 'summer';
                      return (
                        <div
                          className={`rounded-md border bg-white overflow-hidden ${
                            isSummer ? 'border-amber-200' : 'border-sky-200'
                          }`}
                        >
                          <div
                            className={`px-3 py-2 border-b flex items-center justify-between gap-2 ${
                              isSummer
                                ? 'bg-amber-50/70 border-amber-200 text-amber-950'
                                : 'bg-sky-50/70 border-sky-200 text-[#0b3a46]'
                            }`}
                          >
                            <span className="inline-flex items-center gap-1.5 text-[12.5px] font-bold">
                              {isSummer ? (
                                <Sun className="w-3.5 h-3.5 text-amber-600 shrink-0" aria-hidden="true" />
                              ) : (
                                <Snowflake className="w-3.5 h-3.5 text-sky-600 shrink-0" aria-hidden="true" />
                              )}
                              {title}
                            </span>
                            <span className="font-mono text-[10.5px] text-slate-500">
                              {isSummer ? 'summer_*' : 'winter_*'}
                            </span>
                          </div>

                          <div className="p-2.5">
                            <div className="grid grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)_minmax(0,0.85fr)] gap-2 pb-1.5 mb-1.5 border-b border-slate-100 text-[11px] font-semibold text-slate-500">
                              <span>{t.targetEnvPeriodCol}</span>
                              <span>{t.targetEnvTempCol}</span>
                              <span>{t.targetEnvRhCol}</span>
                            </div>

                            <div className="flex flex-col divide-y divide-slate-100">
                              {rowsList.map(({ slot, label, hint }) => {
                                const pt = row.target_env?.[slot] ?? presetRef[slot];
                                const ph = presetRef[slot];
                                const isPredawnMuted =
                                  slot === 'winter_predawn' &&
                                  row.target_env?.winter_predawn_enabled === false;
                                return (
                                  <div
                                    key={slot}
                                    className={`grid grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)_minmax(0,0.85fr)] gap-2 items-center py-1.5 first:pt-0.5 last:pb-0.5 transition-opacity ${
                                      isPredawnMuted ? 'opacity-50' : ''
                                    }`}
                                  >
                                    <div className="flex flex-col min-w-0 pr-1">
                                      <span className="text-[12.5px] font-semibold text-slate-800 leading-tight">
                                        {label}
                                      </span>
                                      {hint && (
                                        <span className="text-[11px] text-slate-500 leading-snug mt-0.5">
                                          {hint}
                                        </span>
                                      )}
                                    </div>

                                    <div className="relative">
                                      <input
                                        type="number"
                                        step="0.5"
                                        disabled={isPredawnMuted}
                                        aria-label={`${title} ${label} ${t.targetEnvTempCol}`}
                                        value={pt.temp_c}
                                        onChange={(e) =>
                                          handleCropTargetEnvChange(
                                            row.id,
                                            slot,
                                            'temp_c',
                                            e.target.value
                                          )
                                        }
                                        placeholder={ph.temp_c}
                                        className={`print-input w-full h-[34px] pl-2 pr-6 rounded border font-mono text-[13px] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0f4c5c]/20 focus:border-[#0f4c5c] ${
                                          isPredawnMuted
                                            ? 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
                                            : 'border-slate-300 bg-white'
                                        }`}
                                      />
                                      <span className="no-print pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[11px] font-mono text-slate-400">
                                        °C
                                      </span>
                                    </div>

                                    <div className="relative">
                                      <input
                                        type="number"
                                        step="1"
                                        min="0"
                                        max="100"
                                        disabled={isPredawnMuted}
                                        aria-label={`${title} ${label} ${t.targetEnvRhCol}`}
                                        value={pt.rh_pct}
                                        onChange={(e) =>
                                          handleCropTargetEnvChange(
                                            row.id,
                                            slot,
                                            'rh_pct',
                                            e.target.value
                                          )
                                        }
                                        placeholder={ph.rh_pct}
                                        className={`print-input w-full h-[34px] pl-2 pr-5 rounded border font-mono text-[13px] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0f4c5c]/20 focus:border-[#0f4c5c] ${
                                          isPredawnMuted
                                            ? 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
                                            : 'border-slate-300 bg-white'
                                        }`}
                                      />
                                      <span className="no-print pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[11px] font-mono text-slate-400">
                                        %
                                      </span>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>

                            {!isSummer && (() => {
                              const predawnEnabled =
                                row.target_env?.winter_predawn_enabled !== false;
                              const predawnLeadMin =
                                row.target_env?.winter_predawn_lead_min ?? '';
                              return (
                                <div className="mt-2 pt-2 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-2.5 items-start">
                                  <div className="flex flex-col gap-0.5 min-w-0">
                                    <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                                      <input
                                        type="checkbox"
                                        checked={predawnEnabled}
                                        onChange={(e) =>
                                          handleCropPredawnOptionChange(row.id, {
                                            winter_predawn_enabled: e.target.checked,
                                          })
                                        }
                                        className="w-3.5 h-3.5 rounded accent-[#0f4c5c] shrink-0"
                                      />
                                      <span className="text-[12px] font-semibold text-slate-800 leading-tight">
                                        {t.targetEnvPredawnToggleLabel}
                                        <span className="ml-1 font-mono text-[10.5px] font-medium text-[#0f4c5c]">
                                          ({predawnEnabled
                                            ? t.targetEnvPredawnToggleOn
                                            : t.targetEnvPredawnToggleOff})
                                        </span>
                                      </span>
                                    </label>
                                    <span className="text-[10.5px] text-slate-500 leading-snug pl-5">
                                      {t.targetEnvPredawnToggleHint}
                                    </span>
                                  </div>

                                  <div className="flex flex-col gap-1 min-w-0">
                                    <label
                                      htmlFor={`crop-${row.id}-predawn-lead`}
                                      className="text-[11.5px] font-semibold text-slate-700 leading-tight"
                                    >
                                      {t.targetEnvPredawnLeadLabel}
                                    </label>
                                    <div className="relative">
                                      <input
                                        id={`crop-${row.id}-predawn-lead`}
                                        type="number"
                                        step="10"
                                        min="0"
                                        disabled={!predawnEnabled}
                                        value={predawnLeadMin}
                                        onChange={(e) =>
                                          handleCropPredawnOptionChange(row.id, {
                                            winter_predawn_lead_min: e.target.value,
                                          })
                                        }
                                        placeholder={t.targetEnvPredawnLeadPlaceholder}
                                        className={`print-input w-full h-[32px] pl-2 pr-10 rounded border font-mono text-[12px] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0f4c5c]/20 focus:border-[#0f4c5c] ${
                                          !predawnEnabled
                                            ? 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
                                            : predawnLeadMin.trim() !== ''
                                              ? 'border-amber-400 bg-amber-50/30 text-slate-900'
                                              : 'border-slate-300 bg-white text-slate-900'
                                        }`}
                                      />
                                      <span className="no-print pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[10.5px] font-mono text-slate-400">
                                        {t.targetEnvPredawnLeadUnit}
                                      </span>
                                    </div>
                                  </div>
                                </div>
                              );
                            })()}
                          </div>
                        </div>
                      );
                    };

                    return (
                      <div className="mt-3.5 pt-3 border-t border-slate-200/90">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 mb-2.5">
                          <span className="text-[12.5px] font-bold text-[#0f4c5c]">
                            {t.targetEnvTitle}
                          </span>
                          <span className="no-print text-[11.5px] text-slate-500 font-mono tabular-nums">
                            {t.targetEnvExampleHint(
                              presetRef.summer_day.temp_c,
                              presetRef.summer_day.rh_pct,
                              presetRef.summer_night.temp_c,
                              presetRef.summer_night.rh_pct,
                              presetRef.winter_day.temp_c,
                              presetRef.winter_day.rh_pct,
                              presetRef.winter_night.temp_c,
                              presetRef.winter_night.rh_pct,
                              presetRef.winter_night_min.temp_c,
                              presetRef.winter_night_min.rh_pct,
                              presetRef.winter_predawn.temp_c,
                              presetRef.winter_predawn.rh_pct
                            )}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                          {renderSeasonCard('summer', t.targetEnvSummerTitle, summerRows)}
                          {renderSeasonCard('winter', t.targetEnvWinterTitle, winterRows)}
                        </div>
                      </div>
                    );
                  })()}
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex flex-col gap-3">
            {(() => {
              const ghAreaNum = parsePositiveArea(formData.gh_area_m2);
              const hasGh = ghAreaNum !== null;
              const isAreaMismatched =
                hasGh && Math.abs(validation.cropTotalAreaM2 - ghAreaNum) > 0.01;
              return (
                <>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="no-print flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={handleAddCrop}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-[#0f4c5c]/30 bg-[#eef6f8] hover:bg-[#dfeff3] text-xs font-semibold text-[#0f4c5c] whitespace-nowrap cursor-pointer transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        {t.cropAddBtn.replace(/^\+\s*/, '')}
                      </button>

                      <button
                        type="button"
                        disabled={!hasGh}
                        onClick={handleEqualSplitCrops}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-slate-300 bg-white hover:bg-slate-100 text-xs font-semibold text-slate-700 whitespace-nowrap disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        {t.cropEqualSplitBtn}
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] bg-slate-50 border border-slate-200 rounded-md px-3.5 py-2">
                      <span className="font-mono text-slate-700 tabular-nums">
                        {t.cropGhAreaLabel}:{' '}
                        <strong>
                          {hasGh
                            ? `${ghAreaNum.toLocaleString()} m² (${(ghAreaNum / 10000).toFixed(2)} ha)`
                            : '-'}
                        </strong>
                      </span>
                      <span className="text-slate-300">|</span>
                      <span className="font-mono font-semibold text-[#0f4c5c] tabular-nums">
                        {t.cropSumLabel}: {validation.cropTotalAreaM2.toLocaleString()} m² (
                        {(validation.cropTotalAreaM2 / 10000).toFixed(2)} ha)
                      </span>
                      {hasGh && (
                        <span className="text-xs text-slate-600">
                          ({t.cropAreaSummaryNote(ghAreaNum, validation.cropTotalAreaM2)})
                        </span>
                      )}
                    </div>
                  </div>

                  {isAreaMismatched && (
                    <div className="no-print rounded-md border border-amber-300 bg-amber-50 px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-[12.5px] text-amber-900">
                      <span className="inline-flex items-start gap-2 leading-relaxed">
                        <AlertTriangle
                          className="w-4 h-4 text-amber-600 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{t.cropAreaMismatchNotice(validation.cropTotalAreaM2, ghAreaNum)}</span>
                      </span>
                      <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={handleProportionalFitCrops}
                          className="px-2.5 py-1 rounded border border-amber-400 bg-white hover:bg-amber-100 text-xs font-semibold text-amber-900 whitespace-nowrap cursor-pointer transition-colors"
                        >
                          {t.cropProportionalFitBtn}
                        </button>
                        <button
                          type="button"
                          onClick={handleEqualSplitCrops}
                          className="px-2.5 py-1 rounded border border-[#0f4c5c] bg-[#0f4c5c] hover:bg-[#0b3a46] text-xs font-semibold text-white whitespace-nowrap cursor-pointer transition-colors"
                        >
                          {t.cropEqualSplitBtn}
                        </button>
                      </div>
                    </div>
                  )}
                </>
              );
            })()}

            <div className="rounded-md border border-[#b6d8e0] bg-[#eef6f8] px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[#0b3a46]">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <Info className="w-4 h-4 text-[#0f4c5c] shrink-0" aria-hidden="true" />
                {t.cropAutoStructLabel}
              </span>
              <span className="font-mono font-bold tabular-nums">
                {t.cropAutoStructValue(
                  autoStructCrop.gutterPerSpan,
                  formData.arch_gutter_hanging ? autoStructCrop.cropLoadKpa : 0
                )}
                {!formData.arch_gutter_hanging && (
                  <span className="ml-1.5 font-sans font-semibold text-amber-800">
                    {t.cropAutoStructFloorExcludedNote}
                  </span>
                )}
              </span>
            </div>

            <div className="rounded-md border border-slate-200 bg-slate-50 px-3.5 py-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 text-[12px] text-slate-700">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#0f4c5c]">
                <Info className="w-3.5 h-3.5 text-[#0f4c5c] shrink-0" aria-hidden="true" />
                {t.targetEnvSummaryLabel}
              </span>
              <span className="font-mono tabular-nums text-slate-800">
                {(() => {
                  const fmt = (pt: { temp_c: number | null; rh_pct: number | null }) =>
                    `${pt.temp_c ?? '-'}°C/${pt.rh_pct ?? '-'}%`;
                  return lang === 'ko'
                    ? `여름 주 ${fmt(aggregateTargetEnv.summer_day)} · 야 ${fmt(aggregateTargetEnv.summer_night)} | 겨울 주 ${fmt(aggregateTargetEnv.winter_day)} · 야(표준) ${fmt(aggregateTargetEnv.winter_night)} · 최저 ${fmt(aggregateTargetEnv.winter_night_min)} · 일출전 ${fmt(aggregateTargetEnv.winter_predawn)}`
                    : `Summer D ${fmt(aggregateTargetEnv.summer_day)} · N ${fmt(aggregateTargetEnv.summer_night)} | Winter D ${fmt(aggregateTargetEnv.winter_day)} · N(Std) ${fmt(aggregateTargetEnv.winter_night)} · Min ${fmt(aggregateTargetEnv.winter_night_min)} · Pre-dawn ${fmt(aggregateTargetEnv.winter_predawn)}`;
                })()}
              </span>
            </div>
          </div>
        </section>

        {/* 04. Module 1: Structure & Loads */}
        <section
          id="sec-4"
          className="print-section bg-white border border-slate-200 rounded-lg p-6 mb-5"
        >
          <div className="print-section-head border-b border-slate-200 pb-3 mb-4">
            <h2 className="text-[16px] font-bold text-[#0f4c5c]">{t.sec4Title}</h2>
            <p className="text-[13px] text-slate-600 mt-0.5">{t.sec4Desc}</p>
          </div>

          <div className="flex flex-col gap-3.5">
            {renderNumberField('arch_span_m')}
            {renderNumberField('arch_section_m')}
            {renderNumberField('eave_height_m')}
            {renderNumberField('roof_height_m')}
            {hasStrawberryCrop && (
              <div className="no-print flex justify-end -mt-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setFormData((prev) => ({
                      ...prev,
                      eave_height_m: '6.0',
                      roof_height_m: '7.2',
                    }));
                    showToast(t.strawberryHeightToast);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#0f4c5c]/30 bg-[#eef6f8] hover:bg-[#dfeff3] text-[12px] font-semibold text-[#0b3a46] transition-colors cursor-pointer"
                >
                  {t.strawberryHeightBtn}
                </button>
              </div>
            )}
            {(() => {
              const isTrussOverride = formData.arch_truss_height_m.trim() !== '';
              return (
                <FieldRow
                  fieldKey="arch_truss_height_m"
                  lang={lang}
                  isMissing={validation.missingFields.has('arch_truss_height_m')}
                  isAutoOptional={!isTrussOverride}
                  autoBadgeText={t.autoDefaultBadge}
                  isOverrideActive={isTrussOverride}
                  overrideBadgeText={t.overrideBadge}
                >
                  <input
                    id="field-arch_truss_height_m"
                    type="number"
                    step="0.01"
                    min="0.1"
                    value={formData.arch_truss_height_m}
                    onChange={(e) => updateField('arch_truss_height_m', e.target.value)}
                    placeholder={`AUTO: ${recommendedTrussHeightM.toFixed(2)}`}
                    className={`${inputBaseClass('arch_truss_height_m')} font-mono tabular-nums ${
                      isTrussOverride ? 'border-amber-400 bg-amber-50/30' : ''
                    }`}
                  />
                  <div className="no-print flex items-center justify-between gap-2 text-[11.5px] leading-tight">
                    <span
                      className={`font-mono tabular-nums ${
                        isTrussOverride
                          ? 'text-amber-800 font-semibold'
                          : 'text-[#0f4c5c] font-semibold'
                      }`}
                    >
                      {isTrussOverride
                        ? t.overrideTrussHeightHint(recommendedTrussHeightM)
                        : t.autoTrussHeightPreview(recommendedTrussHeightM, parsedSpanM)}
                    </span>
                    {isTrussOverride && (
                      <button
                        type="button"
                        onClick={() => updateField('arch_truss_height_m', '')}
                        className="text-[11px] font-semibold text-[#0f4c5c] hover:underline whitespace-nowrap cursor-pointer shrink-0"
                      >
                        {t.resetToAutoBtn}
                      </button>
                    )}
                  </div>
                  <div className="print-only text-[7.5pt] text-slate-600 font-mono">
                    {isTrussOverride
                      ? `OVERRIDE (${formData.arch_truss_height_m} m)`
                      : `AUTO: ${recommendedTrussHeightM.toFixed(2)} m`}
                  </div>
                </FieldRow>
              );
            })()}
            {(() => {
              const catalog = getStructuralCatalogByDesignCode(
                formData.ref_design_code,
                formData.region_preset
              );
              const toMemberOption = (
                item: { spec: string; area_mm2: number },
                includeArea: boolean
              ) => ({
                value: item.spec,
                label: includeArea
                  ? `${item.spec} (${item.area_mm2.toLocaleString()} mm²)`
                  : item.spec,
              });
              const specRows: Array<{
                key:
                  | 'arch_col_spec'
                  | 'arch_truss_spec'
                  | 'arch_truss_web_spec'
                  | 'arch_tie_beam_spec'
                  | 'arch_purlin_spec'
                  | 'arch_side_girt_spec';
                options: Array<{ value: string; label: string }>;
                groups?: Array<{
                  label: string;
                  options: Array<{ value: string; label: string }>;
                }>;
                autoPreviewText: string;
                overrideHintText: string;
                autoPrintSpec: string;
              }> = [
                {
                  key: 'arch_col_spec',
                  groups: catalog.memberGroups?.col.map((g) => ({
                    label: lang === 'ko' ? g.label_ko : g.label_en,
                    options: g.items.map((item) => toMemberOption(item, false)),
                  })),
                  options: catalog.memberGroups
                    ? catalog.memberGroups.col.flatMap((g) =>
                        g.items.map((item) => toMemberOption(item, false))
                      )
                    : catalog.tiers.map((tier) => toMemberOption(tier.col, false)),
                  autoPreviewText: t.autoStructSpecPreview(
                    autoStructSpecs.col.spec,
                    autoStructSpecs.col.reqAreaMm2,
                    t.structGradeLabels[autoStructSpecs.col.grade]
                  ),
                  overrideHintText: t.overrideStructSpecHint(
                    autoStructSpecs.col.spec,
                    t.structGradeLabels[autoStructSpecs.col.grade]
                  ),
                  autoPrintSpec: autoStructSpecs.col.spec,
                },
                {
                  key: 'arch_truss_spec',
                  groups: catalog.memberGroups?.truss.map((g) => ({
                    label: lang === 'ko' ? g.label_ko : g.label_en,
                    options: g.items.map((item) => toMemberOption(item, true)),
                  })),
                  options: catalog.memberGroups
                    ? catalog.memberGroups.truss.flatMap((g) =>
                        g.items.map((item) => toMemberOption(item, true))
                      )
                    : [
                        ...catalog.tiers.map((tier) => toMemberOption(tier.truss, true)),
                        ...(catalog.extraTrussSpecs ?? []).map((item) =>
                          toMemberOption(item, true)
                        ),
                      ],
                  autoPreviewText: t.autoStructSpecPreview(
                    autoStructSpecs.truss.spec,
                    autoStructSpecs.truss.reqAreaMm2,
                    t.structGradeLabels[autoStructSpecs.truss.grade]
                  ),
                  overrideHintText: t.overrideStructSpecHint(
                    autoStructSpecs.truss.spec,
                    t.structGradeLabels[autoStructSpecs.truss.grade]
                  ),
                  autoPrintSpec: autoStructSpecs.truss.spec,
                },
                {
                  key: 'arch_truss_web_spec',
                  groups: catalog.memberGroups?.web.map((g) => ({
                    label: lang === 'ko' ? g.label_ko : g.label_en,
                    options: g.items.map((item) => toMemberOption(item, false)),
                  })),
                  options: catalog.memberGroups
                    ? catalog.memberGroups.web.flatMap((g) =>
                        g.items.map((item) => toMemberOption(item, false))
                      )
                    : catalog.tiers.map((tier) => toMemberOption(tier.web, false)),
                  autoPreviewText: t.autoStructSpecPreview(
                    autoStructSpecs.web.spec,
                    autoStructSpecs.web.reqAreaMm2,
                    t.structGradeLabels[autoStructSpecs.web.grade]
                  ),
                  overrideHintText: t.overrideStructSpecHint(
                    autoStructSpecs.web.spec,
                    t.structGradeLabels[autoStructSpecs.web.grade]
                  ),
                  autoPrintSpec: autoStructSpecs.web.spec,
                },
                {
                  key: 'arch_tie_beam_spec',
                  options: SECONDARY_MEMBER_SPEC_PRESETS.arch_tie_beam_spec.map((spec) => ({
                    value: spec,
                    label: spec,
                  })),
                  autoPreviewText: t.autoTieBeamPreview,
                  overrideHintText: t.overrideSecondarySpecHint('SHS 60x60x2.3t'),
                  autoPrintSpec: 'SHS 60x60x2.3t',
                },
                {
                  key: 'arch_purlin_spec',
                  options: SECONDARY_MEMBER_SPEC_PRESETS.arch_purlin_spec.map((spec) => ({
                    value: spec,
                    label: spec,
                  })),
                  autoPreviewText: t.autoPurlinPreview,
                  overrideHintText: t.overrideSecondarySpecHint('AL-Profile (KS D 6759)'),
                  autoPrintSpec: 'AL-Profile (KS D 6759)',
                },
                {
                  key: 'arch_side_girt_spec',
                  options: SECONDARY_MEMBER_SPEC_PRESETS.arch_side_girt_spec.map((spec) => ({
                    value: spec,
                    label: spec,
                  })),
                  autoPreviewText: t.autoSideGirtPreview,
                  overrideHintText: t.overrideSecondarySpecHint('RHS 60x30x2.3t'),
                  autoPrintSpec: 'RHS 60x30x2.3t',
                },
              ];
              return (
                <>
                  <div className="no-print text-[12px] text-[#0b3a46] bg-[#eef6f8] border border-[#b6d8e0] rounded-md px-3 py-1.5 flex items-center gap-1.5">
                    <Info className="w-3.5 h-3.5 text-[#0f4c5c] shrink-0" aria-hidden="true" />
                    <span className="font-medium">
                      {t.structSpecCatalogHint(lang === 'ko' ? catalog.label : catalog.labelEn)}
                    </span>
                  </div>
                  {specRows.map(({ key, options, groups, autoPreviewText, overrideHintText, autoPrintSpec }) => {
                    const currentVal = formData[key];
                    const isCustom =
                      currentVal.trim() !== '' && !options.some((o) => o.value === currentVal);
                    const selectVal = currentVal.trim() === '' ? '' : isCustom ? '__CUSTOM__' : currentVal;
                    const isOverride = currentVal.trim() !== '';
                    return (
                      <FieldRow
                        key={key}
                        fieldKey={key}
                        lang={lang}
                        isMissing={false}
                        isAutoOptional={!isOverride}
                        autoBadgeText={t.autoDefaultBadge}
                        isOverrideActive={isOverride}
                        overrideBadgeText={t.overrideBadge}
                      >
                        <select
                          id={`field-${key}`}
                          value={selectVal}
                          onChange={(e) => {
                            const v = e.target.value;
                            if (v === '__CUSTOM__') {
                              updateField(key, options[1]?.value || 'CUSTOM');
                            } else {
                              updateField(key, v);
                            }
                          }}
                          className={`${inputBaseClass(key)} font-mono ${
                            isOverride ? 'border-amber-400 bg-amber-50/30' : ''
                          }`}
                        >
                          <option value="">{t.structSpecAutoOption}</option>
                          {groups
                            ? groups.map((group) => (
                                <optgroup key={group.label} label={group.label}>
                                  {group.options.map((opt) => (
                                    <option key={opt.value} value={opt.value}>
                                      {opt.label}
                                    </option>
                                  ))}
                                </optgroup>
                              ))
                            : options.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                  {opt.label}
                                </option>
                              ))}
                          <option value="__CUSTOM__">{t.structSpecCustomOption}</option>
                        </select>
                        <input
                          type="text"
                          value={currentVal}
                          onChange={(e) => updateField(key, e.target.value)}
                          placeholder={t.structSpecCustomPlaceholder}
                          className="print-input w-full h-[32px] px-2.5 rounded-md border border-slate-200 bg-slate-50/70 font-mono text-[12px] text-slate-800 focus:outline-none focus:border-[#0f4c5c] focus:bg-white"
                        />
                        <div className="no-print flex items-center justify-between gap-2 text-[11.5px] leading-tight">
                          <span
                            className={`font-mono tabular-nums ${
                              isOverride
                                ? 'text-amber-800 font-semibold'
                                : 'text-[#0f4c5c] font-semibold'
                            }`}
                          >
                            {isOverride ? overrideHintText : autoPreviewText}
                          </span>
                          {isOverride && (
                            <button
                              type="button"
                              onClick={() => updateField(key, '')}
                              className="text-[11px] font-semibold text-[#0f4c5c] hover:underline whitespace-nowrap cursor-pointer shrink-0"
                            >
                              {t.resetToAutoBtn}
                            </button>
                          )}
                        </div>
                        <div className="print-only text-[7.5pt] text-slate-600 font-mono">
                          {isOverride ? `OVERRIDE (${currentVal})` : `AUTO: ${autoPrintSpec}`}
                        </div>
                      </FieldRow>
                    );
                  })}
                </>
              );
            })()}
            {(() => {
              const isGutterOverride = formData.arch_gutter_per_span.trim() !== '';
              const isCropLoadOverride = formData.ref_ll_crop_kpa.trim() !== '';
              const isHangingGutter = formData.arch_gutter_hanging;
              const effectiveAutoCropLoadKpa = isHangingGutter ? autoStructCrop.cropLoadKpa : 0;
              return (
                <>
                  <FieldRow
                    fieldKey="arch_gutter_hanging"
                    lang={lang}
                    isMissing={false}
                    isDefaultActive={isHangingGutter}
                  >
                    <label
                      htmlFor="field-arch_gutter_hanging"
                      className="no-print min-h-[38px] flex items-center gap-2.5 px-2.5 py-1.5 rounded-md border border-slate-300 bg-white text-slate-900 text-[13px] font-medium cursor-pointer"
                    >
                      <input
                        id="field-arch_gutter_hanging"
                        type="checkbox"
                        checked={isHangingGutter}
                        onChange={(e) => updateField('arch_gutter_hanging', e.target.checked)}
                        className="w-4 h-4 accent-[#0f4c5c]"
                      />
                      <span>{isHangingGutter ? t.gutterHangingTrue : t.gutterHangingFalse}</span>
                    </label>

                    <div className="print-flex items-center gap-4 min-h-[24px] border-b border-slate-700 text-[9.5pt] font-mono">
                      <span>{isHangingGutter ? '☑ TRUE' : '☐ TRUE'}</span>
                      <span>/</span>
                      <span>{!isHangingGutter ? '☑ FALSE' : '☐ FALSE'}</span>
                    </div>
                  </FieldRow>

                  <FieldRow
                    fieldKey="arch_gutter_per_span"
                    lang={lang}
                    isMissing={validation.missingFields.has('arch_gutter_per_span')}
                    isAutoOptional={!isGutterOverride}
                    autoBadgeText={t.autoDefaultBadge}
                    isOverrideActive={isGutterOverride}
                    overrideBadgeText={t.overrideBadge}
                  >
                    <input
                      id="field-arch_gutter_per_span"
                      type="number"
                      step="1"
                      min="1"
                      value={formData.arch_gutter_per_span}
                      onChange={(e) => updateField('arch_gutter_per_span', e.target.value)}
                      placeholder={`AUTO: ${autoStructCrop.gutterPerSpan}`}
                      className={`${inputBaseClass('arch_gutter_per_span')} font-mono tabular-nums ${
                        isGutterOverride ? 'border-amber-400 bg-amber-50/30' : ''
                      }`}
                    />
                    <div className="no-print flex items-center justify-between gap-2 text-[11.5px] leading-tight">
                      <span
                        className={`font-mono tabular-nums ${
                          isGutterOverride ? 'text-amber-800 font-semibold' : 'text-[#0f4c5c] font-semibold'
                        }`}
                      >
                        {isGutterOverride
                          ? t.overrideGutterHint(autoStructCrop.gutterPerSpan)
                          : t.autoGutterPreview(
                              autoStructCrop.gutterPerSpan,
                              autoStructCrop.gutterSourceCrop
                            )}
                      </span>
                      {isGutterOverride && (
                        <button
                          type="button"
                          onClick={() => updateField('arch_gutter_per_span', '')}
                          className="text-[11px] font-semibold text-[#0f4c5c] hover:underline whitespace-nowrap cursor-pointer shrink-0"
                        >
                          {t.resetToAutoBtn}
                        </button>
                      )}
                    </div>
                    <div className="print-only text-[7.5pt] text-slate-600 font-mono">
                      {isGutterOverride
                        ? `OVERRIDE (${formData.arch_gutter_per_span})`
                        : `AUTO: ${autoStructCrop.gutterPerSpan}`}
                    </div>
                  </FieldRow>

                  <FieldRow
                    fieldKey="arch_gutter_orthogonal"
                    lang={lang}
                    isMissing={false}
                    isDefaultActive={isDefaultActive('arch_gutter_orthogonal')}
                    printOptions={GUTTER_ORTHOGONAL_OPTIONS.map((o) => o.value)}
                    selectedValue={formData.arch_gutter_orthogonal}
                  >
                    <select
                      id="field-arch_gutter_orthogonal"
                      value={formData.arch_gutter_orthogonal}
                      onChange={(e) => updateField('arch_gutter_orthogonal', e.target.value)}
                      className={inputBaseClass('arch_gutter_orthogonal')}
                    >
                      {GUTTER_ORTHOGONAL_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {lang === 'ko' ? opt.label_ko : opt.label_en}
                        </option>
                      ))}
                    </select>
                  </FieldRow>

                  {renderNumberField('load_dead_kpa')}

                  <FieldRow
                    fieldKey="ref_ll_crop_kpa"
                    lang={lang}
                    isMissing={validation.missingFields.has('ref_ll_crop_kpa')}
                    isAutoOptional={!isCropLoadOverride}
                    autoBadgeText={t.autoDefaultBadge}
                    isOverrideActive={isCropLoadOverride}
                    overrideBadgeText={t.overrideBadge}
                  >
                    <input
                      id="field-ref_ll_crop_kpa"
                      type="number"
                      step="0.001"
                      min="0"
                      value={formData.ref_ll_crop_kpa}
                      onChange={(e) => updateField('ref_ll_crop_kpa', e.target.value)}
                      placeholder={`AUTO: ${effectiveAutoCropLoadKpa.toFixed(3)}`}
                      className={`${inputBaseClass('ref_ll_crop_kpa')} font-mono tabular-nums ${
                        isCropLoadOverride ? 'border-amber-400 bg-amber-50/30' : ''
                      }`}
                    />
                    {!isHangingGutter && (
                      <div className="no-print flex items-center mt-0.5">
                        <span className="inline-flex items-center px-1.5 py-0.5 rounded-[3px] border border-amber-300 bg-amber-50 text-[10.5px] font-semibold text-amber-800 leading-tight">
                          {t.gutterFloorSupportedBadge}
                        </span>
                      </div>
                    )}
                    <div className="no-print flex items-center justify-between gap-2 text-[11.5px] leading-tight">
                      <span
                        className={`font-mono tabular-nums ${
                          isCropLoadOverride ? 'text-amber-800 font-semibold' : 'text-[#0f4c5c] font-semibold'
                        }`}
                      >
                        {isCropLoadOverride
                          ? t.overrideCropLoadHint(effectiveAutoCropLoadKpa)
                          : isHangingGutter
                            ? t.autoCropLoadPreview(
                                autoStructCrop.cropLoadKpa,
                                autoStructCrop.loadSourceCrop
                              )
                            : t.autoCropLoadFloorExcludedPreview}
                      </span>
                      {isCropLoadOverride && (
                        <button
                          type="button"
                          onClick={() => updateField('ref_ll_crop_kpa', '')}
                          className="text-[11px] font-semibold text-[#0f4c5c] hover:underline whitespace-nowrap cursor-pointer shrink-0"
                        >
                          {t.resetToAutoBtn}
                        </button>
                      )}
                    </div>
                    <div className="print-only text-[7.5pt] text-slate-600 font-mono">
                      {isCropLoadOverride
                        ? `OVERRIDE (${formData.ref_ll_crop_kpa})`
                        : isHangingGutter
                          ? `AUTO: ${autoStructCrop.cropLoadKpa.toFixed(3)}`
                          : `AUTO: 0.000 (${t.gutterFloorSupportedBadge})`}
                    </div>
                  </FieldRow>

                  {renderNumberField('load_maint_kpa')}
                  {renderNumberField('gust_factor')}
                  {renderNumberField('ref_q_env_kpa', { isAutoOptional: true })}
                  {renderNumberField('ref_fa_col_mpa')}
                  {renderNumberField('ref_fa_truss_mpa')}
                </>
              );
            })()}
          </div>
        </section>

        {/* 05. Module 2: Plumbing, Rainwater & Tri-Source Water */}
        <section
          id="sec-5"
          className="print-section bg-white border border-slate-200 rounded-lg p-6 mb-5"
        >
          <div className="print-section-head border-b border-slate-200 pb-3 mb-4">
            <h2 className="text-[16px] font-bold text-[#0f4c5c]">{t.sec5Title}</h2>
            <p className="text-[13px] text-slate-600 mt-0.5">{t.sec5Desc}</p>
          </div>

          <div className="rounded-md border border-[#b6d8e0] bg-[#eef6f8] px-3.5 py-2.5 mb-4 flex items-start gap-2 text-[12.5px] text-[#0b3a46]">
            <Info className="w-4 h-4 text-[#0f4c5c] mt-0.5 shrink-0" aria-hidden="true" />
            <span className="font-medium leading-snug">{t.triWaterBasisBanner}</span>
          </div>

          <div className="flex flex-col gap-3.5">
            <FieldRow
              fieldKey="water_source_type"
              lang={lang}
              isMissing={false}
              isDefaultActive={isDefaultActive('water_source_type')}
              printOptions={WATER_SOURCE_OPTIONS.map((o) => o.value)}
              selectedValue={formData.water_source_type}
            >
              <select
                id="field-water_source_type"
                value={formData.water_source_type}
                onChange={(e) => updateField('water_source_type', e.target.value as WaterSourceType)}
                className={inputBaseClass('water_source_type')}
              >
                {WATER_SOURCE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {lang === 'ko' ? opt.label_ko : opt.label_en}
                  </option>
                ))}
              </select>
            </FieldRow>

            <FieldRow
              fieldKey="water_dechlor_needed"
              lang={lang}
              isMissing={false}
              isDefaultActive={formData.water_dechlor_needed === true}
            >
              <label
                htmlFor="field-water_dechlor_needed"
                className="no-print min-h-[38px] flex items-center gap-2.5 px-2.5 py-1.5 rounded-md border border-slate-300 bg-white text-slate-900 text-[13px] font-medium cursor-pointer"
              >
                <input
                  id="field-water_dechlor_needed"
                  type="checkbox"
                  checked={formData.water_dechlor_needed}
                  onChange={(e) => updateField('water_dechlor_needed', e.target.checked)}
                  className="w-4 h-4 accent-[#0f4c5c]"
                />
                <span>
                  {formData.water_dechlor_needed ? t.waterDechlorTrue : t.waterDechlorFalse}
                </span>
              </label>

              <div className="print-flex items-center gap-4 min-h-[24px] border-b border-slate-700 text-[9.5pt] font-mono">
                <span>{formData.water_dechlor_needed ? '☑ TRUE' : '☐ TRUE'}</span>
                <span>/</span>
                <span>{!formData.water_dechlor_needed ? '☑ FALSE' : '☐ FALSE'}</span>
              </div>
            </FieldRow>

            <FieldRow
              fieldKey="water_ro_needed"
              lang={lang}
              isMissing={false}
              isDefaultActive={formData.water_ro_needed === false}
            >
              <label
                htmlFor="field-water_ro_needed"
                className="no-print min-h-[38px] flex items-center gap-2.5 px-2.5 py-1.5 rounded-md border border-slate-300 bg-white text-slate-900 text-[13px] font-medium cursor-pointer"
              >
                <input
                  id="field-water_ro_needed"
                  type="checkbox"
                  checked={formData.water_ro_needed}
                  onChange={(e) => updateField('water_ro_needed', e.target.checked)}
                  className="w-4 h-4 accent-[#0f4c5c]"
                />
                <span>{formData.water_ro_needed ? t.waterRoTrue : t.waterRoFalse}</span>
              </label>

              <div className="print-flex items-center gap-4 min-h-[24px] border-b border-slate-700 text-[9.5pt] font-mono">
                <span>{formData.water_ro_needed ? '☑ TRUE' : '☐ TRUE'}</span>
                <span>/</span>
                <span>{!formData.water_ro_needed ? '☑ FALSE' : '☐ FALSE'}</span>
              </div>
            </FieldRow>

            {renderNumberField('rain_capture_share_pct')}
            {renderNumberField('drain_reuse_pct')}

            <FieldRow
              fieldKey="drain_steril_method"
              lang={lang}
              isMissing={false}
              isDefaultActive={isDefaultActive('drain_steril_method')}
              printOptions={DRAIN_STERIL_METHOD_OPTIONS.map((o) => o.value)}
              selectedValue={formData.drain_steril_method}
            >
              <select
                id="field-drain_steril_method"
                value={formData.drain_steril_method}
                onChange={(e) =>
                  updateField('drain_steril_method', e.target.value as DrainSterilMethod)
                }
                className={inputBaseClass('drain_steril_method')}
              >
                {DRAIN_STERIL_METHOD_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {lang === 'ko' ? opt.label_ko : opt.label_en}
                  </option>
                ))}
              </select>
            </FieldRow>

            {renderNumberField('ref_raw_buffer_days')}
            {renderNumberField('ref_runoff_coeff')}
            {renderNumberField('ref_first_flush_mm')}
            {renderNumberField('mep_rain_pond_m3', { isAutoOptional: true })}
            {renderNumberField('ref_irrig_hours_day')}
            {renderNumberField('ref_pump_safety_factor')}
            {renderNumberField('ref_pipe_max_vel_ms')}
          </div>
        </section>

        {/* 06. Module 3: HVAC, Heat Pump & Screen */}
        <section
          id="sec-6"
          className="print-section bg-white border border-slate-200 rounded-lg p-6 mb-5"
        >
          <div className="print-section-head border-b border-slate-200 pb-3 mb-4">
            <h2 className="text-[16px] font-bold text-[#0f4c5c]">{t.sec6Title}</h2>
            <p className="text-[13px] text-slate-600 mt-0.5">{t.sec6Desc}</p>
          </div>

          <div className="rounded-md border border-[#b6d8e0] bg-[#eef6f8] px-3.5 py-2.5 mb-4 flex items-start gap-2 text-[12.5px] text-[#0b3a46]">
            <Info className="w-4 h-4 text-[#0f4c5c] mt-0.5 shrink-0" aria-hidden="true" />
            <span className="font-medium leading-snug">{t.coolingAreaBasisBanner}</span>
          </div>

          <div className="flex flex-col gap-3.5">
            <FieldRow
              fieldKey="cool_dist_mode"
              lang={lang}
              isMissing={validation.missingFields.has('cool_dist_mode')}
              isDefaultActive={isDefaultActive('cool_dist_mode')}
              printOptions={COOL_DIST_MODE_OPTIONS.map((o) => o.value)}
              selectedValue={formData.cool_dist_mode}
            >
              <select
                id="field-cool_dist_mode"
                value={formData.cool_dist_mode}
                onChange={(e) => handleCoolDistModeChange(e.target.value as CoolDistMode)}
                className={inputBaseClass('cool_dist_mode')}
              >
                {COOL_DIST_MODE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {lang === 'ko' ? opt.label_ko : opt.label_en}
                  </option>
                ))}
              </select>
            </FieldRow>

            {formData.cool_dist_mode === 'none' && (
              <div className="rounded-md border border-slate-300 bg-slate-100 px-3.5 py-2.5 flex items-start gap-2 text-[12.5px] text-slate-700">
                <Info className="w-4 h-4 text-slate-500 mt-0.5 shrink-0" aria-hidden="true" />
                <span className="font-medium leading-snug">{t.hvacNoneBanner}</span>
              </div>
            )}

            {(() => {
              const mode = formData.cool_dist_mode;
              const isNone = mode === 'none';
              const isFcuOnly = mode === 'fcu_chiller';
              const isAirOnly = mode === 'air_duct_hp';

              const isShareDisabled = isNone || isFcuOnly || isAirOnly;
              const displayShareStr = isNone
                ? '0'
                : isFcuOnly
                ? '100'
                : isAirOnly
                ? '0'
                : formData.cool_chiller_share_pct;
              const rawShareNum = Number(displayShareStr);
              const chillerShareNum =
                displayShareStr.trim() !== '' && Number.isFinite(rawShareNum)
                  ? Math.min(100, Math.max(0, rawShareNum))
                  : 70;
              const airTubeShareNum = isNone
                ? 0
                : Math.max(0, Math.round((100 - chillerShareNum) * 10) / 10);

              const shareDisabledBadge = isNone
                ? t.hvacExcludedBadge
                : isFcuOnly
                ? t.hvacFixedShareBadge(100)
                : isAirOnly
                ? t.hvacFixedShareBadge(0)
                : undefined;

              const isChillerDisabled = isNone || isAirOnly;
              const chillerDisabledBadge = isNone
                ? t.hvacExcludedBadge
                : isAirOnly
                ? t.hvacDisabledByModeNote
                : undefined;

              const isAirHpDisabled = isNone || isFcuOnly;
              const airHpDisabledBadge = isNone
                ? t.hvacExcludedBadge
                : isFcuOnly
                ? t.hvacDisabledByModeNote
                : undefined;

              const isNPlus1Disabled = isNone;
              const effectiveNPlus1 = isNone ? false : formData.hvac_n_plus_1;

              return (
                <>
                  <FieldRow
                    fieldKey="cool_chiller_share_pct"
                    lang={lang}
                    isMissing={validation.missingFields.has('cool_chiller_share_pct')}
                    isDisabled={isShareDisabled}
                    disabledBadge={shareDisabledBadge}
                    isDefaultActive={mode === 'hybrid' && isDefaultActive('cool_chiller_share_pct')}
                  >
                    <div className="flex flex-col gap-1.5">
                      <input
                        type="range"
                        min={0}
                        max={100}
                        step={5}
                        disabled={isShareDisabled}
                        aria-label={getFieldText('cool_chiller_share_pct', lang).label}
                        value={chillerShareNum}
                        onChange={(e) => updateField('cool_chiller_share_pct', e.target.value)}
                        className={`no-print w-full accent-[#0f4c5c] ${
                          isShareDisabled ? 'cursor-not-allowed' : 'cursor-pointer'
                        }`}
                      />
                      <div className="flex items-center gap-2">
                        <input
                          id="field-cool_chiller_share_pct"
                          type="number"
                          min={0}
                          max={100}
                          step={5}
                          disabled={isShareDisabled}
                          value={displayShareStr}
                          onChange={(e) => updateField('cool_chiller_share_pct', e.target.value)}
                          placeholder={getFieldText('cool_chiller_share_pct', lang).placeholder}
                          className={`${inputBaseClass('cool_chiller_share_pct', isShareDisabled)} !w-[78px] shrink-0 font-mono tabular-nums`}
                        />
                        <span
                          className={`text-[12px] font-semibold whitespace-nowrap font-mono tabular-nums ${
                            isNone ? 'text-slate-400' : 'text-[#0f4c5c]'
                          }`}
                        >
                          {t.airTubeShareLabel(airTubeShareNum)}
                        </span>
                      </div>
                    </div>
                  </FieldRow>

                  <FieldRow
                    fieldKey="chiller_unit_rt"
                    lang={lang}
                    isMissing={false}
                    isDisabled={isChillerDisabled}
                    disabledBadge={chillerDisabledBadge}
                    isDefaultActive={!isChillerDisabled && isDefaultActive('chiller_unit_rt')}
                    printOptions={CHILLER_UNIT_RT_OPTIONS.map((o) => `${o.value} RT`)}
                    selectedValue={isChillerDisabled ? '' : `${formData.chiller_unit_rt} RT`}
                  >
                    <select
                      id="field-chiller_unit_rt"
                      disabled={isChillerDisabled}
                      value={isChillerDisabled ? '__na__' : formData.chiller_unit_rt}
                      onChange={(e) => updateField('chiller_unit_rt', e.target.value)}
                      className={inputBaseClass('chiller_unit_rt', isChillerDisabled)}
                    >
                      {isChillerDisabled && (
                        <option value="__na__">{t.hvacNoneOptionNote}</option>
                      )}
                      {CHILLER_UNIT_RT_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {lang === 'ko' ? opt.label_ko : opt.label_en}
                        </option>
                      ))}
                    </select>
                  </FieldRow>

                  <FieldRow
                    fieldKey="air_hp_unit_rt"
                    lang={lang}
                    isMissing={false}
                    isDisabled={isAirHpDisabled}
                    disabledBadge={airHpDisabledBadge}
                    isDefaultActive={!isAirHpDisabled && isDefaultActive('air_hp_unit_rt')}
                    printOptions={AIR_HP_UNIT_RT_OPTIONS.map((o) => `${o.value} RT`)}
                    selectedValue={isAirHpDisabled ? '' : `${formData.air_hp_unit_rt} RT`}
                  >
                    <select
                      id="field-air_hp_unit_rt"
                      disabled={isAirHpDisabled}
                      value={isAirHpDisabled ? '__na__' : formData.air_hp_unit_rt}
                      onChange={(e) => updateField('air_hp_unit_rt', e.target.value)}
                      className={inputBaseClass('air_hp_unit_rt', isAirHpDisabled)}
                    >
                      {isAirHpDisabled && (
                        <option value="__na__">{t.hvacNoneOptionNote}</option>
                      )}
                      {AIR_HP_UNIT_RT_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {lang === 'ko' ? opt.label_ko : opt.label_en}
                        </option>
                      ))}
                    </select>
                  </FieldRow>

                  <FieldRow
                    fieldKey="hvac_n_plus_1"
                    lang={lang}
                    isMissing={false}
                    isDisabled={isNPlus1Disabled}
                    disabledBadge={isNPlus1Disabled ? t.hvacExcludedBadge : undefined}
                    isDefaultActive={!isNPlus1Disabled && formData.hvac_n_plus_1 === true}
                  >
                    <label
                      htmlFor="field-hvac_n_plus_1"
                      className={`no-print min-h-[38px] flex items-center gap-2.5 px-2.5 py-1.5 rounded-md border text-[13px] font-medium ${
                        isNPlus1Disabled
                          ? 'border-slate-300 bg-slate-100 text-slate-500 cursor-not-allowed'
                          : 'border-slate-300 bg-white text-slate-900 cursor-pointer'
                      }`}
                    >
                      <input
                        id="field-hvac_n_plus_1"
                        type="checkbox"
                        disabled={isNPlus1Disabled}
                        checked={effectiveNPlus1}
                        onChange={(e) => updateField('hvac_n_plus_1', e.target.checked)}
                        className="w-4 h-4 accent-[#0f4c5c]"
                      />
                      <span>
                        {isNPlus1Disabled
                          ? t.hvacNPlus1Excluded
                          : effectiveNPlus1
                          ? t.hvacNPlus1True
                          : t.hvacNPlus1False}
                      </span>
                    </label>

                    <div className="print-flex items-center gap-4 min-h-[24px] border-b border-slate-700 text-[9.5pt] font-mono">
                      <span>{effectiveNPlus1 ? '☑ TRUE' : '☐ TRUE'}</span>
                      <span>/</span>
                      <span>{!effectiveNPlus1 ? '☑ FALSE' : '☐ FALSE'}</span>
                    </div>
                  </FieldRow>
                </>
              );
            })()}

            {renderNumberField('ref_t_in_cool_c')}
            {renderNumberField('ref_rh_in_cool_pct')}
            {renderNumberField('ref_t_target_cool_c')}
            {renderNumberField('ref_rh_target_cool_pct')}
            {renderNumberField('ref_screen1_shade_ratio')}

            {(() => {
              const expectedBaseTau = GLASS_AR_BASE_TAU_MAP[formData.glass_ar_coating] ?? '0.91';
              const isBaseTauOverridden =
                formData.glass_base_tau.trim() !== '' &&
                formData.glass_base_tau.trim() !== expectedBaseTau;

              return (
                <>
                  <FieldRow
                    fieldKey="glass_type"
                    lang={lang}
                    isMissing={false}
                    isDefaultActive={isDefaultActive('glass_type')}
                    printOptions={GLASS_TYPE_OPTIONS.map((o) => o.value)}
                    selectedValue={formData.glass_type}
                  >
                    <select
                      id="field-glass_type"
                      value={formData.glass_type}
                      onChange={(e) => updateField('glass_type', e.target.value as GlassType)}
                      className={inputBaseClass('glass_type')}
                    >
                      {GLASS_TYPE_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {lang === 'ko' ? opt.label_ko : opt.label_en}
                        </option>
                      ))}
                    </select>
                    <p className="text-[11px] text-amber-800/90 leading-snug mt-0.5">
                      {t.glassCostNotice}
                    </p>
                  </FieldRow>

                  <FieldRow
                    fieldKey="glass_ar_coating"
                    lang={lang}
                    isMissing={false}
                    isDefaultActive={isDefaultActive('glass_ar_coating')}
                    printOptions={GLASS_AR_COATING_OPTIONS.map((o) => o.value)}
                    selectedValue={formData.glass_ar_coating}
                  >
                    <select
                      id="field-glass_ar_coating"
                      value={formData.glass_ar_coating}
                      onChange={(e) => {
                        const nextCoating = e.target.value as GlassArCoating;
                        setFormData((prev) => ({
                          ...prev,
                          glass_ar_coating: nextCoating,
                          glass_type:
                            nextCoating === 'ar_1side' || nextCoating === 'ar_2side'
                              ? 'diffused'
                              : prev.glass_type,
                          glass_base_tau: GLASS_AR_BASE_TAU_MAP[nextCoating],
                        }));
                      }}
                      className={inputBaseClass('glass_ar_coating')}
                    >
                      {GLASS_AR_COATING_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {lang === 'ko' ? opt.label_ko : opt.label_en}
                        </option>
                      ))}
                    </select>
                    <p className="text-[11px] text-amber-800/90 leading-snug mt-0.5">
                      {t.glassCostNotice}
                    </p>
                  </FieldRow>

                  <FieldRow
                    fieldKey="glass_base_tau"
                    lang={lang}
                    isMissing={validation.missingFields.has('glass_base_tau')}
                    isDefaultActive={!isBaseTauOverridden && formData.glass_base_tau.trim() === expectedBaseTau}
                    isOverrideActive={isBaseTauOverridden}
                  >
                    <input
                      id="field-glass_base_tau"
                      type="number"
                      step="0.01"
                      min="0"
                      max="1"
                      value={formData.glass_base_tau}
                      onChange={(e) => updateField('glass_base_tau', e.target.value)}
                      placeholder={expectedBaseTau}
                      className={`${inputBaseClass('glass_base_tau')} font-mono tabular-nums ${
                        isBaseTauOverridden ? 'border-amber-400 bg-amber-50/30' : ''
                      }`}
                    />
                    {isBaseTauOverridden && (
                      <div className="no-print flex items-center justify-end mt-0.5">
                        <button
                          type="button"
                          onClick={() => updateField('glass_base_tau', expectedBaseTau)}
                          className="text-[11px] font-semibold text-[#0f4c5c] hover:underline cursor-pointer"
                        >
                          {t.glassBaseTauResetBtn(expectedBaseTau)}
                        </button>
                      </div>
                    )}
                  </FieldRow>
                </>
              );
            })()}

            {renderNumberField('ref_tau_glass')}
            {renderNumberField('ref_f_heat')}
            {renderNumberField('q_cond_sensible_wm2')}
            {renderNumberField('ref_crop_transp_wm2')}
            {renderNumberField('ref_vent_area_ratio')}
            {renderNumberField('ref_vent_max_angle')}
          </div>

          {/* Optional Screen Configuration (report_cover_meta.screens -> Overview #3) */}
          {(() => {
            const filledScreenCount = countFilledScreenLayers(formData.screens);
            const layerLabels: Record<ScreenLayerKey, string> = {
              gable: t.screenLayerGable,
              deckUpper: t.screenLayerDeckUpper,
              deckMiddle: t.screenLayerDeckMiddle,
              deckLower: t.screenLayerDeckLower,
            };
            return (
              <div className="mt-6 pt-5 border-t border-slate-200">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3.5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-[14.5px] font-bold text-[#0f4c5c]">
                        {t.screenConfigTitle}
                      </h3>
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold border ${
                          filledScreenCount > 0
                            ? 'border-[#0f4c5c]/30 bg-[#eef6f8] text-[#0f4c5c]'
                            : 'border-slate-300 bg-slate-100 text-slate-600'
                        }`}
                      >
                        {filledScreenCount > 0
                          ? t.screenConfigFilledBadge(filledScreenCount)
                          : t.screenConfigOptionalBadge}
                      </span>
                    </div>
                    <p className="text-[12.5px] text-slate-600 mt-0.5 leading-snug">
                      {t.screenConfigDesc}
                    </p>
                  </div>

                  {filledScreenCount > 0 && (
                    <button
                      type="button"
                      onClick={handleClearScreens}
                      className="no-print inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                      {t.screenConfigClearBtn}
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {SCREEN_LAYER_KEYS.map((layerKey) => {
                    const layer = formData.screens[layerKey];
                    const hasValue =
                      layer.model.trim() !== '' ||
                      layer.control.trim() !== '' ||
                      layer.shadePct.trim() !== '' ||
                      layer.energySavingPct.trim() !== '';
                    return (
                      <div
                        key={layerKey}
                        className={`rounded-lg border p-3.5 transition-colors ${
                          hasValue
                            ? 'border-[#0f4c5c]/35 bg-[#f4fafb]'
                            : 'border-slate-200 bg-slate-50/70'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 pb-2 mb-2.5 border-b border-slate-200/80">
                          <span className="text-[13px] font-bold text-slate-800">
                            {layerLabels[layerKey]}
                          </span>
                          <span className="font-mono text-[11px] text-slate-500">
                            screens.{layerKey}
                          </span>
                        </div>

                        <div className="flex flex-col gap-2.5">
                          <div className="flex flex-col gap-1">
                            <label
                              htmlFor={`screen-${layerKey}-model`}
                              className="text-[12px] font-semibold text-slate-700"
                            >
                              {t.screenModelLabel}
                            </label>
                            <input
                              id={`screen-${layerKey}-model`}
                              type="text"
                              value={layer.model}
                              onChange={(e) =>
                                handleScreenChange(layerKey, 'model', e.target.value)
                              }
                              placeholder={t.screenModelPlaceholder}
                              className="print-input w-full h-[36px] px-2.5 rounded-md border border-slate-300 bg-white text-[13px] text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0f4c5c]/20 focus:border-[#0f4c5c]"
                            />
                          </div>

                          <div className="flex flex-col gap-1">
                            <label
                              htmlFor={`screen-${layerKey}-control`}
                              className="text-[12px] font-semibold text-slate-700"
                            >
                              {t.screenControlLabel}
                            </label>
                            <input
                              id={`screen-${layerKey}-control`}
                              type="text"
                              value={layer.control}
                              onChange={(e) =>
                                handleScreenChange(layerKey, 'control', e.target.value)
                              }
                              placeholder={t.screenControlPlaceholder}
                              className="print-input w-full h-[36px] px-2.5 rounded-md border border-slate-300 bg-white text-[13px] text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0f4c5c]/20 focus:border-[#0f4c5c]"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-2.5">
                            <div className="flex flex-col gap-1">
                              <label
                                htmlFor={`screen-${layerKey}-shadePct`}
                                className="text-[12px] font-semibold text-slate-700"
                              >
                                {t.screenShadePctLabel}
                              </label>
                              <input
                                id={`screen-${layerKey}-shadePct`}
                                type="number"
                                min="0"
                                max="100"
                                step="any"
                                value={layer.shadePct}
                                onChange={(e) =>
                                  handleScreenChange(layerKey, 'shadePct', e.target.value)
                                }
                                placeholder={t.screenShadePctPlaceholder}
                                className="print-input w-full h-[36px] px-2.5 rounded-md border border-slate-300 bg-white font-mono text-[13px] tabular-nums text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0f4c5c]/20 focus:border-[#0f4c5c]"
                              />
                            </div>

                            <div className="flex flex-col gap-1">
                              <label
                                htmlFor={`screen-${layerKey}-energySavingPct`}
                                className="text-[12px] font-semibold text-slate-700"
                              >
                                {t.screenEnergySavingPctLabel}
                              </label>
                              <input
                                id={`screen-${layerKey}-energySavingPct`}
                                type="number"
                                min="0"
                                max="100"
                                step="any"
                                value={layer.energySavingPct}
                                onChange={(e) =>
                                  handleScreenChange(
                                    layerKey,
                                    'energySavingPct',
                                    e.target.value
                                  )
                                }
                                placeholder={t.screenEnergySavingPctPlaceholder}
                                className="print-input w-full h-[36px] px-2.5 rounded-md border border-slate-300 bg-white font-mono text-[13px] tabular-nums text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0f4c5c]/20 focus:border-[#0f4c5c]"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })()}
        </section>

        {/* 07. Module 4: Heating, Boiler & Emergency Power */}
        <section
          id="sec-7"
          className="print-section bg-white border border-slate-200 rounded-lg p-6 mb-5"
        >
          <div className="print-section-head border-b border-slate-200 pb-3 mb-4">
            <h2 className="text-[16px] font-bold text-[#0f4c5c]">{t.sec7Title}</h2>
            <p className="text-[13px] text-slate-600 mt-0.5">{t.sec7Desc}</p>
          </div>

          <div className="flex flex-col gap-3.5">
            {renderNumberField('arch_env_area_m2', { isAutoOptional: true })}
            {renderNumberField('ref_u_value_wm2k')}
            {renderNumberField('ref_infiltration_ach')}
            {renderNumberField('ref_t_target_heat_c', { isAutoOptional: true })}
            {renderNumberField('ref_heat_safety_factor')}
            {renderNumberField('ref_buffer_tank_hr')}
            {renderNumberField('ref_buffer_dt_c')}
            <div className="rounded-md border border-amber-300 bg-amber-50/70 px-3.5 py-2.5 flex items-start gap-2 text-[12.5px] text-amber-900">
              <Info className="w-4 h-4 text-amber-700 mt-0.5 shrink-0" aria-hidden="true" />
              <span className="font-medium leading-snug">{t.mod4BufferNote}</span>
            </div>
            {renderNumberField('ref_emer_load_kw')}
            {renderNumberField('ref_emer_hours')}
            {renderNumberField('ref_gen_load_factor')}
            {renderNumberField('ref_fuel_spec_l_kwh')}
          </div>
        </section>

        {/* 08–10. Modules 5, 6, 7 (calculator26 1:1 parity) */}
        <ExtendedModules
          formData={formData}
          lang={lang}
          missingFields={validation.missingFields}
          updateField={updateField}
          applyPresetPatch={applyPresetPatch}
          isDefaultActive={isDefaultActive}
        />

        {/* 11. Respondent & A4 Print Sign-off Block */}
        <section
          id="sec-11"
          className="print-section bg-white border border-slate-200 rounded-lg p-6 mb-5"
        >
          <div className="print-section-head border-b border-slate-200 pb-3 mb-4">
            <h2 className="text-[16px] font-bold text-[#0f4c5c]">{t.sec11Title}</h2>
            <p className="text-[13px] text-slate-600 mt-0.5">{t.sec11Desc}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="field-respondent_name" className="text-[13px] font-semibold text-slate-800">
                {t.respName}
              </label>
              <input
                id="field-respondent_name"
                type="text"
                value={formData.respondent_name}
                onChange={(e) => updateField('respondent_name', e.target.value)}
                className="print-input w-full h-[38px] px-2.5 rounded-md border border-slate-300 bg-white text-[13.5px] focus:outline-none focus:border-[#0f4c5c]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="field-respondent_org" className="text-[13px] font-semibold text-slate-800">
                {t.respOrg}
              </label>
              <input
                id="field-respondent_org"
                type="text"
                value={formData.respondent_org}
                onChange={(e) => updateField('respondent_org', e.target.value)}
                className="print-input w-full h-[38px] px-2.5 rounded-md border border-slate-300 bg-white text-[13.5px] focus:outline-none focus:border-[#0f4c5c]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="field-respondent_contact" className="text-[13px] font-semibold text-slate-800">
                {t.respContact}
              </label>
              <input
                id="field-respondent_contact"
                type="text"
                value={formData.respondent_contact}
                onChange={(e) => updateField('respondent_contact', e.target.value)}
                className="print-input w-full h-[38px] px-2.5 rounded-md border border-slate-300 bg-white text-[13.5px] focus:outline-none focus:border-[#0f4c5c]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="field-respondent_date" className="text-[13px] font-semibold text-slate-800">
                {t.respDate}
              </label>
              <input
                id="field-respondent_date"
                type="date"
                value={formData.respondent_date}
                onChange={(e) => updateField('respondent_date', e.target.value)}
                className="print-input w-full h-[38px] px-2.5 rounded-md border border-slate-300 bg-white font-mono text-[13.5px] focus:outline-none focus:border-[#0f4c5c]"
              />
            </div>
          </div>

          <div className="print-flex items-end justify-between border border-slate-500 h-12 px-3 py-1.5 mt-3 text-[9pt] text-slate-600">
            <span className="font-semibold">{t.respSignature}</span>
            <span>(Signature / Stamp)</span>
          </div>
        </section>

        {/* Bottom File Save / Import / Print Action Bar */}
        <div className="no-print bg-white border border-slate-200 rounded-lg px-6 py-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={isSendingJson}
              onClick={() => handleSaveRequest('json')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#0f4c5c] hover:bg-[#0b3a46] disabled:opacity-60 disabled:cursor-not-allowed text-white text-[13px] font-semibold whitespace-nowrap cursor-pointer transition-colors"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              {isSendingJson ? t.savingAndSendingJson : t.saveJsonBtn}
            </button>

            <button
              type="button"
              onClick={() => handleSaveRequest('csv')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 text-[13px] font-semibold whitespace-nowrap cursor-pointer transition-colors"
            >
              <FileSpreadsheet className="w-4 h-4 text-[#0f4c5c] shrink-0" aria-hidden="true" />
              {t.saveCsvBtn}
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 text-[13px] font-semibold whitespace-nowrap cursor-pointer transition-colors"
            >
              <Upload className="w-4 h-4 text-slate-600 shrink-0" aria-hidden="true" />
              {t.loadJsonBtn}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleJsonImport}
              className="hidden"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-900 text-[13px] font-semibold whitespace-nowrap cursor-pointer transition-colors"
            >
              <Printer className="w-4 h-4 text-[#0f4c5c] shrink-0" aria-hidden="true" />
              {t.printPdfBtn}
            </button>
          </div>
        </div>
      </main>

      {/* Non-blocking Toast */}
      {toastMsg && (
        <div
          role="status"
          className="no-print fixed right-5 bottom-5 bg-slate-900 text-white px-4 py-2.5 rounded-lg text-[13px] font-medium shadow-lg z-50"
        >
          {toastMsg}
        </div>
      )}

      {/* Pre-Save Validation Confirmation Modal */}
      {pendingExport && (
        <div
          role="dialog"
          aria-modal="true"
          className="no-print fixed inset-0 bg-slate-900/45 flex items-center justify-center p-4 z-50"
        >
          <div className="bg-white border border-slate-200 rounded-lg max-w-lg w-full p-6 shadow-xl">
            <div className="flex items-start gap-2.5 mb-2">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
              <h3 className="text-[16px] font-bold text-slate-900">{t.warnModalTitle}</h3>
            </div>
            <p className="text-[13px] text-slate-600 mb-3">{t.warnModalDesc}</p>
            <ul className="max-h-52 overflow-y-auto list-disc pl-5 mb-5 text-[12.5px] text-amber-900 space-y-1">
              {validation.issues.map((issue, idx) => (
                <li key={`${issue.field}-${idx}`}>
                  {formatDisplayCodeText(lang === 'ko' ? issue.message_ko : issue.message_en)}
                </li>
              ))}
            </ul>
            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setPendingExport(null)}
                className="px-4 py-2 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-800 cursor-pointer"
              >
                {t.warnModalReview}
              </button>
              <button
                type="button"
                onClick={() => {
                  const target = pendingExport;
                  setPendingExport(null);
                  executeExport(target);
                }}
                className="px-4 py-2 rounded-md bg-[#0f4c5c] hover:bg-[#0b3a46] text-xs font-semibold text-white cursor-pointer"
              >
                {t.warnModalProceed}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Email Sent Confirmation Modal */}
      {emailSuccessFilename && (
        <div
          role="dialog"
          aria-modal="true"
          className="no-print fixed inset-0 bg-slate-900/45 flex items-center justify-center p-4 z-50"
        >
          <div className="bg-white border border-slate-200 rounded-lg max-w-md w-full p-6 shadow-xl">
            <div className="flex items-start gap-2.5 mb-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="text-[16px] font-bold text-slate-900">{t.emailModalTitle}</h3>
                <p className="text-[14px] font-semibold text-emerald-700 mt-1">{t.emailModalMessage}</p>
              </div>
            </div>
            <p className="text-[13px] text-slate-600 mt-2 mb-5 leading-relaxed">
              {t.emailModalDetail(emailSuccessFilename)}
            </p>
            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={() => setEmailSuccessFilename(null)}
                className="px-4 py-2 rounded-md bg-[#0f4c5c] hover:bg-[#0b3a46] text-xs font-semibold text-white cursor-pointer"
              >
                {t.emailModalClose}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
