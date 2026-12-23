import { Resend } from 'resend';

const MAX_BODY_BYTES = 2 * 1024 * 1024; // 2 MB limit

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripHeaderControlChars(value, fallback = '', maxLen = 120) {
  const cleaned = String(value ?? '')
    .replace(/[\r\n\t]+/g, ' ')
    .trim()
    .slice(0, maxLen);
  return cleaned || fallback;
}

function sanitizeFilename(rawName) {
  const base = String(rawName ?? '')
    .split(/[/\\]/)
    .pop() || '';
  const cleaned = base
    .replace(/[^a-zA-Z0-9._-]/g, '_')
    .replace(/_+/g, '_')
    .replace(/^[._]+/, '');
  if (!cleaned) return 'site_input.json';
  return cleaned.toLowerCase().endsWith('.json') ? cleaned : `${cleaned}.json`;
}

function applyCorsHeaders(req, res) {
  const origin = req.headers?.origin;
  const host = req.headers?.['x-forwarded-host'] || req.headers?.host;
  const allowedEnv = process.env.ALLOWED_ORIGIN;

  if (allowedEnv && origin === allowedEnv) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  } else if (origin && host) {
    try {
      const originHost = new URL(origin).host;
      if (originHost === host) {
        res.setHeader('Access-Control-Allow-Origin', origin);
      }
    } catch {
      // Ignore malformed Origin header
    }
  }

  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

async function readJsonBody(req) {
  if (req.body !== undefined && req.body !== null) {
    if (typeof req.body === 'string') {
      if (Buffer.byteLength(req.body, 'utf-8') > MAX_BODY_BYTES) {
        const err = new Error('Payload too large');
        err.statusCode = 413;
        throw err;
      }
      return JSON.parse(req.body);
    }
    if (typeof req.body === 'object') {
      return req.body;
    }
  }

  const chunks = [];
  let totalBytes = 0;
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    totalBytes += buf.length;
    if (totalBytes > MAX_BODY_BYTES) {
      const err = new Error('Payload too large');
      err.statusCode = 413;
      throw err;
    }
    chunks.push(buf);
  }
  const raw = Buffer.concat(chunks).toString('utf-8').trim();
  if (!raw) return {};
  return JSON.parse(raw);
}

