// Cloudflare Pages Function：POST /api/quote
// 收到估價單後，用 LINE Messaging API 推播通知到你自己的 LINE。
//
// 需要在 Cloudflare Pages 專案的「設定 → 變數和祕密」加上（類型選「祕密」）：
//   LINE_CHANNEL_ACCESS_TOKEN  官方帳號 Messaging API 的 Channel access token（長期）
//   LINE_NOTIFY_USER_ID        要接收通知的 LINE 使用者 ID（U 開頭，LINE Developers 頻道「Basic settings → Your user ID」）
// 選用：
//   ALLOWED_ORIGIN             允許送出表單的網址，預設 https://chenxu.jengi.tw

const MAX = { name: 60, company: 80, line: 60, phone: 30, email: 120, detail: 3000, budget: 40, timeline: 40, type: 40 };

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });

const clean = (v, max) => (typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max) : '');

export function validate(raw) {
  if (!raw || typeof raw !== 'object') return { error: 'invalid' };
  // 機器人防護：隱藏欄位有值，或打開頁面不到 3 秒就送出，一律當作垃圾訊息丟掉（回傳成功，不讓機器人知道）
  if (raw.website || (typeof raw.elapsed === 'number' && raw.elapsed < 3000)) return { spam: true };
  const d = {
    name: clean(raw.name, MAX.name),
    company: clean(raw.company, MAX.company),
    line: clean(raw.line, MAX.line),
    phone: clean(raw.phone, MAX.phone),
    email: clean(raw.email, MAX.email),
    detail: clean(raw.detail, MAX.detail),
    budget: clean(raw.budget, MAX.budget),
    timeline: clean(raw.timeline, MAX.timeline),
    types: Array.isArray(raw.types) ? raw.types.slice(0, 12).map((t) => clean(t, MAX.type)).filter(Boolean) : [],
    page: clean(raw.page, 200),
  };
  if (!d.name) return { error: '請填寫稱呼' };
  if (!d.line && !d.phone && !d.email) return { error: '請至少留一種聯絡方式' };
  if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) return { error: 'Email 格式不正確' };
  if (!d.types.length) return { error: '請選擇系統類型' };
  if (d.detail.length < 10) return { error: '需求說明太短' };
  return { data: d };
}

export function buildMessage(d, now = new Date()) {
  const time = now.toLocaleString('zh-TW', { timeZone: 'Asia/Taipei', hour12: false });
  const lines = [
    '📩 新的估價需求',
    `時間：${time}`,
    `稱呼：${d.name}${d.company ? `（${d.company}）` : ''}`,
    d.line ? `LINE：${d.line}` : null,
    d.phone ? `電話：${d.phone}` : null,
    d.email ? `Email：${d.email}` : null,
    `類型：${d.types.join('、')}`,
    `預算：${d.budget || '未定'}`,
    `時程：${d.timeline || '未定'}`,
    d.page ? `來源：${d.page}` : null,
    '',
    '需求說明：',
    d.detail,
  ].filter((l) => l !== null); // 去掉沒填的欄位
  // LINE 單則文字上限 5000 字
  return lines.join('\n').slice(0, 4900);
}

export async function onRequestPost({ request, env }) {
  const allowed = env.ALLOWED_ORIGIN || 'https://chenxu.jengi.tw';
  const origin = request.headers.get('Origin');
  if (origin && origin !== allowed && !origin.endsWith('.pages.dev')) return json({ ok: false, error: 'forbidden' }, 403);

  const len = Number(request.headers.get('Content-Length') || 0);
  if (len > 20000) return json({ ok: false, error: 'too large' }, 413);

  let raw;
  try { raw = await request.json(); } catch { return json({ ok: false, error: 'invalid json' }, 400); }

  const v = validate(raw);
  if (v.spam) return json({ ok: true });
  if (v.error) return json({ ok: false, error: v.error }, 400);

  if (!env.LINE_CHANNEL_ACCESS_TOKEN || !env.LINE_NOTIFY_USER_ID) {
    console.error('quote: LINE_CHANNEL_ACCESS_TOKEN / LINE_NOTIFY_USER_ID not set');
    return json({ ok: false, error: 'not configured' }, 500);
  }

  const res = await fetch('https://api.line.me/v2/bot/message/push', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${env.LINE_CHANNEL_ACCESS_TOKEN}` },
    body: JSON.stringify({ to: env.LINE_NOTIFY_USER_ID, messages: [{ type: 'text', text: buildMessage(v.data) }] }),
  });
  if (!res.ok) {
    console.error('quote: LINE push failed', res.status, await res.text().catch(() => ''));
    return json({ ok: false, error: 'notify failed' }, 502);
  }
  return json({ ok: true });
}
