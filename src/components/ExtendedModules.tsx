import React from 'react';
import { AlertTriangle, Info, RotateCcw } from 'lucide-react';
import {
  CHAMBER_COUNT_OPTIONS,
  CHAMBER_FOOTPRINT_OPTIONS,
  DUCT_RUN_SIDES_OPTIONS,
  HEAT_BUFFER_MODE_OPTIONS,
  HEAT_SOURCE_MODE_OPTIONS,
  MOD5_DEFAULTS,
  MOD6_DEFAULTS,
  MOD7_DEFAULTS,
  PAD_THICKNESS_OPTIONS,
  SEOSAN_LBA_PRESET,
  SEOSAN_SC_LBA_PRESET,
  SEOSAN_WB_LBA_PRESET,
  TARIFF_CURRENCY_OPTIONS,
  TEXAS_5HA_SC_PRESET,
  type ChamberFootprintMode,
  type HeatBufferMode,
  type HeatSourceMode,
  type Lang,
  type SiteFormData,
  type TariffCurrency,
} from '../data/formSchema';
import { FIELD_SPECS, UI_COPY, getFieldText } from '../data/i18n';

type FieldKey = keyof typeof FIELD_SPECS;

export interface ExtendedModulesProps {
  formData: SiteFormData;
  lang: Lang;
  missingFields: Set<string>;
  updateField: <K extends keyof SiteFormData>(key: K, value: SiteFormData[K]) => void;
  applyPresetPatch: (patch: Partial<SiteFormData>, toastMessage: string) => void;
  isDefaultActive: (key: keyof SiteFormData) => boolean;
}

interface RowProps {
  fieldKey: FieldKey;
  lang: Lang;
  isMissing: boolean;
  isDisabled?: boolean;
  disabledBadge?: string;
  isDefaultActive?: boolean;
  isAutoOptional?: boolean;
  isOverrideActive?: boolean;
  unitOverride?: string;
  children: React.ReactNode;
  printOptions?: string[];
  selectedValue?: string;
}