export default async function handler(req, res) {
  applyCorsHeaders(req, res);

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(405).json({ ok: false, error: 'Method Not Allowed' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      ok: false,
      error: 'Email service is not configured (missing RESEND_API_KEY).'
    });
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    const status = err?.statusCode === 413 ? 413 : 400;
    return res.status(status).json({
      ok: false,
      error: status === 413 ? 'Request payload exceeds 2 MB limit.' : 'Invalid JSON request body.'
    });
  }

  const payload = body?.payload;
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return res.status(400).json({
      ok: false,
      error: 'Missing or invalid "payload" JSON object.'
    });
  }

  const safeFilename = sanitizeFilename(body?.filename);
  const respondent = (body?.respondent && typeof body.respondent === 'object')
    ? body.respondent
    : (payload.respondent && typeof payload.respondent === 'object' ? payload.respondent : {});

  const siteName = stripHeaderControlChars(payload.geo_site_name, '미지정 부지');
  const respondentName = stripHeaderControlChars(respondent.name, '미기입');
  const respondentOrg = stripHeaderControlChars(respondent.organization, '-');
  const respondentContact = stripHeaderControlChars(respondent.contact, '-');
  const respondentDate = stripHeaderControlChars(respondent.date, '-');

  const receiverEmail = process.env.RECEIVER_EMAIL || 'youjwon@gmail.com';
  const senderEmail = process.env.SENDER_EMAIL || 'Pre-FEED Form <onboarding@resend.dev>';
  const subject = `[Pre-FEED 회신] ${siteName} - ${respondentName}`;

  const cropCount = Array.isArray(payload.crop_mix) ? payload.crop_mix.length : 0;
  const siteW = payload.site_width_m ?? payload.W_site;
  const siteL = payload.site_length_m ?? payload.L_site;
  const areaVal = payload.arch_area_total_m2 ?? payload.gh_area_m2;
  const dimsText = (siteW !== null && siteW !== undefined && siteL !== null && siteL !== undefined)
    ? `${siteW} m × ${siteL} m`
    : '-';
  const areaText = areaVal !== null && areaVal !== undefined
    ? `${areaVal} m²`
    : '-';

  const textSummary = [
    '스마트팜 통합 개념설계(Pre-FEED) 부지·기준 데이터 회신이 도착했습니다.',
    '',
    `[프로젝트 / 부지 요약]`,
    `- 프로젝트/부지명 (geo_site_name): ${siteName}`,
    `- 적용 설계 기준 (ref_design_code): ${payload.ref_design_code || '-'}`,
    `- 대표 지역 프리셋 (region_preset): ${payload.region_preset || '-'}`,
    `- 부지 치수 (W × L): ${dimsText}`,
    `- 온실 바닥면적 (arch_area_total_m2): ${areaText}`,
    `- 작물 배합 항목 수 (crop_mix): ${cropCount}건`,
    '',
    `[작성자 / 회신 정보]`,
    `- 성명: ${respondentName}`,
    `- 소속: ${respondentOrg}`,
    `- 연락처: ${respondentContact}`,
    `- 작성일: ${respondentDate}`,
    `- 생성 시각: ${payload.exported_at || new Date().toISOString()}`,
    '',
    `전체 입력 데이터는 첨부된 JSON 파일(${safeFilename})을 확인해 주세요.`
  ].join('\n');

  const htmlSummary = `
    <div style="font-family: 'Apple SD Gothic Neo', 'Malgun Gothic', 'Segoe UI', sans-serif; color: #0f172a; max-width: 640px; line-height: 1.5;">
      <div style="background: #0f4c5c; color: #ffffff; padding: 14px 18px; border-radius: 6px 6px 0 0;">
        <h2 style="margin: 0; font-size: 16px;">스마트팜 통합 개념설계(Pre-FEED) 부지·기준 데이터 회신</h2>
        <p style="margin: 4px 0 0; font-size: 12px; color: #cbd5e1;">첨부 파일: ${escapeHtml(safeFilename)}</p>
      </div>
      <div style="border: 1px solid #cbd5e1; border-top: none; padding: 18px; border-radius: 0 0 6px 6px; background: #ffffff;">
        <h3 style="margin: 0 0 10px; font-size: 14px; color: #0f4c5c;">1. 프로젝트 · 부지 요약</h3>
        <table style="width: 100%; border-collapse: collapse; font-size: 13px; margin-bottom: 16px;">
          <tr><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0; width: 40%; color: #475569;">프로젝트 / 부지명</td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0; font-weight: 600;">${escapeHtml(siteName)}</td></tr>
          <tr><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0; color: #475569;">적용 설계 기준</td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0; font-family: monospace;">${escapeHtml(payload.ref_design_code || '-')}</td></tr>
          <tr><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0; color: #475569;">대표 지역 프리셋</td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0; font-family: monospace;">${escapeHtml(payload.region_preset || '-')}</td></tr>
          <tr><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0; color: #475569;">부지 치수 (W × L)</td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(dimsText)}</td></tr>
          <tr><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0; color: #475569;">온실 바닥면적</td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(areaText)}</td></tr>
          <tr><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0; color: #475569;">작물 배합 항목 수</td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${cropCount}건</td></tr>
        </table>

        <h3 style="margin: 0 0 10px; font-size: 14px; color: #0f4c5c;">2. 작성자 정보</h3>
        <table style="width: 100%; border-collapse: collapse; font-size: 13px; margin-bottom: 14px;">
          <tr><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0; width: 40%; color: #475569;">작성자 성명</td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0; font-weight: 600;">${escapeHtml(respondentName)}</td></tr>
          <tr><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0; color: #475569;">소속 기관/회사</td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(respondentOrg)}</td></tr>
          <tr><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0; color: #475569;">연락처</td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(respondentContact)}</td></tr>
          <tr><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0; color: #475569;">작성일</td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(respondentDate)}</td></tr>
        </table>

        <p style="margin: 0; font-size: 12px; color: #64748b;">
          전체 JSON 입력 데이터는 첨부된 <strong>${escapeHtml(safeFilename)}</strong> 파일을 확인해 주세요.
        </p>
      </div>
    </div>
  `;

  const jsonContent = JSON.stringify(payload, null, 2);
  const replyToEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(respondentContact)
    ? respondentContact
    : undefined;

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: senderEmail,
      to: [receiverEmail],
      ...(replyToEmail ? { replyTo: replyToEmail } : {}),
      subject,
      text: textSummary,
      html: htmlSummary,
      attachments: [
        {
          filename: safeFilename,
          content: Buffer.from(jsonContent, 'utf-8').toString('base64'),
          contentType: 'application/json'
        }
      ]
    });

    if (error) {
      return res.status(502).json({
        ok: false,
        error: error.message || 'Failed to send email via Resend.'
      });
    }

    return res.status(200).json({
      ok: true,
      id: data?.id || null,
      to: receiverEmail
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      error: err?.message || 'Unexpected error while sending email.'
    });
  }
}
