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
  | 'KR_ANDONG'
  | 'KR_YESAN'
  | 'KR_SEOUL'
  | 'KR_DAEJEON'
  | 'KR_DAEGU'
  | 'KR_GWANGJU'
  | 'KR_JEONJU'
  | 'KR_CHEONGJU'
  | 'KR_CHUNCHEON'
  | 'KR_GANGNEUNG'
  | 'KR_SOKCHO'
  | 'KR_WONJU'
  | 'KR_CHUNGJU'
  | 'KR_SEOSAN'
  | 'KR_POHANG'
  | 'KR_GUNSAN'
  | 'KR_MOKPO'
  | 'KR_YEOSU'
  | 'KR_SUNCHEON'
  | 'KR_HONGSEONG'
  | 'KR_SEOGWIPO'
  | 'KR_JINJU'
  | 'KR_TAEBAEK'
  | 'KR_BUYEO'
  | 'KR_JEONGEUP'
  | 'KR_GOCHANG'
  | 'KR_GEOCHANG'
  | 'KR_MIRYANG'
  | 'KR_CHEORWON'
  | 'KR_SANGJU'
  | 'KR_BUKBUSAN'
  | 'KR_SEOCHEONGJU'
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

export type HeatSourceMode = 'hybrid_hp_boiler' | 'boiler_only';
export type HeatBufferMode = 'shift' | 'peak';
export type TariffCurrency = 'KRW' | 'USD';
export type ChamberFootprintMode = 'inside' | 'outside';
export type RainSourceType =
  | 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL'
  | 'MOE_KWRA_2019_APPENDIX_OFFICIAL';
export type GlassType = 'low_iron_flat' | 'tempered' | 'no_low_tempered' | 'diffused';
export type GlassArCoating = 'none' | 'ar_1side' | 'ar_2side';

export interface StructuralSpecMember {
  spec: string;
  area_mm2: number;
  b_mm: number;
  h_mm: number;
  t_mm: number;
  nominal?: string;
}

export interface StructuralSpecTier {
  grade: 'light' | 'standard' | 'heavy';
  col: StructuralSpecMember;
  truss: StructuralSpecMember;
  web: StructuralSpecMember;
}

export interface StructuralSpecGroup {
  label_ko: string;
  label_en: string;
  items: StructuralSpecMember[];
}

export interface StructuralSpecCatalogEntry {
  code: 'KDS_41_12_00' | 'ASCE_7_22' | 'EN_13031_1' | 'JP_JGHA';
  label: string;
  labelEn: string;
  tiers: StructuralSpecTier[];
  extraTrussSpecs?: StructuralSpecMember[];
  memberGroups?: {
    col: StructuralSpecGroup[];
    truss: StructuralSpecGroup[];
    web: StructuralSpecGroup[];
  };
}

const KDS_LEGACY_COL_SPECS: StructuralSpecMember[] = [
  { spec: 'C-100x100x3.2t', area_mm2: 1210, b_mm: 100, h_mm: 100, t_mm: 3.2 },
  { spec: 'C-120x120x4.0t', area_mm2: 1824, b_mm: 120, h_mm: 120, t_mm: 4.0 },
  { spec: 'C-150x150x4.5t', area_mm2: 2568, b_mm: 150, h_mm: 150, t_mm: 4.5 },
];

const KDS_LEGACY_TRUSS_SPECS: StructuralSpecMember[] = [
  { spec: 'C-60x60x2.3t', area_mm2: 512, b_mm: 60, h_mm: 60, t_mm: 2.3 },
  { spec: 'C-75x45x3.2t', area_mm2: 690, b_mm: 75, h_mm: 45, t_mm: 3.2 },
  { spec: 'C-100x50x3.2t', area_mm2: 882, b_mm: 100, h_mm: 50, t_mm: 3.2 },
  { spec: 'C-100x100x4.0t', area_mm2: 1536, b_mm: 100, h_mm: 100, t_mm: 4.0 },
  { spec: 'C-125x65x4.5t', area_mm2: 1629, b_mm: 125, h_mm: 65, t_mm: 4.5 },
  { spec: 'C-125x75x4.5t', area_mm2: 1719, b_mm: 125, h_mm: 75, t_mm: 4.5 },
  { spec: 'C-150x75x4.5t', area_mm2: 1944, b_mm: 150, h_mm: 75, t_mm: 4.5 },
];

const KDS_LEGACY_WEB_SPECS: StructuralSpecMember[] = [
  { spec: 'C-30x30x2.0t', area_mm2: 217, b_mm: 30, h_mm: 30, t_mm: 2.0 },
  { spec: 'C-40x40x2.3t', area_mm2: 335, b_mm: 40, h_mm: 40, t_mm: 2.3 },
  { spec: 'C-50x50x2.3t', area_mm2: 427, b_mm: 50, h_mm: 50, t_mm: 2.3 },
];

export const STRUCTURAL_SPEC_CATALOG: Record<StructuralSpecCatalogEntry['code'], StructuralSpecCatalogEntry> = {
  KDS_41_12_00: {
    code: 'KDS_41_12_00',
    label: '한국 (KDS 41 12 00)',
    labelEn: 'Korea (KDS 41 12 00)',
    tiers: [
      {
        grade: 'light',
        col: { spec: 'SHS 100x100x3.2t', area_mm2: 1213, b_mm: 100, h_mm: 100, t_mm: 3.2 },
        truss: { spec: 'SHS 60x60x2.3t', area_mm2: 531, b_mm: 60, h_mm: 60, t_mm: 2.3 },
        web: { spec: 'SHS 30x30x2.0t', area_mm2: 224, b_mm: 30, h_mm: 30, t_mm: 2.0 },
      },
      {
        grade: 'standard',
        col: { spec: 'SHS 125x125x3.2t', area_mm2: 1559, b_mm: 125, h_mm: 125, t_mm: 3.2 },
        truss: { spec: 'SHS 75x75x3.2t', area_mm2: 919, b_mm: 75, h_mm: 75, t_mm: 3.2 },
        web: { spec: 'SHS 40x40x2.3t', area_mm2: 347, b_mm: 40, h_mm: 40, t_mm: 2.3 },
      },
      {
        grade: 'heavy',
        col: { spec: 'SHS 150x150x4.5t', area_mm2: 2619, b_mm: 150, h_mm: 150, t_mm: 4.5 },
        truss: { spec: 'SHS 100x100x4.0t', area_mm2: 1495, b_mm: 100, h_mm: 100, t_mm: 4.0 },
        web: { spec: 'SHS 50x50x2.3t', area_mm2: 439, b_mm: 50, h_mm: 50, t_mm: 2.3 },
      },
    ],
    extraTrussSpecs: [
      { spec: 'SHS 100x100x4.5t', area_mm2: 1667, b_mm: 100, h_mm: 100, t_mm: 4.5 },
      { spec: 'RHS 125x75x4.5t', area_mm2: 1719, b_mm: 125, h_mm: 75, t_mm: 4.5 },
      { spec: 'SHS 125x125x4.5t', area_mm2: 2118, b_mm: 125, h_mm: 125, t_mm: 4.5 },
      { spec: 'SHS 125x125x6.0t', area_mm2: 2763, b_mm: 125, h_mm: 125, t_mm: 6.0 },
    ],
    memberGroups: {
      col: [
        {
          label_ko: '정사각관 (SHS · 국내 표준)',
          label_en: 'SHS Square Hollow Section (KR Standard)',
          items: [
            { spec: 'SHS 100x100x3.2t', area_mm2: 1213, b_mm: 100, h_mm: 100, t_mm: 3.2 },
            { spec: 'SHS 125x125x3.2t', area_mm2: 1559, b_mm: 125, h_mm: 125, t_mm: 3.2 },
            { spec: 'SHS 125x125x4.5t', area_mm2: 2118, b_mm: 125, h_mm: 125, t_mm: 4.5 },
            { spec: 'SHS 150x150x4.5t', area_mm2: 2619, b_mm: 150, h_mm: 150, t_mm: 4.5 },
            { spec: 'SHS 150x150x6.0t', area_mm2: 3363, b_mm: 150, h_mm: 150, t_mm: 6.0 },
          ],
        },
        {
          label_ko: '직사각관 (RHS · 국내 표준)',
          label_en: 'RHS Rectangular Hollow Section (KR Standard)',
          items: [
            { spec: 'RHS 125x75x3.2t', area_mm2: 1213, b_mm: 125, h_mm: 75, t_mm: 3.2 },
            { spec: 'RHS 150x75x3.2t', area_mm2: 1373, b_mm: 150, h_mm: 75, t_mm: 3.2 },
            { spec: 'RHS 150x75x4.5t', area_mm2: 1892, b_mm: 150, h_mm: 75, t_mm: 4.5 },
            { spec: 'RHS 150x100x3.2t', area_mm2: 1533, b_mm: 150, h_mm: 100, t_mm: 3.2 },
            { spec: 'RHS 150x100x4.5t', area_mm2: 2117, b_mm: 150, h_mm: 100, t_mm: 4.5 },
          ],
        },
        {
          label_ko: '기존 C형강 (하위 호환)',
          label_en: 'Legacy C-Channel (Backward Compatibility)',
          items: KDS_LEGACY_COL_SPECS,
        },
      ],
      truss: [
        {
          label_ko: '직사각관 (RHS · 국내 표준)',
          label_en: 'RHS Rectangular Hollow Section (KR Standard)',
          items: [
            { spec: 'RHS 50x30x2.3t', area_mm2: 333, b_mm: 50, h_mm: 30, t_mm: 2.3 },
            { spec: 'RHS 60x30x2.3t', area_mm2: 379, b_mm: 60, h_mm: 30, t_mm: 2.3 },
            { spec: 'RHS 75x45x2.3t', area_mm2: 517, b_mm: 75, h_mm: 45, t_mm: 2.3 },
            { spec: 'RHS 75x45x3.2t', area_mm2: 690, b_mm: 75, h_mm: 45, t_mm: 3.2 },
            { spec: 'RHS 80x40x2.3t', area_mm2: 517, b_mm: 80, h_mm: 40, t_mm: 2.3 },
            { spec: 'RHS 80x40x3.2t', area_mm2: 701, b_mm: 80, h_mm: 40, t_mm: 3.2 },
            { spec: 'RHS 100x50x2.3t', area_mm2: 655, b_mm: 100, h_mm: 50, t_mm: 2.3 },
            { spec: 'RHS 100x50x3.2t', area_mm2: 882, b_mm: 100, h_mm: 50, t_mm: 3.2 },
          ],
        },
        {
          label_ko: '정사각관 (SHS · 국내 표준)',
          label_en: 'SHS Square Hollow Section (KR Standard)',
          items: [
            { spec: 'SHS 50x50x2.3t', area_mm2: 439, b_mm: 50, h_mm: 50, t_mm: 2.3 },
            { spec: 'SHS 60x60x2.3t', area_mm2: 531, b_mm: 60, h_mm: 60, t_mm: 2.3 },
            { spec: 'SHS 75x75x2.3t', area_mm2: 655, b_mm: 75, h_mm: 75, t_mm: 2.3 },
            { spec: 'SHS 75x75x3.2t', area_mm2: 919, b_mm: 75, h_mm: 75, t_mm: 3.2 },
            { spec: 'SHS 100x100x4.0t', area_mm2: 1495, b_mm: 100, h_mm: 100, t_mm: 4.0 },
            { spec: 'SHS 100x100x4.5t', area_mm2: 1667, b_mm: 100, h_mm: 100, t_mm: 4.5 },
          ],
        },
        {
          label_ko: '기존 C형강 (하위 호환)',
          label_en: 'Legacy C-Channel (Backward Compatibility)',
          items: KDS_LEGACY_TRUSS_SPECS,
        },
      ],
      web: [
        {
          label_ko: '정사각관 (SHS · 국내 표준)',
          label_en: 'SHS Square Hollow Section (KR Standard)',
          items: [
            { spec: 'SHS 25x25x2.0t', area_mm2: 174, b_mm: 25, h_mm: 25, t_mm: 2.0 },
            { spec: 'SHS 25x25x2.3t', area_mm2: 195, b_mm: 25, h_mm: 25, t_mm: 2.3 },
            { spec: 'SHS 30x30x2.0t', area_mm2: 224, b_mm: 30, h_mm: 30, t_mm: 2.0 },
            { spec: 'SHS 30x30x2.3t', area_mm2: 241, b_mm: 30, h_mm: 30, t_mm: 2.3 },
            { spec: 'SHS 40x40x2.0t', area_mm2: 294, b_mm: 40, h_mm: 40, t_mm: 2.0 },
            { spec: 'SHS 40x40x2.3t', area_mm2: 347, b_mm: 40, h_mm: 40, t_mm: 2.3 },
            { spec: 'SHS 50x50x2.3t', area_mm2: 439, b_mm: 50, h_mm: 50, t_mm: 2.3 },
          ],
        },
        {
          label_ko: '직사각관 (RHS · 국내 표준)',
          label_en: 'RHS Rectangular Hollow Section (KR Standard)',
          items: [
            { spec: 'RHS 30x20x1.6t', area_mm2: 143, b_mm: 30, h_mm: 20, t_mm: 1.6 },
            { spec: 'RHS 40x20x2.0t', area_mm2: 214, b_mm: 40, h_mm: 20, t_mm: 2.0 },
            { spec: 'RHS 40x20x2.3t', area_mm2: 241, b_mm: 40, h_mm: 20, t_mm: 2.3 },
            { spec: 'RHS 50x30x2.0t', area_mm2: 294, b_mm: 50, h_mm: 30, t_mm: 2.0 },
            { spec: 'RHS 50x30x2.3t', area_mm2: 333, b_mm: 50, h_mm: 30, t_mm: 2.3 },
          ],
        },
        {
          label_ko: '기존 C형강 (하위 호환)',
          label_en: 'Legacy C-Channel (Backward Compatibility)',
          items: KDS_LEGACY_WEB_SPECS,
        },
      ],
    },
  },
  ASCE_7_22: {
    code: 'ASCE_7_22',
    label: '미국 (ASCE 7-22)',
    labelEn: 'US (ASCE 7-22)',
    tiers: [
      {
        grade: 'light',
        col: { spec: 'HSS 4x4x1/4', area_mm2: 2174, b_mm: 101.6, h_mm: 101.6, t_mm: 6.35, nominal: '4" × 4" × 1/4"' },
        truss: { spec: 'HSS 2-1/2x2-1/2x3/16', area_mm2: 1058, b_mm: 63.5, h_mm: 63.5, t_mm: 4.76, nominal: '2-1/2" × 2-1/2" × 3/16"' },
        web: { spec: 'HSS 1-1/2x1-1/2x1/8', area_mm2: 403, b_mm: 38.1, h_mm: 38.1, t_mm: 3.18, nominal: '1-1/2" × 1-1/2" × 1/8"' },
      },
      {
        grade: 'standard',
        col: { spec: 'HSS 5x5x1/4', area_mm2: 2794, b_mm: 127.0, h_mm: 127.0, t_mm: 6.35, nominal: '5" × 5" × 1/4"' },
        truss: { spec: 'HSS 3x3x3/16', area_mm2: 1297, b_mm: 76.2, h_mm: 76.2, t_mm: 4.76, nominal: '3" × 3" × 3/16"' },
        web: { spec: 'HSS 2x2x1/8', area_mm2: 554, b_mm: 50.8, h_mm: 50.8, t_mm: 3.18, nominal: '2" × 2" × 1/8"' },
      },
      {
        grade: 'heavy',
        col: { spec: 'HSS 6x6x1/4', area_mm2: 3413, b_mm: 152.4, h_mm: 152.4, t_mm: 6.35, nominal: '6" × 6" × 1/4"' },
        truss: { spec: 'HSS 4x3x1/4', area_mm2: 2000, b_mm: 101.6, h_mm: 76.2, t_mm: 6.35, nominal: '4" × 3" × 1/4"' },
        web: { spec: 'HSS 2x2x3/16', area_mm2: 800, b_mm: 50.8, h_mm: 50.8, t_mm: 4.76, nominal: '2" × 2" × 3/16"' },
      },
    ],
  },
  EN_13031_1: {
    code: 'EN_13031_1',
    label: '유럽 (EN 13031-1)',
    labelEn: 'Europe (EN 13031-1)',
    tiers: [
      {
        grade: 'light',
        col: { spec: 'SHS 100x100x3.0', area_mm2: 1144, b_mm: 100, h_mm: 100, t_mm: 3.0 },
        truss: { spec: 'SHS 60x60x2.5', area_mm2: 554, b_mm: 60, h_mm: 60, t_mm: 2.5 },
        web: { spec: 'SHS 30x30x2.0', area_mm2: 217, b_mm: 30, h_mm: 30, t_mm: 2.0 },
      },
      {
        grade: 'standard',
        col: { spec: 'SHS 120x120x4.0', area_mm2: 1816, b_mm: 120, h_mm: 120, t_mm: 4.0 },
        truss: { spec: 'RHS 80x40x3.0', area_mm2: 664, b_mm: 80, h_mm: 40, t_mm: 3.0 },
        web: { spec: 'SHS 40x40x2.0', area_mm2: 297, b_mm: 40, h_mm: 40, t_mm: 2.0 },
      },
      {
        grade: 'heavy',
        col: { spec: 'SHS 150x150x4.5', area_mm2: 2568, b_mm: 150, h_mm: 150, t_mm: 4.5 },
        truss: { spec: 'RHS 100x50x3.0', area_mm2: 844, b_mm: 100, h_mm: 50, t_mm: 3.0 },
        web: { spec: 'SHS 50x50x2.5', area_mm2: 463, b_mm: 50, h_mm: 50, t_mm: 2.5 },
      },
    ],
  },
  JP_JGHA: {
    code: 'JP_JGHA',
    label: '일본 (JP_JGHA)',
    labelEn: 'Japan (JP_JGHA)',
    tiers: [
      {
        grade: 'light',
        col: { spec: 'C-100x100x3.2t', area_mm2: 1210, b_mm: 100, h_mm: 100, t_mm: 3.2 },
        truss: { spec: 'C-60x60x2.3t', area_mm2: 512, b_mm: 60, h_mm: 60, t_mm: 2.3 },
        web: { spec: 'C-30x30x2.0t', area_mm2: 217, b_mm: 30, h_mm: 30, t_mm: 2.0 },
      },
      {
        grade: 'standard',
        col: { spec: 'C-125x125x4.5t', area_mm2: 2118, b_mm: 125, h_mm: 125, t_mm: 4.5 },
        truss: { spec: 'C-75x45x3.2t', area_mm2: 690, b_mm: 75, h_mm: 45, t_mm: 3.2 },
        web: { spec: 'C-40x40x2.3t', area_mm2: 335, b_mm: 40, h_mm: 40, t_mm: 2.3 },
      },
      {
        grade: 'heavy',
        col: { spec: 'C-150x150x4.5t', area_mm2: 2568, b_mm: 150, h_mm: 150, t_mm: 4.5 },
        truss: { spec: 'C-100x50x3.2t', area_mm2: 882, b_mm: 100, h_mm: 50, t_mm: 3.2 },
        web: { spec: 'C-50x50x2.3t', area_mm2: 427, b_mm: 50, h_mm: 50, t_mm: 2.3 },
      },
    ],
  },
};

export function getStructuralCatalogByDesignCode(
  designCode: DesignCode,
  regionPreset?: RegionPresetKey
): StructuralSpecCatalogEntry {
  const effectiveCode =
    designCode && designCode !== 'ALL'
      ? designCode
      : REGION_PRESETS.find((p) => p.key === regionPreset)?.design_code || 'ASCE_7_22';
  switch (effectiveCode) {
    case 'KDS_41_12_00':
      return STRUCTURAL_SPEC_CATALOG.KDS_41_12_00;
    case 'NEN_EN_13031_1':
      return STRUCTURAL_SPEC_CATALOG.EN_13031_1;
    case 'JP_BCJ':
      return STRUCTURAL_SPEC_CATALOG.JP_JGHA;
    default:
      return STRUCTURAL_SPEC_CATALOG.ASCE_7_22;
  }
}

export const SECONDARY_MEMBER_SPEC_PRESETS = {
  arch_tie_beam_spec: [
    'SHS 50x50x2.3t',
    'SHS 60x60x2.3t',
    'SHS 60x60x3.2t',
    'RHS 75x45x2.3t',
  ],
  arch_purlin_spec: [
    'SHS 50x50x2.3t',
    'RHS 60x30x2.3t',
    'AL-Profile (KS D 6759)',
  ],
  arch_side_girt_spec: [
    'SHS 50x50x2.3t',
    'RHS 60x30x2.3t',
    'SHS 60x60x2.3t',
    'SHS 60x60x3.2t',
    'RHS 75x45x2.3t',
  ],
} as const;

export type AutoStructuralGrade = StructuralSpecTier['grade'] | 'extra_heavy';

export interface AutoStructuralMemberPreview {
  spec: string;
  area_mm2: number;
  reqAreaMm2: number;
  grade: AutoStructuralGrade;
}

export interface AutoStructuralSpecsResult {
  catalogCode: StructuralSpecCatalogEntry['code'];
  qEnvKpa: number;
  qTotalKpa: number;
  col: AutoStructuralMemberPreview;
  truss: AutoStructuralMemberPreview;
  web: AutoStructuralMemberPreview;
}

const GRADE_RANK: Record<AutoStructuralGrade, number> = {
  light: 0,
  standard: 1,
  heavy: 2,
  extra_heavy: 3,
};

export function computeAutoStructuralSpecs(
  data: Pick<
    SiteFormData,
    | 'ref_design_code'
    | 'region_preset'
    | 'arch_span_m'
    | 'arch_section_m'
    | 'arch_truss_height_m'
    | 'load_dead_kpa'
    | 'ref_ll_crop_kpa'
    | 'geo_wind_ms'
    | 'geo_snow_kpa'
    | 'gust_factor'
    | 'ref_q_env_kpa'
    | 'ref_fa_col_mpa'
    | 'ref_fa_truss_mpa'
    | 'arch_gutter_hanging'
    | 'crop_mix'
  >
): AutoStructuralSpecsResult {
  const catalog = getStructuralCatalogByDesignCode(data.ref_design_code, data.region_preset);

  const parsePos = (raw: string | undefined, fallback: number): number => {
    const n = parseFloat(String(raw ?? '').trim());
    return Number.isFinite(n) && n > 0 ? n : fallback;
  };
  const parseNonNeg = (raw: string | undefined, fallback: number): number => {
    const n = parseFloat(String(raw ?? '').trim());
    return Number.isFinite(n) && n >= 0 ? n : fallback;
  };

  const spanM = parsePos(data.arch_span_m, 8.0);
  const sectionM = parsePos(data.arch_section_m, 4.5);
  const trussHeightM = resolveEffectiveTrussHeightM(data.arch_span_m, data.arch_truss_height_m);

  const dlKpa = parsePos(data.load_dead_kpa, 0.25);
  const autoCropLoad =
    data.arch_gutter_hanging === false
      ? 0
      : computeAutoStructCropValues(data.crop_mix).cropLoadKpa;
  const cropLoadRaw = parseFloat(String(data.ref_ll_crop_kpa ?? '').trim());
  const cropLoadKpa =
    Number.isFinite(cropLoadRaw) && cropLoadRaw >= 0 ? cropLoadRaw : autoCropLoad;

  const windMs = parseNonNeg(data.geo_wind_ms, 30.0);
  const snowKpa = parseNonNeg(data.geo_snow_kpa, 0.5);
  const gustFactor = parsePos(data.gust_factor, 1.0);
  const faColMpa = parsePos(data.ref_fa_col_mpa, 80.0);
  const faTrussMpa = parsePos(data.ref_fa_truss_mpa, 120.0);

  const qWindKpa = (0.5 * 1.225 * windMs * windMs * gustFactor) / 1000;
  const sEffKpa = snowKpa * 0.8;
  const qEnvOverrideRaw = parseFloat(String(data.ref_q_env_kpa ?? '').trim());
  const qEnvKpa =
    Number.isFinite(qEnvOverrideRaw) && qEnvOverrideRaw > 0
      ? qEnvOverrideRaw
      : Math.max(sEffKpa, qWindKpa);

  const qTotalKpa = dlKpa + cropLoadKpa + qEnvKpa;

  // 1. Column axial demand & required area
  const pColKn = qTotalKpa * spanM * sectionM;
  const colReqAreaMm2 = Math.max(1, Math.round((pColKn * 1000) / faColMpa));

  // 2. Truss chord bending demand & required area
  const wTrussKnM = qTotalKpa * sectionM;
  const mTrussKnM = (wTrussKnM * spanM * spanM) / 8;
  const fChordKn = mTrussKnM / trussHeightM;
  const trussReqAreaMm2 = Math.max(1, Math.round((fChordKn * 1000) / faTrussMpa));

  // 3. Truss web diagonal shear demand & required area (45-deg lattice strut)
  const vMaxKn = (wTrussKnM * spanM) / 2;
  const fWebKn = vMaxKn * Math.SQRT2;
  const webReqAreaMm2 = Math.max(1, Math.round((fWebKn * 1000) / faColMpa));

  // Base load-severity grade floor for column selection
  const loadFloorGrade: StructuralSpecTier['grade'] =
    qTotalKpa >= 1.8 ? 'heavy' : qTotalKpa >= 1.1 ? 'standard' : 'light';

  const tiers = catalog.tiers;
  const colTier =
    tiers.find(
      (tier) =>
        GRADE_RANK[tier.grade] >= GRADE_RANK[loadFloorGrade] &&
        tier.col.area_mm2 >= colReqAreaMm2
    ) ?? tiers[tiers.length - 1];

  const trussCandidates: Array<{ member: StructuralSpecMember; grade: AutoStructuralGrade }> = [
    ...tiers.map((tier) => ({ member: tier.truss, grade: tier.grade as AutoStructuralGrade })),
    ...(catalog.extraTrussSpecs ?? []).map((member) => ({
      member,
      grade: 'extra_heavy' as const,
    })),
  ].sort((a, b) => a.member.area_mm2 - b.member.area_mm2);

  const selectedTruss =
    trussCandidates.find((cand) => cand.member.area_mm2 >= trussReqAreaMm2) ??
    trussCandidates[trussCandidates.length - 1];

  const isExtraHeavy = selectedTruss.grade === 'extra_heavy';
  const effectiveColTier = isExtraHeavy ? tiers[tiers.length - 1] : colTier;

  const webTargetGrade: StructuralSpecTier['grade'] =
    selectedTruss.grade === 'extra_heavy' ? 'heavy' : selectedTruss.grade;
  const webTier =
    tiers.find(
      (tier) =>
        GRADE_RANK[tier.grade] >= GRADE_RANK[webTargetGrade] &&
        tier.web.area_mm2 >= webReqAreaMm2
    ) ??
    tiers.find((tier) => tier.grade === webTargetGrade) ??
    tiers[tiers.length - 1];

  return {
    catalogCode: catalog.code,
    qEnvKpa: Math.round(qEnvKpa * 1000) / 1000,
    qTotalKpa: Math.round(qTotalKpa * 1000) / 1000,
    col: {
      spec: effectiveColTier.col.spec,
      area_mm2: effectiveColTier.col.area_mm2,
      reqAreaMm2: colReqAreaMm2,
      grade: isExtraHeavy ? 'extra_heavy' : effectiveColTier.grade,
    },
    truss: {
      spec: selectedTruss.member.spec,
      area_mm2: selectedTruss.member.area_mm2,
      reqAreaMm2: trussReqAreaMm2,
      grade: selectedTruss.grade,
    },
    web: {
      spec: webTier.web.spec,
      area_mm2: webTier.web.area_mm2,
      reqAreaMm2: webReqAreaMm2,
      grade: isExtraHeavy ? 'extra_heavy' : webTier.grade,
    },
  };
}

export const MOD5_KEYS = [
  'heat_source_mode',
  'heat_buffer_mode',
  'hp_heat_cap_kw',
  'boiler_heat_cap_kw',
  'hp_cool_cap_kw',
  'buffer_shift_heat_h',
  'buffer_dt_heat_k',
  'buffer_shift_cold_h',
  'buffer_dt_cold_k',
  'buffer_tank_height_m',
  'heat_buffer_vol_m3_override',
  'cold_buffer_vol_m3_override',
  'annual_heat_demand_kwh_m2',
  'annual_cool_demand_kwh_m2',
  'hp_heat_share_ratio',
  'hp_cop_heating',
  'hp_cop_cooling',
  'boiler_thermal_eff',
  'lng_lhv_mj_kg',
  'elec_base_kwh_m2',
  'elec_fans_kwh_m2',
  'elec_lights_kwh_m2',
  'liquid_co2_cap_kg_h_ha',
  'boiler_co2_factor_kg_kwh',
  'boiler_co2_util_ratio',
  'annual_co2_gross_kg_m2',
  'liquid_co2_import_kg_m2_override',
  'tariff_currency',
  'tariff_elec_per_kwh',
  'tariff_lng_per_kg',
  'tariff_co2_per_kg',
] as const;

export const MOD5_NULLABLE_KEYS: readonly string[] = [
  'hp_heat_cap_kw',
  'boiler_heat_cap_kw',
  'hp_cool_cap_kw',
  'heat_buffer_vol_m3_override',
  'cold_buffer_vol_m3_override',
  'elec_lights_kwh_m2',
  'liquid_co2_import_kg_m2_override',
  'tariff_elec_per_kwh',
  'tariff_lng_per_kg',
  'tariff_co2_per_kg',
];

export const MOD6_KEYS = [
  'semi_closed_enabled',
  'sc_duct_pitch_m',
  'sc_duct_run_sides',
  'sc_central_corridor_w_m',
  'sc_duct_count_override',
  'sc_duct_od_mm',
  'sc_duct_id_mm',
  'sc_duct_friction_f',
  'sc_design_vent_rate_m3_m2h',
  'sc_fan_total_eff',
  'sc_dp_coil_pa',
  'sc_dp_nozzle_pa',
  'sc_dp_pad_pa_override',
  'sc_fan_motor_margin',
  'sc_fan_rated_kw_override',
  'sc_fan_eflh_yr',
  'sc_pad_thickness_mm',
  'sc_pad_eff_override',
  'sc_pad_face_vel_target_ms',
  'sc_pad_wall_count',
  'sc_pad_h_m_override',
  'sc_pad_flush_ratio',
  'sc_cool_shr',
  'sc_winter_flow_ratio',
  'sc_night_cool_flow_ratio',
  'sc_chamber_count',
  'sc_chamber_depth_m',
  'sc_chamber_footprint_mode',
  'sc_chamber_diffused_glass',
  'sc_louver_vel_target_ms',
] as const;