function ModFieldRow({
  fieldKey,
  lang,
  isMissing,
  isDisabled = false,
  disabledBadge,
  isDefaultActive = false,
  isAutoOptional = false,
  isOverrideActive = false,
  unitOverride,
  children,
  printOptions,
  selectedValue,
}: RowProps) {
  const f = getFieldText(fieldKey, lang);
  const t = UI_COPY[lang];
  return (
    <div
      className={`print-field-row grid grid-cols-1 md:grid-cols-[245px_230px_86px_1fr] gap-2.5 md:gap-3 items-start pb-3.5 border-b border-slate-100 last:border-b-0 last:pb-0 transition-opacity ${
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
              {t.defaultBadge}
            </span>
          )}
          {isAutoOptional && !isOverrideActive && !isDisabled && (
            <span className="no-print font-mono text-[10px] font-semibold px-1.5 py-0.5 rounded-[3px] border border-[#0f4c5c]/30 bg-[#eef6f8] text-[#0f4c5c] leading-none">
              {t.autoDefaultBadge}
            </span>
          )}
          {isOverrideActive && !isDisabled && (
            <span className="no-print font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-[3px] border border-amber-400 bg-amber-50 text-amber-800 leading-none">
              {t.overrideBadge}
            </span>
          )}
          {isDisabled && disabledBadge && (
            <span className="font-mono text-[10px] font-semibold px-1.5 py-0.5 rounded-[3px] border border-slate-300 bg-slate-100 text-slate-600 leading-none">
              {disabledBadge}
            </span>
          )}
        </div>
        <span className="font-mono text-[11.5px] text-slate-500">{fieldKey}</span>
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

      <div className="print-unit h-[38px] flex items-center justify-center font-mono text-[11px] font-semibold text-[#0f4c5c] bg-slate-100 rounded-md px-1.5 w-fit md:w-full tabular-nums text-center leading-tight">
        {unitOverride ?? f.unit}
      </div>

      <div className="flex flex-col gap-1 pt-1.5">
        <span className={`text-[12.5px] leading-snug ${isDisabled ? 'text-slate-500' : 'text-slate-600'}`}>
          {f.guide}
        </span>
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

function SubGroupHeader({ title }: { title: string }) {
  return (
    <div className="mt-5 mb-3 pt-3 border-t border-slate-200 first:mt-0 first:pt-0 first:border-t-0">
      <h3 className="text-[13px] font-bold text-[#0f4c5c] tracking-tight bg-[#eef6f8] border-l-4 border-[#0f4c5c] px-3 py-1.5 rounded-r-md">
        {title}
      </h3>
    </div>
  );
}

export function ExtendedModules({
  formData,
  lang,
  missingFields,
  updateField,
  applyPresetPatch,
  isDefaultActive,
}: ExtendedModulesProps) {
  const t = UI_COPY[lang];
  const isUsd = formData.tariff_currency === 'USD';
  const energyKwhUnit = isUsd ? '$/kWh' : lang === 'ko' ? '원/kWh' : 'KRW/kWh';
  const massKgUnit = isUsd ? '$/kg' : lang === 'ko' ? '원/kg' : 'KRW/kg';
  const waterM3Unit = isUsd ? 'USD/m³' : lang === 'ko' ? '원/m³' : 'KRW/m³';

  const isBoilerOnly = formData.heat_source_mode === 'boiler_only';
  const isScDisabled = !formData.semi_closed_enabled;
  const isRoDisabled = !formData.wb_ro_enabled;

  const inputClass = (disabled = false, isOverride = false) => {
    if (disabled) {
      return 'print-input w-full h-[38px] px-2.5 rounded-md border border-slate-300 bg-slate-100 text-slate-500 text-[13.5px] font-mono tabular-nums cursor-not-allowed focus:outline-none';
    }
    return `print-input w-full h-[38px] px-2.5 rounded-md border text-[13.5px] text-slate-900 bg-white font-mono tabular-nums transition-colors focus:outline-none focus:ring-2 focus:ring-[#0f4c5c]/20 focus:border-[#0f4c5c] ${
      isOverride ? 'border-amber-400 bg-amber-50/30' : 'border-slate-300'
    }`;
  };

  const selectClass = (disabled = false) => {
    if (disabled) {
      return 'print-input w-full h-[38px] px-2.5 rounded-md border border-slate-300 bg-slate-100 text-slate-500 text-[13px] cursor-not-allowed focus:outline-none';
    }
    return 'print-input w-full h-[38px] px-2.5 rounded-md border border-slate-300 text-[13px] text-slate-900 bg-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#0f4c5c]/20 focus:border-[#0f4c5c]';
  };

  const numRow = (
    key: FieldKey & keyof SiteFormData,
    opts?: {
      nullable?: boolean;
      disabled?: boolean;
      disabledBadge?: string;
      forcedValue?: string;
      unitOverride?: string;
      step?: string;
      min?: string;
    }
  ) => {
    const rawVal = String(formData[key] ?? '');
    const isOverride = Boolean(opts?.nullable && rawVal.trim() !== '');
    const disabled = Boolean(opts?.disabled);
    const displayVal = disabled && opts?.forcedValue !== undefined ? opts.forcedValue : rawVal;

    return (
      <ModFieldRow
        key={key}
        fieldKey={key}
        lang={lang}
        isMissing={missingFields.has(key)}
        isDisabled={disabled}
        disabledBadge={opts?.disabledBadge}
        isDefaultActive={!opts?.nullable && isDefaultActive(key)}
        isAutoOptional={Boolean(opts?.nullable && !isOverride)}
        isOverrideActive={isOverride}
        unitOverride={opts?.unitOverride}
      >
        <input
          id={`field-${key}`}
          type="number"
          step={opts?.step ?? 'any'}
          min={opts?.min}
          disabled={disabled}
          value={displayVal}
          onChange={(e) => updateField(key, e.target.value as SiteFormData[typeof key])}
          placeholder={getFieldText(key, lang).placeholder}
          className={inputClass(disabled, isOverride)}
        />
        {opts?.nullable && isOverride && !disabled && (
          <div className="no-print flex justify-end">
            <button
              type="button"
              onClick={() => updateField(key, '' as SiteFormData[typeof key])}
              className="text-[11px] font-semibold text-[#0f4c5c] hover:underline cursor-pointer"
            >
              {t.resetToAutoBtn}
            </button>
          </div>
        )}
      </ModFieldRow>
    );
  };

  const selectRow = (
    key: FieldKey & keyof SiteFormData,
    options: Array<{ value: string; label_ko: string; label_en: string }>,
    opts?: { disabled?: boolean; disabledBadge?: string }
  ) => {
    const val = String(formData[key] ?? '');
    const disabled = Boolean(opts?.disabled);
    return (
      <ModFieldRow
        key={key}
        fieldKey={key}
        lang={lang}
        isMissing={missingFields.has(key)}
        isDisabled={disabled}
        disabledBadge={opts?.disabledBadge}
        isDefaultActive={isDefaultActive(key)}
        printOptions={options.map((o) => o.value)}
        selectedValue={val}
      >
        <select
          id={`field-${key}`}
          disabled={disabled}
          value={val}
          onChange={(e) => updateField(key, e.target.value as SiteFormData[typeof key])}
          className={selectClass(disabled)}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {lang === 'ko' ? opt.label_ko : opt.label_en}
            </option>
          ))}
        </select>
      </ModFieldRow>
    );
  };

  const boolRow = (
    key: 'semi_closed_enabled' | 'sc_chamber_diffused_glass' | 'wb_ro_enabled',
    trueText: string,
    falseText: string,
    opts?: { disabled?: boolean; disabledBadge?: string }
  ) => {
    const checked = Boolean(formData[key]);
    const disabled = Boolean(opts?.disabled);
    return (
      <ModFieldRow
        key={key}
        fieldKey={key}
        lang={lang}
        isMissing={false}
        isDisabled={disabled}
        disabledBadge={opts?.disabledBadge}
      >
        <label
          className={`inline-flex items-center gap-2.5 h-[38px] px-3 rounded-md border text-[13px] font-medium transition-colors ${
            disabled
              ? 'border-slate-300 bg-slate-100 text-slate-500 cursor-not-allowed'
              : 'border-slate-300 bg-white text-slate-800 cursor-pointer hover:border-[#0f4c5c]'
          }`}
        >
          <input
            id={`field-${key}`}
            type="checkbox"
            disabled={disabled}
            checked={checked}
            onChange={(e) => updateField(key, e.target.checked)}
            className="w-4 h-4 accent-[#0f4c5c] shrink-0"
          />
          <span className="truncate">{checked ? trueText : falseText}</span>
        </label>
      </ModFieldRow>
    );
  };

  const heatCoilPreview = formData.boiler_heat_cap_kw.trim()
    ? `${Number(formData.boiler_heat_cap_kw).toLocaleString()} kW`
    : lang === 'ko'
    ? 'AUTO (모듈 ④ 보일러 부하 연동)'
    : 'AUTO (Linked to Mod 4 Boiler)';
  const coolCoilPreview = formData.hp_cool_cap_kw.trim()
    ? `${Number(formData.hp_cool_cap_kw).toLocaleString()} kW`
    : lang === 'ko'
    ? 'AUTO (모듈 ③ 냉방 부하 연동)'
    : 'AUTO (Linked to Mod 3 Cooling)';

  return (
    <>
      {/* 08. Module 5: Energy, Buffer & CO2 Balance */}
      <section
        id="sec-8"
        className="print-section bg-white border border-slate-200 rounded-lg p-6 mb-5"
      >
        <div className="print-section-head border-b border-slate-200 pb-3 mb-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2.5">
          <div>
            <h2 className="text-[16px] font-bold text-[#0f4c5c]">{t.sec8Title}</h2>
            <p className="text-[13px] text-slate-600 mt-0.5">{t.sec8Desc}</p>
          </div>
          <div className="no-print flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                applyPresetPatch(
                  SEOSAN_LBA_PRESET,
                  lang === 'ko'
                    ? 'VAN DER HOEVEN 예시값(49,464 m²)이 모듈 ⑤에 적용되었습니다.'
                    : 'VAN DER HOEVEN Example values (49,464 m²) applied to Module 5.'
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0f4c5c] hover:bg-[#0b3a46] text-white text-[12px] font-semibold cursor-pointer transition-colors"
            >
              {t.mod5PresetSeosan}
            </button>
            <button
              type="button"
              onClick={() =>
                applyPresetPatch(
                  MOD5_DEFAULTS,
                  lang === 'ko'
                    ? '모듈 ⑤ 항목이 기본값으로 복원되었습니다.'
                    : 'Restored Module 5 defaults.'
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-[12px] font-semibold cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              {t.mod5PresetRestore}
            </button>
          </div>
        </div>

        <SubGroupHeader title={t.mod5GroupA} />
        <div className="flex flex-col gap-3.5">
          <ModFieldRow
            fieldKey="heat_source_mode"
            lang={lang}
            isMissing={false}
            isDefaultActive={isDefaultActive('heat_source_mode')}
            printOptions={HEAT_SOURCE_MODE_OPTIONS.map((o) => o.value)}
            selectedValue={formData.heat_source_mode}
          >
            <select
              id="field-heat_source_mode"
              value={formData.heat_source_mode}
              onChange={(e) => {
                const mode = e.target.value as HeatSourceMode;
                updateField('heat_source_mode', mode);
                if (mode === 'boiler_only') {
                  updateField('hp_heat_cap_kw', '0');
                  updateField('hp_heat_share_ratio', '0');
                }
              }}
              className={selectClass(false)}
            >
              {HEAT_SOURCE_MODE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {lang === 'ko' ? opt.label_ko : opt.label_en}
                </option>
              ))}
            </select>
          </ModFieldRow>

          {isBoilerOnly && (
            <div className="rounded-md border border-amber-300 bg-amber-50/70 px-3.5 py-2.5 flex items-start gap-2 text-[12.5px] text-amber-900">
              <Info className="w-4 h-4 text-amber-700 mt-0.5 shrink-0" aria-hidden="true" />
              <span className="font-medium leading-snug">{t.mod5BoilerOnlyBanner}</span>
            </div>
          )}

          <ModFieldRow
            fieldKey="heat_buffer_mode"
            lang={lang}
            isMissing={false}
            isDefaultActive={isDefaultActive('heat_buffer_mode')}
            printOptions={HEAT_BUFFER_MODE_OPTIONS.map((o) => o.value)}
            selectedValue={formData.heat_buffer_mode}
          >
            <select
              id="field-heat_buffer_mode"
              value={formData.heat_buffer_mode}
              onChange={(e) => updateField('heat_buffer_mode', e.target.value as HeatBufferMode)}
              className={selectClass(false)}
            >
              {HEAT_BUFFER_MODE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {lang === 'ko' ? opt.label_ko : opt.label_en}
                </option>
              ))}
            </select>
          </ModFieldRow>

          {numRow('hp_heat_cap_kw', {
            nullable: true,
            disabled: isBoilerOnly,
            forcedValue: '0',
            disabledBadge: t.mod5DisabledBoilerOnly,
          })}
          {numRow('boiler_heat_cap_kw', { nullable: true })}
          {numRow('hp_cool_cap_kw', { nullable: true })}
        </div>

        <SubGroupHeader title={t.mod5GroupB} />
        <div className="flex flex-col gap-3.5">
          {numRow('buffer_shift_heat_h')}
          {numRow('buffer_dt_heat_k')}
          {numRow('buffer_shift_cold_h')}
          {numRow('buffer_dt_cold_k')}
          {numRow('buffer_tank_height_m')}
          {numRow('heat_buffer_vol_m3_override', { nullable: true })}
          {numRow('cold_buffer_vol_m3_override', { nullable: true })}
        </div>

        <SubGroupHeader title={t.mod5GroupC} />
        <div className="flex flex-col gap-3.5">
          {numRow('annual_heat_demand_kwh_m2')}
          {numRow('annual_cool_demand_kwh_m2')}
          {numRow('hp_heat_share_ratio', {
            disabled: isBoilerOnly,
            forcedValue: '0',
            disabledBadge: t.mod5DisabledBoilerOnly,
            step: '0.001',
            min: '0',
          })}
          {numRow('hp_cop_heating', { step: '0.01' })}
          {numRow('hp_cop_cooling', { step: '0.01' })}
          {numRow('boiler_thermal_eff', { step: '0.01' })}
          {numRow('lng_lhv_mj_kg', { step: '0.1' })}
          {numRow('elec_base_kwh_m2', { step: '0.1' })}
          {numRow('elec_fans_kwh_m2', { step: '0.1' })}
          {numRow('elec_lights_kwh_m2', { nullable: true })}
        </div>

        <SubGroupHeader title={t.mod5GroupD} />
        <div className="flex flex-col gap-3.5">
          {numRow('liquid_co2_cap_kg_h_ha', { step: '1' })}
          {numRow('boiler_co2_factor_kg_kwh', { step: '0.01' })}
          {numRow('boiler_co2_util_ratio', { step: '0.01' })}
          {numRow('annual_co2_gross_kg_m2', { step: '0.1' })}
          {numRow('liquid_co2_import_kg_m2_override', { nullable: true })}
        </div>

        <SubGroupHeader title={t.mod5GroupE} />
        <div className="flex flex-col gap-3.5">
          <ModFieldRow
            fieldKey="tariff_currency"
            lang={lang}
            isMissing={false}
            isDefaultActive={isDefaultActive('tariff_currency')}
            printOptions={TARIFF_CURRENCY_OPTIONS.map((o) => o.value)}
            selectedValue={formData.tariff_currency}
          >
            <select
              id="field-tariff_currency"
              value={formData.tariff_currency}
              onChange={(e) => updateField('tariff_currency', e.target.value as TariffCurrency)}
              className={selectClass(false)}
            >
              {TARIFF_CURRENCY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {lang === 'ko' ? opt.label_ko : opt.label_en}
                </option>
              ))}
            </select>
          </ModFieldRow>
          {numRow('tariff_elec_per_kwh', { nullable: true, unitOverride: energyKwhUnit })}
          {numRow('tariff_lng_per_kg', { nullable: true, unitOverride: massKgUnit })}
          {numRow('tariff_co2_per_kg', { nullable: true, unitOverride: massKgUnit })}
        </div>
      </section>

      {/* 09. Module 6: Semi-Closed (ModulAir) */}
      <section
        id="sec-9"
        className="print-section bg-white border border-slate-200 rounded-lg p-6 mb-5"
      >
        <div className="print-section-head border-b border-slate-200 pb-3 mb-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2.5">
          <div>
            <h2 className="text-[16px] font-bold text-[#0f4c5c]">{t.sec9Title}</h2>
            <p className="text-[13px] text-slate-600 mt-0.5">{t.sec9Desc}</p>
          </div>
          <div className="no-print flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                applyPresetPatch(
                  SEOSAN_SC_LBA_PRESET,
                  lang === 'ko'
                    ? 'VAN DER HOEVEN 예시값(238본 · 60 m³/m²·h)이 모듈 ⑥에 적용되었습니다.'
                    : 'VAN DER HOEVEN Example semi-closed values (238 ducts · 60 m³/m²·h) applied.'
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0f4c5c] hover:bg-[#0b3a46] text-white text-[12px] font-semibold cursor-pointer transition-colors"
            >
              {t.mod6PresetSeosan}
            </button>
            <button
              type="button"
              onClick={() =>
                applyPresetPatch(
                  TEXAS_5HA_SC_PRESET,
                  lang === 'ko'
                    ? '모듈 ⑥ 텍사스 5ha 예시가 적용되었습니다.'
                    : 'Applied Texas 5ha preset to Module 6.'
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#0f4c5c] bg-white hover:bg-[#eef6f8] text-[#0f4c5c] text-[12px] font-semibold cursor-pointer transition-colors"
            >
              {t.mod6PresetTexas}
            </button>
            <button
              type="button"
              onClick={() =>
                applyPresetPatch(
                  MOD6_DEFAULTS,
                  lang === 'ko'
                    ? '모듈 ⑥ 항목이 기본값으로 복원되었습니다.'
                    : 'Restored Module 6 defaults.'
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-[12px] font-semibold cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              {t.mod6PresetRestore}
            </button>
          </div>
        </div>

        <div className="mb-3">
          {boolRow('semi_closed_enabled', t.mod6EnabledTrue, t.mod6EnabledFalse)}
        </div>

        {isScDisabled && (
          <div className="rounded-md border border-slate-300 bg-slate-100 px-3.5 py-2.5 mb-4 flex items-start gap-2 text-[12.5px] text-slate-700">
            <Info className="w-4 h-4 text-slate-500 mt-0.5 shrink-0" aria-hidden="true" />
            <span className="font-medium leading-snug">{t.mod6DisabledBanner}</span>
          </div>
        )}

        <SubGroupHeader title={t.mod6GroupA} />
        <div className="flex flex-col gap-3.5">
          {numRow('sc_duct_pitch_m', { nullable: true, disabled: isScDisabled, disabledBadge: t.mod6DisabledBadge })}
          {selectRow('sc_duct_run_sides', DUCT_RUN_SIDES_OPTIONS, { disabled: isScDisabled, disabledBadge: t.mod6DisabledBadge })}
          {numRow('sc_central_corridor_w_m', { disabled: isScDisabled, disabledBadge: t.mod6DisabledBadge })}
          {numRow('sc_duct_count_override', { nullable: true, disabled: isScDisabled, disabledBadge: t.mod6DisabledBadge, step: '1' })}
          {numRow('sc_duct_od_mm', { disabled: isScDisabled, disabledBadge: t.mod6DisabledBadge, step: '1' })}
          {numRow('sc_duct_id_mm', { disabled: isScDisabled, disabledBadge: t.mod6DisabledBadge, step: '1' })}
          {numRow('sc_duct_friction_f', { disabled: isScDisabled, disabledBadge: t.mod6DisabledBadge, step: '0.001' })}
        </div>

        <SubGroupHeader title={t.mod6GroupB} />
        <div className="flex flex-col gap-3.5">
          {numRow('sc_design_vent_rate_m3_m2h', { disabled: isScDisabled, disabledBadge: t.mod6DisabledBadge })}
          {numRow('sc_fan_total_eff', { disabled: isScDisabled, disabledBadge: t.mod6DisabledBadge, step: '0.01' })}
          {numRow('sc_dp_coil_pa', { disabled: isScDisabled, disabledBadge: t.mod6DisabledBadge, step: '1' })}
          {numRow('sc_dp_nozzle_pa', { disabled: isScDisabled, disabledBadge: t.mod6DisabledBadge, step: '1' })}
          {numRow('sc_dp_pad_pa_override', { nullable: true, disabled: isScDisabled, disabledBadge: t.mod6DisabledBadge, step: '1' })}
          {numRow('sc_fan_motor_margin', { disabled: isScDisabled, disabledBadge: t.mod6DisabledBadge, step: '0.01' })}
          {numRow('sc_fan_rated_kw_override', { nullable: true, disabled: isScDisabled, disabledBadge: t.mod6DisabledBadge, step: '0.1' })}
          {numRow('sc_fan_eflh_yr', { disabled: isScDisabled, disabledBadge: t.mod6DisabledBadge, step: '10' })}
        </div>

        <SubGroupHeader title={t.mod6GroupC} />
        <div className="flex flex-col gap-3.5">
          {selectRow('sc_pad_thickness_mm', PAD_THICKNESS_OPTIONS, { disabled: isScDisabled, disabledBadge: t.mod6DisabledBadge })}
          {numRow('sc_pad_eff_override', { nullable: true, disabled: isScDisabled, disabledBadge: t.mod6DisabledBadge, step: '0.01' })}
          {numRow('sc_pad_face_vel_target_ms', { disabled: isScDisabled, disabledBadge: t.mod6DisabledBadge, step: '0.1' })}
          {numRow('sc_pad_wall_count', { nullable: true, disabled: isScDisabled, disabledBadge: t.mod6DisabledBadge, step: '1' })}
          {numRow('sc_pad_h_m_override', { nullable: true, disabled: isScDisabled, disabledBadge: t.mod6DisabledBadge, step: '0.1' })}
          {numRow('sc_pad_flush_ratio', { disabled: isScDisabled, disabledBadge: t.mod6DisabledBadge, step: '0.01' })}

          {/* Read-only AUTO linked coil rows */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 rounded-md border border-[#b6d8e0] bg-[#eef6f8]/70 px-3.5 py-2.5 my-1">
            <div className="flex flex-col gap-0.5">
              <span className="text-[12px] font-bold text-[#0f4c5c]">{t.mod6CoilHeatLabel}</span>
              <span className="font-mono text-[13px] font-semibold text-slate-900">{heatCoilPreview}</span>
              <span className="text-[11.5px] text-slate-600">{t.mod6CoilHeatNote}</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-[12px] font-bold text-[#0f4c5c]">{t.mod6CoilCoolLabel}</span>
              <span className="font-mono text-[13px] font-semibold text-slate-900">{coolCoilPreview}</span>
              <span className="text-[11.5px] text-slate-600">{t.mod6CoilCoolNote}</span>
            </div>
          </div>

          {numRow('sc_cool_shr', { disabled: isScDisabled, disabledBadge: t.mod6DisabledBadge, step: '0.01' })}
          {numRow('sc_winter_flow_ratio', { disabled: isScDisabled, disabledBadge: t.mod6DisabledBadge, step: '0.01' })}
          {numRow('sc_night_cool_flow_ratio', { disabled: isScDisabled, disabledBadge: t.mod6DisabledBadge, step: '0.01' })}
        </div>

        <SubGroupHeader title={t.mod6GroupD} />
        <div className="flex flex-col gap-3.5">
          {selectRow('sc_chamber_count', CHAMBER_COUNT_OPTIONS, { disabled: isScDisabled, disabledBadge: t.mod6DisabledBadge })}
          {numRow('sc_chamber_depth_m', { disabled: isScDisabled, disabledBadge: t.mod6DisabledBadge, step: '0.1' })}
          <ModFieldRow
            fieldKey="sc_chamber_footprint_mode"
            lang={lang}
            isMissing={false}
            isDisabled={isScDisabled}
            disabledBadge={t.mod6DisabledBadge}
            isDefaultActive={isDefaultActive('sc_chamber_footprint_mode')}
            printOptions={CHAMBER_FOOTPRINT_OPTIONS.map((o) => o.value)}
            selectedValue={formData.sc_chamber_footprint_mode}
          >
            <select
              id="field-sc_chamber_footprint_mode"
              disabled={isScDisabled}
              value={formData.sc_chamber_footprint_mode}
              onChange={(e) =>
                updateField('sc_chamber_footprint_mode', e.target.value as ChamberFootprintMode)
              }
              className={selectClass(isScDisabled)}
            >
              {CHAMBER_FOOTPRINT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {lang === 'ko' ? opt.label_ko : opt.label_en}
                </option>
              ))}
            </select>
          </ModFieldRow>
          {boolRow('sc_chamber_diffused_glass', t.mod6DiffusedTrue, t.mod6DiffusedFalse, {
            disabled: isScDisabled,
            disabledBadge: t.mod6DisabledBadge,
          })}
          {numRow('sc_louver_vel_target_ms', { disabled: isScDisabled, disabledBadge: t.mod6DisabledBadge, step: '0.1' })}
        </div>
      </section>

      {/* 10. Module 7: Integrated Water Balance */}
      <section
        id="sec-10"
        className="print-section bg-white border border-slate-200 rounded-lg p-6 mb-5"
      >
        <div className="print-section-head border-b border-slate-200 pb-3 mb-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2.5">
          <div>
            <h2 className="text-[16px] font-bold text-[#0f4c5c]">{t.sec10Title}</h2>
            <p className="text-[13px] text-slate-600 mt-0.5">{t.sec10Desc}</p>
          </div>
          <div className="no-print flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                applyPresetPatch(
                  SEOSAN_WB_LBA_PRESET,
                  lang === 'ko'
                    ? 'VAN DER HOEVEN 예시값(49,464 m²)이 모듈 ⑦에 적용되었습니다.'
                    : 'VAN DER HOEVEN Example values (49,464 m²) applied to Module 7.'
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0f4c5c] hover:bg-[#0b3a46] text-white text-[12px] font-semibold cursor-pointer transition-colors"
            >
              {t.mod7PresetSeosan}
            </button>
            <button
              type="button"
              onClick={() =>
                applyPresetPatch(
                  MOD7_DEFAULTS,
                  lang === 'ko'
                    ? '모듈 ⑦ 항목이 기본값으로 복원되었습니다.'
                    : 'Restored Module 7 defaults.'
                )
              }
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-[12px] font-semibold cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              {t.mod7PresetRestore}
            </button>
          </div>
        </div>

        <div className="rounded-md border border-[#b6d8e0] bg-[#eef6f8] px-3.5 py-2.5 mb-3 flex items-start gap-2 text-[12.5px] text-[#0b3a46]">
          <Info className="w-4 h-4 text-[#0f4c5c] mt-0.5 shrink-0" aria-hidden="true" />
          <span className="font-medium leading-snug">{t.mod7ExclusionNotice}</span>
        </div>

        {isScDisabled && (
          <div className="rounded-md border border-amber-300 bg-amber-50/70 px-3.5 py-2.5 mb-4 flex items-start gap-2 text-[12.5px] text-amber-900">
            <Info className="w-4 h-4 text-amber-700 mt-0.5 shrink-0" aria-hidden="true" />
            <span className="font-medium leading-snug">{t.mod7SemiClosedOffNotice}</span>
          </div>
        )}

        <SubGroupHeader title={t.mod7GroupA} />
        <div className="flex flex-col gap-3.5">
          {numRow('wb_general_m3_m2_yr', { step: '0.01' })}
          {numRow('wb_irrig_annual_factor', { step: '0.01' })}
          {numRow('wb_irrig_gross_m3_m2_override', { nullable: true, step: '0.01' })}
          {numRow('wb_drain_ratio', { step: '0.01' })}
          {numRow('wb_drain_recirc_eff', { step: '0.01' })}
        </div>

        <SubGroupHeader title={t.mod7GroupB} />
        <div className="flex flex-col gap-3.5">
          {numRow('wb_pad_equiv_h_yr', { step: '10' })}
          {numRow('wb_pad_peak_hours_day', { step: '0.5' })}
          {numRow('wb_pad_flush_ratio_override', { nullable: true, step: '0.01' })}
          {numRow('wb_pad_annual_m3_m2_override', { nullable: true, step: '0.01' })}
        </div>

        <SubGroupHeader title={t.mod7GroupC} />
        <div className="flex flex-col gap-3.5">
          {numRow('wb_cond_recovery_eff', { step: '0.01' })}
          {numRow('wb_cond_shr_annual', { nullable: true, step: '0.01' })}
          {numRow('wb_cond_annual_m3_m2_override', { nullable: true, step: '0.01' })}
        </div>

        <SubGroupHeader title={t.mod7GroupD} />
        <div className="flex flex-col gap-3.5">
          {numRow('wb_annual_rain_mm', { step: '10' })}
          {numRow('wb_rain_days_yr', { step: '1' })}
          {numRow('wb_rain_util_eff', { step: '0.01' })}
        </div>

        <SubGroupHeader title={t.mod7GroupE} />
        <div className="flex flex-col gap-3.5">
          {boolRow('wb_ro_enabled', t.mod7RoTrue, t.mod7RoFalse)}
          {numRow('wb_ro_recovery_ratio', {
            disabled: isRoDisabled,
            disabledBadge: t.mod7RoDisabledBadge,
            step: '0.01',
          })}
          {numRow('wb_raw_tank_actual_days_target', { nullable: true, step: '0.5' })}
        </div>

        <SubGroupHeader title={t.mod7GroupF} />
        <div className="flex flex-col gap-3.5">
          {numRow('wb_tariff_external_per_m3', { nullable: true, unitOverride: waterM3Unit })}
          {numRow('wb_tariff_wastewater_per_m3', { nullable: true, unitOverride: waterM3Unit })}
        </div>
      </section>
    </>
  );
}