export const MOD6_NULLABLE_KEYS: readonly string[] = [
  'sc_duct_pitch_m',
  'sc_duct_count_override',
  'sc_dp_pad_pa_override',
  'sc_fan_rated_kw_override',
  'sc_pad_eff_override',
  'sc_pad_wall_count',
  'sc_pad_h_m_override',
];

export const MOD7_KEYS = [
  'wb_general_m3_m2_yr',
  'wb_irrig_annual_factor',
  'wb_irrig_gross_m3_m2_override',
  'wb_drain_ratio',
  'wb_drain_recirc_eff',
  'wb_pad_equiv_h_yr',
  'wb_pad_peak_hours_day',
  'wb_pad_flush_ratio_override',
  'wb_pad_annual_m3_m2_override',
  'wb_cond_recovery_eff',
  'wb_cond_shr_annual',
  'wb_cond_annual_m3_m2_override',
  'wb_annual_rain_mm',
  'wb_rain_days_yr',
  'wb_rain_util_eff',
  'wb_ro_enabled',
  'wb_ro_recovery_ratio',
  'wb_raw_tank_actual_days_target',
  'wb_tariff_external_per_m3',
  'wb_tariff_wastewater_per_m3',
] as const;

export const MOD7_NULLABLE_KEYS: readonly string[] = [
  'wb_irrig_gross_m3_m2_override',
  'wb_pad_flush_ratio_override',
  'wb_pad_annual_m3_m2_override',
  'wb_cond_shr_annual',
  'wb_cond_annual_m3_m2_override',
  'wb_raw_tank_actual_days_target',
  'wb_tariff_external_per_m3',
  'wb_tariff_wastewater_per_m3',
];

export type CropPresetKey =
  | 'strawberry'
  | 'tomato'
  | 'cherry_tomato'
  | 'paprika'
  | 'cucumber'
  | 'melon'
  | 'lettuce'
  | 'custom';

export type TargetEnvSlotKey =
  | 'summer_day'
  | 'summer_night'
  | 'winter_day'
  | 'winter_night'
  | 'winter_night_min'
  | 'winter_predawn';

export const TARGET_ENV_SLOTS: readonly TargetEnvSlotKey[] = [
  'summer_day',
  'summer_night',
  'winter_day',
  'winter_night',
  'winter_night_min',
  'winter_predawn',
] as const;

export interface TargetEnvPoint {
  temp_c: string;
  rh_pct: string;
}

export type TargetEnvSlotMap = Record<TargetEnvSlotKey, TargetEnvPoint>;

export const DEFAULT_WINTER_PREDAWN_ENABLED = true;

export interface TargetEnvConfig extends TargetEnvSlotMap {
  winter_predawn_enabled: boolean;
  winter_predawn_lead_min: string;
}

export interface ExportedTargetEnvPoint {
  temp_c: number | null;
  rh_pct: number | null;
}

export interface ExportedTargetEnv {
  summer_day: ExportedTargetEnvPoint;
  summer_night: ExportedTargetEnvPoint;
  winter_day: ExportedTargetEnvPoint;
  winter_night: ExportedTargetEnvPoint;
  winter_night_min: ExportedTargetEnvPoint;
  winter_predawn: ExportedTargetEnvPoint;
  winter_predawn_enabled: boolean;
  winter_predawn_lead_min: number | null;
}

export function cloneTargetEnv(
  env?: Partial<TargetEnvSlotMap | TargetEnvConfig>
): TargetEnvConfig {
  const withOpts = (env ?? {}) as Partial<TargetEnvConfig>;
  const fallback = CROP_PRESETS?.custom?.target_env;
  const pick = (slot: TargetEnvSlotKey): TargetEnvPoint => {
    const src = withOpts[slot];
    const fb = fallback?.[slot] ?? { temp_c: '', rh_pct: '' };
    return {
      temp_c: typeof src?.temp_c === 'string' ? src.temp_c : fb.temp_c,
      rh_pct: typeof src?.rh_pct === 'string' ? src.rh_pct : fb.rh_pct,
    };
  };
  return {
    summer_day: pick('summer_day'),
    summer_night: pick('summer_night'),
    winter_day: pick('winter_day'),
    winter_night: pick('winter_night'),
    winter_night_min: pick('winter_night_min'),
    winter_predawn: pick('winter_predawn'),
    winter_predawn_enabled:
      typeof withOpts.winter_predawn_enabled === 'boolean'
        ? withOpts.winter_predawn_enabled
        : DEFAULT_WINTER_PREDAWN_ENABLED,
    winter_predawn_lead_min:
      typeof withOpts.winter_predawn_lead_min === 'string'
        ? withOpts.winter_predawn_lead_min
        : '',
  };
}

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
  target_env: TargetEnvSlotMap;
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
    target_env: {
      summer_day: { temp_c: '23.0', rh_pct: '70' },
      summer_night: { temp_c: '15.0', rh_pct: '75' },
      winter_day: { temp_c: '20.0', rh_pct: '65' },
      winter_night: { temp_c: '12.0', rh_pct: '75' },
      winter_night_min: { temp_c: '10.0', rh_pct: '75' },
      winter_predawn: { temp_c: '15.0', rh_pct: '70' },
    },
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
    target_rh_pct: '70',
    target_env: {
      summer_day: { temp_c: '25.0', rh_pct: '70' },
      summer_night: { temp_c: '18.0', rh_pct: '75' },
      winter_day: { temp_c: '21.0', rh_pct: '65' },
      winter_night: { temp_c: '16.0', rh_pct: '75' },
      winter_night_min: { temp_c: '14.0', rh_pct: '75' },
      winter_predawn: { temp_c: '20.0', rh_pct: '70' },
    },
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
    target_rh_pct: '70',
    target_env: {
      summer_day: { temp_c: '25.0', rh_pct: '70' },
      summer_night: { temp_c: '18.0', rh_pct: '75' },
      winter_day: { temp_c: '21.0', rh_pct: '65' },
      winter_night: { temp_c: '16.0', rh_pct: '75' },
      winter_night_min: { temp_c: '14.0', rh_pct: '75' },
      winter_predawn: { temp_c: '20.0', rh_pct: '70' },
    },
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
    target_env: {
      summer_day: { temp_c: '26.0', rh_pct: '75' },
      summer_night: { temp_c: '19.0', rh_pct: '78' },
      winter_day: { temp_c: '22.0', rh_pct: '70' },
      winter_night: { temp_c: '18.0', rh_pct: '78' },
      winter_night_min: { temp_c: '16.0', rh_pct: '78' },
      winter_predawn: { temp_c: '20.0', rh_pct: '72' },
    },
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
    target_env: {
      summer_day: { temp_c: '26.0', rh_pct: '75' },
      summer_night: { temp_c: '19.0', rh_pct: '80' },
      winter_day: { temp_c: '23.0', rh_pct: '70' },
      winter_night: { temp_c: '18.0', rh_pct: '80' },
      winter_night_min: { temp_c: '16.0', rh_pct: '80' },
      winter_predawn: { temp_c: '20.0', rh_pct: '74' },
    },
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
    target_env: {
      summer_day: { temp_c: '27.0', rh_pct: '70' },
      summer_night: { temp_c: '20.0', rh_pct: '72' },
      winter_day: { temp_c: '24.0', rh_pct: '65' },
      winter_night: { temp_c: '19.0', rh_pct: '72' },
      winter_night_min: { temp_c: '17.0', rh_pct: '72' },
      winter_predawn: { temp_c: '21.0', rh_pct: '68' },
    },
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
    target_env: {
      summer_day: { temp_c: '22.0', rh_pct: '70' },
      summer_night: { temp_c: '16.0', rh_pct: '75' },
      winter_day: { temp_c: '18.0', rh_pct: '65' },
      winter_night: { temp_c: '14.0', rh_pct: '75' },
      winter_night_min: { temp_c: '12.0', rh_pct: '75' },
      winter_predawn: { temp_c: '16.0', rh_pct: '70' },
    },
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
    target_temp_heat_c: '14.0',
    target_day_temp_c: '25.0',
    target_rh_pct: '70',
    target_env: {
      summer_day: { temp_c: '25.0', rh_pct: '70' },
      summer_night: { temp_c: '18.0', rh_pct: '75' },
      winter_day: { temp_c: '20.0', rh_pct: '65' },
      winter_night: { temp_c: '16.0', rh_pct: '75' },
      winter_night_min: { temp_c: '14.0', rh_pct: '75' },
      winter_predawn: { temp_c: '20.0', rh_pct: '70' },
    },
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
  target_env: TargetEnvConfig;
  gutter_per_span: string;
  load_kpa_per_gutter: string;
}

export function createCropFromPreset(
  presetKey: CropPresetKey,
  areaM2: string,
  id?: string
): CropMixItem {
  const preset = CROP_PRESETS[presetKey] || CROP_PRESETS.custom;
  const targetEnv = cloneTargetEnv(preset.target_env);
  return {
    id: id || `crop-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    preset_key: preset.key,
    crop_name: preset.key === 'custom' ? '' : preset.label,
    area_m2: areaM2,
    plant_density: preset.density,
    water_unit_l_plant_day: preset.water_l_plant,
    water_l_m2_day: preset.water_l_m2_day,
    target_night_temp_c: targetEnv.winter_night_min.temp_c,
    target_day_temp_c: targetEnv.summer_day.temp_c,
    target_rh_pct: targetEnv.summer_day.rh_pct,
    target_env: targetEnv,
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
    area_m2: '25000',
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
    area_m2: '25000',
    density: '2.67',
    water_l_plant: '2.50',
    water_l_m2_day: '6.68',
    target_temp_heat_c: '14.0',
    target_day_temp_c: '25.0',
    target_rh_pct: '70',
    gutter_per_span: 5,
    load_kpa_per_gutter: 0.064,
  },
];

export function createDefaultCrops(): CropMixItem[] {
  return DEFAULT_CROPS.map((item, idx) => {
    const preset = CROP_PRESETS[item.preset_key];
    const targetEnv = cloneTargetEnv(preset.target_env);
    return {
      id: `crop-default-${idx + 1}`,
      preset_key: item.preset_key,
      crop_name: preset.label,
      area_m2: item.area_m2,
      plant_density: item.density,
      water_unit_l_plant_day: item.water_l_plant,
      water_l_m2_day: item.water_l_m2_day,
      target_night_temp_c: targetEnv.winter_night_min.temp_c,
      target_day_temp_c: targetEnv.summer_day.temp_c,
      target_rh_pct: targetEnv.summer_day.rh_pct,
      target_env: targetEnv,
      gutter_per_span: String(item.gutter_per_span),
      load_kpa_per_gutter: String(item.load_kpa_per_gutter),
    };
  });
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

export function parsePositiveArea(val: string | number | undefined | null): number | null {
  if (val === undefined || val === null) return null;
  const s = String(val).trim();
  if (s === '') return null;
  const n = Number(s);
  if (!Number.isFinite(n) || n <= 0) return null;
  return Math.round(n * 100) / 100;
}

export function formatCropAreaValue(n: number): string {
  if (!Number.isFinite(n) || n <= 0) return '0';
  const rounded = Math.round(n * 100) / 100;
  return Object.is(rounded, -0) || rounded <= 0 ? '0' : String(rounded);
}

export function distributeCropAreasEqually(
  crops: CropMixItem[],
  totalAreaM2: number
): CropMixItem[] {
  if (crops.length === 0 || !Number.isFinite(totalAreaM2) || totalAreaM2 <= 0) {
    return crops;
  }
  const total = Math.round(totalAreaM2 * 100) / 100;
  const n = crops.length;

  if (Number.isInteger(total)) {
    const base = Math.floor(total / n);
    const remainder = total - base * n;
    return crops.map((row, idx) => ({
      ...row,
      area_m2: formatCropAreaValue(idx === n - 1 ? base + remainder : base),
    }));
  }

  const totalCents = Math.round(total * 100);
  const baseCents = Math.floor(totalCents / n);
  const remCents = totalCents - baseCents * n;
  return crops.map((row, idx) => ({
    ...row,
    area_m2: formatCropAreaValue((idx === n - 1 ? baseCents + remCents : baseCents) / 100),
  }));
}

export function rebalanceCropAreasOnSiteAreaChange(
  crops: CropMixItem[],
  newTotalAreaM2: number
): CropMixItem[] {
  if (crops.length === 0 || !Number.isFinite(newTotalAreaM2) || newTotalAreaM2 <= 0) {
    return crops;
  }
  const total = Math.round(newTotalAreaM2 * 100) / 100;
  const parsed = crops.map((row) => {
    const s = String(row.area_m2 ?? '').trim();
    if (s === '') return null;
    const v = Number(s);
    return Number.isFinite(v) && v >= 0 ? v : null;
  });

  const hasInvalid = parsed.some((v) => v === null);
  const currentSum = parsed.reduce<number>((acc, v) => acc + (v ?? 0), 0);

  if (hasInvalid || currentSum <= 0) {
    return distributeCropAreasEqually(crops, total);
  }

  if (Number.isInteger(total)) {
    let assigned = 0;
    return crops.map((row, idx) => {
      if (idx === crops.length - 1) {
        const lastVal = Math.max(0, total - assigned);
        return { ...row, area_m2: formatCropAreaValue(lastVal) };
      }
      const ratio = (parsed[idx] as number) / currentSum;
      const share = Math.min(total - assigned, Math.max(0, Math.floor(total * ratio + 1e-9)));
      assigned += share;
      return { ...row, area_m2: formatCropAreaValue(share) };
    });
  }

  const totalCents = Math.round(total * 100);
  let assignedCents = 0;
  return crops.map((row, idx) => {
    if (idx === crops.length - 1) {
      const lastCents = Math.max(0, totalCents - assignedCents);
      return { ...row, area_m2: formatCropAreaValue(lastCents / 100) };
    }
    const ratio = (parsed[idx] as number) / currentSum;
    const shareCents = Math.min(
      totalCents - assignedCents,
      Math.max(0, Math.floor(totalCents * ratio + 1e-9))
    );
    assignedCents += shareCents;
    return { ...row, area_m2: formatCropAreaValue(shareCents / 100) };
  });
}

export function adjustCropAreaOnEdit(
  crops: CropMixItem[],
  editedId: string,
  rawValue: string,
  totalAreaM2: number | null
): CropMixItem[] {
  const editedIdx = crops.findIndex((c) => c.id === editedId);
  if (editedIdx === -1) return crops;

  if (totalAreaM2 === null || !Number.isFinite(totalAreaM2) || totalAreaM2 <= 0) {
    return crops.map((row, idx) => (idx === editedIdx ? { ...row, area_m2: rawValue } : row));
  }

  const total = Math.round(totalAreaM2 * 100) / 100;
  const n = crops.length;

  if (n === 1) {
    return [{ ...crops[0], area_m2: formatCropAreaValue(total) }];
  }

  const trimmed = rawValue.trim();
  const parsedRaw = trimmed === '' ? 0 : Number(trimmed);
  const safeRaw = Number.isFinite(parsedRaw) ? parsedRaw : 0;

  if (n === 2) {
    const otherIdx = editedIdx === 0 ? 1 : 0;
    const clamped = Math.round(Math.min(total, Math.max(0, safeRaw)) * 100) / 100;
    const otherVal = Math.round(Math.max(0, total - clamped) * 100) / 100;
    return crops.map((row, idx) => {
      if (idx === editedIdx) return { ...row, area_m2: formatCropAreaValue(clamped) };
      if (idx === otherIdx) return { ...row, area_m2: formatCropAreaValue(otherVal) };
      return row;
    });
  }

  const adjustIdx = editedIdx === n - 1 ? n - 2 : n - 1;
  const working = crops.map((row) => {
    const v = Number(String(row.area_m2 ?? '').trim());
    return Number.isFinite(v) && v >= 0 ? Math.round(v * 100) / 100 : 0;
  });

  let fixedSum = 0;
  for (let i = 0; i < n; i++) {
    if (i !== editedIdx && i !== adjustIdx) {
      fixedSum = Math.round((fixedSum + working[i]) * 100) / 100;
    }
  }

  if (fixedSum > total) {
    let scaledSum = 0;
    const fixedIndices: number[] = [];
    for (let i = 0; i < n; i++) {
      if (i !== editedIdx && i !== adjustIdx) fixedIndices.push(i);
    }
    fixedIndices.forEach((fi, pos) => {
      if (pos === fixedIndices.length - 1) {
        working[fi] = Math.round(Math.max(0, total - scaledSum) * 100) / 100;
      } else {
        const ratio = fixedSum > 0 ? working[fi] / fixedSum : 0;
        const nextV =
          Math.round(Math.max(0, Math.min(total - scaledSum, total * ratio)) * 100) / 100;
        working[fi] = nextV;
        scaledSum = Math.round((scaledSum + nextV) * 100) / 100;
      }
    });
    fixedSum = total;
  }

  const maxEditable = Math.round(Math.max(0, total - fixedSum) * 100) / 100;
  const clampedEdited = Math.round(Math.min(maxEditable, Math.max(0, safeRaw)) * 100) / 100;
  const adjustedVal = Math.round(Math.max(0, total - fixedSum - clampedEdited) * 100) / 100;

  working[editedIdx] = clampedEdited;
  working[adjustIdx] = adjustedVal;

  return crops.map((row, idx) => ({
    ...row,
    area_m2: formatCropAreaValue(working[idx]),
  }));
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
  const env = row.target_env;
  const envMatches = env
    ? TARGET_ENV_SLOTS.every(
        (slot) =>
          eqNum(env[slot].temp_c, preset.target_env[slot].temp_c) &&
          eqNum(env[slot].rh_pct, preset.target_env[slot].rh_pct)
      ) &&
      (env.winter_predawn_enabled ?? DEFAULT_WINTER_PREDAWN_ENABLED) ===
        DEFAULT_WINTER_PREDAWN_ENABLED &&
      String(env.winter_predawn_lead_min ?? '').trim() === ''
    : eqNum(row.target_night_temp_c, preset.target_temp_heat_c) &&
      eqNum(row.target_day_temp_c, preset.target_day_temp_c) &&
      eqNum(row.target_rh_pct, preset.target_rh_pct);
  return (
    eqNum(row.plant_density, preset.density) &&
    eqNum(row.water_unit_l_plant_day, preset.water_l_plant) &&
    eqNum(row.water_l_m2_day, preset.water_l_m2_day) &&
    envMatches &&
    eqNum(row.gutter_per_span, preset.gutter_per_span) &&
    eqNum(row.load_kpa_per_gutter, preset.load_kpa_per_gutter)
  );
}

export function resolveTargetEnvPoint(
  env: Partial<TargetEnvConfig> | undefined,
  slot: TargetEnvSlotKey,
  presetKey?: CropPresetKey
): ExportedTargetEnvPoint {
  const fallbackSlot =
    (presetKey ? CROP_PRESETS[presetKey]?.target_env : undefined)?.[slot] ??
    CROP_PRESETS.custom.target_env[slot];
  const rawSlot = env?.[slot];
  return {
    temp_c: toNumOrNull(rawSlot?.temp_c ?? '') ?? toNumOrNull(fallbackSlot.temp_c),
    rh_pct: toNumOrNull(rawSlot?.rh_pct ?? '') ?? toNumOrNull(fallbackSlot.rh_pct),
  };
}

export function buildCropTargetEnvExport(
  env: Partial<TargetEnvConfig> | undefined,
  presetKey?: CropPresetKey
): ExportedTargetEnv {
  const predawnEnabled = env?.winter_predawn_enabled !== false;
  const predawnLeadMin = predawnEnabled ? toNumOrNull(env?.winter_predawn_lead_min ?? '') : null;
  return {
    summer_day: resolveTargetEnvPoint(env, 'summer_day', presetKey),
    summer_night: resolveTargetEnvPoint(env, 'summer_night', presetKey),
    winter_day: resolveTargetEnvPoint(env, 'winter_day', presetKey),
    winter_night: resolveTargetEnvPoint(env, 'winter_night', presetKey),
    winter_night_min: resolveTargetEnvPoint(env, 'winter_night_min', presetKey),
    winter_predawn: resolveTargetEnvPoint(env, 'winter_predawn', presetKey),
    winter_predawn_enabled: predawnEnabled,
    winter_predawn_lead_min: predawnLeadMin,
  };
}

export function computeAggregateTargetEnv(crops: CropMixItem[]): ExportedTargetEnv {
  const effectiveCrops = crops.length > 0 ? crops : createDefaultCrops();

  const aggregateSlot = (slot: TargetEnvSlotKey): ExportedTargetEnvPoint => {
    const computeWeighted = (field: 'temp_c' | 'rh_pct'): number | null => {
      let weightedSum = 0;
      let weightTotal = 0;
      let simpleSum = 0;
      let simpleCount = 0;
      for (const c of effectiveCrops) {
        const resolved = resolveTargetEnvPoint(c.target_env, slot, c.preset_key);
        const val = resolved[field];
        if (val === null) continue;
        simpleSum += val;
        simpleCount += 1;
        const area = toNumOrNull(c.area_m2);
        if (area !== null && area > 0) {
          weightedSum += val * area;
          weightTotal += area;
        }
      }
      if (simpleCount === 0) return null;
      const raw = weightTotal > 0 ? weightedSum / weightTotal : simpleSum / simpleCount;
      return Math.round(raw * 10) / 10;
    };
    return {
      temp_c: computeWeighted('temp_c'),
      rh_pct: computeWeighted('rh_pct'),
    };
  };

  const predawnEnabled = effectiveCrops.some(
    (c) => c.target_env?.winter_predawn_enabled !== false
  );

  const predawnLeadMin = (() => {
    if (!predawnEnabled) return null;
    let weightedSum = 0;
    let weightTotal = 0;
    let simpleSum = 0;
    let simpleCount = 0;
    for (const c of effectiveCrops) {
      if (c.target_env?.winter_predawn_enabled === false) continue;
      const val = toNumOrNull(c.target_env?.winter_predawn_lead_min ?? '');
      if (val === null) continue;
      simpleSum += val;
      simpleCount += 1;
      const area = toNumOrNull(c.area_m2);
      if (area !== null && area > 0) {
        weightedSum += val * area;
        weightTotal += area;
      }
    }
    if (simpleCount === 0) return null;
    const raw = weightTotal > 0 ? weightedSum / weightTotal : simpleSum / simpleCount;
    return Math.round(raw);
  })();

  return {
    summer_day: aggregateSlot('summer_day'),
    summer_night: aggregateSlot('summer_night'),
    winter_day: aggregateSlot('winter_day'),
    winter_night: aggregateSlot('winter_night'),
    winter_night_min: aggregateSlot('winter_night_min'),
    winter_predawn: aggregateSlot('winter_predawn'),
    winter_predawn_enabled: predawnEnabled,
    winter_predawn_lead_min: predawnLeadMin,
  };
}

export type ScreenLayerKey = 'gable' | 'deckUpper' | 'deckMiddle' | 'deckLower';

export const SCREEN_LAYER_KEYS: readonly ScreenLayerKey[] = [
  'gable',
  'deckUpper',
  'deckMiddle',
  'deckLower',
] as const;

export interface ScreenLayerConfig {
  model: string;
  control: string;
  shadePct: string;
  energySavingPct: string;
}

export type ScreenConfigMap = Record<ScreenLayerKey, ScreenLayerConfig>;

export interface ExportedScreenLayer {
  model?: string;
  control?: string;
  shadePct?: number;
  energySavingPct?: number;
}

export type ExportedScreens = Partial<Record<ScreenLayerKey, ExportedScreenLayer>>;

export function createEmptyScreenLayer(): ScreenLayerConfig {
  return {
    model: '',
    control: '',
    shadePct: '',
    energySavingPct: '',
  };
}

export function createEmptyScreenConfig(): ScreenConfigMap {
  return {
    gable: createEmptyScreenLayer(),
    deckUpper: createEmptyScreenLayer(),
    deckMiddle: createEmptyScreenLayer(),
    deckLower: createEmptyScreenLayer(),
  };
}

export function countFilledScreenLayers(screens: ScreenConfigMap | undefined): number {
  if (!screens) return 0;
  return SCREEN_LAYER_KEYS.reduce((count, key) => {
    const layer = screens[key];
    if (!layer) return count;
    const hasAny =
      layer.model.trim() !== '' ||
      layer.control.trim() !== '' ||
      layer.shadePct.trim() !== '' ||
      layer.energySavingPct.trim() !== '';
    return count + (hasAny ? 1 : 0);
  }, 0);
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
  rain_source: RainSourceType;
  rain_is_official: boolean;
  proxy_station_id: string | null;
  rain_source_ref: string;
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
  arch_truss_height_m: string;
  arch_col_spec: string; // blank = null (AUTO catalog selection)
  arch_truss_spec: string; // blank = null (AUTO catalog selection)
  arch_truss_web_spec: string; // blank = null (AUTO catalog matching)
  arch_tie_beam_spec: string; // blank = null (optional tie beam spec)
  arch_purlin_spec: string; // blank = null (optional purlin spec)
  arch_side_girt_spec: string; // blank = null (optional side girt spec)
  arch_gutter_hanging: boolean; // true = truss-suspended hanging gutter (default), false = floor/stand-supported
  arch_gutter_per_span: string; // blank = null (AUTO/DEFAULT from crop_mix)
  arch_gutter_orthogonal: string; // '1' | '0'
  load_dead_kpa: string;
  ref_ll_crop_kpa: string; // blank = null (AUTO/DEFAULT from crop_mix)
  load_maint_kpa: string;
  gust_factor: string;
  ref_q_env_kpa: string; // blank = null (AUTO max(S_eff, W))
  ref_fa_col_mpa: string;
  ref_fa_truss_mpa: string;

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
  glass_type: GlassType;
  glass_ar_coating: GlassArCoating;
  glass_base_tau: string;
  ref_tau_glass: string;
  ref_f_heat: string;
  q_cond_sensible_wm2: string;
  ref_crop_transp_wm2: string;
  ref_vent_area_ratio: string;
  ref_vent_max_angle: string;
  screens: ScreenConfigMap; // optional report_cover_meta.screens (overview #3)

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

  // 08. Module 5: Energy, Buffer & CO2 Balance (31 MOD5_KEYS)
  heat_source_mode: HeatSourceMode;
  heat_buffer_mode: HeatBufferMode;
  hp_heat_cap_kw: string; // nullable
  boiler_heat_cap_kw: string; // nullable
  hp_cool_cap_kw: string; // nullable
  buffer_shift_heat_h: string;
  buffer_dt_heat_k: string;
  buffer_shift_cold_h: string;
  buffer_dt_cold_k: string;
  buffer_tank_height_m: string;
  heat_buffer_vol_m3_override: string; // nullable
  cold_buffer_vol_m3_override: string; // nullable
  annual_heat_demand_kwh_m2: string;
  annual_cool_demand_kwh_m2: string;
  hp_heat_share_ratio: string;
  hp_cop_heating: string;
  hp_cop_cooling: string;
  boiler_thermal_eff: string;
  lng_lhv_mj_kg: string;
  elec_base_kwh_m2: string;
  elec_fans_kwh_m2: string;
  elec_lights_kwh_m2: string; // nullable
  liquid_co2_cap_kg_h_ha: string;
  boiler_co2_factor_kg_kwh: string;
  boiler_co2_util_ratio: string;
  annual_co2_gross_kg_m2: string;
  liquid_co2_import_kg_m2_override: string; // nullable
  tariff_currency: TariffCurrency;
  tariff_elec_per_kwh: string; // nullable
  tariff_lng_per_kg: string; // nullable
  tariff_co2_per_kg: string; // nullable

  // 09. Module 6: Semi-Closed (ModulAir) Duct, Fan, Pad & Climate Chamber (30 MOD6_KEYS)
  semi_closed_enabled: boolean;
  sc_duct_pitch_m: string; // nullable
  sc_duct_run_sides: string; // '2' | '1'
  sc_central_corridor_w_m: string;
  sc_duct_count_override: string; // nullable
  sc_duct_od_mm: string;
  sc_duct_id_mm: string;
  sc_duct_friction_f: string;
  sc_design_vent_rate_m3_m2h: string;
  sc_fan_total_eff: string;
  sc_dp_coil_pa: string;
  sc_dp_nozzle_pa: string;
  sc_dp_pad_pa_override: string; // nullable
  sc_fan_motor_margin: string;
  sc_fan_rated_kw_override: string; // nullable
  sc_fan_eflh_yr: string;
  sc_pad_thickness_mm: string; // '100' | '150' | '200' | '300'
  sc_pad_eff_override: string; // nullable
  sc_pad_face_vel_target_ms: string;
  sc_pad_wall_count: string; // nullable
  sc_pad_h_m_override: string; // nullable
  sc_pad_flush_ratio: string;
  sc_cool_shr: string;
  sc_winter_flow_ratio: string;
  sc_night_cool_flow_ratio: string;
  sc_chamber_count: string; // '2' | '1'
  sc_chamber_depth_m: string;
  sc_chamber_footprint_mode: ChamberFootprintMode;
  sc_chamber_diffused_glass: boolean;
  sc_louver_vel_target_ms: string;

  // 10. Module 7: Integrated Water Balance (20 MOD7_KEYS)
  wb_general_m3_m2_yr: string;
  wb_irrig_annual_factor: string;
  wb_irrig_gross_m3_m2_override: string; // nullable
  wb_drain_ratio: string;
  wb_drain_recirc_eff: string;
  wb_pad_equiv_h_yr: string;
  wb_pad_peak_hours_day: string;
  wb_pad_flush_ratio_override: string; // nullable
  wb_pad_annual_m3_m2_override: string; // nullable
  wb_cond_recovery_eff: string;
  wb_cond_shr_annual: string; // nullable
  wb_cond_annual_m3_m2_override: string; // nullable
  wb_annual_rain_mm: string;
  wb_rain_days_yr: string;
  wb_rain_util_eff: string;
  wb_ro_enabled: boolean;
  wb_ro_recovery_ratio: string;
  wb_raw_tank_actual_days_target: string; // nullable
  wb_tariff_external_per_m3: string; // nullable
  wb_tariff_wastewater_per_m3: string; // nullable

  // 11. Respondent & Sign-off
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
  glass_type: 'low_iron_flat',
  glass_ar_coating: 'none',
  glass_base_tau: '0.91',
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
  // Mod 1 extra defaults (arch_truss_height_m is AUTO from arch_span_m)
  ref_fa_col_mpa: '80.0',
  ref_fa_truss_mpa: '120.0',
  // Mod 5 defaults (MOD5_KEYS)
  heat_source_mode: 'hybrid_hp_boiler',
  heat_buffer_mode: 'shift',
  buffer_shift_heat_h: '14.0',
  buffer_dt_heat_k: '15.0',
  buffer_shift_cold_h: '7.0',
  buffer_dt_cold_k: '6.0',
  buffer_tank_height_m: '10.0',
  annual_heat_demand_kwh_m2: '228.6',
  annual_cool_demand_kwh_m2: '62.3',
  hp_heat_share_ratio: '0.683',
  hp_cop_heating: '2.97',
  hp_cop_cooling: '5.54',
  boiler_thermal_eff: '0.89',
  lng_lhv_mj_kg: '49.0',
  elec_base_kwh_m2: '26.0',
  elec_fans_kwh_m2: '12.5',
  liquid_co2_cap_kg_h_ha: '270.0',
  boiler_co2_factor_kg_kwh: '0.20',
  boiler_co2_util_ratio: '1.0',
  annual_co2_gross_kg_m2: '39.8',
  tariff_currency: 'KRW',
  // Mod 6 defaults (MOD6_KEYS)
  sc_duct_run_sides: '2',
  sc_central_corridor_w_m: '4.0',
  sc_duct_od_mm: '800',
  sc_duct_id_mm: '730',
  sc_duct_friction_f: '0.025',
  sc_design_vent_rate_m3_m2h: '60.0',
  sc_fan_total_eff: '0.52',
  sc_dp_coil_pa: '90',
  sc_dp_nozzle_pa: '120',
  sc_fan_motor_margin: '1.35',
  sc_fan_eflh_yr: '1180',
  sc_pad_thickness_mm: '300',
  sc_pad_face_vel_target_ms: '2.0',
  sc_pad_flush_ratio: '0.10',
  sc_cool_shr: '0.70',
  sc_winter_flow_ratio: '0.30',
  sc_night_cool_flow_ratio: '0.35',
  sc_chamber_count: '2',
  sc_chamber_depth_m: '4.0',
  sc_chamber_footprint_mode: 'inside',
  sc_louver_vel_target_ms: '2.5',
  // Mod 7 defaults (MOD7_KEYS)
  wb_general_m3_m2_yr: '0.30',
  wb_irrig_annual_factor: '0.55',
  wb_drain_ratio: '0.25',
  wb_drain_recirc_eff: '0.85',
  wb_pad_equiv_h_yr: '650',
  wb_pad_peak_hours_day: '8.0',
  wb_cond_recovery_eff: '0.90',
  wb_annual_rain_mm: '1200',
  wb_rain_days_yr: '60',
  wb_rain_util_eff: '0.65',
  wb_ro_recovery_ratio: '0.75',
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
  lat?: number;
  lon?: number;
  proxy_station_id?: string | null;
  proxy_note?: string;
  rain_annual_mm?: number;
  rain_days?: number;
  rain_source?: RainSourceType;
  rain_is_official?: boolean;
  kds_load_status?: 'official' | 'regional_default';
  kds_load_note_ko?: string;
  kds_load_note_en?: string;
  rain_missing_note_ko?: string;
  rain_missing_note_en?: string;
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
    water_reg_flag?: boolean;
    design_summer_temp_c: string;
    design_summer_rh_pct: string;
    max_solar_wm2: string;
    design_winter_min_temp_c: string;
  };
  tariffDefaults?: {
    tariff_currency: TariffCurrency;
    tariff_elec_per_kwh: string;
    tariff_lng_per_kg: string;
    tariff_co2_per_kg: string;
    wb_tariff_external_per_m3: string;
    wb_tariff_wastewater_per_m3: string;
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
    note_ko: '미국 동북부 메릴랜드 Rising Sun 기준 기본값 (동절기 적설·한랭 조건 및 2026년 메릴랜드 USD 참고 단가 자동 연동).',
    note_en: 'US Northeast Maryland Rising Sun baseline defaults (winter snow/cold & 2026 Maryland USD reference tariffs).',
    values: {
      elevation_m: '200', // 보고서 본문 기준 약 200 m (대기압 ~990 hPa 반영)
      geo_wind_ms: '42.0', // 최소 40 m/s 이상 / EF-1 40~42.5 m/s 기록 반영
      geo_snow_kpa: '1.45', // 1~2월 월평균 적설 17.3~18.3 cm 반영
      geo_rain_2yr_mm: '85', // 24h 누적 임시값 (추후 NOAA Atlas 14 공식값 교체 가능)
      geo_rain_10yr_mm: '140', // 24h 누적 임시값 (추후 NOAA Atlas 14 공식값 교체 가능)
      geo_temp_min_c: '-26', // 극기 한파 시 -12~-26 °C 급락 언급 반영
      geo_temp_max_c: '31', // 7월 평균 최고 29~30 °C 포괄
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: true, // 연평균 0.4회 토네이도·우박 발생 기록 반영
      design_summer_temp_c: '31', // 하절기 설계 외기온도
      design_summer_rh_pct: '70', // 7월 평균 습도 68% 유사
      max_solar_wm2: '900',
      design_winter_min_temp_c: '-15', // 동절기 설계 최저외기온도
    },
    tariffDefaults: {
      tariff_currency: 'USD',
      tariff_elec_per_kwh: '0.1421', // 산업용 평균 (상업용 $0.1674/kWh 참고)
      tariff_lng_per_kg: '0.64', // 약 $13.20~$15.34/Mcf, LHV 49 MJ/kg 환산($0.59~$0.69/kg)
      tariff_co2_per_kg: '0.72', // 북미 벌크 $650~$780/MT 중앙값
      wb_tariff_external_per_m3: '2.42', // MD FY2027 상수도 종량제 $1.72~$3.12/m³ 중앙값
      wb_tariff_wastewater_per_m3: '3.89', // MD FY2027 하수·폐수 $2.70~$5.07/m³ 중앙값 (관개 계량기 분리·기본료/할증 별도)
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
    kds_load_status: 'official',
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
    kds_load_status: 'official',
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
    note_ko: '한국 강원 대관령 고랭지 폭설 취약 지역 (ASOS 100 2016~2025 10년 관측 요약 갱신 · KDS 41 12 00 풍속 32.0 m/s / 적설 3.00 kN/m² 유지).',
    note_en: 'South Korea Daegwallyeong alpine baseline (ASOS 100 2016–2025 summary updated; KDS 41 12 00 wind 32.0 m/s & snow 3.00 kN/m² preserved).',
    lat: 37.6771,
    lon: 128.7183,
    proxy_station_id: '100',
    rain_annual_mm: 1285.0,
    rain_days: 117.4,
    rain_source: 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    rain_is_official: false,
    kds_load_status: 'official',
    values: {
      elevation_m: '772', // 현행 ASOS 100 대관령 표고 (구 842.52 m 제외)
      geo_wind_ms: '32.0', // KDS 41 12 00 공식 기본값 유지
      geo_snow_kpa: '3.00', // KDS 41 12 00 공식 기본값 유지
      geo_rain_2yr_mm: '100.5', // ASOS 100 2016~2025 Gumbel 2년강우
      geo_rain_10yr_mm: '143.4', // ASOS 100 2016~2025 Gumbel 10년강우
      geo_temp_min_c: '-25.2', // ASOS 100 2016~2025 극최저
      geo_temp_max_c: '33.2', // ASOS 100 2016~2025 극최고
      geo_soil_type: 'rock_gravel',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '30.7', // ASOS 100 2016~2025 상위 1%
      design_summer_rh_pct: '78.8', // ASOS 100 2016~2025 하절기 설계 습도
      max_solar_wm2: '930',
      design_winter_min_temp_c: '-19.8', // ASOS 100 2016~2025 하위 1%
    },
  },
  {
    key: 'KR_JEJU',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_JEJU · 제주 (강풍·태풍 취약)',
    label_en: 'KR_JEJU · Jeju Island (High Wind · Typhoon)',
    note_ko: '한국 제주 태풍·강풍 취약 지역 (ASOS 184 2016~2025 10년 관측 요약 갱신 · KDS 41 12 00 풍속 40.0 m/s / 적설 0.50 kN/m² 유지).',
    note_en: 'South Korea Jeju Island baseline (ASOS 184 2016–2025 summary updated; KDS 41 12 00 wind 40.0 m/s & snow 0.50 kN/m² preserved).',
    lat: 33.5141,
    lon: 126.5297,
    proxy_station_id: '184',
    rain_annual_mm: 1413.8,
    rain_days: 119.8,
    rain_source: 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    rain_is_official: false,
    kds_load_status: 'official',
    values: {
      elevation_m: '21', // ASOS 184 제주 실표고 20.79 m 반올림
      geo_wind_ms: '40.0', // KDS 41 12 00 공식 기본값 유지
      geo_snow_kpa: '0.50', // KDS 41 12 00 공식 기본값 유지
      geo_rain_2yr_mm: '152.9', // ASOS 184 2016~2025 Gumbel 2년강우
      geo_rain_10yr_mm: '261.3', // ASOS 184 2016~2025 Gumbel 10년강우
      geo_temp_min_c: '-5.8', // ASOS 184 2016~2025 극최저
      geo_temp_max_c: '37.5', // ASOS 184 2016~2025 극최고
      geo_soil_type: 'rock_gravel',
      geo_hail_tornado_risk: true,
      design_summer_temp_c: '34.9', // ASOS 184 2016~2025 상위 1%
      design_summer_rh_pct: '68.2', // ASOS 184 2016~2025 하절기 설계 습도
      max_solar_wm2: '920',
      design_winter_min_temp_c: '-0.4', // ASOS 184 2016~2025 하위 1%
    },
  },
  {
    key: 'KR_BUSAN',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_BUSAN · 부산/남해안 (강풍 취약)',
    label_en: 'KR_BUSAN · Busan / South Coast (High Wind)',
    note_ko: '한국 부산 및 남해안 태풍·강풍 취약 지역 (ASOS 159 2016~2025 10년 관측 요약 갱신 · KDS 41 12 00 풍속 38.0 m/s / 적설 0.50 kN/m² 유지).',
    note_en: 'South Korea Busan/South Coast baseline (ASOS 159 2016–2025 summary updated; KDS 41 12 00 wind 38.0 m/s & snow 0.50 kN/m² preserved).',
    lat: 35.1047,
    lon: 129.032,
    proxy_station_id: '159',
    rain_source: 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    rain_is_official: false,
    kds_load_status: 'official',
    values: {
      elevation_m: '18',
      geo_wind_ms: '38.0', // KDS 41 12 00 공식 기본값 유지
      geo_snow_kpa: '0.50', // KDS 41 12 00 공식 기본값 유지
      geo_rain_2yr_mm: '180.8', // ASOS 159 2016~2025 Gumbel 2년강우
      geo_rain_10yr_mm: '305.6', // ASOS 159 2016~2025 Gumbel 10년강우
      geo_temp_min_c: '-12.2', // ASOS 159 2016~2025 극최저
      geo_temp_max_c: '37.3', // ASOS 159 2016~2025 극최고
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '33.8', // ASOS 159 2016~2025 상위 1%
      design_summer_rh_pct: '69.9', // ASOS 159 2016~2025 하절기 설계 습도
      max_solar_wm2: '910',
      design_winter_min_temp_c: '-6.8', // ASOS 159 2016~2025 하위 1%
    },
  },
  {
    key: 'KR_ANDONG',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_ANDONG · 경북 안동 (내륙 분지)',
    label_en: 'KR_ANDONG · Gyeongbuk Andong (Inland Basin)',
    note_ko: '한국 경북 안동 내륙 분지 (ASOS 136 2016~2025 10년 관측 요약 갱신 · KDS 41 12 00 풍속 28.0 m/s / 적설 0.50 kN/m² 유지; 북부 산간은 0.75~1.0 kN/m² 별도 검토).',
    note_en: 'South Korea Gyeongbuk Andong inland basin (ASOS 136 2016–2025 summary updated; KDS 41 12 00 wind 28.0 m/s & snow 0.50 kN/m² preserved; verify 0.75–1.0 kN/m² near northern mountains).',
    lat: 36.5729,
    lon: 128.7073,
    proxy_station_id: '136',
    rain_source: 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    rain_is_official: false,
    kds_load_status: 'official',
    values: {
      elevation_m: '141', // ASOS 136 안동기상대 표고
      geo_wind_ms: '28.0', // KDS 41 12 00 공식 기본값 유지
      geo_snow_kpa: '0.50', // KDS 41 12 00 공식 기본값 유지
      geo_rain_2yr_mm: '85.7', // ASOS 136 2016~2025 Gumbel 2년강우
      geo_rain_10yr_mm: '152.3', // ASOS 136 2016~2025 Gumbel 10년강우
      geo_temp_min_c: '-18.2', // ASOS 136 2016~2025 극최저
      geo_temp_max_c: '38.9', // ASOS 136 2016~2025 극최고
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      water_reg_flag: false,
      design_summer_temp_c: '36.0', // ASOS 136 2016~2025 상위 1%
      design_summer_rh_pct: '65.7', // ASOS 136 2016~2025 하절기 설계 습도
      max_solar_wm2: '980',
      design_winter_min_temp_c: '-13.5', // ASOS 136 2016~2025 하위 1%
    },
  },
  {
    key: 'KR_YESAN',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_YESAN · 충남 예산 (서해안 내륙)',
    label_en: 'KR_YESAN · Chungnam Yesan (West Coast Inland)',
    note_ko: '한국 충남 예산 서해안 내륙 기본값 (기상 프록시: 홍성 177, 서해안 비교: 서산 129 / [별표 1] 30년 빈도 적설심 26 cm × 0.02 = 0.52 kN/m², 최소 지상설하중 0.50 kN/m² 참고).',
    note_en: 'South Korea Chungnam Yesan west coast inland baseline defaults (Weather proxy: Hongseong 177, comparison: Seosan 129 / 26 cm × 0.02 = 0.52 kN/m² snow load; min ground snow 0.50 kN/m² ref).',
    lat: 36.6576,
    lon: 126.6877,
    proxy_station_id: '177',
    proxy_note: '기상 프록시: 홍성(177), 서해안 비교: 서산(129)',
    rain_annual_mm: 1324.9,
    rain_days: 106.1,
    rain_source: 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    rain_is_official: false,
    kds_load_status: 'official',
    values: {
      elevation_m: '28', // 홍성(177) 현행 프록시 표고 (실제 27.74 m)
      geo_wind_ms: '30.0', // KDS 41 12 00 충남 예산 기본풍속
      geo_snow_kpa: '0.52', // [별표 1] 30년 빈도 적설심 26 cm × 0.02 환산 (최소 지상설하중 0.50 kN/m² 참고)
      geo_rain_2yr_mm: '137.4', // 홍성(177) 10년 일강수량 Gumbel 임시 추정치
      geo_rain_10yr_mm: '252.1', // 홍성(177) 10년 일강수량 Gumbel 임시 추정치
      geo_temp_min_c: '-14.0', // 참고값 (홍성 177 장기 통계 최종 대조 권장)
      geo_temp_max_c: '35.5', // 참고값 (홍성 177 장기 통계 최종 대조 권장)
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      water_reg_flag: false,
      design_summer_temp_c: '34.5', // 참고값 (충남 서해안 내륙)
      design_summer_rh_pct: '68', // 참고값 (충남 서해안 내륙)
      max_solar_wm2: '997', // 홍성(177) 1h 최다일사량 P99
      design_winter_min_temp_c: '-12.0', // 참고값 (충남 서해안 내륙)
    },
  },
  // [신규 추가 — 기상청 ASOS 10년치(2016~2025) 30개 지점]
  {
    key: 'KR_SEOUL',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_SEOUL · 서울 (ASOS 108 · 수도권)',
    label_en: 'KR_SEOUL · Seoul (ASOS 108 · Capital Region)',
    note_ko: 'ASOS 108 서울 2016~2025 10년 관측 요약 적용 (설계풍속·적설하중은 KDS 41 12 00 서울 권역 기본값 적용 — 부지별 확인 권장).',
    note_en: 'ASOS 108 Seoul 2016–2025 summary applied (wind/snow use KDS 41 12 00 Seoul regional default — verify for site).',
    proxy_station_id: '108',
    rain_source: 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    rain_is_official: false,
    kds_load_status: 'regional_default',
    kds_load_note_ko: '서울 KDS 41 12 00 기준(풍속 26.0 m/s, 적설 0.50 kN/m²) 기본값 적용 · 부지 지형·노풍도 별도 확인',
    kds_load_note_en: 'Seoul KDS 41 12 00 default (wind 26.0 m/s, snow 0.50 kN/m²) — verify site exposure',
    values: {
      elevation_m: '86',
      geo_wind_ms: '26.0',
      geo_snow_kpa: '0.50',
      geo_rain_2yr_mm: '106.2',
      geo_rain_10yr_mm: '155.1',
      geo_temp_min_c: '-18.6',
      geo_temp_max_c: '39.6',
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '36.0',
      design_summer_rh_pct: '58.3',
      max_solar_wm2: '900',
      design_winter_min_temp_c: '-12.3',
    },
  },
  {
    key: 'KR_DAEJEON',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_DAEJEON · 대전 (ASOS 133 · 충청 내륙)',
    label_en: 'KR_DAEJEON · Daejeon (ASOS 133 · Chungcheong Inland)',
    note_ko: 'ASOS 133 대전 2016~2025 10년 관측 요약 적용 (설계풍속·적설하중은 KDS 41 12 00 대전 권역 기본값 적용 — 부지별 확인 권장).',
    note_en: 'ASOS 133 Daejeon 2016–2025 summary applied (wind/snow use KDS 41 12 00 Daejeon regional default — verify for site).',
    proxy_station_id: '133',
    rain_source: 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    rain_is_official: false,
    kds_load_status: 'regional_default',
    kds_load_note_ko: '대전 KDS 41 12 00 기준(풍속 26.0 m/s, 적설 0.50 kN/m²) 기본값 적용 · 부지별 확인 권장',
    kds_load_note_en: 'Daejeon KDS 41 12 00 default (wind 26.0 m/s, snow 0.50 kN/m²) — verify for site',
    values: {
      elevation_m: '69',
      geo_wind_ms: '26.0',
      geo_snow_kpa: '0.50',
      geo_rain_2yr_mm: '131.9',
      geo_rain_10yr_mm: '208.9',
      geo_temp_min_c: '-17.7',
      geo_temp_max_c: '39.4',
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '35.8',
      design_summer_rh_pct: '65.8',
      max_solar_wm2: '910',
      design_winter_min_temp_c: '-11.4',
    },
  },
  {
    key: 'KR_DAEGU',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_DAEGU · 대구 (ASOS 143 · 영남 분지)',
    label_en: 'KR_DAEGU · Daegu (ASOS 143 · Yeongnam Basin)',
    note_ko: 'ASOS 143 대구 2016~2025 10년 관측 요약 적용 (설계풍속·적설하중은 KDS 41 12 00 대구 권역 기본값 적용 — 부지별 확인 권장).',
    note_en: 'ASOS 143 Daegu 2016–2025 summary applied (wind/snow use KDS 41 12 00 Daegu regional default — verify for site).',
    proxy_station_id: '143',
    rain_source: 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    rain_is_official: false,
    kds_load_status: 'regional_default',
    kds_load_note_ko: '대구 KDS 41 12 00 기준(풍속 28.0 m/s, 적설 0.50 kN/m²) 기본값 적용 · 부지별 확인 권장',
    kds_load_note_en: 'Daegu KDS 41 12 00 default (wind 28.0 m/s, snow 0.50 kN/m²) — verify for site',
    values: {
      elevation_m: '54',
      geo_wind_ms: '28.0',
      geo_snow_kpa: '0.50',
      geo_rain_2yr_mm: '105.6',
      geo_rain_10yr_mm: '165.5',
      geo_temp_min_c: '-14.2',
      geo_temp_max_c: '39.2',
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '36.9',
      design_summer_rh_pct: '59.8',
      max_solar_wm2: '910',
      design_winter_min_temp_c: '-8.8',
    },
  },
  {
    key: 'KR_GWANGJU',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_GWANGJU · 광주 (ASOS 156 · 호남 내륙)',
    label_en: 'KR_GWANGJU · Gwangju (ASOS 156 · Honam Inland)',
    note_ko: 'ASOS 156 광주 2016~2025 10년 관측 요약 적용 (설계풍속·적설하중은 KDS 41 12 00 광주 권역 기본값 적용 — 호남 적설 별도 확인 권장).',
    note_en: 'ASOS 156 Gwangju 2016–2025 summary applied (wind/snow use KDS 41 12 00 Gwangju regional default — verify Honam snow load).',
    proxy_station_id: '156',
    rain_source: 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    rain_is_official: false,
    kds_load_status: 'regional_default',
    kds_load_note_ko: '광주 KDS 41 12 00 기준(풍속 30.0 m/s, 적설 0.50 kN/m²) 기본값 적용 · 내재해형 적설심(호남 다설) 별도 확인 권장',
    kds_load_note_en: 'Gwangju KDS 41 12 00 default (wind 30.0 m/s, snow 0.50 kN/m²) — verify Honam snow depth',
    values: {
      elevation_m: '72',
      geo_wind_ms: '30.0',
      geo_snow_kpa: '0.50',
      geo_rain_2yr_mm: '132.5',
      geo_rain_10yr_mm: '296.7',
      geo_temp_min_c: '-13.5',
      geo_temp_max_c: '38.5',
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '35.7',
      design_summer_rh_pct: '71.7',
      max_solar_wm2: '920',
      design_winter_min_temp_c: '-7.5',
    },
  },
  {
    key: 'KR_JEONJU',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_JEONJU · 전북 전주 (ASOS 146 · 호남 내륙)',
    label_en: 'KR_JEONJU · Jeonju, Jeonbuk (ASOS 146 · Honam Inland)',
    note_ko: 'ASOS 146 전주 2016~2025 10년 관측 요약 적용 (설계풍속·적설하중은 KDS 41 12 00 전주 권역 기본값 적용 — 부지별 확인 권장).',
    note_en: 'ASOS 146 Jeonju 2016–2025 summary applied (wind/snow use KDS 41 12 00 Jeonju regional default — verify for site).',
    proxy_station_id: '146',
    rain_source: 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    rain_is_official: false,
    kds_load_status: 'regional_default',
    kds_load_note_ko: '전주 KDS 41 12 00 기준(풍속 28.0 m/s, 적설 0.50 kN/m²) 기본값 적용 · 부지별 확인 권장',
    kds_load_note_en: 'Jeonju KDS 41 12 00 default (wind 28.0 m/s, snow 0.50 kN/m²) — verify for site',
    values: {
      elevation_m: '61',
      geo_wind_ms: '28.0',
      geo_snow_kpa: '0.50',
      geo_rain_2yr_mm: '119.8',
      geo_rain_10yr_mm: '206.2',
      geo_temp_min_c: '-16.5',
      geo_temp_max_c: '38.9',
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '35.8',
      design_summer_rh_pct: '69.8',
      max_solar_wm2: '910',
      design_winter_min_temp_c: '-9.2',
    },
  },
  {
    key: 'KR_CHEONGJU',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_CHEONGJU · 충북 청주 (ASOS 131 · 중부 내륙)',
    label_en: 'KR_CHEONGJU · Cheongju, Chungbuk (ASOS 131 · Central Inland)',
    note_ko: 'ASOS 131 청주 2016~2025 10년 관측 요약 적용 (설계풍속·적설하중은 KDS 41 12 00 청주 권역 기본값 적용 — 부지별 확인 권장).',
    note_en: 'ASOS 131 Cheongju 2016–2025 summary applied (wind/snow use KDS 41 12 00 Cheongju regional default — verify for site).',
    proxy_station_id: '131',
    rain_source: 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    rain_is_official: false,
    kds_load_status: 'regional_default',
    kds_load_note_ko: '청주 KDS 41 12 00 기준(풍속 26.0 m/s, 적설 0.50 kN/m²) 기본값 적용 · 부지별 확인 권장',
    kds_load_note_en: 'Cheongju KDS 41 12 00 default (wind 26.0 m/s, snow 0.50 kN/m²) — verify for site',
    values: {
      elevation_m: '57',
      geo_wind_ms: '26.0',
      geo_snow_kpa: '0.50',
      geo_rain_2yr_mm: '158.8',
      geo_rain_10yr_mm: '275.0',
      geo_temp_min_c: '-16.7',
      geo_temp_max_c: '39.1',
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '36.0',
      design_summer_rh_pct: '58.2',
      max_solar_wm2: '910',
      design_winter_min_temp_c: '-11.0',
    },
  },
  {
    key: 'KR_CHUNCHEON',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_CHUNCHEON · 강원 춘천 (ASOS 101 · 영서 내륙)',
    label_en: 'KR_CHUNCHEON · Chuncheon, Gangwon (ASOS 101 · Inland)',
    note_ko: 'ASOS 101 춘천 2016~2025 10년 관측 요약 적용 (설계풍속·적설하중은 KDS 41 12 00 춘천 권역 기본값 적용 — 부지별 확인 권장).',
    note_en: 'ASOS 101 Chuncheon 2016–2025 summary applied (wind/snow use KDS 41 12 00 Chuncheon regional default — verify for site).',
    proxy_station_id: '101',
    rain_source: 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    rain_is_official: false,
    kds_load_status: 'regional_default',
    kds_load_note_ko: '춘천 KDS 41 12 00 기준(풍속 26.0 m/s, 적설 0.50 kN/m²) 기본값 적용 · 산간·내재해형 기준 별도 확인 권장',
    kds_load_note_en: 'Chuncheon KDS 41 12 00 default (wind 26.0 m/s, snow 0.50 kN/m²) — verify site load',
    values: {
      elevation_m: '78',
      geo_wind_ms: '26.0',
      geo_snow_kpa: '0.50',
      geo_rain_2yr_mm: '118.2',
      geo_rain_10yr_mm: '204.4',
      geo_temp_min_c: '-21.9',
      geo_temp_max_c: '39.5',
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '35.5',
      design_summer_rh_pct: '70.7',
      max_solar_wm2: '900',
      design_winter_min_temp_c: '-16.1',
    },
  },
  {
    key: 'KR_GANGNEUNG',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_GANGNEUNG · 강원 강릉 (ASOS 105 · 영동 다설·해안)',
    label_en: 'KR_GANGNEUNG · Gangneung, Gangwon (ASOS 105 · East Coast Snow)',
    note_ko: 'ASOS 105 강릉 2016~2025 10년 관측 요약 적용 (설계풍속·적설하중은 KDS 41 12 00 영동 동해안 다설 권역 기본값 적용 — 부지별 확인 필수).',
    note_en: 'ASOS 105 Gangneung 2016–2025 summary applied (wind/snow use KDS 41 12 00 Yeongdong coastal heavy-snow default — verify for site).',
    proxy_station_id: '105',
    rain_source: 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    rain_is_official: false,
    kds_load_status: 'regional_default',
    kds_load_note_ko: '강릉 영동 동해안 권역 기본값(풍속 36.0 m/s, 적설 3.00 kN/m²) 적용 · KDS 41 12 00 다설구역 지도 확인 필수',
    kds_load_note_en: 'Gangneung Yeongdong default (wind 36.0 m/s, snow 3.00 kN/m²) — verify KDS heavy-snow map',
    values: {
      elevation_m: '26',
      geo_wind_ms: '36.0',
      geo_snow_kpa: '3.00',
      geo_rain_2yr_mm: '158.5',
      geo_rain_10yr_mm: '275.8',
      geo_temp_min_c: '-15.1',
      geo_temp_max_c: '38.7',
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '36.1',
      design_summer_rh_pct: '56.4',
      max_solar_wm2: '910',
      design_winter_min_temp_c: '-9.2',
    },
  },
  {
    key: 'KR_SOKCHO',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_SOKCHO · 강원 속초 (ASOS 90 · 영동 다설·해안)',
    label_en: 'KR_SOKCHO · Sokcho, Gangwon (ASOS 90 · East Coast Snow)',
    note_ko: 'ASOS 90 속초 2016~2025 10년 관측 요약 적용 (설계풍속·적설하중은 KDS 41 12 00 영동 동해안 다설 권역 기본값 적용 — 부지별 확인 필수).',
    note_en: 'ASOS 90 Sokcho 2016–2025 summary applied (wind/snow use KDS 41 12 00 Yeongdong coastal heavy-snow default — verify for site).',
    proxy_station_id: '90',
    rain_source: 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    rain_is_official: false,
    kds_load_status: 'regional_default',
    kds_load_note_ko: '속초 영동 동해안 권역 기본값(풍속 36.0 m/s, 적설 3.00 kN/m²) 적용 · KDS 41 12 00 다설구역 지도 확인 필수',
    kds_load_note_en: 'Sokcho Yeongdong default (wind 36.0 m/s, snow 3.00 kN/m²) — verify KDS heavy-snow map',
    values: {
      elevation_m: '18',
      geo_wind_ms: '36.0',
      geo_snow_kpa: '3.00',
      geo_rain_2yr_mm: '161.6',
      geo_rain_10yr_mm: '289.0',
      geo_temp_min_c: '-16.4',
      geo_temp_max_c: '38.7',
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '34.4',
      design_summer_rh_pct: '64.1',
      max_solar_wm2: '910',
      design_winter_min_temp_c: '-10.9',
    },
  },
  {
    key: 'KR_WONJU',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_WONJU · 강원 원주 (ASOS 114 · 영서 내륙)',
    label_en: 'KR_WONJU · Wonju, Gangwon (ASOS 114 · Inland)',
    note_ko: 'ASOS 114 원주 2016~2025 10년 관측 요약 적용 (설계풍속·적설하중은 KDS 41 12 00 내륙 권역 기본값 적용 — 부지별 확인 권장).',
    note_en: 'ASOS 114 Wonju 2016–2025 summary applied (wind/snow use KDS 41 12 00 inland regional default — verify for site).',
    proxy_station_id: '114',
    rain_source: 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    rain_is_official: false,
    kds_load_status: 'regional_default',
    kds_load_note_ko: '원주 KDS 41 12 00 내륙 권역 기본값(풍속 26.0 m/s, 적설 0.50 kN/m²) 적용 · 부지별 확인 권장',
    kds_load_note_en: 'Wonju KDS 41 12 00 inland default (wind 26.0 m/s, snow 0.50 kN/m²) — verify for site',
    values: {
      elevation_m: '149',
      geo_wind_ms: '26.0',
      geo_snow_kpa: '0.50',
      geo_rain_2yr_mm: '90.1',
      geo_rain_10yr_mm: '120.7',
      geo_temp_min_c: '-18.4',
      geo_temp_max_c: '38.8',
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '35.2',
      design_summer_rh_pct: '60.4',
      max_solar_wm2: '900',
      design_winter_min_temp_c: '-13.1',
    },
  },
  {
    key: 'KR_CHUNGJU',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_CHUNGJU · 충북 충주 (ASOS 127 · 중부 내륙)',
    label_en: 'KR_CHUNGJU · Chungju, Chungbuk (ASOS 127 · Central Inland)',
    note_ko: 'ASOS 127 충주 2016~2025 10년 관측 요약 적용 (설계풍속·적설하중은 KDS 41 12 00 중부 내륙 권역 기본값 적용 — 부지별 확인 권장).',
    note_en: 'ASOS 127 Chungju 2016–2025 summary applied (wind/snow use KDS 41 12 00 central inland default — verify for site).',
    proxy_station_id: '127',
    rain_source: 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    rain_is_official: false,
    kds_load_status: 'regional_default',
    kds_load_note_ko: '충주 KDS 41 12 00 내륙 권역 기본값(풍속 26.0 m/s, 적설 0.50 kN/m²) 적용 · 부지별 확인 권장',
    kds_load_note_en: 'Chungju KDS 41 12 00 inland default (wind 26.0 m/s, snow 0.50 kN/m²) — verify for site',
    values: {
      elevation_m: '115',
      geo_wind_ms: '26.0',
      geo_snow_kpa: '0.50',
      geo_rain_2yr_mm: '102.0',
      geo_rain_10yr_mm: '155.7',
      geo_temp_min_c: '-19.6',
      geo_temp_max_c: '40.0',
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '35.3',
      design_summer_rh_pct: '65.5',
      max_solar_wm2: '900',
      design_winter_min_temp_c: '-15.2',
    },
  },
  {
    key: 'KR_SEOSAN',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_SEOSAN · 충남 서산 (ASOS 129 · 서해안)',
    label_en: 'KR_SEOSAN · Seosan, Chungnam (ASOS 129 · West Coast)',
    note_ko: 'ASOS 129 서산 2016~2025 10년 관측 요약 적용 (설계풍속·적설하중은 KDS 41 12 00 충남 서해안 권역 기본값 적용 — 부지별 확인 권장).',
    note_en: 'ASOS 129 Seosan 2016–2025 summary applied (wind/snow use KDS 41 12 00 west coast default — verify for site).',
    proxy_station_id: '129',
    rain_source: 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    rain_is_official: false,
    kds_load_status: 'regional_default',
    kds_load_note_ko: '서산 충남 서해안 권역 기본값(풍속 30.0 m/s, 적설 0.50 kN/m²) 적용 · 해안 노출도 및 내재해형 적설 확인 권장',
    kds_load_note_en: 'Seosan west coast default (wind 30.0 m/s, snow 0.50 kN/m²) — verify coastal exposure & snow',
    values: {
      elevation_m: '25',
      geo_wind_ms: '30.0',
      geo_snow_kpa: '0.50',
      geo_rain_2yr_mm: '154.7',
      geo_rain_10yr_mm: '313.5',
      geo_temp_min_c: '-19.7',
      geo_temp_max_c: '37.1',
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '34.9',
      design_summer_rh_pct: '69.2',
      max_solar_wm2: '900',
      design_winter_min_temp_c: '-11.5',
    },
  },
  {
    key: 'KR_POHANG',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_POHANG · 경북 포항 (ASOS 138 · 동해안)',
    label_en: 'KR_POHANG · Pohang, Gyeongbuk (ASOS 138 · East Coast)',
    note_ko: 'ASOS 138 포항 2016~2025 10년 관측 요약 적용 (설계풍속·적설하중은 KDS 41 12 00 경북 동해안 권역 기본값 적용 — 부지별 확인 권장).',
    note_en: 'ASOS 138 Pohang 2016–2025 summary applied (wind/snow use KDS 41 12 00 Gyeongbuk east coast default — verify for site).',
    proxy_station_id: '138',
    rain_source: 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    rain_is_official: false,
    kds_load_status: 'regional_default',
    kds_load_note_ko: '포항 동해안 권역 기본값(풍속 34.0 m/s, 적설 1.00 kN/m²) 적용 · KDS 41 12 00 동해안 기준 확인 권장',
    kds_load_note_en: 'Pohang east coast default (wind 34.0 m/s, snow 1.00 kN/m²) — verify KDS east coast map',
    values: {
      elevation_m: '4',
      geo_wind_ms: '34.0',
      geo_snow_kpa: '1.00',
      geo_rain_2yr_mm: '150.3',
      geo_rain_10yr_mm: '284.5',
      geo_temp_min_c: '-13.9',
      geo_temp_max_c: '39.4',
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '36.0',
      design_summer_rh_pct: '62.8',
      max_solar_wm2: '900',
      design_winter_min_temp_c: '-8.0',
    },
  },
  {
    key: 'KR_GUNSAN',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_GUNSAN · 전북 군산 (ASOS 140 · 서해안)',
    label_en: 'KR_GUNSAN · Gunsan, Jeonbuk (ASOS 140 · West Coast)',
    note_ko: 'ASOS 140 군산 2016~2025 10년 관측 요약 적용 (설계풍속·적설하중은 KDS 41 12 00 전북 서해안 권역 기본값 적용 — 부지별 확인 권장).',
    note_en: 'ASOS 140 Gunsan 2016–2025 summary applied (wind/snow use KDS 41 12 00 Jeonbuk west coast default — verify for site).',
    proxy_station_id: '140',
    rain_source: 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    rain_is_official: false,
    kds_load_status: 'regional_default',
    kds_load_note_ko: '군산 전북 서해안 권역 기본값(풍속 34.0 m/s, 적설 0.70 kN/m²) 적용 · 해안 강풍·다설 확인 권장',
    kds_load_note_en: 'Gunsan west coast default (wind 34.0 m/s, snow 0.70 kN/m²) — verify coastal wind & snow',
    values: {
      elevation_m: '23',
      geo_wind_ms: '34.0',
      geo_snow_kpa: '0.70',
      geo_rain_2yr_mm: '150.7',
      geo_rain_10yr_mm: '294.7',
      geo_temp_min_c: '-16.8',
      geo_temp_max_c: '37.1',
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '34.6',
      design_summer_rh_pct: '73.1',
      max_solar_wm2: '900',
      design_winter_min_temp_c: '-9.9',
    },
  },
  {
    key: 'KR_MOKPO',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_MOKPO · 전남 목포 (ASOS 165 · 서남해안)',
    label_en: 'KR_MOKPO · Mokpo, Jeonnam (ASOS 165 · SW Coast)',
    note_ko: 'ASOS 165 목포 2016~2025 10년 관측 요약 적용 (설계풍속·적설하중은 KDS 41 12 00 전남 서남해안 권역 기본값 적용 — 부지별 확인 권장).',
    note_en: 'ASOS 165 Mokpo 2016–2025 summary applied (wind/snow use KDS 41 12 00 SW coast default — verify for site).',
    proxy_station_id: '165',
    rain_source: 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    rain_is_official: false,
    kds_load_status: 'regional_default',
    kds_load_note_ko: '목포 서남해안 권역 기본값(풍속 36.0 m/s, 적설 0.70 kN/m²) 적용 · 해안 태풍·적설 확인 권장',
    kds_load_note_en: 'Mokpo SW coast default (wind 36.0 m/s, snow 0.70 kN/m²) — verify coastal wind & snow',
    values: {
      elevation_m: '45',
      geo_wind_ms: '36.0',
      geo_snow_kpa: '0.70',
      geo_rain_2yr_mm: '110.5',
      geo_rain_10yr_mm: '157.4',
      geo_temp_min_c: '-12.8',
      geo_temp_max_c: '36.7',
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '34.1',
      design_summer_rh_pct: '76.5',
      max_solar_wm2: '910',
      design_winter_min_temp_c: '-5.8',
    },
  },
  {
    key: 'KR_YEOSU',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_YEOSU · 전남 여수 (ASOS 168 · 남해안)',
    label_en: 'KR_YEOSU · Yeosu, Jeonnam (ASOS 168 · South Coast)',
    note_ko: 'ASOS 168 여수 2016~2025 10년 관측 요약 적용 (설계풍속·적설하중은 KDS 41 12 00 남해안 강풍 권역 기본값 적용 — 부지별 확인 권장).',
    note_en: 'ASOS 168 Yeosu 2016–2025 summary applied (wind/snow use KDS 41 12 00 south coast high-wind default — verify for site).',
    proxy_station_id: '168',
    rain_source: 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    rain_is_official: false,
    kds_load_status: 'regional_default',
    kds_load_note_ko: '여수 남해안 권역 기본값(풍속 38.0 m/s, 적설 0.50 kN/m²) 적용 · 태풍·해안 노풍도 확인 권장',
    kds_load_note_en: 'Yeosu south coast default (wind 38.0 m/s, snow 0.50 kN/m²) — verify typhoon wind exposure',
    values: {
      elevation_m: '65',
      geo_wind_ms: '38.0',
      geo_snow_kpa: '0.50',
      geo_rain_2yr_mm: '134.9',
      geo_rain_10yr_mm: '195.9',
      geo_temp_min_c: '-11.4',
      geo_temp_max_c: '35.9',
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '33.1',
      design_summer_rh_pct: '72.1',
      max_solar_wm2: '910',
      design_winter_min_temp_c: '-6.0',
    },
  },
  {
    key: 'KR_SUNCHEON',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_SUNCHEON · 전남 순천 (ASOS 174 · 전남 동부)',
    label_en: 'KR_SUNCHEON · Suncheon, Jeonnam (ASOS 174 · East Jeonnam)',
    note_ko: 'ASOS 174 순천 2016~2025 10년 관측 요약 적용 (설계풍속·적설하중은 KDS 41 12 00 전남 동부 권역 기본값 적용 — 부지별 확인 권장).',
    note_en: 'ASOS 174 Suncheon 2016–2025 summary applied (wind/snow use KDS 41 12 00 east Jeonnam default — verify for site).',
    proxy_station_id: '174',
    rain_source: 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    rain_is_official: false,
    kds_load_status: 'regional_default',
    kds_load_note_ko: '순천 전남 동부 권역 기본값(풍속 32.0 m/s, 적설 0.50 kN/m²) 적용 · 부지별 KDS 기준 확인 권장',
    kds_load_note_en: 'Suncheon regional default (wind 32.0 m/s, snow 0.50 kN/m²) — verify site KDS load',
    values: {
      elevation_m: '165',
      geo_wind_ms: '32.0',
      geo_snow_kpa: '0.50',
      geo_rain_2yr_mm: '154.0',
      geo_rain_10yr_mm: '225.2',
      geo_temp_min_c: '-16.2',
      geo_temp_max_c: '37.8',
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '34.5',
      design_summer_rh_pct: '76.2',
      max_solar_wm2: '910',
      design_winter_min_temp_c: '-9.6',
    },
  },
  {
    key: 'KR_HONGSEONG',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_HONGSEONG · 충남 홍성 (ASOS 177 · 서해안 내륙)',
    label_en: 'KR_HONGSEONG · Hongseong, Chungnam (ASOS 177 · West Coast Inland)',
    note_ko: 'ASOS 177 홍성 2016~2025 10년 관측 요약 적용 (설계풍속·적설하중은 KDS 41 12 00 충남 서해안 내륙 권역 기본값 적용 — 부지별 확인 권장).',
    note_en: 'ASOS 177 Hongseong 2016–2025 summary applied (wind/snow use KDS 41 12 00 Chungnam west inland default — verify for site).',
    proxy_station_id: '177',
    rain_source: 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    rain_is_official: false,
    kds_load_status: 'regional_default',
    kds_load_note_ko: '홍성 충남 서해안 내륙 권역 기본값(풍속 30.0 m/s, 적설 0.52 kN/m²) 적용 · 부지별 확인 권장',
    kds_load_note_en: 'Hongseong regional default (wind 30.0 m/s, snow 0.52 kN/m²) — verify site KDS load',
    values: {
      elevation_m: '28',
      geo_wind_ms: '30.0',
      geo_snow_kpa: '0.52',
      geo_rain_2yr_mm: '137.4',
      geo_rain_10yr_mm: '252.1',
      geo_temp_min_c: '-21.1',
      geo_temp_max_c: '37.0',
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '34.7',
      design_summer_rh_pct: '77.0',
      max_solar_wm2: '910',
      design_winter_min_temp_c: '-12.6',
    },
  },
  {
    key: 'KR_SEOGWIPO',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_SEOGWIPO · 제주 서귀포 (ASOS 189 · 제주 남부)',
    label_en: 'KR_SEOGWIPO · Seogwipo, Jeju (ASOS 189 · South Jeju)',
    note_ko: 'ASOS 189 서귀포 2016~2025 10년 관측 요약 적용 (설계풍속·적설하중은 KDS 41 12 00 제주 권역 기본값 적용 — 태풍 풍속 확인 필수).',
    note_en: 'ASOS 189 Seogwipo 2016–2025 summary applied (wind/snow use KDS 41 12 00 Jeju regional default — verify typhoon wind).',
    proxy_station_id: '189',
    rain_source: 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    rain_is_official: false,
    kds_load_status: 'regional_default',
    kds_load_note_ko: '서귀포 제주 권역 기본값(풍속 40.0 m/s, 적설 0.50 kN/m²) 적용 · 제주 해안·중산간별 확인 권장',
    kds_load_note_en: 'Seogwipo Jeju regional default (wind 40.0 m/s, snow 0.50 kN/m²) — verify coastal/upland load',
    values: {
      elevation_m: '52',
      geo_wind_ms: '40.0',
      geo_snow_kpa: '0.50',
      geo_rain_2yr_mm: '206.8',
      geo_rain_10yr_mm: '272.1',
      geo_temp_min_c: '-6.4',
      geo_temp_max_c: '35.8',
      geo_soil_type: 'rock_gravel',
      geo_hail_tornado_risk: true,
      design_summer_temp_c: '33.5',
      design_summer_rh_pct: '70.6',
      max_solar_wm2: '930',
      design_winter_min_temp_c: '-1.2',
    },
  },
  {
    key: 'KR_JINJU',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_JINJU · 경남 진주 (ASOS 192 · 경남 서부)',
    label_en: 'KR_JINJU · Jinju, Gyeongnam (ASOS 192 · West Gyeongnam)',
    note_ko: 'ASOS 192 진주 2016~2025 10년 관측 요약 적용 (설계풍속·적설하중은 KDS 41 12 00 경남 서부 내륙 권역 기본값 적용 — 부지별 확인 권장).',
    note_en: 'ASOS 192 Jinju 2016–2025 summary applied (wind/snow use KDS 41 12 00 west Gyeongnam default — verify for site).',
    proxy_station_id: '192',
    rain_source: 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    rain_is_official: false,
    kds_load_status: 'regional_default',
    kds_load_note_ko: '진주 경남 서부 권역 기본값(풍속 30.0 m/s, 적설 0.50 kN/m²) 적용 · 부지별 KDS 기준 확인 권장',
    kds_load_note_en: 'Jinju regional default (wind 30.0 m/s, snow 0.50 kN/m²) — verify site KDS load',
    values: {
      elevation_m: '30',
      geo_wind_ms: '30.0',
      geo_snow_kpa: '0.50',
      geo_rain_2yr_mm: '148.4',
      geo_rain_10yr_mm: '225.4',
      geo_temp_min_c: '-15.4',
      geo_temp_max_c: '37.9',
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '35.7',
      design_summer_rh_pct: '70.0',
      max_solar_wm2: '910',
      design_winter_min_temp_c: '-10.1',
    },
  },
  {
    key: 'KR_TAEBAEK',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_TAEBAEK · 강원 태백 (ASOS 216 · 고랭지 다설)',
    label_en: 'KR_TAEBAEK · Taebaek, Gangwon (ASOS 216 · Highland Snow)',
    note_ko: 'ASOS 216 태백 2016~2025 10년 관측 요약 적용 (설계풍속·적설하중은 KDS 41 12 00 강원 산간 다설 권역 기본값 적용 — 적설하중 확인 필수).',
    note_en: 'ASOS 216 Taebaek 2016–2025 summary applied (wind/snow use KDS 41 12 00 Gangwon highland default — verify snow load).',
    proxy_station_id: '216',
    rain_source: 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    rain_is_official: false,
    kds_load_status: 'regional_default',
    kds_load_note_ko: '태백 강원 산간 권역 기본값(풍속 30.0 m/s, 적설 2.00 kN/m²) 적용 · KDS 41 12 00 산간 다설하중 직접 확인 필수',
    kds_load_note_en: 'Taebaek highland default (wind 30.0 m/s, snow 2.00 kN/m²) — verify KDS mountain snow load',
    values: {
      elevation_m: '714',
      geo_wind_ms: '30.0',
      geo_snow_kpa: '2.00',
      geo_rain_2yr_mm: '107.3',
      geo_rain_10yr_mm: '163.8',
      geo_temp_min_c: '-21.0',
      geo_temp_max_c: '35.7',
      geo_soil_type: 'rock_gravel',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '33.2',
      design_summer_rh_pct: '71.1',
      max_solar_wm2: '920',
      design_winter_min_temp_c: '-16.3',
    },
  },
  {
    key: 'KR_BUYEO',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_BUYEO · 충남 부여 (ASOS 236 · 충남 내륙)',
    label_en: 'KR_BUYEO · Buyeo, Chungnam (ASOS 236 · Chungnam Inland)',
    note_ko: 'ASOS 236 부여 2016~2025 10년 관측 요약 적용 (설계풍속·적설하중은 KDS 41 12 00 충남 내륙 권역 기본값 적용 — 부지별 확인 권장).',
    note_en: 'ASOS 236 Buyeo 2016–2025 summary applied (wind/snow use KDS 41 12 00 Chungnam inland default — verify for site).',
    proxy_station_id: '236',
    rain_source: 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    rain_is_official: false,
    kds_load_status: 'regional_default',
    kds_load_note_ko: '부여 충남 내륙 권역 기본값(풍속 26.0 m/s, 적설 0.50 kN/m² · 인근 논산 기준 준용) 적용 · 부지별 확인 권장',
    kds_load_note_en: 'Buyeo Chungnam inland default (wind 26.0 m/s, snow 0.50 kN/m²; Nonsan ref) — verify for site',
    values: {
      elevation_m: '13',
      geo_wind_ms: '26.0',
      geo_snow_kpa: '0.50',
      geo_rain_2yr_mm: '138.7',
      geo_rain_10yr_mm: '227.5',
      geo_temp_min_c: '-21.2',
      geo_temp_max_c: '39.3',
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '35.7',
      design_summer_rh_pct: '70.5',
      max_solar_wm2: '900',
      design_winter_min_temp_c: '-12.1',
    },
  },
  {
    key: 'KR_JEONGEUP',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_JEONGEUP · 전북 정읍 (ASOS 245 · 호남 서부)',
    label_en: 'KR_JEONGEUP · Jeongeup, Jeonbuk (ASOS 245 · West Jeonbuk)',
    note_ko: 'ASOS 245 정읍 2016~2025 10년 관측 요약 적용 (설계풍속·적설하중은 KDS 41 12 00 전북 서부 다설 권역 기본값 적용 — 부지별 확인 권장).',
    note_en: 'ASOS 245 Jeongeup 2016–2025 summary applied (wind/snow use KDS 41 12 00 west Jeonbuk snow default — verify for site).',
    proxy_station_id: '245',
    rain_source: 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    rain_is_official: false,
    kds_load_status: 'regional_default',
    kds_load_note_ko: '정읍 전북 서부 권역 기본값(풍속 30.0 m/s, 적설 0.70 kN/m²) 적용 · 내재해형 적설심 확인 권장',
    kds_load_note_en: 'Jeongeup regional default (wind 30.0 m/s, snow 0.70 kN/m²) — verify snow load',
    values: {
      elevation_m: '70',
      geo_wind_ms: '30.0',
      geo_snow_kpa: '0.70',
      geo_rain_2yr_mm: '111.0',
      geo_rain_10yr_mm: '159.4',
      geo_temp_min_c: '-17.6',
      geo_temp_max_c: '38.4',
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '35.8',
      design_summer_rh_pct: '70.8',
      max_solar_wm2: '910',
      design_winter_min_temp_c: '-10.0',
    },
  },
  {
    key: 'KR_GOCHANG',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_GOCHANG · 전북 고창군 (ASOS 251 · 서해안 다설)',
    label_en: 'KR_GOCHANG · Gochang, Jeonbuk (ASOS 251 · West Coast Snow)',
    note_ko: 'ASOS 251 고창군 2016~2025 10년 관측 요약 적용 (설계풍속·적설하중은 KDS 41 12 00 전북 서해안 권역 기본값 적용 — 부지별 확인 권장).',
    note_en: 'ASOS 251 Gochang 2016–2025 summary applied (wind/snow use KDS 41 12 00 Jeonbuk west coast default — verify for site).',
    proxy_station_id: '251',
    rain_source: 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    rain_is_official: false,
    kds_load_status: 'regional_default',
    kds_load_note_ko: '고창군 전북 서해안 권역 기본값(풍속 34.0 m/s, 적설 0.70 kN/m²) 적용 · 해안 풍속·적설심 확인 권장',
    kds_load_note_en: 'Gochang west coast default (wind 34.0 m/s, snow 0.70 kN/m²) — verify coastal wind & snow',
    values: {
      elevation_m: '52',
      geo_wind_ms: '34.0',
      geo_snow_kpa: '0.70',
      geo_rain_2yr_mm: '107.6',
      geo_rain_10yr_mm: '172.9',
      geo_temp_min_c: '-18.1',
      geo_temp_max_c: '37.7',
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '35.4',
      design_summer_rh_pct: '73.5',
      max_solar_wm2: '900',
      design_winter_min_temp_c: '-9.9',
    },
  },
  {
    key: 'KR_GEOCHANG',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_GEOCHANG · 경남 거창 (ASOS 284 · 서북 산간)',
    label_en: 'KR_GEOCHANG · Geochang, Gyeongnam (ASOS 284 · Inland Mountain)',
    note_ko: 'ASOS 284 거창 2016~2025 10년 관측 요약 적용 (설계풍속·적설하중은 KDS 41 12 00 경남 내륙 권역 기본값 적용 — 산간 적설 확인 권장).',
    note_en: 'ASOS 284 Geochang 2016–2025 summary applied (wind/snow use KDS 41 12 00 inland default — verify upland snow load).',
    proxy_station_id: '284',
    rain_source: 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    rain_is_official: false,
    kds_load_status: 'regional_default',
    kds_load_note_ko: '거창 경남 내륙 권역 기본값(풍속 26.0 m/s, 적설 0.50 kN/m²) 적용 · 산간 고지대 적설 별도 확인 권장',
    kds_load_note_en: 'Geochang inland default (wind 26.0 m/s, snow 0.50 kN/m²) — verify upland snow load',
    values: {
      elevation_m: '226',
      geo_wind_ms: '26.0',
      geo_snow_kpa: '0.50',
      geo_rain_2yr_mm: '107.9',
      geo_rain_10yr_mm: '160.3',
      geo_temp_min_c: '-17.4',
      geo_temp_max_c: '37.1',
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '35.3',
      design_summer_rh_pct: '73.8',
      max_solar_wm2: '930',
      design_winter_min_temp_c: '-12.0',
    },
  },
  {
    key: 'KR_MIRYANG',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_MIRYANG · 경남 밀양 (ASOS 288 · 영남 내륙)',
    label_en: 'KR_MIRYANG · Miryang, Gyeongnam (ASOS 288 · Yeongnam Inland)',
    note_ko: 'ASOS 288 밀양 2016~2025 10년 관측 요약 적용 (설계풍속·적설하중은 KDS 41 12 00 경남 내륙 권역 기본값 적용 — 부지별 확인 권장).',
    note_en: 'ASOS 288 Miryang 2016–2025 summary applied (wind/snow use KDS 41 12 00 Gyeongnam inland default — verify for site).',
    proxy_station_id: '288',
    rain_source: 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    rain_is_official: false,
    kds_load_status: 'regional_default',
    kds_load_note_ko: '밀양 경남 동부 내륙 권역 기본값(풍속 30.0 m/s, 적설 0.50 kN/m²) 적용 · 부지별 KDS 기준 확인 권장',
    kds_load_note_en: 'Miryang regional default (wind 30.0 m/s, snow 0.50 kN/m²) — verify site KDS load',
    values: {
      elevation_m: '11',
      geo_wind_ms: '30.0',
      geo_snow_kpa: '0.50',
      geo_rain_2yr_mm: '117.6',
      geo_rain_10yr_mm: '180.1',
      geo_temp_min_c: '-14.2',
      geo_temp_max_c: '39.2',
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '37.0',
      design_summer_rh_pct: '67.9',
      max_solar_wm2: '920',
      design_winter_min_temp_c: '-9.8',
    },
  },
  {
    key: 'KR_CHEORWON',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_CHEORWON · 강원 철원 (ASOS 95 · 중북부 한랭)',
    label_en: 'KR_CHEORWON · Cheorwon, Gangwon (ASOS 95 · Northern Cold)',
    note_ko: 'ASOS 95 철원 2016~2025 10년 관측 요약 적용 (설계풍속·적설하중은 KDS 41 12 00 강원 북부 내륙 권역 기본값 적용 — 부지별 확인 권장).',
    note_en: 'ASOS 95 Cheorwon 2016–2025 summary applied (wind/snow use KDS 41 12 00 northern inland default — verify for site).',
    proxy_station_id: '95',
    rain_source: 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    rain_is_official: false,
    kds_load_status: 'regional_default',
    kds_load_note_ko: '철원 강원 북부 권역 기본값(풍속 26.0 m/s, 적설 0.70 kN/m²) 적용 · 부지별 적설하중 확인 권장',
    kds_load_note_en: 'Cheorwon northern inland default (wind 26.0 m/s, snow 0.70 kN/m²) — verify site snow load',
    values: {
      elevation_m: '155',
      geo_wind_ms: '26.0',
      geo_snow_kpa: '0.70',
      geo_rain_2yr_mm: '139.4',
      geo_rain_10yr_mm: '269.7',
      geo_temp_min_c: '-25.2',
      geo_temp_max_c: '38.4',
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '34.5',
      design_summer_rh_pct: '76.5',
      max_solar_wm2: '900',
      design_winter_min_temp_c: '-18.6',
    },
  },
  {
    key: 'KR_SANGJU',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_SANGJU · 경북 상주 (ASOS 137 · 경북 내륙)',
    label_en: 'KR_SANGJU · Sangju, Gyeongbuk (ASOS 137 · Gyeongbuk Inland)',
    note_ko: 'ASOS 137 상주 2016~2025 10년 관측 요약 적용 (설계풍속·적설하중은 KDS 41 12 00 경북 서북 내륙 권역 기본값 적용 — 부지별 확인 권장).',
    note_en: 'ASOS 137 Sangju 2016–2025 summary applied (wind/snow use KDS 41 12 00 Gyeongbuk inland default — verify for site).',
    proxy_station_id: '137',
    rain_source: 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    rain_is_official: false,
    kds_load_status: 'regional_default',
    kds_load_note_ko: '상주 경북 내륙 권역 기본값(풍속 26.0 m/s, 적설 0.50 kN/m²) 적용 · 부지별 KDS 기준 확인 권장',
    kds_load_note_en: 'Sangju inland default (wind 26.0 m/s, snow 0.50 kN/m²) — verify site KDS load',
    values: {
      elevation_m: '96',
      geo_wind_ms: '26.0',
      geo_snow_kpa: '0.50',
      geo_rain_2yr_mm: '102.5',
      geo_rain_10yr_mm: '163.1',
      geo_temp_min_c: '-16.8',
      geo_temp_max_c: '38.5',
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '36.0',
      design_summer_rh_pct: '63.4',
      max_solar_wm2: '910',
      design_winter_min_temp_c: '-10.9',
    },
  },
  {
    key: 'KR_BUKBUSAN',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_BUKBUSAN · 부산 북부산 (ASOS 296 · 강우 결측·직접입력)',
    label_en: 'KR_BUKBUSAN · Bukbusan, Busan (ASOS 296 · Rainfall Missing)',
    note_ko: 'ASOS 296 북부산 2016~2025 관측 요약 적용 (관측일수 1,086일로 Gumbel 확률강우량 결측 → 직접 입력 필요 · 풍속/적설은 부산 권역 기본값).',
    note_en: 'ASOS 296 Bukbusan summary applied (1,086 obs days — Gumbel rainfall unavailable, enter manually; wind/snow use Busan regional default).',
    proxy_station_id: '296',
    rain_source: 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    rain_is_official: false,
    kds_load_status: 'regional_default',
    kds_load_note_ko: '북부산은 부산 권역 KDS 기본값(풍속 38.0 m/s, 적설 0.50 kN/m²) 준용 · 부지별 직접 확인 권장',
    kds_load_note_en: 'Bukbusan uses Busan KDS regional default (wind 38.0 m/s, snow 0.50 kN/m²) — verify for site',
    rain_missing_note_ko: 'ASOS 296 북부산 관측기간 부족(1,086일)으로 Gumbel 2년·10년 강우량이 결측 상태입니다(공란 처리, NaN 미입력). WAMIS·표준지침 별첨-3 확정값 또는 인근 부산(159) 참고값(2년 180.8 mm / 10년 305.6 mm)을 직접 입력해 주세요.',
    rain_missing_note_en: 'Gumbel 2-yr/10-yr rainfall is unavailable for ASOS 296 Bukbusan (1,086 obs days; left blank, no NaN). Please enter official WAMIS/MOE Appendix-3 values or nearby Busan (159) reference (2-yr: 180.8 mm / 10-yr: 305.6 mm).',
    values: {
      elevation_m: '4',
      geo_wind_ms: '38.0',
      geo_snow_kpa: '0.50',
      geo_rain_2yr_mm: '', // 결측 (관측 1,086일) — NaN 방지 공란 처리
      geo_rain_10yr_mm: '', // 결측 (관측 1,086일) — NaN 방지 공란 처리
      geo_temp_min_c: '-12.9',
      geo_temp_max_c: '37.0',
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '35.7',
      design_summer_rh_pct: '74.7',
      max_solar_wm2: '920',
      design_winter_min_temp_c: '-7.8',
    },
  },
  {
    key: 'KR_SEOCHEONGJU',
    design_code: 'KDS_41_12_00',
    label_ko: 'KR_SEOCHEONGJU · 충북 서청주 (ASOS 181 · 강우 결측·직접입력)',
    label_en: 'KR_SEOCHEONGJU · Seocheongju, Chungbuk (ASOS 181 · Rainfall Missing)',
    note_ko: 'ASOS 181 서청주 2016~2025 관측 요약 적용 (관측일수 976일로 Gumbel 확률강우량 결측 → 직접 입력 필요 · 풍속/적설은 청주 권역 기본값).',
    note_en: 'ASOS 181 Seocheongju summary applied (976 obs days — Gumbel rainfall unavailable, enter manually; wind/snow use Cheongju regional default).',
    proxy_station_id: '181',
    rain_source: 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    rain_is_official: false,
    kds_load_status: 'regional_default',
    kds_load_note_ko: '서청주는 청주 권역 KDS 기본값(풍속 26.0 m/s, 적설 0.50 kN/m²) 준용 · 부지별 직접 확인 권장',
    kds_load_note_en: 'Seocheongju uses Cheongju KDS regional default (wind 26.0 m/s, snow 0.50 kN/m²) — verify for site',
    rain_missing_note_ko: 'ASOS 181 서청주 관측기간 부족(976일)으로 Gumbel 2년·10년 강우량이 결측 상태입니다(공란 처리, NaN 미입력). WAMIS·표준지침 별첨-3 확정값 또는 인근 청주(131) 참고값(2년 158.8 mm / 10년 275.0 mm)을 직접 입력해 주세요.',
    rain_missing_note_en: 'Gumbel 2-yr/10-yr rainfall is unavailable for ASOS 181 Seocheongju (976 obs days; left blank, no NaN). Please enter official WAMIS/MOE Appendix-3 values or nearby Cheongju (131) reference (2-yr: 158.8 mm / 10-yr: 275.0 mm).',
    values: {
      elevation_m: '48',
      geo_wind_ms: '26.0',
      geo_snow_kpa: '0.50',
      geo_rain_2yr_mm: '', // 결측 (관측 976일) — NaN 방지 공란 처리
      geo_rain_10yr_mm: '', // 결측 (관측 976일) — NaN 방지 공란 처리
      geo_temp_min_c: '-15.1',
      geo_temp_max_c: '35.9',
      geo_soil_type: 'normal',
      geo_hail_tornado_risk: false,
      design_summer_temp_c: '35.1',
      design_summer_rh_pct: '70.1',
      max_solar_wm2: '910',
      design_winter_min_temp_c: '-12.9',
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
  { value: '100', label_ko: '100 RT', label_en: '100 RT' },
  { value: '120', label_ko: '120 RT', label_en: '120 RT' },
  { value: '150', label_ko: '150 RT', label_en: '150 RT' },
  { value: '200', label_ko: '200 RT', label_en: '200 RT' },
  { value: '250', label_ko: '250 RT', label_en: '250 RT' },
  { value: '300', label_ko: '300 RT', label_en: '300 RT' },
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

export const GLASS_TYPE_OPTIONS: Array<{
  value: GlassType;
  label_ko: string;
  label_en: string;
}> = [
  {
    value: 'no_low_tempered',
    label_ko: '일반유리 (no low iron glass)',
    label_en: 'Regular Glass (no low iron glass)',
  },
  {
    value: 'low_iron_flat',
    label_ko: '저철분 일반유리 (low iron glass)',
    label_en: 'Low Iron Glass (low iron glass)',
  },
  {
    value: 'tempered',
    label_ko: '저철분 강화유리 (low iron tempered glass)',
    label_en: 'Low Iron Tempered Glass (low iron tempered glass)',
  },
  {
    value: 'diffused',
    label_ko: '산광강화유리 (diffused tempered glass)',
    label_en: 'Diffused Tempered Glass (diffused tempered glass)',
  },
];

export const GLASS_AR_COATING_OPTIONS: Array<{
  value: GlassArCoating;
  label_ko: string;
  label_en: string;
  baseTau: string;
}> = [
  {
    value: 'none',
    label_ko: '무코팅 (0 side · τ=0.91)',
    label_en: 'None (0 side · τ=0.91)',
    baseTau: '0.91',
  },
  {
    value: 'ar_1side',
    label_ko: '산광 강화 1면 AR 코팅 (one side AR coating diffused tempered glass · τ=0.94)',
    label_en: 'One Side AR Coating Diffused Tempered Glass (1 side AR · τ=0.94)',
    baseTau: '0.94',
  },
  {
    value: 'ar_2side',
    label_ko: '산광 강화 2면 AR 코팅 (two sides AR coating diffused tempered glass · τ=0.97)',
    label_en: 'Two Sides AR Coating Diffused Tempered Glass (2 sides AR · τ=0.97)',
    baseTau: '0.97',
  },
];

export const GLASS_AR_BASE_TAU_MAP: Record<GlassArCoating, string> = {
  none: '0.91',
  ar_1side: '0.94',
  ar_2side: '0.97',
};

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

export const HEAT_SOURCE_MODE_OPTIONS: Array<{
  value: HeatSourceMode;
  label_ko: string;
  label_en: string;
}> = [
  {
    value: 'hybrid_hp_boiler',
    label_ko: 'hybrid_hp_boiler : 히트펌프 + 보일러 하이브리드 (권장)',
    label_en: 'hybrid_hp_boiler : Heat Pump + Boiler Hybrid (Recommended)',
  },
  {
    value: 'boiler_only',
    label_ko: 'boiler_only : 보일러 단독 난방 (HP 난방 용량/분담률 = 0)',
    label_en: 'boiler_only : Boiler Only Heating (HP heating = 0)',
  },
];

export const HEAT_BUFFER_MODE_OPTIONS: Array<{
  value: HeatBufferMode;
  label_ko: string;
  label_en: string;
}> = [
  {
    value: 'shift',
    label_ko: 'shift : 주·야간 부하 시프트 (대용량 축열·축냉조)',
    label_en: 'shift : Day/Night Load Shift (Large Thermal Buffer)',
  },
  {
    value: 'peak',
    label_ko: 'peak : 피크 보완형 축열조 (단시간 완충)',
    label_en: 'peak : Peak-Shaving Buffer (Short-Duration)',
  },
];

export const TARIFF_CURRENCY_OPTIONS: Array<{
  value: TariffCurrency;
  label_ko: string;
  label_en: string;
}> = [
  { value: 'KRW', label_ko: 'KRW (원화, 원)', label_en: 'KRW (Korean Won)' },
  { value: 'USD', label_ko: 'USD (미국 달러, $)', label_en: 'USD (US Dollar)' },
];

export const DUCT_RUN_SIDES_OPTIONS: Array<{
  value: string;
  label_ko: string;
  label_en: string;
}> = [
  { value: '2', label_ko: '2 : 양측 분배 (중앙 통로 기준 좌·우)', label_en: '2 : Dual-Side Distribution (Left & Right)' },
  { value: '1', label_ko: '1 : 편측 분배 (단일 방향)', label_en: '1 : Single-Side Distribution' },
];

export const PAD_THICKNESS_OPTIONS: Array<{
  value: string;
  label_ko: string;
  label_en: string;
}> = [
  { value: '100', label_ko: '100 mm (효율 약 75%)', label_en: '100 mm (~75% efficiency)' },
  { value: '150', label_ko: '150 mm (효율 약 82%)', label_en: '150 mm (~82% efficiency)' },
  { value: '200', label_ko: '200 mm (효율 약 87%)', label_en: '200 mm (~87% efficiency)' },
  { value: '300', label_ko: '300 mm (효율 약 90%, 권장 기본값)', label_en: '300 mm (~90% efficiency, Default)' },
];

export const CHAMBER_COUNT_OPTIONS: Array<{
  value: string;
  label_ko: string;
  label_en: string;
}> = [
  { value: '2', label_ko: '2 : 양단 공조 코리도 (2면)', label_en: '2 : Dual Climate Chambers (2 ends)' },
  { value: '1', label_ko: '1 : 편측 공조 코리도 (1면)', label_en: '1 : Single Climate Chamber (1 end)' },
];

export const CHAMBER_FOOTPRINT_OPTIONS: Array<{
  value: ChamberFootprintMode;
  label_ko: string;
  label_en: string;
}> = [
  { value: 'inside', label_ko: 'inside : 온실 내측 포함 (재배면적에서 차감)', label_en: 'inside : Inside Greenhouse Footprint' },
  { value: 'outside', label_ko: 'outside : 온실 외측 증축 (재배면적 유지)', label_en: 'outside : Outside Extension (Area Preserved)' },
];

export const MOD5_DEFAULTS = {
  heat_source_mode: 'hybrid_hp_boiler' as HeatSourceMode,
  heat_buffer_mode: 'shift' as HeatBufferMode,
  hp_heat_cap_kw: '',
  boiler_heat_cap_kw: '',
  hp_cool_cap_kw: '',
  buffer_shift_heat_h: '14.0',
  buffer_dt_heat_k: '15.0',
  buffer_shift_cold_h: '7.0',
  buffer_dt_cold_k: '6.0',
  buffer_tank_height_m: '10.0',
  heat_buffer_vol_m3_override: '',
  cold_buffer_vol_m3_override: '',
  annual_heat_demand_kwh_m2: '228.6',
  annual_cool_demand_kwh_m2: '62.3',
  hp_heat_share_ratio: '0.683',
  hp_cop_heating: '2.97',
  hp_cop_cooling: '5.54',
  boiler_thermal_eff: '0.89',
  lng_lhv_mj_kg: '49.0',
  elec_base_kwh_m2: '26.0',
  elec_fans_kwh_m2: '12.5',
  elec_lights_kwh_m2: '',
  liquid_co2_cap_kg_h_ha: '270.0',
  boiler_co2_factor_kg_kwh: '0.20',
  boiler_co2_util_ratio: '1.0',
  annual_co2_gross_kg_m2: '39.8',
  liquid_co2_import_kg_m2_override: '',
  tariff_currency: 'KRW' as TariffCurrency,
  tariff_elec_per_kwh: '',
  tariff_lng_per_kg: '',
  tariff_co2_per_kg: '',
};

export const MOD6_DEFAULTS = {
  semi_closed_enabled: true,
  sc_duct_pitch_m: '',
  sc_duct_run_sides: '2',
  sc_central_corridor_w_m: '4.0',
  sc_duct_count_override: '',
  sc_duct_od_mm: '800',
  sc_duct_id_mm: '730',
  sc_duct_friction_f: '0.025',
  sc_design_vent_rate_m3_m2h: '60.0',
  sc_fan_total_eff: '0.52',
  sc_dp_coil_pa: '90',
  sc_dp_nozzle_pa: '120',
  sc_dp_pad_pa_override: '',
  sc_fan_motor_margin: '1.35',
  sc_fan_rated_kw_override: '',
  sc_fan_eflh_yr: '1180',
  sc_pad_thickness_mm: '300',
  sc_pad_eff_override: '',
  sc_pad_face_vel_target_ms: '2.0',
  sc_pad_wall_count: '',
  sc_pad_h_m_override: '',
  sc_pad_flush_ratio: '0.10',
  sc_cool_shr: '0.70',
  sc_winter_flow_ratio: '0.30',
  sc_night_cool_flow_ratio: '0.35',
  sc_chamber_count: '2',
  sc_chamber_depth_m: '4.0',
  sc_chamber_footprint_mode: 'inside' as ChamberFootprintMode,
  sc_chamber_diffused_glass: true,
  sc_louver_vel_target_ms: '2.5',
};

export const MOD7_DEFAULTS = {
  wb_general_m3_m2_yr: '0.30',
  wb_irrig_annual_factor: '0.55',
  wb_irrig_gross_m3_m2_override: '',
  wb_drain_ratio: '0.25',
  wb_drain_recirc_eff: '0.85',
  wb_pad_equiv_h_yr: '650',
  wb_pad_peak_hours_day: '8.0',
  wb_pad_flush_ratio_override: '',
  wb_pad_annual_m3_m2_override: '',
  wb_cond_recovery_eff: '0.90',
  wb_cond_shr_annual: '',
  wb_cond_annual_m3_m2_override: '',
  wb_annual_rain_mm: '1200',
  wb_rain_days_yr: '60',
  wb_rain_util_eff: '0.65',
  wb_ro_enabled: false,
  wb_ro_recovery_ratio: '0.75',
  wb_raw_tank_actual_days_target: '',
  wb_tariff_external_per_m3: '',
  wb_tariff_wastewater_per_m3: '',
};

export const SEOSAN_LBA_PRESET: Partial<SiteFormData> = {
  gh_area_m2: '49464',
  W_site: '216',
  L_site: '229',
  heat_source_mode: 'hybrid_hp_boiler',
  heat_buffer_mode: 'shift',
  hp_heat_cap_kw: '2500',
  boiler_heat_cap_kw: '6000',
  hp_cool_cap_kw: '2500',
  buffer_shift_heat_h: '14.0',
  buffer_dt_heat_k: '15.0',
  buffer_shift_cold_h: '7.0',
  buffer_dt_cold_k: '6.0',
  buffer_tank_height_m: '10.0',
  heat_buffer_vol_m3_override: '',
  cold_buffer_vol_m3_override: '',
  annual_heat_demand_kwh_m2: '228.6',
  annual_cool_demand_kwh_m2: '62.3',
  hp_heat_share_ratio: '0.683',
  hp_cop_heating: '2.97',
  hp_cop_cooling: '5.54',
  boiler_thermal_eff: '0.89',
  lng_lhv_mj_kg: '49.0',
  elec_base_kwh_m2: '26.0',
  elec_fans_kwh_m2: '12.5',
  elec_lights_kwh_m2: '',
  liquid_co2_cap_kg_h_ha: '270.0',
  boiler_co2_factor_kg_kwh: '0.20',
  boiler_co2_util_ratio: '1.0',
  annual_co2_gross_kg_m2: '39.8',
  liquid_co2_import_kg_m2_override: '',
};

export const SEOSAN_SC_LBA_PRESET: Partial<SiteFormData> = {
  semi_closed_enabled: true,
  W_site: '216',
  L_site: '229',
  gh_area_m2: '49464',
  eave_height_m: '7',
  arch_span_m: '9',
  sc_duct_pitch_m: '1.8',
  sc_duct_run_sides: '2',
  sc_central_corridor_w_m: '4.0',
  sc_duct_count_override: '238',
  sc_duct_od_mm: '800',
  sc_duct_id_mm: '730',
  sc_duct_friction_f: '0.025',
  sc_design_vent_rate_m3_m2h: '60.0',
  sc_fan_total_eff: '0.52',
  sc_dp_coil_pa: '90',
  sc_dp_nozzle_pa: '120',
  sc_dp_pad_pa_override: '',
  sc_fan_motor_margin: '1.35',
  sc_fan_rated_kw_override: '3.2',
  sc_fan_eflh_yr: '1180',
  sc_pad_thickness_mm: '300',
  sc_pad_eff_override: '',
  sc_pad_face_vel_target_ms: '2.0',
  sc_pad_wall_count: '',
  sc_pad_h_m_override: '',
  sc_pad_flush_ratio: '0.10',
  sc_cool_shr: '0.70',
  sc_winter_flow_ratio: '0.30',
  sc_night_cool_flow_ratio: '0.35',
  sc_chamber_count: '2',
  sc_chamber_depth_m: '4.0',
  sc_chamber_footprint_mode: 'inside',
  sc_chamber_diffused_glass: true,
  sc_louver_vel_target_ms: '2.5',
};

export const TEXAS_5HA_SC_PRESET: Partial<SiteFormData> = {
  semi_closed_enabled: true,
  W_site: '250',
  L_site: '200',
  gh_area_m2: '50000',
  sc_duct_pitch_m: '',
  sc_duct_run_sides: '2',
  sc_central_corridor_w_m: '10.0',
  sc_duct_count_override: '',
  sc_duct_od_mm: '800',
  sc_duct_id_mm: '730',
  sc_duct_friction_f: '0.025',
  sc_design_vent_rate_m3_m2h: '60.0',
  sc_fan_total_eff: '0.52',
  sc_dp_coil_pa: '90',
  sc_dp_nozzle_pa: '120',
  sc_dp_pad_pa_override: '',
  sc_fan_motor_margin: '1.35',
  sc_fan_rated_kw_override: '',
  sc_fan_eflh_yr: '1180',
  sc_pad_thickness_mm: '300',
  sc_pad_eff_override: '',
  sc_pad_face_vel_target_ms: '2.0',
  sc_pad_wall_count: '1',
  sc_pad_h_m_override: '',
  sc_pad_flush_ratio: '0.10',
  sc_cool_shr: '0.70',
  sc_winter_flow_ratio: '0.30',
  sc_night_cool_flow_ratio: '0.35',
  sc_chamber_count: '1',
  sc_chamber_depth_m: '4.5',
  sc_chamber_footprint_mode: 'inside',
  sc_chamber_diffused_glass: true,
  sc_louver_vel_target_ms: '2.5',
};

export const SEOSAN_WB_LBA_PRESET: Partial<SiteFormData> = {
  gh_area_m2: '49464',
  W_site: '216',
  L_site: '229',
  wb_general_m3_m2_yr: '0.30',
  wb_irrig_annual_factor: '0.55',
  wb_irrig_gross_m3_m2_override: '',
  wb_drain_ratio: '0.25',
  wb_drain_recirc_eff: '0.85',
  wb_pad_equiv_h_yr: '650',
  wb_pad_peak_hours_day: '8.0',
  wb_pad_flush_ratio_override: '',
  wb_pad_annual_m3_m2_override: '',
  wb_cond_recovery_eff: '0.90',
  wb_cond_shr_annual: '',
  wb_cond_annual_m3_m2_override: '0.05',
  wb_annual_rain_mm: '1200',
  wb_rain_days_yr: '60',
  wb_rain_util_eff: '0.65',
  wb_ro_enabled: false,
  wb_ro_recovery_ratio: '0.75',
  wb_raw_tank_actual_days_target: '',
};

export const AGREEN_A1_REGION_PRESET_ID: RegionPresetKey = 'KR_NONSAN';

export const AGREEN_A1_PRESET: Partial<SiteFormData> = {
  geo_site_name: '에이그린 유리온실 A단지 (1단지)',
  gh_area_m2: '19656',
  W_site: '208',
  L_site: '94.5',
  arch_span_m: '8',
  arch_section_m: '4.5',
  eave_height_m: '6.3',
  roof_height_m: '7.3', // 6.3 + 1.0 (calculator26 arch_roof_h_m = 1.0 m)
  arch_col_spec: '',
  arch_truss_spec: '',
  arch_truss_web_spec: '',
  arch_tie_beam_spec: '',
  arch_purlin_spec: '',
  arch_side_girt_spec: '',
  sc_central_corridor_w_m: '4.5',
  sc_duct_run_sides: '2',
  mep_rain_pond_m3: '500',
};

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
    rain_source: 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL',
    rain_is_official: false,
    proxy_station_id: null,
    rain_source_ref: '',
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
    arch_truss_height_m: '', // blank = AUTO from arch_span_m
    arch_col_spec: '',
    arch_truss_spec: '',
    arch_truss_web_spec: '',
    arch_tie_beam_spec: '',
    arch_purlin_spec: '',
    arch_side_girt_spec: '',
    arch_gutter_hanging: true,
    arch_gutter_per_span: '',
    arch_gutter_orthogonal: FIELD_DEFAULTS.arch_gutter_orthogonal!,
    load_dead_kpa: '',
    ref_ll_crop_kpa: '',
    load_maint_kpa: '',
    gust_factor: FIELD_DEFAULTS.gust_factor!,
    ref_q_env_kpa: '',
    ref_fa_col_mpa: FIELD_DEFAULTS.ref_fa_col_mpa!,
    ref_fa_truss_mpa: FIELD_DEFAULTS.ref_fa_truss_mpa!,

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
    glass_type: 'low_iron_flat',
    glass_ar_coating: 'none',
    glass_base_tau: FIELD_DEFAULTS.glass_base_tau!,
    ref_tau_glass: FIELD_DEFAULTS.ref_tau_glass!,
    ref_f_heat: FIELD_DEFAULTS.ref_f_heat!,
    q_cond_sensible_wm2: FIELD_DEFAULTS.q_cond_sensible_wm2!,
    ref_crop_transp_wm2: FIELD_DEFAULTS.ref_crop_transp_wm2!,
    ref_vent_area_ratio: FIELD_DEFAULTS.ref_vent_area_ratio!,
    ref_vent_max_angle: FIELD_DEFAULTS.ref_vent_max_angle!,
    screens: createEmptyScreenConfig(),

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

    ...MOD5_DEFAULTS,
    ...MOD6_DEFAULTS,
    ...MOD7_DEFAULTS,

    respondent_name: '',
    respondent_org: '',
    respondent_contact: '',
    respondent_date: today,
  };
}

export interface ValidationIssue {
  field: string;
  section: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;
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
    section: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10,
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
  if (data.arch_truss_height_m.trim() !== '') {
    const thNum = parseFloat(data.arch_truss_height_m);
    if (Number.isNaN(thNum) || thNum <= 0) {
      issues.push({
        field: 'arch_truss_height_m',
        section: 4,
        message_ko: '트러스 유효 높이 (arch_truss_height_m) OVERRIDE 값은 0보다 커야 합니다.',
        message_en: 'Truss Effective Depth (arch_truss_height_m) override must be greater than 0.',
        severity: 'logic',
      });
    }
  }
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
  checkRequired('glass_base_tau', 6, '유리 단품 광투과율', 'Glass Base Transmittance');
  checkRequired('ref_tau_glass', 6, '피복재(유리) 투과율', 'Glass Transmittance');
  checkRequired('ref_f_heat', 6, '일사 열획득 전환 계수', 'Solar Heat Gain Factor');
  checkRequired('q_cond_sensible_wm2', 6, '외피 전도 현열 부하', 'Conduction Sensible Load');
  checkRequired('ref_crop_transp_wm2', 6, '작물 증산 잠열 부하', 'Crop Transpiration Latent Load');
  checkRequired('ref_vent_area_ratio', 6, '천창 환기창 개구 면적비', 'Vent Opening Area Ratio');
  checkRequired('ref_vent_max_angle', 6, '천창 최대 개방 각도', 'Max Vent Opening Angle');

  // Optional screen configuration (report_cover_meta.screens) range sanity checks (0~100%)
  if (data.screens) {
    const layerNamesKo: Record<ScreenLayerKey, string> = {
      gable: '측벽 스크린(gable)',
      deckUpper: '상부 스크린(deckUpper)',
      deckMiddle: '중부 스크린(deckMiddle)',
      deckLower: '하부 스크린(deckLower)',
    };
    const layerNamesEn: Record<ScreenLayerKey, string> = {
      gable: 'Gable Screen',
      deckUpper: 'Upper Deck Screen',
      deckMiddle: 'Middle Deck Screen',
      deckLower: 'Lower Deck Screen',
    };
    SCREEN_LAYER_KEYS.forEach((layerKey) => {
      const layer = data.screens[layerKey];
      if (!layer) return;
      if (layer.shadePct.trim() !== '') {
        const n = Number(layer.shadePct.trim());
        if (!Number.isFinite(n) || n < 0 || n > 100) {
          issues.push({
            field: `screens.${layerKey}.shadePct`,
            section: 6,
            message_ko: `${layerNamesKo[layerKey]} 차광률(%)은 0~100 사이여야 합니다.`,
            message_en: `${layerNamesEn[layerKey]} shade (%) must be between 0 and 100.`,
            severity: 'logic',
          });
        }
      }
      if (layer.energySavingPct.trim() !== '') {
        const n = Number(layer.energySavingPct.trim());
        if (!Number.isFinite(n) || n < 0 || n > 100) {
          issues.push({
            field: `screens.${layerKey}.energySavingPct`,
            section: 6,
            message_ko: `${layerNamesKo[layerKey]} 에너지 절감(%)은 0~100 사이여야 합니다.`,
            message_en: `${layerNamesEn[layerKey]} energy saving (%) must be between 0 and 100.`,
            severity: 'logic',
          });
        }
      }
    });
  }

  // 07 (arch_env_area_m2 & ref_t_target_heat_c are optional auto)
  checkRequired('ref_u_value_wm2k', 7, '외피 평균 열관류율', 'Envelope U-Value');
  checkRequired('ref_infiltration_ach', 7, '틈새 환기 횟수', 'Infiltration ACH');
  checkRequired('ref_heat_safety_factor', 7, '보일러 용량 안전율', 'Heating Safety Factor');
  checkRequired('ref_buffer_tank_hr', 7, '온수 축열조 저장 시간', 'Buffer Tank Hours');
  checkRequired('ref_buffer_dt_c', 7, '축열조 설계 온도차', 'Buffer Tank Delta-T');
  checkRequired('ref_emer_load_kw', 7, '비상 필수 부하', 'Emergency Essential Load');
  checkRequired('ref_emer_hours', 7, '비상 운전 지속 시간', 'Emergency Runtime Hours');
  checkRequired('ref_gen_load_factor', 7, '비상발전기 부하율', 'Generator Load Factor');
  checkRequired('ref_fuel_spec_l_kwh', 7, '발전기 비연료 소비율', 'Specific Fuel Consumption');

  // 08. Module 5 basic sanity checks
  const hpShare = parseFloat(data.hp_heat_share_ratio);
  if (
    data.heat_source_mode !== 'boiler_only' &&
    data.hp_heat_share_ratio.trim() !== '' &&
    (Number.isNaN(hpShare) || hpShare < 0 || hpShare > 1)
  ) {
    issues.push({
      field: 'hp_heat_share_ratio',
      section: 8,
      message_ko: 'HP 난방 분담률 (hp_heat_share_ratio)은 0~1 사이여야 합니다.',
      message_en: 'HP heating share ratio (hp_heat_share_ratio) must be between 0 and 1.',
      severity: 'logic',
    });
  }

  // 09. Module 6 duct ID/OD sanity check
  if (data.semi_closed_enabled) {
    const od = parseFloat(data.sc_duct_od_mm);
    const id = parseFloat(data.sc_duct_id_mm);
    if (!Number.isNaN(od) && !Number.isNaN(id) && id >= od) {
      issues.push({
        field: 'sc_duct_id_mm',
        section: 9,
        message_ko: '덕트 유효 내경(sc_duct_id_mm)은 외경(sc_duct_od_mm)보다 작아야 합니다.',
        message_en: 'Duct inner diameter (sc_duct_id_mm) must be smaller than outer diameter (sc_duct_od_mm).',
        severity: 'logic',
      });
    }
  }

  // 10. Module 7 ratio sanity check
  if (data.wb_ro_enabled) {
    const roRec = parseFloat(data.wb_ro_recovery_ratio);
    if (data.wb_ro_recovery_ratio.trim() !== '' && (Number.isNaN(roRec) || roRec <= 0 || roRec > 1)) {
      issues.push({
        field: 'wb_ro_recovery_ratio',
        section: 10,
        message_ko: 'RO 회수율 (wb_ro_recovery_ratio)은 0 초과 1 이하이어야 합니다.',
        message_en: 'RO recovery ratio (wb_ro_recovery_ratio) must be between 0 (excl.) and 1.',
        severity: 'logic',
      });
    }
  }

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
      const gutter = parseFloat(row.gutter_per_span);
      const predawnEnabled = row.target_env?.winter_predawn_enabled !== false;
      const rawLeadMin = String(row.target_env?.winter_predawn_lead_min ?? '').trim();
      const leadMinNum = rawLeadMin !== '' ? parseFloat(rawLeadMin) : null;
      const hasInvalidLeadMin =
        predawnEnabled && leadMinNum !== null && (Number.isNaN(leadMinNum) || leadMinNum < 0);
      const hasInvalidTargetEnv =
        hasInvalidLeadMin ||
        TARGET_ENV_SLOTS.some((slot) => {
          if (slot === 'winter_predawn' && !predawnEnabled) return false;
          const pt = row.target_env?.[slot];
          if (!pt) return true;
          const temp = parseFloat(pt.temp_c);
          const rh = parseFloat(pt.rh_pct);
          return (
            !pt.temp_c.trim() ||
            Number.isNaN(temp) ||
            !pt.rh_pct.trim() ||
            Number.isNaN(rh) ||
            rh < 0 ||
            rh > 100
          );
        });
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
        hasInvalidTargetEnv ||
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
        message_ko:
          'crop_mix 행의 작물명·재배면적·재식밀도·기준 관수량(L/㎡·일)·계절별 주야간 목표 온·습도(여름/겨울 × 주/야간)·Span당 거터 수를 모두 올바르게 입력해 주세요.',
        message_en:
          'Complete crop name, area (m²), density, water (L/plant·day & L/m²·day), seasonal day/night target temp & RH (Summer/Winter × Day/Night), and gutters per span for all crop_mix rows.',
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

export function calcRecommendedTrussHeightM(spanM: number): number {
  if (!Number.isFinite(spanM) || spanM <= 8.0) return 0.5;
  if (spanM >= 12.8) return 0.75;
  if (Math.abs(spanM - 9.6) < 1e-9) return 0.6;
  if (spanM < 9.6) {
    const ratio = (spanM - 8.0) / (9.6 - 8.0);
    return Math.round((0.5 + ratio * (0.6 - 0.5)) * 100) / 100;
  }
  const ratio = (spanM - 9.6) / (12.8 - 9.6);
  return Math.round((0.6 + ratio * (0.75 - 0.6)) * 100) / 100;
}

export function resolveEffectiveTrussHeightM(
  spanRaw: string | number | null | undefined,
  trussOverrideRaw: string | number | null | undefined
): number {
  const ov =
    typeof trussOverrideRaw === 'number'
      ? trussOverrideRaw
      : parseFloat(String(trussOverrideRaw ?? ''));
  if (Number.isFinite(ov) && ov > 0) {
    return Math.round(ov * 100) / 100;
  }
  const span =
    typeof spanRaw === 'number' ? spanRaw : parseFloat(String(spanRaw ?? ''));
  return calcRecommendedTrussHeightM(Number.isFinite(span) && span > 0 ? span : 8.0);
}

export const MOD1_EXTRA_KEYS = [
  'arch_truss_height_m',
  'arch_col_spec',
  'arch_truss_spec',
  'arch_truss_web_spec',
  'ref_q_env_kpa',
  'ref_fa_col_mpa',
  'ref_fa_truss_mpa',
] as const;

export interface ImportMigrationMeta {
  isLegacy: boolean;
  detectedVersion: string | null;
  missingGroups: string[];
  semiClosedDefaultedFalse: boolean;
}

function isNullishToken(val: unknown): boolean {
  if (val === null || val === undefined) return true;
  if (typeof val === 'number') return !Number.isFinite(val);
  if (typeof val === 'string') {
    const t = val.trim().toLowerCase();
    return (
      t === '' ||
      t === 'null' ||
      t === 'undefined' ||
      t === 'nan' ||
      t === 'infinity' ||
      t === '-infinity'
    );
  }
  return false;
}

function toNumOrNull(val: string): number | null {
  if (isNullishToken(val)) return null;
  const n = Number(String(val).trim());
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

export function buildExportScreens(screens: ScreenConfigMap | undefined): ExportedScreens | undefined {
  if (!screens) return undefined;
  const result: ExportedScreens = {};
  SCREEN_LAYER_KEYS.forEach((key) => {
    const layer = screens[key];
    if (!layer) return;
    const entry: ExportedScreenLayer = {};
    const model = layer.model.trim();
    const control = layer.control.trim();
    const shadePct = toNumOrNull(layer.shadePct);
    const energySavingPct = toNumOrNull(layer.energySavingPct);
    if (model !== '') entry.model = model;
    if (control !== '') entry.control = control;
    if (shadePct !== null) entry.shadePct = shadePct;
    if (energySavingPct !== null) entry.energySavingPct = energySavingPct;
    if (Object.keys(entry).length > 0) {
      result[key] = entry;
    }
  });
  return Object.keys(result).length > 0 ? result : undefined;
}

export function buildExportPayload(data: SiteFormData) {
  const hvacExport = resolveHvacExportValues(data);
  const exportedScreens = buildExportScreens(data.screens);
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

  const eaveH = toNumOrNull(data.eave_height_m);
  const roofH = toNumOrNull(data.roof_height_m);
  const archRoofH =
    eaveH !== null && roofH !== null && roofH > eaveH
      ? Math.round((roofH - eaveH) * 100) / 100
      : null;

  return {
    schema_version: '1.0',
    source_stage: 'Pre-FEED',
    form_type: 'greenhouse_pre_feed_site_input',
    exported_at: new Date().toISOString(),
    // 01
    geo_site_name: data.geo_site_name.trim(),
    ref_design_code: resolvedStructCode || data.ref_design_code,
    struct_design_code: resolvedStructCode,
    region_preset: data.region_preset,
    site_width_m: toNumOrNull(data.W_site),
    site_length_m: toNumOrNull(data.L_site),
    arch_area_total_m2: toNumOrNull(data.gh_area_m2),
    crop_area_m2: Math.round(cropAreaM2 * 100) / 100,
    geo_alt_m: toNumOrNull(data.elevation_m),
    geo_gcd_regulated: Boolean(data.water_reg_flag),
    // 02
    geo_wind_speed_ms: toNumOrNull(data.geo_wind_ms),
    geo_snow_load_kpa: toNumOrNull(data.geo_snow_kpa),
    wind_snow_code_source: data.wind_snow_code_source.trim(),
    geo_rain_2yr_24h_mm: toNumOrNull(data.geo_rain_2yr_mm),
    geo_rain_10yr_24h_mm: toNumOrNull(data.geo_rain_10yr_mm),
    rain_source: data.rain_source,
    rain_is_official: Boolean(data.rain_is_official),
    proxy_station_id:
      data.proxy_station_id && data.proxy_station_id.trim() !== ''
        ? data.proxy_station_id.trim()
        : null,
    ...(data.rain_source_ref.trim() ? { rain_source_ref: data.rain_source_ref.trim() } : {}),
    geo_temp_min_c: toNumOrNull(data.geo_temp_min_c),
    geo_temp_max_c: toNumOrNull(data.geo_temp_max_c),
    geo_soil_type: data.geo_soil_type,
    geo_hail_tornado_risk: Boolean(data.geo_hail_tornado_risk),
    geo_t_summer_peak_c: toNumOrNull(data.design_summer_temp_c),
    geo_rh_summer_peak_pct: toNumOrNull(data.design_summer_rh_pct),
    geo_solar_peak_wm2: toNumOrNull(data.max_solar_wm2),
    geo_t_winter_min_c: toNumOrNull(data.design_winter_min_temp_c),
    // 03
    target_env: computeAggregateTargetEnv(
      activeCrops.length > 0
        ? activeCrops
        : data.crop_mix.length > 0
          ? data.crop_mix
          : createDefaultCrops()
    ),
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
      const exportedTargetEnv = buildCropTargetEnvExport(c.target_env, c.preset_key);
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
        target_env: exportedTargetEnv,
        target_temp_heat_c:
          exportedTargetEnv.winter_night_min.temp_c ?? toNumOrNull(c.target_night_temp_c),
        target_night_temp_c:
          exportedTargetEnv.winter_night_min.temp_c ?? toNumOrNull(c.target_night_temp_c),
        target_day_temp_c: exportedTargetEnv.summer_day.temp_c ?? toNumOrNull(c.target_day_temp_c),
        target_rh_pct: exportedTargetEnv.summer_day.rh_pct ?? toNumOrNull(c.target_rh_pct),
        gutter_per_span: toNumOrNull(c.gutter_per_span),
        load_kpa_per_gutter: toNumOrNull(c.load_kpa_per_gutter),
        is_default_preset: isCropPresetDefault(c),
      };
    }),
    // 04
    arch_span_m: toNumOrNull(data.arch_span_m),
    arch_section_m: toNumOrNull(data.arch_section_m),
    arch_eave_h_m: eaveH,
    roof_height_m: roofH,
    arch_roof_h_m: archRoofH,
    arch_truss_height_m: resolveEffectiveTrussHeightM(data.arch_span_m, data.arch_truss_height_m),
    arch_col_spec: data.arch_col_spec.trim() || null,
    arch_truss_spec: data.arch_truss_spec.trim() || null,
    arch_truss_web_spec: data.arch_truss_web_spec.trim() || null,
    arch_tie_beam_spec: data.arch_tie_beam_spec.trim() || null,
    arch_purlin_spec: data.arch_purlin_spec.trim() || null,
    arch_side_girt_spec: data.arch_side_girt_spec.trim() || null,
    arch_gutter_hanging: Boolean(data.arch_gutter_hanging),
    arch_gutter_per_span: toNumOrNull(data.arch_gutter_per_span),
    arch_gutter_orthogonal: toNumOrNull(data.arch_gutter_orthogonal),
    ref_dl_struct_kpa: toNumOrNull(data.load_dead_kpa),
    ref_ll_crop_kpa: toNumOrNull(data.ref_ll_crop_kpa),
    load_crop_kpa: toNumOrNull(data.ref_ll_crop_kpa),
    ref_ll_maint_kpa: toNumOrNull(data.load_maint_kpa),
    ref_gust_factor: toNumOrNull(data.gust_factor),
    ref_q_env_kpa: toNumOrNull(data.ref_q_env_kpa),
    ref_fa_col_mpa: toNumOrNull(data.ref_fa_col_mpa),
    ref_fa_truss_mpa: toNumOrNull(data.ref_fa_truss_mpa),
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
    glass_type: data.glass_type,
    glass_ar_coating: data.glass_ar_coating,
    glass_base_tau: toNumOrNull(data.glass_base_tau),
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
    // 08 (MOD5_KEYS: 31 keys)
    heat_source_mode: data.heat_source_mode,
    heat_buffer_mode: data.heat_buffer_mode,
    hp_heat_cap_kw: data.heat_source_mode === 'boiler_only' ? 0 : toNumOrNull(data.hp_heat_cap_kw),
    boiler_heat_cap_kw: toNumOrNull(data.boiler_heat_cap_kw),
    hp_cool_cap_kw: toNumOrNull(data.hp_cool_cap_kw),
    buffer_shift_heat_h: toNumOrNull(data.buffer_shift_heat_h),
    buffer_dt_heat_k: toNumOrNull(data.buffer_dt_heat_k),
    buffer_shift_cold_h: toNumOrNull(data.buffer_shift_cold_h),
    buffer_dt_cold_k: toNumOrNull(data.buffer_dt_cold_k),
    buffer_tank_height_m: toNumOrNull(data.buffer_tank_height_m),
    heat_buffer_vol_m3_override: toNumOrNull(data.heat_buffer_vol_m3_override),
    cold_buffer_vol_m3_override: toNumOrNull(data.cold_buffer_vol_m3_override),
    annual_heat_demand_kwh_m2: toNumOrNull(data.annual_heat_demand_kwh_m2),
    annual_cool_demand_kwh_m2: toNumOrNull(data.annual_cool_demand_kwh_m2),
    hp_heat_share_ratio: data.heat_source_mode === 'boiler_only' ? 0 : toNumOrNull(data.hp_heat_share_ratio),
    hp_cop_heating: toNumOrNull(data.hp_cop_heating),
    hp_cop_cooling: toNumOrNull(data.hp_cop_cooling),
    boiler_thermal_eff: toNumOrNull(data.boiler_thermal_eff),
    lng_lhv_mj_kg: toNumOrNull(data.lng_lhv_mj_kg),
    elec_base_kwh_m2: toNumOrNull(data.elec_base_kwh_m2),
    elec_fans_kwh_m2: toNumOrNull(data.elec_fans_kwh_m2),
    elec_lights_kwh_m2: toNumOrNull(data.elec_lights_kwh_m2),
    liquid_co2_cap_kg_h_ha: toNumOrNull(data.liquid_co2_cap_kg_h_ha),
    boiler_co2_factor_kg_kwh: toNumOrNull(data.boiler_co2_factor_kg_kwh),
    boiler_co2_util_ratio: toNumOrNull(data.boiler_co2_util_ratio),
    annual_co2_gross_kg_m2: toNumOrNull(data.annual_co2_gross_kg_m2),
    liquid_co2_import_kg_m2_override: toNumOrNull(data.liquid_co2_import_kg_m2_override),
    tariff_currency: data.tariff_currency,
    tariff_elec_per_kwh: toNumOrNull(data.tariff_elec_per_kwh),
    tariff_lng_per_kg: toNumOrNull(data.tariff_lng_per_kg),
    tariff_co2_per_kg: toNumOrNull(data.tariff_co2_per_kg),
    // 09 (MOD6_KEYS: 30 keys)
    semi_closed_enabled: Boolean(data.semi_closed_enabled),
    sc_duct_pitch_m: toNumOrNull(data.sc_duct_pitch_m),
    sc_duct_run_sides: toNumOrNull(data.sc_duct_run_sides) !== null ? Math.round(toNumOrNull(data.sc_duct_run_sides)!) : 2,
    sc_central_corridor_w_m: toNumOrNull(data.sc_central_corridor_w_m),
    sc_duct_count_override: toNumOrNull(data.sc_duct_count_override),
    sc_duct_od_mm: toNumOrNull(data.sc_duct_od_mm),
    sc_duct_id_mm: toNumOrNull(data.sc_duct_id_mm),
    sc_duct_friction_f: toNumOrNull(data.sc_duct_friction_f),
    sc_design_vent_rate_m3_m2h: toNumOrNull(data.sc_design_vent_rate_m3_m2h),
    sc_fan_total_eff: toNumOrNull(data.sc_fan_total_eff),
    sc_dp_coil_pa: toNumOrNull(data.sc_dp_coil_pa),
    sc_dp_nozzle_pa: toNumOrNull(data.sc_dp_nozzle_pa),
    sc_dp_pad_pa_override: toNumOrNull(data.sc_dp_pad_pa_override),
    sc_fan_motor_margin: toNumOrNull(data.sc_fan_motor_margin),
    sc_fan_rated_kw_override: toNumOrNull(data.sc_fan_rated_kw_override),
    sc_fan_eflh_yr: toNumOrNull(data.sc_fan_eflh_yr),
    sc_pad_thickness_mm: toNumOrNull(data.sc_pad_thickness_mm) !== null ? Math.round(toNumOrNull(data.sc_pad_thickness_mm)!) : 300,
    sc_pad_eff_override: toNumOrNull(data.sc_pad_eff_override),
    sc_pad_face_vel_target_ms: toNumOrNull(data.sc_pad_face_vel_target_ms),
    sc_pad_wall_count: toNumOrNull(data.sc_pad_wall_count),
    sc_pad_h_m_override: toNumOrNull(data.sc_pad_h_m_override),
    sc_pad_flush_ratio: toNumOrNull(data.sc_pad_flush_ratio),
    sc_cool_shr: toNumOrNull(data.sc_cool_shr),
    sc_winter_flow_ratio: toNumOrNull(data.sc_winter_flow_ratio),
    sc_night_cool_flow_ratio: toNumOrNull(data.sc_night_cool_flow_ratio),
    sc_chamber_count: toNumOrNull(data.sc_chamber_count) !== null ? Math.round(toNumOrNull(data.sc_chamber_count)!) : 2,
    sc_chamber_depth_m: toNumOrNull(data.sc_chamber_depth_m),
    sc_chamber_footprint_mode: data.sc_chamber_footprint_mode,
    sc_chamber_diffused_glass: Boolean(data.sc_chamber_diffused_glass),
    sc_louver_vel_target_ms: toNumOrNull(data.sc_louver_vel_target_ms),
    // 10 (MOD7_KEYS: 20 keys)
    wb_general_m3_m2_yr: toNumOrNull(data.wb_general_m3_m2_yr),
    wb_irrig_annual_factor: toNumOrNull(data.wb_irrig_annual_factor),
    wb_irrig_gross_m3_m2_override: toNumOrNull(data.wb_irrig_gross_m3_m2_override),
    wb_drain_ratio: toNumOrNull(data.wb_drain_ratio),
    wb_drain_recirc_eff: toNumOrNull(data.wb_drain_recirc_eff),
    wb_pad_equiv_h_yr: toNumOrNull(data.wb_pad_equiv_h_yr),
    wb_pad_peak_hours_day: toNumOrNull(data.wb_pad_peak_hours_day),
    wb_pad_flush_ratio_override: toNumOrNull(data.wb_pad_flush_ratio_override),
    wb_pad_annual_m3_m2_override: toNumOrNull(data.wb_pad_annual_m3_m2_override),
    wb_cond_recovery_eff: toNumOrNull(data.wb_cond_recovery_eff),
    wb_cond_shr_annual: toNumOrNull(data.wb_cond_shr_annual),
    wb_cond_annual_m3_m2_override: toNumOrNull(data.wb_cond_annual_m3_m2_override),
    wb_annual_rain_mm: toNumOrNull(data.wb_annual_rain_mm),
    wb_rain_days_yr: toNumOrNull(data.wb_rain_days_yr),
    wb_rain_util_eff: toNumOrNull(data.wb_rain_util_eff),
    wb_ro_enabled: Boolean(data.wb_ro_enabled),
    wb_ro_recovery_ratio: toNumOrNull(data.wb_ro_recovery_ratio),
    wb_raw_tank_actual_days_target: toNumOrNull(data.wb_raw_tank_actual_days_target),
    wb_tariff_external_per_m3: toNumOrNull(data.wb_tariff_external_per_m3),
    wb_tariff_wastewater_per_m3: toNumOrNull(data.wb_tariff_wastewater_per_m3),
    // 11
    respondent: {
      name: data.respondent_name.trim(),
      organization: data.respondent_org.trim(),
      contact: data.respondent_contact.trim(),
      date: data.respondent_date.trim(),
    },
    ...(exportedScreens
      ? {
          report_cover_meta: {
            screens: exportedScreens,
          },
        }
      : {}),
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
    ['02. Weather & Soil', 'rain_source', lang === 'ko' ? '확률강우량 출처 구분' : 'Rainfall Source Type', data.rain_source, 'CODE'],
    ['02. Weather & Soil', 'rain_is_official', lang === 'ko' ? '확률강우량 공식 확정 여부' : 'Rainfall Official Flag', data.rain_is_official ? 'TRUE' : 'FALSE', 'BOOL'],
    ['02. Weather & Soil', 'proxy_station_id', lang === 'ko' ? '기상 관측소/프록시 ID' : 'Weather Proxy Station ID', data.proxy_station_id ?? '', 'ID'],
    ['02. Weather & Soil', 'rain_source_ref', lang === 'ko' ? '확률강우량 근거 메모' : 'Rainfall Source Reference', data.rain_source_ref, 'TEXT'],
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
      const cEnv = buildCropTargetEnvExport(c.target_env, c.preset_key);
      const numStr = (n: number | null) => (n === null ? '' : String(n));
      rows.push(['03. Crop Mix', `crop_mix[${idx}].target_env.summer_day.temp_c`, `Crop ${idx + 1} Summer Day Target Temp`, numStr(cEnv.summer_day.temp_c), 'degC']);
      rows.push(['03. Crop Mix', `crop_mix[${idx}].target_env.summer_day.rh_pct`, `Crop ${idx + 1} Summer Day Target RH`, numStr(cEnv.summer_day.rh_pct), '%']);
      rows.push(['03. Crop Mix', `crop_mix[${idx}].target_env.summer_night.temp_c`, `Crop ${idx + 1} Summer Night Target Temp`, numStr(cEnv.summer_night.temp_c), 'degC']);
      rows.push(['03. Crop Mix', `crop_mix[${idx}].target_env.summer_night.rh_pct`, `Crop ${idx + 1} Summer Night Target RH`, numStr(cEnv.summer_night.rh_pct), '%']);
      rows.push(['03. Crop Mix', `crop_mix[${idx}].target_env.winter_day.temp_c`, `Crop ${idx + 1} Winter Day Target Temp`, numStr(cEnv.winter_day.temp_c), 'degC']);
      rows.push(['03. Crop Mix', `crop_mix[${idx}].target_env.winter_day.rh_pct`, `Crop ${idx + 1} Winter Day Target RH`, numStr(cEnv.winter_day.rh_pct), '%']);
      rows.push(['03. Crop Mix', `crop_mix[${idx}].target_env.winter_night.temp_c`, `Crop ${idx + 1} Winter Night (Std) Target Temp`, numStr(cEnv.winter_night.temp_c), 'degC']);
      rows.push(['03. Crop Mix', `crop_mix[${idx}].target_env.winter_night.rh_pct`, `Crop ${idx + 1} Winter Night (Std) Target RH`, numStr(cEnv.winter_night.rh_pct), '%']);
      rows.push(['03. Crop Mix', `crop_mix[${idx}].target_env.winter_night_min.temp_c`, `Crop ${idx + 1} Winter Night Min Target Temp`, numStr(cEnv.winter_night_min.temp_c), 'degC']);
      rows.push(['03. Crop Mix', `crop_mix[${idx}].target_env.winter_night_min.rh_pct`, `Crop ${idx + 1} Winter Night Min Target RH`, numStr(cEnv.winter_night_min.rh_pct), '%']);
      rows.push(['03. Crop Mix', `crop_mix[${idx}].target_env.winter_predawn.temp_c`, `Crop ${idx + 1} Winter Pre-Dawn Target Temp`, numStr(cEnv.winter_predawn.temp_c), 'degC']);
      rows.push(['03. Crop Mix', `crop_mix[${idx}].target_env.winter_predawn.rh_pct`, `Crop ${idx + 1} Winter Pre-Dawn Target RH`, numStr(cEnv.winter_predawn.rh_pct), '%']);
      rows.push(['03. Crop Mix', `crop_mix[${idx}].target_env.winter_predawn_enabled`, `Crop ${idx + 1} Winter Pre-Dawn Enabled`, cEnv.winter_predawn_enabled ? 'TRUE' : 'FALSE', 'BOOL']);
      rows.push(['03. Crop Mix', `crop_mix[${idx}].target_env.winter_predawn_lead_min`, `Crop ${idx + 1} Winter Pre-Dawn Lead Time`, numStr(cEnv.winter_predawn_lead_min), 'min']);
      rows.push(['03. Crop Mix', `crop_mix[${idx}].target_night_temp_c`, `Crop ${idx + 1} Target Night Temp (Legacy)`, numStr(cEnv.winter_night_min.temp_c), 'degC']);
      rows.push(['03. Crop Mix', `crop_mix[${idx}].target_day_temp_c`, `Crop ${idx + 1} Target Day Temp (Legacy)`, numStr(cEnv.summer_day.temp_c), 'degC']);
      rows.push(['03. Crop Mix', `crop_mix[${idx}].target_rh_pct`, `Crop ${idx + 1} Target RH (Legacy)`, numStr(cEnv.summer_day.rh_pct), '%']);
      rows.push(['03. Crop Mix', `crop_mix[${idx}].gutter_per_span`, `Crop ${idx + 1} Gutters per Span`, c.gutter_per_span.trim(), 'rows/span']);
      rows.push(['03. Crop Mix', `crop_mix[${idx}].load_kpa_per_gutter`, `Crop ${idx + 1} Load per Gutter`, c.load_kpa_per_gutter.trim(), 'kN/m2*row']);
    }
  });
  const aggEnv = computeAggregateTargetEnv(data.crop_mix);
  rows.push(
    ['03. Crop Mix', 'target_env.summer_day.temp_c', lang === 'ko' ? '여름철 주간 목표온도 (통합)' : 'Summer Day Target Temp (Summary)', aggEnv.summer_day.temp_c === null ? '' : String(aggEnv.summer_day.temp_c), 'degC'],
    ['03. Crop Mix', 'target_env.summer_day.rh_pct', lang === 'ko' ? '여름철 주간 목표습도 (통합)' : 'Summer Day Target RH (Summary)', aggEnv.summer_day.rh_pct === null ? '' : String(aggEnv.summer_day.rh_pct), '%'],
    ['03. Crop Mix', 'target_env.summer_night.temp_c', lang === 'ko' ? '여름철 야간 목표온도 (통합)' : 'Summer Night Target Temp (Summary)', aggEnv.summer_night.temp_c === null ? '' : String(aggEnv.summer_night.temp_c), 'degC'],
    ['03. Crop Mix', 'target_env.summer_night.rh_pct', lang === 'ko' ? '여름철 야간 목표습도 (통합)' : 'Summer Night Target RH (Summary)', aggEnv.summer_night.rh_pct === null ? '' : String(aggEnv.summer_night.rh_pct), '%'],
    ['03. Crop Mix', 'target_env.winter_day.temp_c', lang === 'ko' ? '겨울철 주간 목표온도 (통합)' : 'Winter Day Target Temp (Summary)', aggEnv.winter_day.temp_c === null ? '' : String(aggEnv.winter_day.temp_c), 'degC'],
    ['03. Crop Mix', 'target_env.winter_day.rh_pct', lang === 'ko' ? '겨울철 주간 목표습도 (통합)' : 'Winter Day Target RH (Summary)', aggEnv.winter_day.rh_pct === null ? '' : String(aggEnv.winter_day.rh_pct), '%'],
    ['03. Crop Mix', 'target_env.winter_night.temp_c', lang === 'ko' ? '겨울철 야간(표준) 목표온도 (통합)' : 'Winter Night (Std) Target Temp (Summary)', aggEnv.winter_night.temp_c === null ? '' : String(aggEnv.winter_night.temp_c), 'degC'],
    ['03. Crop Mix', 'target_env.winter_night.rh_pct', lang === 'ko' ? '겨울철 야간(표준) 목표습도 (통합)' : 'Winter Night (Std) Target RH (Summary)', aggEnv.winter_night.rh_pct === null ? '' : String(aggEnv.winter_night.rh_pct), '%'],
    ['03. Crop Mix', 'target_env.winter_night_min.temp_c', lang === 'ko' ? '겨울철 야간(최저/심야) 목표온도 (통합)' : 'Winter Night Min Target Temp (Summary)', aggEnv.winter_night_min.temp_c === null ? '' : String(aggEnv.winter_night_min.temp_c), 'degC'],
    ['03. Crop Mix', 'target_env.winter_night_min.rh_pct', lang === 'ko' ? '겨울철 야간(최저/심야) 목표습도 (통합)' : 'Winter Night Min Target RH (Summary)', aggEnv.winter_night_min.rh_pct === null ? '' : String(aggEnv.winter_night_min.rh_pct), '%'],
    ['03. Crop Mix', 'target_env.winter_predawn.temp_c', lang === 'ko' ? '겨울철 야간(일출 전·조조가온) 목표온도 (통합)' : 'Winter Pre-Dawn Target Temp (Summary)', aggEnv.winter_predawn.temp_c === null ? '' : String(aggEnv.winter_predawn.temp_c), 'degC'],
    ['03. Crop Mix', 'target_env.winter_predawn.rh_pct', lang === 'ko' ? '겨울철 야간(일출 전·조조가온) 목표습도 (통합)' : 'Winter Pre-Dawn Target RH (Summary)', aggEnv.winter_predawn.rh_pct === null ? '' : String(aggEnv.winter_predawn.rh_pct), '%'],
    ['03. Crop Mix', 'target_env.winter_predawn_enabled', lang === 'ko' ? '조조가온 적용 여부 (통합)' : 'Winter Pre-Dawn Enabled (Summary)', aggEnv.winter_predawn_enabled ? 'TRUE' : 'FALSE', 'BOOL'],
    ['03. Crop Mix', 'target_env.winter_predawn_lead_min', lang === 'ko' ? '조조가온 예열 시작 시점 (통합)' : 'Winter Pre-Dawn Lead Time (Summary)', aggEnv.winter_predawn_lead_min === null ? '' : String(aggEnv.winter_predawn_lead_min), 'min']
  );

  // 04 ~ 07
  rows.push(
    ['04. Structure & Loads', 'arch_span_m', lang === 'ko' ? '스팬 폭' : 'Arch Span Width', data.arch_span_m, 'm'],
    ['04. Structure & Loads', 'arch_section_m', lang === 'ko' ? '섹션 간격' : 'Bay / Section Spacing', data.arch_section_m, 'm'],
    ['04. Structure & Loads', 'eave_height_m', lang === 'ko' ? '측고' : 'Eave Height', data.eave_height_m, 'm'],
    ['04. Structure & Loads', 'roof_height_m', lang === 'ko' ? '지붕고' : 'Roof Ridge Height', data.roof_height_m, 'm'],
    ['04. Structure & Loads', 'arch_truss_height_m', lang === 'ko' ? '트러스 유효 높이' : 'Truss Depth', String(resolveEffectiveTrussHeightM(data.arch_span_m, data.arch_truss_height_m)), 'm'],
    ['04. Structure & Loads', 'arch_col_spec', lang === 'ko' ? '기둥 단면 규격 (공란=AUTO)' : 'Column Section Spec (blank=AUTO)', data.arch_col_spec, 'SPEC'],
    ['04. Structure & Loads', 'arch_truss_spec', lang === 'ko' ? '트러스 상·하현재 규격 (공란=AUTO)' : 'Truss Chord Spec (blank=AUTO)', data.arch_truss_spec, 'SPEC'],
    ['04. Structure & Loads', 'arch_truss_web_spec', lang === 'ko' ? '트러스 래티스 규격 (공란=AUTO)' : 'Truss Web Spec (blank=AUTO)', data.arch_truss_web_spec, 'SPEC'],
    ['04. Structure & Loads', 'arch_tie_beam_spec', lang === 'ko' ? '하현재 연결보 규격 (공란=AUTO)' : 'Tie Beam Spec (blank=AUTO)', data.arch_tie_beam_spec, 'SPEC'],
    ['04. Structure & Loads', 'arch_purlin_spec', lang === 'ko' ? '중도리 규격 (공란=AUTO)' : 'Purlin Spec (blank=AUTO)', data.arch_purlin_spec, 'SPEC'],
    ['04. Structure & Loads', 'arch_side_girt_spec', lang === 'ko' ? '측벽 가로바 규격 (공란=AUTO)' : 'Side Girt Spec (blank=AUTO)', data.arch_side_girt_spec, 'SPEC'],
    ['04. Structure & Loads', 'arch_gutter_hanging', lang === 'ko' ? '행잉 거터 적용 여부 (트러스 현수형)' : 'Hanging Gutter Applied (Truss-Suspended)', data.arch_gutter_hanging ? 'TRUE' : 'FALSE', 'BOOL'],
    ['04. Structure & Loads', 'arch_gutter_per_span', lang === 'ko' ? 'Span당 재배 거터 수 (공란=AUTO)' : 'Gutters per Span (blank=AUTO)', data.arch_gutter_per_span, 'rows/span'],
    ['04. Structure & Loads', 'arch_gutter_orthogonal', lang === 'ko' ? '거터-트러스 직교 여부' : 'Gutter-Truss Orthogonal', data.arch_gutter_orthogonal, '1=Orth/0=Par'],
    ['04. Structure & Loads', 'load_dead_kpa', lang === 'ko' ? '고정하중 기준' : 'Dead Load', data.load_dead_kpa, 'kN/m2'],
    ['04. Structure & Loads', 'ref_ll_crop_kpa', lang === 'ko' ? '작물하중 기준 (공란=AUTO)' : 'Crop Load (blank=AUTO)', data.ref_ll_crop_kpa, 'kN/m2'],
    ['04. Structure & Loads', 'load_maint_kpa', lang === 'ko' ? '유지보수 활하중 기준' : 'Maintenance Live Load', data.load_maint_kpa, 'kN/m2'],
    ['04. Structure & Loads', 'gust_factor', lang === 'ko' ? '돌풍 계수' : 'Gust Factor', data.gust_factor, '-'],
    ['04. Structure & Loads', 'ref_q_env_kpa', lang === 'ko' ? '설계 환경하중 (공란=AUTO)' : 'Design Env Load (blank=AUTO)', data.ref_q_env_kpa, 'kN/m2'],
    ['04. Structure & Loads', 'ref_fa_col_mpa', lang === 'ko' ? '기둥 허용응력' : 'Column Allowable Stress', data.ref_fa_col_mpa, 'MPa'],
    ['04. Structure & Loads', 'ref_fa_truss_mpa', lang === 'ko' ? '트러스 상·하현재 허용응력' : 'Truss Chord Allowable Stress', data.ref_fa_truss_mpa, 'MPa'],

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
    ['06. HVAC & Screen', 'glass_type', lang === 'ko' ? '4mm 유리 종류' : '4mm Glass Type', data.glass_type, '-'],
    ['06. HVAC & Screen', 'glass_ar_coating', lang === 'ko' ? '유리 AR 코팅 (반사방지)' : 'Glass AR Coating', data.glass_ar_coating, '-'],
    ['06. HVAC & Screen', 'glass_base_tau', lang === 'ko' ? '유리 단품 광투과율' : 'Glass Base Transmittance', data.glass_base_tau, '-'],
    ['06. HVAC & Screen', 'ref_tau_glass', lang === 'ko' ? '피복재(유리) 투과율' : 'Glass Transmittance', data.ref_tau_glass, '-'],
    ['06. HVAC & Screen', 'ref_f_heat', lang === 'ko' ? '일사 열획득 전환 계수' : 'Solar Heat Conversion Factor', data.ref_f_heat, '-'],
    ['06. HVAC & Screen', 'q_cond_sensible_wm2', lang === 'ko' ? '외피 전도 현열 부하' : 'Envelope Conduction Sensible Load', data.q_cond_sensible_wm2, 'W/m2'],
    ['06. HVAC & Screen', 'ref_crop_transp_wm2', lang === 'ko' ? '작물 증산 잠열 부하' : 'Crop Transpiration Latent Load', data.ref_crop_transp_wm2, 'W/m2'],
    ['06. HVAC & Screen', 'ref_vent_area_ratio', lang === 'ko' ? '천창 환기창 개구 면적비' : 'Roof Vent Opening Ratio', data.ref_vent_area_ratio, '%'],
    ['06. HVAC & Screen', 'ref_vent_max_angle', lang === 'ko' ? '천창 최대 개방 각도' : 'Roof Vent Max Angle', data.ref_vent_max_angle, 'deg'],
    ...SCREEN_LAYER_KEYS.flatMap((layerKey): Array<[string, string, string, string, string]> => {
      const layer = data.screens?.[layerKey];
      if (!layer) return [];
      const out: Array<[string, string, string, string, string]> = [];
      const labelPrefix =
        layerKey === 'gable'
          ? lang === 'ko'
            ? '스크린(측벽)'
            : 'Screen (Gable)'
          : layerKey === 'deckUpper'
            ? lang === 'ko'
              ? '스크린(상부)'
              : 'Screen (Upper Deck)'
            : layerKey === 'deckMiddle'
              ? lang === 'ko'
                ? '스크린(중부)'
                : 'Screen (Middle Deck)'
              : lang === 'ko'
                ? '스크린(하부)'
                : 'Screen (Lower Deck)';
      if (layer.model.trim()) {
        out.push(['06. HVAC & Screen', `report_cover_meta.screens.${layerKey}.model`, `${labelPrefix} ${lang === 'ko' ? '모델/유형' : 'Model/Type'}`, layer.model.trim(), 'TEXT']);
      }
      if (layer.control.trim()) {
        out.push(['06. HVAC & Screen', `report_cover_meta.screens.${layerKey}.control`, `${labelPrefix} ${lang === 'ko' ? '제어 조건' : 'Control Condition'}`, layer.control.trim(), 'TEXT']);
      }
      if (layer.shadePct.trim()) {
        out.push(['06. HVAC & Screen', `report_cover_meta.screens.${layerKey}.shadePct`, `${labelPrefix} ${lang === 'ko' ? '차광률' : 'Shade Ratio'}`, layer.shadePct.trim(), '%']);
      }
      if (layer.energySavingPct.trim()) {
        out.push(['06. HVAC & Screen', `report_cover_meta.screens.${layerKey}.energySavingPct`, `${labelPrefix} ${lang === 'ko' ? '에너지 절감' : 'Energy Saving'}`, layer.energySavingPct.trim(), '%']);
      }
      return out;
    }),

    ['07. Heating & Power', 'arch_env_area_m2', lang === 'ko' ? '외피 전체 면적' : 'Total Envelope Area', data.arch_env_area_m2, 'm2'],
    ['07. Heating & Power', 'ref_u_value_wm2k', lang === 'ko' ? '외피 평균 열관류율(U-value)' : 'Mean Envelope U-Value', data.ref_u_value_wm2k, 'W/m2*K'],
    ['07. Heating & Power', 'ref_infiltration_ach', lang === 'ko' ? '틈새 환기 횟수 (ACH)' : 'Infiltration Rate (ACH)', data.ref_infiltration_ach, '1/h'],
    ['07. Heating & Power', 'ref_t_target_heat_c', lang === 'ko' ? '난방 목표 온도' : 'Heating Target Temp', data.ref_t_target_heat_c, 'degC'],
    ['07. Heating & Power', 'ref_heat_safety_factor', lang === 'ko' ? '보일러 용량 안전율' : 'Boiler Safety Factor', data.ref_heat_safety_factor, '-'],
    ['07. Heating & Power', 'ref_buffer_tank_hr', lang === 'ko' ? '온수 축열조 저장 시간' : 'Buffer Tank Duration', data.ref_buffer_tank_hr, 'h'],
    ['07. Heating & Power', 'ref_buffer_dt_c', lang === 'ko' ? '축열조 설계 온도차 (dT)' : 'Buffer Tank Delta-T', data.ref_buffer_dt_c, 'degC'],
    ['07. Heating & Power', 'ref_emer_load_kw', lang === 'ko' ? '비상 필수 부하' : 'Emergency Essential Load', data.ref_emer_load_kw, 'kW'],
    ['07. Heating & Power', 'ref_emer_hours', lang === 'ko' ? '비상 운전 지속 시간' : 'Emergency Runtime Hours', data.ref_emer_hours, 'h'],
    ['07. Heating & Power', 'ref_gen_load_factor', lang === 'ko' ? '비상발전기 부하율' : 'Generator Load Factor', data.ref_gen_load_factor, '-'],
    ['07. Heating & Power', 'ref_fuel_spec_l_kwh', lang === 'ko' ? '발전기 비연료 소비율' : 'Generator Fuel Consumption', data.ref_fuel_spec_l_kwh, 'L/kWh'],

    // 08. Module 5 (31 keys)
    ['08. Mod5 Energy & CO2', 'heat_source_mode', 'Heat Source Mode', data.heat_source_mode, '-'],
    ['08. Mod5 Energy & CO2', 'heat_buffer_mode', 'Heat Buffer Mode', data.heat_buffer_mode, '-'],
    ['08. Mod5 Energy & CO2', 'hp_heat_cap_kw', 'HP Heating Capacity (blank=AUTO)', data.hp_heat_cap_kw, 'kW'],
    ['08. Mod5 Energy & CO2', 'boiler_heat_cap_kw', 'Boiler Heating Capacity (blank=AUTO)', data.boiler_heat_cap_kw, 'kW'],
    ['08. Mod5 Energy & CO2', 'hp_cool_cap_kw', 'HP Cooling Capacity (blank=AUTO)', data.hp_cool_cap_kw, 'kW'],
    ['08. Mod5 Energy & CO2', 'buffer_shift_heat_h', 'Heat Buffer Shift Hours', data.buffer_shift_heat_h, 'h'],
    ['08. Mod5 Energy & CO2', 'buffer_dt_heat_k', 'Heat Buffer Delta-T', data.buffer_dt_heat_k, 'K'],
    ['08. Mod5 Energy & CO2', 'buffer_shift_cold_h', 'Cold Buffer Shift Hours', data.buffer_shift_cold_h, 'h'],
    ['08. Mod5 Energy & CO2', 'buffer_dt_cold_k', 'Cold Buffer Delta-T', data.buffer_dt_cold_k, 'K'],
    ['08. Mod5 Energy & CO2', 'buffer_tank_height_m', 'Buffer Tank Height', data.buffer_tank_height_m, 'm'],
    ['08. Mod5 Energy & CO2', 'heat_buffer_vol_m3_override', 'Heat Buffer Vol Override (blank=AUTO)', data.heat_buffer_vol_m3_override, 'm3'],
    ['08. Mod5 Energy & CO2', 'cold_buffer_vol_m3_override', 'Cold Buffer Vol Override (blank=AUTO)', data.cold_buffer_vol_m3_override, 'm3'],
    ['08. Mod5 Energy & CO2', 'annual_heat_demand_kwh_m2', 'Annual Heating Demand', data.annual_heat_demand_kwh_m2, 'kWh/m2*yr'],
    ['08. Mod5 Energy & CO2', 'annual_cool_demand_kwh_m2', 'Annual Cooling Demand', data.annual_cool_demand_kwh_m2, 'kWh/m2*yr'],
    ['08. Mod5 Energy & CO2', 'hp_heat_share_ratio', 'HP Heating Share Ratio', data.hp_heat_share_ratio, '-'],
    ['08. Mod5 Energy & CO2', 'hp_cop_heating', 'HP Heating COP', data.hp_cop_heating, '-'],
    ['08. Mod5 Energy & CO2', 'hp_cop_cooling', 'HP Cooling COP', data.hp_cop_cooling, '-'],
    ['08. Mod5 Energy & CO2', 'boiler_thermal_eff', 'Boiler Thermal Efficiency', data.boiler_thermal_eff, '-'],
    ['08. Mod5 Energy & CO2', 'lng_lhv_mj_kg', 'LNG Lower Heating Value', data.lng_lhv_mj_kg, 'MJ/kg'],
    ['08. Mod5 Energy & CO2', 'elec_base_kwh_m2', 'Annual Base Electricity', data.elec_base_kwh_m2, 'kWh/m2*yr'],
    ['08. Mod5 Energy & CO2', 'elec_fans_kwh_m2', 'Annual Fan Electricity', data.elec_fans_kwh_m2, 'kWh/m2*yr'],
    ['08. Mod5 Energy & CO2', 'elec_lights_kwh_m2', 'Annual Lighting Electricity (blank=AUTO)', data.elec_lights_kwh_m2, 'kWh/m2*yr'],
    ['08. Mod5 Energy & CO2', 'liquid_co2_cap_kg_h_ha', 'Liquid CO2 Peak Capacity', data.liquid_co2_cap_kg_h_ha, 'kg/h*ha'],
    ['08. Mod5 Energy & CO2', 'boiler_co2_factor_kg_kwh', 'Boiler CO2 Factor', data.boiler_co2_factor_kg_kwh, 'kg/kWh'],
    ['08. Mod5 Energy & CO2', 'boiler_co2_util_ratio', 'Boiler CO2 Utilization Ratio', data.boiler_co2_util_ratio, '-'],
    ['08. Mod5 Energy & CO2', 'annual_co2_gross_kg_m2', 'Annual Gross CO2 Demand', data.annual_co2_gross_kg_m2, 'kg/m2*yr'],
    ['08. Mod5 Energy & CO2', 'liquid_co2_import_kg_m2_override', 'Liquid CO2 Import Override (blank=AUTO)', data.liquid_co2_import_kg_m2_override, 'kg/m2*yr'],
    ['08. Mod5 Energy & CO2', 'tariff_currency', 'Tariff Currency', data.tariff_currency, 'CODE'],
    ['08. Mod5 Energy & CO2', 'tariff_elec_per_kwh', 'Electricity Tariff', data.tariff_elec_per_kwh, data.tariff_currency === 'USD' ? '$/kWh' : 'KRW/kWh'],
    ['08. Mod5 Energy & CO2', 'tariff_lng_per_kg', 'LNG Tariff', data.tariff_lng_per_kg, data.tariff_currency === 'USD' ? '$/kg' : 'KRW/kg'],
    ['08. Mod5 Energy & CO2', 'tariff_co2_per_kg', 'Liquid CO2 Tariff', data.tariff_co2_per_kg, data.tariff_currency === 'USD' ? '$/kg' : 'KRW/kg'],

    // 09. Module 6 (30 keys)
    ['09. Mod6 Semi-Closed', 'semi_closed_enabled', 'Semi-Closed Enabled', data.semi_closed_enabled ? 'TRUE' : 'FALSE', 'BOOL'],
    ['09. Mod6 Semi-Closed', 'sc_duct_pitch_m', 'Duct Pitch (blank=AUTO)', data.sc_duct_pitch_m, 'm'],
    ['09. Mod6 Semi-Closed', 'sc_duct_run_sides', 'Duct Run Sides', data.sc_duct_run_sides, 'sides'],
    ['09. Mod6 Semi-Closed', 'sc_central_corridor_w_m', 'Central Corridor Width', data.sc_central_corridor_w_m, 'm'],
    ['09. Mod6 Semi-Closed', 'sc_duct_count_override', 'Duct Count Override (blank=AUTO)', data.sc_duct_count_override, 'ea'],
    ['09. Mod6 Semi-Closed', 'sc_duct_od_mm', 'Duct Outer Diameter', data.sc_duct_od_mm, 'mm'],
    ['09. Mod6 Semi-Closed', 'sc_duct_id_mm', 'Duct Inner Diameter', data.sc_duct_id_mm, 'mm'],
    ['09. Mod6 Semi-Closed', 'sc_duct_friction_f', 'Duct Friction Factor', data.sc_duct_friction_f, '-'],
    ['09. Mod6 Semi-Closed', 'sc_design_vent_rate_m3_m2h', 'Design Vent Rate', data.sc_design_vent_rate_m3_m2h, 'm3/m2*h'],
    ['09. Mod6 Semi-Closed', 'sc_fan_total_eff', 'Fan Total Efficiency', data.sc_fan_total_eff, '-'],
    ['09. Mod6 Semi-Closed', 'sc_dp_coil_pa', 'Coil Pressure Drop', data.sc_dp_coil_pa, 'Pa'],
    ['09. Mod6 Semi-Closed', 'sc_dp_nozzle_pa', 'Nozzle Pressure Drop', data.sc_dp_nozzle_pa, 'Pa'],
    ['09. Mod6 Semi-Closed', 'sc_dp_pad_pa_override', 'Pad Pressure Drop Override (blank=AUTO)', data.sc_dp_pad_pa_override, 'Pa'],
    ['09. Mod6 Semi-Closed', 'sc_fan_motor_margin', 'Fan Motor Safety Margin', data.sc_fan_motor_margin, '-'],
    ['09. Mod6 Semi-Closed', 'sc_fan_rated_kw_override', 'Fan Rated kW Override (blank=AUTO)', data.sc_fan_rated_kw_override, 'kW/ea'],
    ['09. Mod6 Semi-Closed', 'sc_fan_eflh_yr', 'Fan Annual EFLH', data.sc_fan_eflh_yr, 'h/yr'],
    ['09. Mod6 Semi-Closed', 'sc_pad_thickness_mm', 'Cooling Pad Thickness', data.sc_pad_thickness_mm, 'mm'],
    ['09. Mod6 Semi-Closed', 'sc_pad_eff_override', 'Pad Efficiency Override (blank=AUTO)', data.sc_pad_eff_override, '-'],
    ['09. Mod6 Semi-Closed', 'sc_pad_face_vel_target_ms', 'Pad Target Face Velocity', data.sc_pad_face_vel_target_ms, 'm/s'],
    ['09. Mod6 Semi-Closed', 'sc_pad_wall_count', 'Pad Wall Count (blank=AUTO)', data.sc_pad_wall_count, 'walls'],
    ['09. Mod6 Semi-Closed', 'sc_pad_h_m_override', 'Pad Height Override (blank=AUTO)', data.sc_pad_h_m_override, 'm'],
    ['09. Mod6 Semi-Closed', 'sc_pad_flush_ratio', 'Pad Bleed/Flush Ratio', data.sc_pad_flush_ratio, '-'],
    ['09. Mod6 Semi-Closed', 'sc_cool_shr', 'Cooling Coil SHR', data.sc_cool_shr, '-'],
    ['09. Mod6 Semi-Closed', 'sc_winter_flow_ratio', 'Winter Airflow Ratio', data.sc_winter_flow_ratio, '-'],
    ['09. Mod6 Semi-Closed', 'sc_night_cool_flow_ratio', 'Night Cooling Airflow Ratio', data.sc_night_cool_flow_ratio, '-'],
    ['09. Mod6 Semi-Closed', 'sc_chamber_count', 'Climate Chamber Count', data.sc_chamber_count, 'ea'],
    ['09. Mod6 Semi-Closed', 'sc_chamber_depth_m', 'Climate Chamber Depth', data.sc_chamber_depth_m, 'm'],
    ['09. Mod6 Semi-Closed', 'sc_chamber_footprint_mode', 'Chamber Footprint Mode', data.sc_chamber_footprint_mode, '-'],
    ['09. Mod6 Semi-Closed', 'sc_chamber_diffused_glass', 'Chamber Diffused Glass', data.sc_chamber_diffused_glass ? 'TRUE' : 'FALSE', 'BOOL'],
    ['09. Mod6 Semi-Closed', 'sc_louver_vel_target_ms', 'Overpressure Louver Velocity', data.sc_louver_vel_target_ms, 'm/s'],

    // 10. Module 7 (20 keys)
    ['10. Mod7 Water Balance', 'wb_general_m3_m2_yr', 'General Water Use', data.wb_general_m3_m2_yr, 'm3/m2*yr'],
    ['10. Mod7 Water Balance', 'wb_irrig_annual_factor', 'Annual Irrigation Load Factor', data.wb_irrig_annual_factor, '-'],
    ['10. Mod7 Water Balance', 'wb_irrig_gross_m3_m2_override', 'Annual Gross Irrigation Override (blank=AUTO)', data.wb_irrig_gross_m3_m2_override, 'm3/m2*yr'],
    ['10. Mod7 Water Balance', 'wb_drain_ratio', 'Drain Ratio', data.wb_drain_ratio, '-'],
    ['10. Mod7 Water Balance', 'wb_drain_recirc_eff', 'Drain Recirculation Efficiency', data.wb_drain_recirc_eff, '-'],
    ['10. Mod7 Water Balance', 'wb_pad_equiv_h_yr', 'Pad Equivalent Full-Load Hours', data.wb_pad_equiv_h_yr, 'h/yr'],
    ['10. Mod7 Water Balance', 'wb_pad_peak_hours_day', 'Pad Peak Operating Hours/Day', data.wb_pad_peak_hours_day, 'h/day'],
    ['10. Mod7 Water Balance', 'wb_pad_flush_ratio_override', 'Pad Flush Ratio Override (blank=AUTO)', data.wb_pad_flush_ratio_override, '-'],
    ['10. Mod7 Water Balance', 'wb_pad_annual_m3_m2_override', 'Pad Annual Water Override (blank=AUTO)', data.wb_pad_annual_m3_m2_override, 'm3/m2*yr'],
    ['10. Mod7 Water Balance', 'wb_cond_recovery_eff', 'Condensate Recovery Efficiency', data.wb_cond_recovery_eff, '-'],
    ['10. Mod7 Water Balance', 'wb_cond_shr_annual', 'Annual Effective SHR (blank=AUTO)', data.wb_cond_shr_annual, '-'],
    ['10. Mod7 Water Balance', 'wb_cond_annual_m3_m2_override', 'Condensate Recovery Override (blank=AUTO)', data.wb_cond_annual_m3_m2_override, 'm3/m2*yr'],
    ['10. Mod7 Water Balance', 'wb_annual_rain_mm', 'Annual Rainfall', data.wb_annual_rain_mm, 'mm/yr'],
    ['10. Mod7 Water Balance', 'wb_rain_days_yr', 'Annual Rain Days', data.wb_rain_days_yr, 'days/yr'],
    ['10. Mod7 Water Balance', 'wb_rain_util_eff', 'Rainwater Capture Util Efficiency', data.wb_rain_util_eff, '-'],
    ['10. Mod7 Water Balance', 'wb_ro_enabled', 'RO Treatment Enabled', data.wb_ro_enabled ? 'TRUE' : 'FALSE', 'BOOL'],
    ['10. Mod7 Water Balance', 'wb_ro_recovery_ratio', 'RO Recovery Ratio', data.wb_ro_recovery_ratio, '-'],
    ['10. Mod7 Water Balance', 'wb_raw_tank_actual_days_target', 'Raw Tank Target Days (blank=AUTO)', data.wb_raw_tank_actual_days_target, 'days'],
    ['10. Mod7 Water Balance', 'wb_tariff_external_per_m3', 'External Water Tariff', data.wb_tariff_external_per_m3, data.tariff_currency === 'USD' ? 'USD/m3' : 'KRW/m3'],
    ['10. Mod7 Water Balance', 'wb_tariff_wastewater_per_m3', 'Wastewater Tariff', data.wb_tariff_wastewater_per_m3, data.tariff_currency === 'USD' ? 'USD/m3' : 'KRW/m3'],

    ['11. Sign-off', 'respondent_name', lang === 'ko' ? '작성자' : 'Prepared By', data.respondent_name, '-'],
    ['11. Sign-off', 'respondent_org', lang === 'ko' ? '소속' : 'Organization', data.respondent_org, '-'],
    ['11. Sign-off', 'respondent_contact', lang === 'ko' ? '연락처' : 'Contact', data.respondent_contact, '-'],
    ['11. Sign-off', 'respondent_date', lang === 'ko' ? '작성일' : 'Date', data.respondent_date, 'YYYY-MM-DD']
  );

  return '\uFEFF' + rows.map((r) => r.map(escapeCsv).join(',')).join('\r\n');
}

export function parseImportedJsonWithMeta(raw: unknown): {
  data: SiteFormData;
  meta: ImportMigrationMeta;
} {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    throw new Error('Invalid JSON object');
  }
  const obj = raw as Record<string, unknown>;
  const defaults = createDefaultFormData();
  const hasOwn = (key: string) => Object.prototype.hasOwnProperty.call(obj, key);

  const cleanStr = (v: unknown): string => {
    if (isNullishToken(v)) return '';
    if (typeof v === 'object') return '';
    return String(v).trim();
  };

  const cleanStrOrDefault = (v: unknown, defVal: string): string => {
    const s = cleanStr(v);
    return s === '' ? defVal : s;
  };

  const cleanNumStr = (v: unknown): string => {
    if (isNullishToken(v)) return '';
    if (typeof v === 'boolean' || typeof v === 'object') return '';
    const n = Number(String(v).trim());
    return Number.isFinite(n) ? String(n) : '';
  };

  const cleanNumStrOrDefault = (v: unknown, defVal: string): string => {
    const s = cleanNumStr(v);
    return s === '' ? defVal : s;
  };

  const cleanClampedNumStrOrDefault = (
    v: unknown,
    defVal: string,
    min: number,
    max: number
  ): string => {
    const s = cleanNumStr(v);
    if (s === '') return defVal;
    const n = Number(s);
    return String(Math.min(max, Math.max(min, n)));
  };

  const cleanIntChoice = (
    v: unknown,
    allowed: readonly string[],
    defVal: string
  ): string => {
    const s = cleanNumStr(v);
    if (s === '') return defVal;
    const rounded = String(Math.round(Number(s)));
    return allowed.includes(rounded) ? rounded : defVal;
  };

  const cleanBool = (v: unknown, fallback: boolean): boolean => {
    if (isNullishToken(v)) return fallback;
    if (typeof v === 'boolean') return v;
    if (typeof v === 'number') return v !== 0;
    if (typeof v === 'string') {
      const lower = v.trim().toLowerCase();
      if (lower === 'true' || lower === '1' || lower === 'yes') return true;
      if (lower === 'false' || lower === '0' || lower === 'no') return false;
    }
    return fallback;
  };

  // Detect legacy schema version / missing module groups
  const rawVersion = obj.schema_version;
  const detectedVersion = isNullishToken(rawVersion) ? null : String(rawVersion).trim();
  const isCanonicalPreFeedV1 =
    detectedVersion === '1.0' && cleanStr(obj.source_stage) === 'Pre-FEED';
  const isVersionBelow22 = (() => {
    if (isCanonicalPreFeedV1) return false;
    if (!detectedVersion) return true;
    const m = detectedVersion.match(/^v?(\d+)(?:\.(\d+))?/i);
    if (!m) return true;
    const major = Number(m[1]);
    const minor = Number(m[2] ?? 0);
    if (!Number.isFinite(major) || !Number.isFinite(minor)) return true;
    return major < 2 || (major === 2 && minor < 2);
  })();

  const missingGroups: string[] = [];
  if (MOD1_EXTRA_KEYS.some((k) => !hasOwn(k))) missingGroups.push('①');
  if (MOD5_KEYS.some((k) => !hasOwn(k))) missingGroups.push('⑤');
  if (MOD6_KEYS.some((k) => !hasOwn(k))) missingGroups.push('⑥');
  if (MOD7_KEYS.some((k) => !hasOwn(k))) missingGroups.push('⑦');

  const isLegacy = isVersionBelow22 || missingGroups.length > 0;
  const hasSemiClosedKey =
    hasOwn('semi_closed_enabled') && !isNullishToken(obj.semi_closed_enabled);
  const semiClosedDefaultedFalse = !hasSemiClosedKey && isLegacy;
  const resolvedSemiClosedEnabled = hasSemiClosedKey
    ? cleanBool(obj.semi_closed_enabled, false)
    : isLegacy
      ? false
      : true;

  const validCodes = new Set<string>([
    'ALL',
    'ASCE_7_22',
    'KDS_41_12_00',
    'JP_BCJ',
    'NEN_EN_13031_1',
  ]);
  const validPresets = new Set<string>(REGION_PRESETS.map((p) => p.key));
  const validSoils = new Set(['', 'normal', 'vertisols', 'sandy', 'rock_gravel', 'soft_clay']);

  let codeRaw = cleanStr(obj.ref_design_code);
  if (codeRaw === 'KDS_41') codeRaw = 'KDS_41_12_00';
  if (codeRaw === 'Eurocode') codeRaw = 'NEN_EN_13031_1';

  const presetRaw = cleanStr(obj.region_preset);
  const soilRaw = cleanStr(obj.geo_soil_type);

  const validCropPresets = new Set<string>(CROP_PRESET_ORDER);
  const wSite = cleanNumStr(obj.site_width_m ?? obj.W_site);
  const lSite = cleanNumStr(obj.site_length_m ?? obj.L_site);
  let ghArea = cleanNumStr(obj.arch_area_total_m2 ?? obj.gh_area_m2);
  if (!ghArea && wSite && lSite) {
    const areaNum = Number(wSite) * Number(lSite);
    if (Number.isFinite(areaNum) && areaNum > 0) ghArea = String(areaNum);
  }

  const rawCropList = Array.isArray(obj.crop_mix)
    ? obj.crop_mix
    : Array.isArray(obj.crops)
      ? obj.crops
      : [];

  let cropMix: CropMixItem[] = [];
  if (rawCropList.length > 0) {
    cropMix = rawCropList.map((item, idx) => {
      const rec = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>;
      const rawName = cleanStr(rec.name ?? rec.crop_name);
      const rawPresetKey = cleanStr(rec.preset_key);
      const presetKey: CropPresetKey = validCropPresets.has(rawPresetKey)
        ? (rawPresetKey as CropPresetKey)
        : inferCropPresetKey(rawName);
      const preset = CROP_PRESETS[presetKey];

      let areaM2 = cleanNumStr(rec.area_m2);
      if (!areaM2 && !isNullishToken(rec.area_ratio_pct)) {
        const pctNum = Number(String(rec.area_ratio_pct).trim());
        const ghNum = Number(ghArea);
        if (Number.isFinite(pctNum) && Number.isFinite(ghNum) && ghNum > 0) {
          areaM2 = String(Math.round((pctNum / 100) * ghNum));
        } else if (Number.isFinite(pctNum) && pctNum > 0) {
          areaM2 = String(pctNum);
        }
      }

      const density = cleanNumStrOrDefault(rec.density ?? rec.plant_density, preset.density);
      const water = cleanNumStrOrDefault(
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
      const waterM2 = cleanNumStrOrDefault(rec.water_l_m2_day, computedWaterM2);
      const legacyNightTemp = cleanNumStr(rec.target_temp_heat_c ?? rec.target_night_temp_c);
      const legacyDayTemp = cleanNumStr(rec.target_day_temp_c);
      const legacyRh = cleanNumStr(rec.target_rh_pct);
      const rawRowTargetEnv =
        rec.target_env && typeof rec.target_env === 'object'
          ? (rec.target_env as Record<string, unknown>)
          : null;
      const rawTopTargetEnv =
        !rawRowTargetEnv &&
        rawCropList.length === 1 &&
        obj.target_env &&
        typeof obj.target_env === 'object'
          ? (obj.target_env as Record<string, unknown>)
          : null;
      const envSource = rawRowTargetEnv ?? rawTopTargetEnv;
      const pickSlot = (
        slotKeys: string[],
        fallbackTemp: string,
        fallbackRh: string
      ): TargetEnvPoint => {
        let rawSlot: Record<string, unknown> | null = null;
        if (envSource) {
          for (const k of slotKeys) {
            if (envSource[k] && typeof envSource[k] === 'object') {
              rawSlot = envSource[k] as Record<string, unknown>;
              break;
            }
          }
        }
        return {
          temp_c: cleanNumStrOrDefault(rawSlot?.temp_c, fallbackTemp),
          rh_pct: cleanNumStrOrDefault(rawSlot?.rh_pct, fallbackRh),
        };
      };
      const targetEnv: TargetEnvConfig = {
        summer_day: pickSlot(
          ['summer_day'],
          legacyDayTemp || preset.target_env.summer_day.temp_c,
          legacyRh || preset.target_env.summer_day.rh_pct
        ),
        summer_night: pickSlot(
          ['summer_night'],
          preset.target_env.summer_night.temp_c,
          legacyRh || preset.target_env.summer_night.rh_pct
        ),
        winter_day: pickSlot(
          ['winter_day'],
          preset.target_env.winter_day.temp_c,
          preset.target_env.winter_day.rh_pct
        ),
        winter_night: pickSlot(
          ['winter_night'],
          preset.target_env.winter_night.temp_c,
          legacyRh || preset.target_env.winter_night.rh_pct
        ),
        winter_night_min: pickSlot(
          ['winter_night_min', 'winter_night'],
          legacyNightTemp || preset.target_env.winter_night_min.temp_c,
          legacyRh || preset.target_env.winter_night_min.rh_pct
        ),
        winter_predawn: pickSlot(
          ['winter_predawn'],
          preset.target_env.winter_predawn.temp_c,
          preset.target_env.winter_predawn.rh_pct
        ),
        winter_predawn_enabled: cleanBool(
          envSource?.winter_predawn_enabled,
          DEFAULT_WINTER_PREDAWN_ENABLED
        ),
        winter_predawn_lead_min: cleanNumStr(envSource?.winter_predawn_lead_min),
      };
      const gutterPerSpan = cleanNumStrOrDefault(
        rec.gutter_per_span,
        String(preset.gutter_per_span)
      );
      const loadPerGutter = cleanNumStrOrDefault(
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
        target_night_temp_c: targetEnv.winter_night_min.temp_c,
        target_day_temp_c: targetEnv.summer_day.temp_c,
        target_rh_pct: targetEnv.summer_day.rh_pct,
        target_env: targetEnv,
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
  const resolvedCoolDistMode: CoolDistMode = ((): CoolDistMode => {
    const m = cleanStr(obj.cool_dist_mode);
    if (m === 'fcu_chiller' || m === 'air_duct_hp' || m === 'hybrid' || m === 'none') return m;
    return 'hybrid';
  })();
  const resolvedHeatSourceMode: HeatSourceMode =
    cleanStr(obj.heat_source_mode) === 'boiler_only' ? 'boiler_only' : 'hybrid_hp_boiler';

  const data: SiteFormData = {
    geo_site_name: cleanStr(obj.geo_site_name),
    ref_design_code: resolvedDesignCode,
    region_preset: (validPresets.has(presetRaw) ? presetRaw : 'CUSTOM') as RegionPresetKey,
    W_site: wSite,
    L_site: lSite,
    gh_area_m2: ghArea,
    elevation_m: cleanNumStr(obj.geo_alt_m ?? obj.elevation_m),
    water_reg_flag: cleanBool(obj.geo_gcd_regulated ?? obj.water_reg_flag, false),

    geo_wind_ms: cleanNumStr(obj.geo_wind_speed_ms ?? obj.geo_wind_ms),
    geo_snow_kpa: cleanNumStr(obj.geo_snow_load_kpa ?? obj.geo_snow_kpa),
    wind_snow_code_source: cleanStrOrDefault(
      obj.wind_snow_code_source,
      getDefaultWindSnowCodeSource(resolvedDesignCode)
    ),
    geo_rain_2yr_mm: cleanNumStr(obj.geo_rain_2yr_24h_mm ?? obj.geo_rain_2yr_mm),
    geo_rain_10yr_mm: cleanNumStr(obj.geo_rain_10yr_24h_mm ?? obj.geo_rain_10yr_mm),
    ...(() => {
      const rawRainSource = cleanStr(obj.rain_source);
      const isValidOfficialSource = rawRainSource === 'MOE_KWRA_2019_APPENDIX_OFFICIAL';
      const isValidProvisionalSource = rawRainSource === 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL';
      const rainIsOfficial = hasOwn('rain_is_official')
        ? cleanBool(obj.rain_is_official, false)
        : isValidOfficialSource;
      const rainSource: RainSourceType = isValidOfficialSource
        ? 'MOE_KWRA_2019_APPENDIX_OFFICIAL'
        : isValidProvisionalSource
          ? 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL'
          : rainIsOfficial
            ? 'MOE_KWRA_2019_APPENDIX_OFFICIAL'
            : 'ASOS_10Y_GUMBEL_ESTIMATE_PROVISIONAL';
      const resolvedPresetKey = (validPresets.has(presetRaw) ? presetRaw : 'CUSTOM') as RegionPresetKey;
      const matchedPreset = REGION_PRESETS.find((p) => p.key === resolvedPresetKey);
      const proxyStationId = hasOwn('proxy_station_id')
        ? cleanStr(obj.proxy_station_id) || null
        : matchedPreset?.proxy_station_id ?? null;
      return {
        rain_source: rainSource,
        rain_is_official: rainIsOfficial,
        proxy_station_id: proxyStationId,
        rain_source_ref: cleanStr(obj.rain_source_ref),
      };
    })(),
    geo_temp_min_c: cleanNumStr(obj.geo_temp_min_c),
    geo_temp_max_c: cleanNumStr(obj.geo_temp_max_c),
    geo_soil_type: (validSoils.has(soilRaw) ? soilRaw : '') as SoilTypeKey,
    geo_hail_tornado_risk: cleanBool(obj.geo_hail_tornado_risk, false),
    design_summer_temp_c: cleanNumStr(obj.geo_t_summer_peak_c ?? obj.design_summer_temp_c),
    design_summer_rh_pct: cleanNumStr(obj.geo_rh_summer_peak_pct ?? obj.design_summer_rh_pct),
    max_solar_wm2: cleanNumStr(obj.geo_solar_peak_wm2 ?? obj.max_solar_wm2),
    design_winter_min_temp_c: cleanNumStr(obj.geo_t_winter_min_c ?? obj.design_winter_min_temp_c),

    crop_mix: cropMix,

    arch_span_m: cleanNumStr(obj.arch_span_m),
    arch_section_m: cleanNumStr(obj.arch_section_m),
    ...(() => {
      const eaveHeightStr = cleanNumStr(obj.arch_eave_h_m ?? obj.eave_height_m);
      const roofHeightDirect = cleanNumStr(obj.roof_height_m);
      const archRoofDeltaStr = cleanNumStr(obj.arch_roof_h_m);
      const roofHeightStr = (() => {
        if (roofHeightDirect) return roofHeightDirect;
        if (archRoofDeltaStr) {
          const eaveNum = Number(eaveHeightStr);
          const deltaNum = Number(archRoofDeltaStr);
          if (eaveHeightStr && Number.isFinite(eaveNum) && Number.isFinite(deltaNum)) {
            return String(Math.round((eaveNum + deltaNum) * 100) / 100);
          }
          return archRoofDeltaStr;
        }
        return '';
      })();
      return {
        eave_height_m: eaveHeightStr,
        roof_height_m: roofHeightStr,
      };
    })(),
    arch_truss_height_m: cleanNumStr(obj.arch_truss_height_m),
    arch_col_spec: cleanStr(obj.arch_col_spec),
    arch_truss_spec: cleanStr(obj.arch_truss_spec),
    arch_truss_web_spec: cleanStr(obj.arch_truss_web_spec),
    arch_tie_beam_spec: cleanStr(obj.arch_tie_beam_spec),
    arch_purlin_spec: cleanStr(obj.arch_purlin_spec),
    arch_side_girt_spec: cleanStr(obj.arch_side_girt_spec),
    arch_gutter_hanging: cleanBool(obj.arch_gutter_hanging, true),
    arch_gutter_per_span: cleanNumStr(obj.arch_gutter_per_span),
    arch_gutter_orthogonal: cleanIntChoice(
      obj.arch_gutter_orthogonal,
      ['0', '1'],
      defaults.arch_gutter_orthogonal
    ),
    load_dead_kpa: cleanNumStr(obj.ref_dl_struct_kpa ?? obj.load_dead_kpa),
    ref_ll_crop_kpa: cleanNumStr(obj.ref_ll_crop_kpa ?? obj.load_crop_kpa),
    load_maint_kpa: cleanNumStr(obj.ref_ll_maint_kpa ?? obj.load_maint_kpa),
    gust_factor: cleanNumStrOrDefault(obj.ref_gust_factor ?? obj.gust_factor, defaults.gust_factor),
    ref_q_env_kpa: cleanNumStr(obj.ref_q_env_kpa),
    ref_fa_col_mpa: cleanNumStrOrDefault(obj.ref_fa_col_mpa, defaults.ref_fa_col_mpa),
    ref_fa_truss_mpa: cleanNumStrOrDefault(obj.ref_fa_truss_mpa, defaults.ref_fa_truss_mpa),

    water_source_type: ((): WaterSourceType => {
      const w = cleanStr(obj.water_source_type);
      if (w === 'municipal' || w === 'groundwater' || w === 'hybrid') return w;
      return 'municipal';
    })(),
    water_dechlor_needed: cleanBool(obj.water_dechlor_needed, true),
    water_ro_needed: cleanBool(obj.water_ro_needed, false),
    rain_capture_share_pct: cleanClampedNumStrOrDefault(
      obj.rain_capture_share_pct,
      defaults.rain_capture_share_pct,
      0,
      100
    ),
    drain_reuse_pct: cleanClampedNumStrOrDefault(
      obj.drain_reuse_pct,
      defaults.drain_reuse_pct,
      0,
      100
    ),
    drain_steril_method: ((): DrainSterilMethod => {
      const m = cleanStr(obj.drain_steril_method);
      if (m === 'uv_c' || m === 'ozone' || m === 'uv_ozone' || m === 'heat') return m;
      return 'uv_c';
    })(),
    ref_raw_buffer_days: cleanNumStrOrDefault(obj.ref_raw_buffer_days, defaults.ref_raw_buffer_days),
    ref_runoff_coeff: cleanNumStrOrDefault(obj.ref_runoff_coeff, defaults.ref_runoff_coeff),
    ref_first_flush_mm: cleanNumStrOrDefault(obj.ref_first_flush_mm, defaults.ref_first_flush_mm),
    mep_rain_pond_m3: cleanNumStr(obj.mep_rain_pond_m3),
    ref_irrig_hours_day: cleanNumStrOrDefault(obj.ref_irrig_hours_day, defaults.ref_irrig_hours_day),
    ref_pump_safety_factor: cleanNumStrOrDefault(
      obj.ref_pump_safety_factor,
      defaults.ref_pump_safety_factor
    ),
    ref_pipe_max_vel_ms: cleanNumStrOrDefault(obj.ref_pipe_max_vel_ms, defaults.ref_pipe_max_vel_ms),

    cool_dist_mode: resolvedCoolDistMode,
    cool_chiller_share_pct: ((): string => {
      if (resolvedCoolDistMode === 'none' || resolvedCoolDistMode === 'air_duct_hp') return '0';
      if (resolvedCoolDistMode === 'fcu_chiller') return '100';
      return cleanClampedNumStrOrDefault(
        obj.cool_chiller_share_pct,
        defaults.cool_chiller_share_pct,
        0,
        100
      );
    })(),
    chiller_unit_rt: ((): string => {
      const rawRt = cleanNumStr(obj.chiller_unit_rt);
      if (CHILLER_UNIT_RT_OPTIONS.some((o) => o.value === rawRt)) return rawRt;
      return defaults.chiller_unit_rt;
    })(),
    air_hp_unit_rt: ((): string => {
      const rawRt = cleanNumStr(obj.air_hp_unit_rt);
      if (AIR_HP_UNIT_RT_OPTIONS.some((o) => o.value === rawRt)) return rawRt;
      return defaults.air_hp_unit_rt;
    })(),
    hvac_n_plus_1:
      resolvedCoolDistMode === 'none' ? false : cleanBool(obj.hvac_n_plus_1, true),

    ref_t_in_cool_c: cleanNumStrOrDefault(obj.ref_t_in_cool_c, defaults.ref_t_in_cool_c),
    ref_rh_in_cool_pct: cleanNumStrOrDefault(obj.ref_rh_in_cool_pct, defaults.ref_rh_in_cool_pct),
    ref_t_target_cool_c: cleanNumStrOrDefault(obj.ref_t_target_cool_c, defaults.ref_t_target_cool_c),
    ref_rh_target_cool_pct: cleanNumStrOrDefault(
      obj.ref_rh_target_cool_pct,
      defaults.ref_rh_target_cool_pct
    ),
    ref_screen1_shade_ratio: cleanNumStrOrDefault(
      obj.ref_screen1_shade_ratio,
      defaults.ref_screen1_shade_ratio
    ),
    ...(() => {
      const rawCoating = cleanStr(obj.glass_ar_coating);
      const resolvedCoating: GlassArCoating =
        rawCoating === 'ar_1side' || rawCoating === '1_side'
          ? 'ar_1side'
          : rawCoating === 'ar_2side' || rawCoating === '2_sides'
            ? 'ar_2side'
            : rawCoating === 'none'
              ? 'none'
              : defaults.glass_ar_coating;
      const rawType = cleanStr(obj.glass_type);
      const resolvedType: GlassType = GLASS_TYPE_OPTIONS.some((o) => o.value === rawType)
        ? (rawType as GlassType)
        : resolvedCoating === 'ar_1side' || resolvedCoating === 'ar_2side'
          ? 'diffused'
          : defaults.glass_type;
      return {
        glass_type: resolvedType,
        glass_ar_coating: resolvedCoating,
        glass_base_tau: cleanNumStrOrDefault(
          obj.glass_base_tau,
          GLASS_AR_BASE_TAU_MAP[resolvedCoating]
        ),
      };
    })(),
    ref_tau_glass: cleanNumStrOrDefault(obj.ref_tau_glass, defaults.ref_tau_glass),
    ref_f_heat: cleanNumStrOrDefault(obj.ref_f_heat, defaults.ref_f_heat),
    q_cond_sensible_wm2: cleanNumStrOrDefault(obj.q_cond_sensible_wm2, defaults.q_cond_sensible_wm2),
    ref_crop_transp_wm2: cleanNumStrOrDefault(obj.ref_crop_transp_wm2, defaults.ref_crop_transp_wm2),
    ref_vent_area_ratio: cleanNumStrOrDefault(obj.ref_vent_area_ratio, defaults.ref_vent_area_ratio),
    ref_vent_max_angle: cleanNumStrOrDefault(obj.ref_vent_max_angle, defaults.ref_vent_max_angle),
    screens: (() => {
      const coverMeta =
        obj.report_cover_meta && typeof obj.report_cover_meta === 'object'
          ? (obj.report_cover_meta as Record<string, unknown>)
          : null;
      const rawScreens =
        coverMeta?.screens && typeof coverMeta.screens === 'object'
          ? (coverMeta.screens as Record<string, unknown>)
          : obj.screens && typeof obj.screens === 'object'
            ? (obj.screens as Record<string, unknown>)
            : null;
      const parsedScreens = createEmptyScreenConfig();
      if (!rawScreens) return parsedScreens;
      SCREEN_LAYER_KEYS.forEach((layerKey) => {
        const rawLayer = rawScreens[layerKey];
        if (!rawLayer || typeof rawLayer !== 'object') return;
        const rec = rawLayer as Record<string, unknown>;
        parsedScreens[layerKey] = {
          model: cleanStr(rec.model ?? rec.type ?? rec.name),
          control: cleanStr(rec.control ?? rec.controlCondition ?? rec.control_cond),
          shadePct: cleanNumStr(rec.shadePct ?? rec.shade_pct ?? rec.shade),
          energySavingPct: cleanNumStr(
            rec.energySavingPct ?? rec.energy_saving_pct ?? rec.energyPct ?? rec.energy_pct
          ),
        };
      });
      return parsedScreens;
    })(),

    arch_env_area_m2: cleanNumStr(obj.arch_env_area_m2),
    ref_u_value_wm2k: cleanNumStrOrDefault(obj.ref_u_value_wm2k, defaults.ref_u_value_wm2k),
    ref_infiltration_ach: cleanNumStrOrDefault(
      obj.ref_infiltration_ach,
      defaults.ref_infiltration_ach
    ),
    ref_t_target_heat_c: cleanNumStr(obj.ref_t_target_heat_c),
    ref_heat_safety_factor: cleanNumStrOrDefault(
      obj.ref_heat_safety_factor,
      defaults.ref_heat_safety_factor
    ),
    ref_buffer_tank_hr: cleanNumStrOrDefault(obj.ref_buffer_tank_hr, defaults.ref_buffer_tank_hr),
    ref_buffer_dt_c: cleanNumStrOrDefault(obj.ref_buffer_dt_c, defaults.ref_buffer_dt_c),
    ref_emer_load_kw: cleanNumStrOrDefault(obj.ref_emer_load_kw, defaults.ref_emer_load_kw),
    ref_emer_hours: cleanNumStrOrDefault(obj.ref_emer_hours, defaults.ref_emer_hours),
    ref_gen_load_factor: cleanNumStrOrDefault(obj.ref_gen_load_factor, defaults.ref_gen_load_factor),
    ref_fuel_spec_l_kwh: cleanNumStrOrDefault(obj.ref_fuel_spec_l_kwh, defaults.ref_fuel_spec_l_kwh),

    // 08. Module 5 (MOD5_KEYS: 31 keys)
    heat_source_mode: resolvedHeatSourceMode,
    heat_buffer_mode: (cleanStr(obj.heat_buffer_mode) === 'peak' ? 'peak' : 'shift') as HeatBufferMode,
    hp_heat_cap_kw:
      resolvedHeatSourceMode === 'boiler_only' ? '0' : cleanNumStr(obj.hp_heat_cap_kw),
    boiler_heat_cap_kw: cleanNumStr(obj.boiler_heat_cap_kw),
    hp_cool_cap_kw: cleanNumStr(obj.hp_cool_cap_kw),
    buffer_shift_heat_h: cleanNumStrOrDefault(
      obj.buffer_shift_heat_h,
      MOD5_DEFAULTS.buffer_shift_heat_h
    ),
    buffer_dt_heat_k: cleanNumStrOrDefault(obj.buffer_dt_heat_k, MOD5_DEFAULTS.buffer_dt_heat_k),
    buffer_shift_cold_h: cleanNumStrOrDefault(
      obj.buffer_shift_cold_h,
      MOD5_DEFAULTS.buffer_shift_cold_h
    ),
    buffer_dt_cold_k: cleanNumStrOrDefault(obj.buffer_dt_cold_k, MOD5_DEFAULTS.buffer_dt_cold_k),
    buffer_tank_height_m: cleanNumStrOrDefault(
      obj.buffer_tank_height_m,
      MOD5_DEFAULTS.buffer_tank_height_m
    ),
    heat_buffer_vol_m3_override: cleanNumStr(obj.heat_buffer_vol_m3_override),
    cold_buffer_vol_m3_override: cleanNumStr(obj.cold_buffer_vol_m3_override),
    annual_heat_demand_kwh_m2: cleanNumStrOrDefault(
      obj.annual_heat_demand_kwh_m2,
      MOD5_DEFAULTS.annual_heat_demand_kwh_m2
    ),
    annual_cool_demand_kwh_m2: cleanNumStrOrDefault(
      obj.annual_cool_demand_kwh_m2,
      MOD5_DEFAULTS.annual_cool_demand_kwh_m2
    ),
    hp_heat_share_ratio:
      resolvedHeatSourceMode === 'boiler_only'
        ? '0'
        : cleanNumStrOrDefault(obj.hp_heat_share_ratio, MOD5_DEFAULTS.hp_heat_share_ratio),
    hp_cop_heating: cleanNumStrOrDefault(obj.hp_cop_heating, MOD5_DEFAULTS.hp_cop_heating),
    hp_cop_cooling: cleanNumStrOrDefault(obj.hp_cop_cooling, MOD5_DEFAULTS.hp_cop_cooling),
    boiler_thermal_eff: cleanNumStrOrDefault(
      obj.boiler_thermal_eff,
      MOD5_DEFAULTS.boiler_thermal_eff
    ),
    lng_lhv_mj_kg: cleanNumStrOrDefault(obj.lng_lhv_mj_kg, MOD5_DEFAULTS.lng_lhv_mj_kg),
    elec_base_kwh_m2: cleanNumStrOrDefault(obj.elec_base_kwh_m2, MOD5_DEFAULTS.elec_base_kwh_m2),
    elec_fans_kwh_m2: cleanNumStrOrDefault(obj.elec_fans_kwh_m2, MOD5_DEFAULTS.elec_fans_kwh_m2),
    elec_lights_kwh_m2: cleanNumStr(obj.elec_lights_kwh_m2),
    liquid_co2_cap_kg_h_ha: cleanNumStrOrDefault(
      obj.liquid_co2_cap_kg_h_ha,
      MOD5_DEFAULTS.liquid_co2_cap_kg_h_ha
    ),
    boiler_co2_factor_kg_kwh: cleanNumStrOrDefault(
      obj.boiler_co2_factor_kg_kwh,
      MOD5_DEFAULTS.boiler_co2_factor_kg_kwh
    ),
    boiler_co2_util_ratio: cleanNumStrOrDefault(
      obj.boiler_co2_util_ratio,
      MOD5_DEFAULTS.boiler_co2_util_ratio
    ),
    annual_co2_gross_kg_m2: cleanNumStrOrDefault(
      obj.annual_co2_gross_kg_m2,
      MOD5_DEFAULTS.annual_co2_gross_kg_m2
    ),
    liquid_co2_import_kg_m2_override: cleanNumStr(obj.liquid_co2_import_kg_m2_override),
    tariff_currency: (cleanStr(obj.tariff_currency) === 'USD' ? 'USD' : 'KRW') as TariffCurrency,
    tariff_elec_per_kwh: cleanNumStr(obj.tariff_elec_per_kwh),
    tariff_lng_per_kg: cleanNumStr(obj.tariff_lng_per_kg),
    tariff_co2_per_kg: cleanNumStr(obj.tariff_co2_per_kg),

    // 09. Module 6 (MOD6_KEYS: 30 keys)
    semi_closed_enabled: resolvedSemiClosedEnabled,
    sc_duct_pitch_m: cleanNumStr(obj.sc_duct_pitch_m),
    sc_duct_run_sides: cleanIntChoice(obj.sc_duct_run_sides, ['1', '2'], '2'),
    sc_central_corridor_w_m: cleanNumStrOrDefault(
      obj.sc_central_corridor_w_m,
      MOD6_DEFAULTS.sc_central_corridor_w_m
    ),
    sc_duct_count_override: cleanNumStr(obj.sc_duct_count_override),
    sc_duct_od_mm: cleanNumStrOrDefault(obj.sc_duct_od_mm, MOD6_DEFAULTS.sc_duct_od_mm),
    sc_duct_id_mm: cleanNumStrOrDefault(obj.sc_duct_id_mm, MOD6_DEFAULTS.sc_duct_id_mm),
    sc_duct_friction_f: cleanNumStrOrDefault(
      obj.sc_duct_friction_f,
      MOD6_DEFAULTS.sc_duct_friction_f
    ),
    sc_design_vent_rate_m3_m2h: cleanNumStrOrDefault(
      obj.sc_design_vent_rate_m3_m2h,
      MOD6_DEFAULTS.sc_design_vent_rate_m3_m2h
    ),
    sc_fan_total_eff: cleanNumStrOrDefault(obj.sc_fan_total_eff, MOD6_DEFAULTS.sc_fan_total_eff),
    sc_dp_coil_pa: cleanNumStrOrDefault(obj.sc_dp_coil_pa, MOD6_DEFAULTS.sc_dp_coil_pa),
    sc_dp_nozzle_pa: cleanNumStrOrDefault(obj.sc_dp_nozzle_pa, MOD6_DEFAULTS.sc_dp_nozzle_pa),
    sc_dp_pad_pa_override: cleanNumStr(obj.sc_dp_pad_pa_override),
    sc_fan_motor_margin: cleanNumStrOrDefault(
      obj.sc_fan_motor_margin,
      MOD6_DEFAULTS.sc_fan_motor_margin
    ),
    sc_fan_rated_kw_override: cleanNumStr(obj.sc_fan_rated_kw_override),
    sc_fan_eflh_yr: cleanNumStrOrDefault(obj.sc_fan_eflh_yr, MOD6_DEFAULTS.sc_fan_eflh_yr),
    sc_pad_thickness_mm: cleanIntChoice(
      obj.sc_pad_thickness_mm,
      ['100', '150', '200', '300'],
      MOD6_DEFAULTS.sc_pad_thickness_mm
    ),
    sc_pad_eff_override: cleanNumStr(obj.sc_pad_eff_override),
    sc_pad_face_vel_target_ms: cleanNumStrOrDefault(
      obj.sc_pad_face_vel_target_ms,
      MOD6_DEFAULTS.sc_pad_face_vel_target_ms
    ),
    sc_pad_wall_count: cleanNumStr(obj.sc_pad_wall_count),
    sc_pad_h_m_override: cleanNumStr(obj.sc_pad_h_m_override),
    sc_pad_flush_ratio: cleanNumStrOrDefault(
      obj.sc_pad_flush_ratio,
      MOD6_DEFAULTS.sc_pad_flush_ratio
    ),
    sc_cool_shr: cleanNumStrOrDefault(obj.sc_cool_shr, MOD6_DEFAULTS.sc_cool_shr),
    sc_winter_flow_ratio: cleanNumStrOrDefault(
      obj.sc_winter_flow_ratio,
      MOD6_DEFAULTS.sc_winter_flow_ratio
    ),
    sc_night_cool_flow_ratio: cleanNumStrOrDefault(
      obj.sc_night_cool_flow_ratio,
      MOD6_DEFAULTS.sc_night_cool_flow_ratio
    ),
    sc_chamber_count: cleanIntChoice(obj.sc_chamber_count, ['1', '2'], '2'),
    sc_chamber_depth_m: cleanNumStrOrDefault(
      obj.sc_chamber_depth_m,
      MOD6_DEFAULTS.sc_chamber_depth_m
    ),
    sc_chamber_footprint_mode: (cleanStr(obj.sc_chamber_footprint_mode) === 'outside'
      ? 'outside'
      : 'inside') as ChamberFootprintMode,
    sc_chamber_diffused_glass: cleanBool(obj.sc_chamber_diffused_glass, true),
    sc_louver_vel_target_ms: cleanNumStrOrDefault(
      obj.sc_louver_vel_target_ms,
      MOD6_DEFAULTS.sc_louver_vel_target_ms
    ),

    // 10. Module 7 (MOD7_KEYS: 20 keys)
    wb_general_m3_m2_yr: cleanNumStrOrDefault(
      obj.wb_general_m3_m2_yr,
      MOD7_DEFAULTS.wb_general_m3_m2_yr
    ),
    wb_irrig_annual_factor: cleanNumStrOrDefault(
      obj.wb_irrig_annual_factor,
      MOD7_DEFAULTS.wb_irrig_annual_factor
    ),
    wb_irrig_gross_m3_m2_override: cleanNumStr(obj.wb_irrig_gross_m3_m2_override),
    wb_drain_ratio: cleanNumStrOrDefault(obj.wb_drain_ratio, MOD7_DEFAULTS.wb_drain_ratio),
    wb_drain_recirc_eff: cleanNumStrOrDefault(
      obj.wb_drain_recirc_eff,
      MOD7_DEFAULTS.wb_drain_recirc_eff
    ),
    wb_pad_equiv_h_yr: cleanNumStrOrDefault(
      obj.wb_pad_equiv_h_yr,
      MOD7_DEFAULTS.wb_pad_equiv_h_yr
    ),
    wb_pad_peak_hours_day: cleanNumStrOrDefault(
      obj.wb_pad_peak_hours_day,
      MOD7_DEFAULTS.wb_pad_peak_hours_day
    ),
    wb_pad_flush_ratio_override: cleanNumStr(obj.wb_pad_flush_ratio_override),
    wb_pad_annual_m3_m2_override: cleanNumStr(obj.wb_pad_annual_m3_m2_override),
    wb_cond_recovery_eff: cleanNumStrOrDefault(
      obj.wb_cond_recovery_eff,
      MOD7_DEFAULTS.wb_cond_recovery_eff
    ),
    wb_cond_shr_annual: cleanNumStr(obj.wb_cond_shr_annual),
    wb_cond_annual_m3_m2_override: cleanNumStr(obj.wb_cond_annual_m3_m2_override),
    wb_annual_rain_mm: cleanNumStrOrDefault(
      obj.wb_annual_rain_mm,
      MOD7_DEFAULTS.wb_annual_rain_mm
    ),
    wb_rain_days_yr: cleanNumStrOrDefault(obj.wb_rain_days_yr, MOD7_DEFAULTS.wb_rain_days_yr),
    wb_rain_util_eff: cleanNumStrOrDefault(obj.wb_rain_util_eff, MOD7_DEFAULTS.wb_rain_util_eff),
    wb_ro_enabled: cleanBool(obj.wb_ro_enabled, false),
    wb_ro_recovery_ratio: cleanNumStrOrDefault(
      obj.wb_ro_recovery_ratio,
      MOD7_DEFAULTS.wb_ro_recovery_ratio
    ),
    wb_raw_tank_actual_days_target: cleanNumStr(obj.wb_raw_tank_actual_days_target),
    wb_tariff_external_per_m3: cleanNumStr(obj.wb_tariff_external_per_m3),
    wb_tariff_wastewater_per_m3: cleanNumStr(obj.wb_tariff_wastewater_per_m3),

    respondent_name: cleanStr(resp.name ?? obj.respondent_name),
    respondent_org: cleanStr(resp.organization ?? obj.respondent_org),
    respondent_contact: cleanStr(resp.contact ?? obj.respondent_contact),
    respondent_date: cleanStr(resp.date ?? obj.respondent_date) || defaults.respondent_date,
  };

  return {
    data,
    meta: {
      isLegacy,
      detectedVersion,
      missingGroups,
      semiClosedDefaultedFalse,
    },
  };
}

export function parseImportedJson(raw: unknown): SiteFormData {
  return parseImportedJsonWithMeta(raw).data;
}
