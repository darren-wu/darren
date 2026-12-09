// 產生服務落地頁（/services/*/）與估價單（/quote/）。
// 網站本身是靜態 HTML，沒有 build 流程：改完這支檔案的內容後執行
//   node tools/build-pages.mjs
// 再把產生的 HTML 一起提交。
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://chenxu.jengi.tw';
const LINE_URL = 'https://line.me/R/ti/p/@895emuay';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---------------------------------------------------------------- 服務頁資料
// 案例內容只取自首頁已公開的代表案例，不新增未經確認的數字。
const services = [
  {
    slug: 'laravel',
    nav: 'Laravel 系統開發',
    title: 'Laravel 系統開發外包｜客製後台、API、SaaS｜晨序 網站系統',
    description: '15 年 PHP 經驗的 Laravel 接案工程師，承接客製後台、多租戶 SaaS、App 後端 API 與企業管理系統，從需求、開發到上線維護一人負責，免費需求諮詢。',
    eyebrow: 'Laravel 外包・PHP 全端接案',
    h1: '找 Laravel 工程師外包？<br>從需求到上線，<em>一個人負責到底</em>。',
    lead: '承接 Laravel 客製後台、多租戶 SaaS、App 後端 API 與企業管理系統。2010 年起寫 PHP，已有 30 多套系統正式上線，需求討論、開發、部署與維護都由我親自處理。',
    pains: [
      ['外包做到一半找不到人', '工作室人員流動，接手的人看不懂程式，問題越拖越久。我從需求到維護都親自負責，有問題直接找我。'],
      ['現成套裝軟體不合流程', '為了配合軟體改變作業方式，或靠 Excel 補洞。客製系統依你的流程設計，不必削足適履。'],
      ['不知道要花多少錢', '先免費訪談、整理功能清單，再依里程碑分期報價，每付一筆都看得到對應成果。'],
    ],
    features: [
      '客製管理後台：權限角色、多分店、報表與 Excel 匯入匯出',
      '多租戶 SaaS：平台總後台、店家後台與顧客端',
      'App 後端 API：RESTful、JWT／Sanctum 驗證、API 文件',
      '背景排程與佇列：Queue、Cron、大量資料批次處理',
      '第三方串接：金流、電子發票、簡訊、LINE、Google API',
      '部署與維運：VPS／雲端主機、備份、錯誤監控',
    ],
    cases: [
      ['門市營運 SaaS', '多產業門市預約 POS 系統', '多租戶架構，排班、請假與階梯式業績抽成自動計算薪資，可用 Excel 匯入舊資料。', '同一套系統服務美業、汽車美容、寵物店等產業。', ['Laravel', 'JWT', 'Pusher', 'S3']],
      ['手機遊戲後端', '多人派對手遊 API 與營運後台', 'JWT 驗證 API，企劃數值表 Excel 匯入，營運後台管理轉蛋、兌換碼、月卡與儲值。', '支撐完整營運功能，隨版本持續迭代。', ['Laravel', 'JWT', '金流']],
      ['健康電商', '精準營養問卷推薦電商平台', '可版本化的問卷引擎與推薦規則，整合優惠券與綠界金流訂單。', '同一架構已複製給多個品牌。', ['Laravel', 'ECPay', 'Vue']],
    ],
    price: { amt: '50,000', unit: '起', note: '客製系統依功能範圍報價，依里程碑分期付款。' },
    faqs: [
      ['Laravel 外包的費用怎麼計算？', '依功能範圍與串接數量估算。客製系統從 NT$50,000 起，會先免費整理功能清單，再提供分項報價與里程碑。'],
      ['可以接手別人寫一半的 Laravel 專案嗎？', '可以。會先閱讀程式與資料庫結構，評估現況與風險，再提出繼續開發或部分重構的建議。'],
      ['原始碼會交給我嗎？', '可選「交付原始碼」或「授權使用」兩種方案，報價不同，簽約前會說清楚。'],
      ['開發期間怎麼確認進度？', '依里程碑交付測試站，你可以直接操作，邊看邊調整，不必等到最後才驗收。'],
    ],
  },
  {
    slug: 'payment-integration',
    nav: '金流串接',
    title: '金流串接外包｜綠界、藍新、LINE Pay、電子發票｜晨序 網站系統',
    description: '專業金流串接：綠界 ECPay、藍新 NewebPay、LINE Pay、TapPay、MyPay，電子發票、超商物流與銀行代收自動扣款，新系統或既有網站皆可串接。',
    eyebrow: '金流・電子發票・物流串接',
    h1: '綠界、藍新、LINE Pay 串接，<br><em>交給串過十多種金流物流的人</em>。',
    lead: '串接過綠界、藍新、LINE Pay、TapPay、MyPay、中國信託等金流，以及電子發票、超商物流、銀行代收與自動扣款，累計十多種。新系統或既有的 PHP 網站都能加上。',
    pains: [
      ['付款成功但訂單沒更新', '背景通知沒處理好、重複通知沒防範，造成漏單或重複出貨。我會把回呼驗證、冪等處理與對帳一併做好。'],
      ['發票、物流還在手動處理', '每筆訂單手動開發票、建物流單，訂單一多就出錯。可以串成付款後自動開立、自動建單。'],
      ['想換金流或加付款方式', '既有網站要加 LINE Pay、Apple Pay 或分期付款，又怕動到原本的流程。'],
    ],
    features: [
      '信用卡、ATM 虛擬帳號、超商代碼、LINE Pay、Apple Pay',
      '定期定額與自動扣款，銀行代收扣款檔與回饋檔銷帳',
      '電子發票自動開立、作廢、折讓',
      '超商取貨與宅配物流單自動建立',
      '付款通知驗證、重複通知防護與每日對帳',
      '既有 PHP、Laravel、CakePHP 網站加掛金流',
    ],
    cases: [
      ['美業 SaaS 平台', '美髮美容產業雲端管理平台', '串接綠界、藍新、LINE Pay、TapPay 等金流與電子發票、超商物流，以佇列處理大量背景工作。', '同一核心支撐 4 個品牌站台與商城。', ['CakePHP', 'ECPay', 'NewebPay', 'LINE Pay', 'TapPay']],
      ['會員帳務', '協會互助與直銷會員帳務系統', '自動產生銀行代收與扣款檔，透過 FTP 取回回饋檔自動銷帳，PDF 帳單附條碼。', '最長一套已連續維運超過 15 年。', ['銀行代收', '自動扣款', 'TCPDF']],
      ['手機遊戲後端', '多人派對手遊 API 與營運後台', '遊戲內儲值串接綠界與藍新，搭配月卡與商城管理。', '儲值與活動功能隨版本持續迭代。', ['Laravel', 'ECPay', 'NewebPay']],
    ],
    price: { amt: '依需求', unit: '報價', note: '依金流家數、付款方式與既有系統狀況評估，需求諮詢與估價免費。' },
    faqs: [
      ['金流申請要我自己辦嗎？', '金流與電子發票的商店帳號需要以你的公司或個人名義申請，我會告訴你需要準備的資料，並協助設定後台與測試環境。'],
      ['既有網站不是你做的，也能串金流嗎？', '可以。只要是 PHP 開發的網站，會先評估程式結構，再提出串接方式與報價。'],
      ['串接要多久？', '單一金流加上訂單流程，通常幾週內可完成；若含電子發票、物流或定期扣款，會在報價時一併列出時程。'],
      ['上線後付款出問題怎麼辦？', '保固期內的程式錯誤免費修正，也可以選擇月維護方案，協助對帳與處理金流商的規格更新。'],
    ],
  },
  {
    slug: 'booking-pos',
    nav: '預約 POS 系統',
    title: '預約系統、POS 收銀、排班抽成系統開發｜晨序 網站系統',
    description: '為美髮、美容、汽車美容、寵物等門市開發線上預約、POS 收銀、儲值票券、員工排班與業績抽成薪資系統，可客製或多分店使用。',
    eyebrow: '門市預約・POS・排班抽成',
    h1: '預約、收銀、排班、抽成，<br><em>一套系統整合起來</em>。',
    lead: '門市的預約、儲值、庫存與員工抽成常分散在紙本、LINE 和 Excel。我做過美業雲端平台與多產業門市 POS SaaS，可以依你的店務流程客製，或延伸成多分店、多品牌系統。',
    pains: [
      ['預約靠 LINE 一則一則回', '客人問時段、改時間都要人工處理，忙起來就漏訊息。'],
      ['月底算抽成算到半夜', '階梯式抽成、指定設計師、產品銷售獎金混在一起，用 Excel 算容易出錯。'],
      ['儲值、票券對不起來', '客人的儲值金、課程票券剩多少，要翻好幾本帳才知道。'],
    ],
    features: [
      '線上預約：依服務、人員、時段預約，自動提醒',
      'POS 收銀：多種付款方式、電子發票、日結報表',
      '儲值金與票券：餘額、使用紀錄、到期提醒',
      '員工排班與請假，業績抽成自動計算薪資',
      '顧客管理：消費紀錄、回訪提醒、行銷名單',
      '多分店、多品牌，Excel 一次匯入舊資料',
    ],
    cases: [
      ['門市營運 SaaS', '多產業門市預約 POS 系統', '平台總後台、店家後台與顧客端；排班、請假與階梯式業績抽成自動計算薪資。', '同一套系統服務美業、汽車美容、寵物店等不同產業。', ['Laravel', 'JWT', 'Pusher', 'S3']],
      ['美業 SaaS 平台', '美髮美容產業雲端管理平台', '同時處理預約、收銀、行銷與多種付款方式，並支撐多個品牌站台與商城。', '同一核心支撐 4 個品牌站台。', ['CakePHP', 'MySQL', 'Redis']],
    ],
    price: { amt: '50,000', unit: '起', note: '依功能模組與分店數報價，可先從預約與收銀做起，之後再擴充。' },
    faqs: [
      ['只要線上預約功能也可以嗎？', '可以。可以先做預約與提醒，之後再依需求加上收銀、儲值或排班，系統會預留擴充空間。'],
      ['可以串 LINE 讓客人直接預約嗎？', '可以透過 LINE 官方帳號與 LIFF 讓客人在 LINE 裡預約，並用 LINE 發送預約提醒。'],
      ['舊的顧客資料能匯入嗎？', '可以，支援用 Excel 一次匯入顧客、商品與儲值餘額，上線前會先在測試站確認資料正確。'],
      ['抽成規則很複雜也能算嗎？', '階梯式抽成、指定與非指定、產品與服務分開計算都做過，會先把規則整理清楚再寫進系統。'],
    ],
  },
  {
    slug: 'php-maintenance',
    nav: 'PHP 舊系統維護',
    title: 'PHP 舊系統維護、接手、升級｜Laravel／CakePHP／原生 PHP｜晨序 網站系統',
    description: '原本的工程師離職、外包商找不到人？接手既有 PHP 系統：除錯、加功能、效能優化、弱點掃描修補、升級 PHP 版本或逐步翻新到 Laravel，月維護 NT$500 起。',
    eyebrow: '舊系統接手・維護・升級',
    h1: '原本的工程師不在了？<br><em>舊 PHP 系統我來接手</em>。',
    lead: 'Laravel、CakePHP、原生 PHP 都能接手。先評估程式現況與風險，再決定要維持、修補，還是逐步翻新。我維護過最久的一套系統已連續運作超過 15 年。',
    pains: [
      ['系統出錯沒人能修', '原本的工程師離職、外包商不回訊息，系統一出問題就只能停擺。'],
      ['主機要升級，程式跑不動', '主機商要求升級 PHP 版本，舊程式一升級就壞，不敢動。'],
      ['弱點掃描報告一大串', '被要求修補資安弱點，卻不知道從哪裡開始。'],
    ],
    features: [
      '程式現況評估：架構、資料庫、風險與修繕建議',
      '除錯、加功能、調整報表與流程',
      '升級 PHP 版本，或逐步翻新到新版 Laravel',
      '弱點掃描修補：SQL Injection、XSS、權限漏洞',
      '效能優化：慢查詢、索引、快取',
      '主機搬遷、網域與 SSL、定期備份',
    ],
    cases: [
      ['會員帳務', '協會互助與直銷會員帳務系統', '從 2010 年開始建置，持續加入銀行代收、帳單與簡訊等功能。', '最長一套已連續維運超過 15 年，累計 6 個以上單位導入。', ['原生 PHP', 'Laravel']],
      ['大專院校', '國立大學人力網・人事經費系統', '敘薪與經費規則隨法規每年調整，新增模組並重整程式寫作規範。', '連續 5 年承接開發與年度維護。', ['PHP', 'MySQL', '年度維護合約']],
      ['教育行政', '教育平台開發與維運', '教師專業發展平台、學習歷程平台的維運與弱點掃描修補。', '2015–2020 年持續維運。', ['PHP', '弱點掃描修補']],
    ],
    price: { amt: '500', unit: '起／月', note: '月維護含主機與 SSL 管理、定期備份、安全更新與小幅調整；功能開發另行報價。' },
    faqs: [
      ['沒有文件、沒有原始碼說明也能接嗎？', '可以。會先閱讀程式與資料庫，整理出系統架構與風險清單，必要時補上基本文件，讓之後的維護不再依賴特定人。'],
      ['一定要重寫成 Laravel 嗎？', '不一定。多數情況先修補與穩定現有系統，再依預算逐步把重要模組翻新，避免一次重寫的風險。'],
      ['月維護包含哪些內容？', '主機、網域與 SSL 管理，定期備份與安全更新，以及小幅內容與功能調整。較大的功能開發會另外報價。'],
      ['可以只修一次就好嗎？', '可以，單次除錯或加功能都能接，會先評估並報價，確認後再動工。'],
    ],
  },
  {
    slug: 'line-integration',
    nav: 'LINE 串接',
    title: 'LINE 官方帳號串接開發｜Messaging API、LINE Login、LIFF、LINE Pay｜晨序 網站系統',
    description: '把 LINE 官方帳號接上你的系統：Messaging API 自動通知、LINE Login 會員登入、LIFF 預約與表單、LINE Pay 付款，讓客人不用下載 App 就能完成服務。',
    eyebrow: 'LINE 官方帳號・API 串接',
    h1: '讓 LINE 官方帳號<br><em>接上你的系統</em>。',
    lead: '客人都在 LINE 上，與其另外做 App，不如讓預約、查詢、付款與通知直接在 LINE 裡完成。我會把 LINE 和你的會員、訂單或預約系統串在一起。',
    pains: [
      ['通知全靠人工傳', '訂單出貨、預約提醒、繳費通知都要一則一則手動發。'],
      ['會員要另外註冊', '客人懶得填資料註冊，會員數一直上不去。'],
      ['官方帳號只用來群發', '好友加了不少，但除了發優惠訊息，沒有真正接進營運流程。'],
    ],
    features: [
      'Messaging API：訂單、預約、繳費等事件自動推播',
      'LINE Login：一鍵登入，自動綁定既有會員',
      'LIFF：在 LINE 裡開啟預約、表單、會員卡頁面',
      'LINE Pay：線上付款與退款',
      '關鍵字與選單互動：查詢訂單、預約時段',
      '與既有 PHP／Laravel 系統整合',
    ],
    cases: [
      ['美業 SaaS 平台', '美髮美容產業雲端管理平台', '預約、收銀與行銷整合，付款方式包含 LINE Pay。', '同一核心支撐 4 個品牌站台與商城。', ['LINE Pay', 'CakePHP']],
      ['門市營運 SaaS', '多產業門市預約 POS 系統', '平台後台、店家後台與顧客端分離，適合延伸 LINE 預約與提醒。', '同一套系統服務多種產業門市。', ['Laravel', 'Pusher']],
    ],
    price: { amt: '依需求', unit: '報價', note: '依串接功能與既有系統狀況報價；可以從單一自動通知開始，費用較低。' },
    faqs: [
      ['推播訊息要錢嗎？', 'LINE 官方帳號依方案有每月免費訊息則數，超過才需要付費。我會依你的發送量建議適合的方案與發送方式。'],
      ['需要先有 LINE 官方帳號嗎？', '需要。官方帳號免費申請，我可以協助開通 Messaging API 與相關設定。'],
      ['可以接到我現有的系統嗎？', '只要系統是 PHP 開發，或有可串接的 API，都可以評估串接方式。'],
      ['LIFF 和做一個 App 差在哪？', 'LIFF 是在 LINE 裡開啟的網頁，客人不用下載 App、也不用另外註冊，開發與維護成本都比 App 低。'],
    ],
  },
];

// ---------------------------------------------------------------- 共用版面
const LOGO = `<svg class="logo" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="lgBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5b67e6"/><stop offset="1" stop-color="#3f48c2"/></linearGradient><linearGradient id="lgSun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc07a"/><stop offset="1" stop-color="#f07f3c"/></linearGradient><clipPath id="lgClip"><rect width="40" height="24"/></clipPath></defs><rect width="40" height="40" rx="11" fill="url(#lgBg)"/><circle cx="20" cy="22" r="9" fill="url(#lgSun)" clip-path="url(#lgClip)"/><rect x="8" y="24.5" width="24" height="2.6" rx="1.3" fill="#fff"/><rect x="11" y="29" width="18" height="2.6" rx="1.3" fill="#fff" opacity=".75"/><rect x="14" y="33.5" width="12" height="2.6" rx="1.3" fill="#fff" opacity=".5"/></svg>`;
const LINE_ICON = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3C6.5 3 2 6.6 2 11c0 3.9 3.5 7.2 8.3 7.9.3.1.8.2.9.5.1.3.1.7 0 1l-.1.9c0 .3-.2 1 .9.5s5.9-3.5 8-6C21.4 14.3 22 12.7 22 11c0-4.4-4.5-8-10-8z"/></svg>`;

function layout({ path, title, description, jsonLd = [], body, noindex = false, extraHead = '' }) {
  const url = SITE + path;
  return `<!doctype html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
${noindex ? '<meta name="robots" content="noindex">\n' : ''}<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:site_name" content="晨序 網站系統">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:locale" content="zh_TW">
<meta property="og:image" content="${SITE}/img/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" sizes="48x48" href="/img/icon-48.png">
<link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
<meta name="theme-color" content="#4f5bd5">
${jsonLd.map((d) => `<script type="application/ld+json">${JSON.stringify(d)}</script>`).join('\n')}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;700;900&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/site.css">
<script>try{var s=localStorage.getItem('theme');if(s)document.documentElement.setAttribute('data-theme',s)}catch(e){}</script>
${extraHead}</head>
<body>
<header class="nav">
  <div class="wrap">
    <a class="brand" href="/">${LOGO}晨序 <span>網站系統</span></a>
    <nav class="links" aria-label="主選單">
      <a href="/#services">服務項目</a>
      <a href="/#pricing">報價參考</a>
      <a href="/#work">代表案例</a>
      <a href="/#faq">常見問題</a>
    </nav>
    <a class="btn primary sm" href="/quote/">免費估價</a>
  </div>
</header>
<main>
${body}
</main>
<footer>
  <div class="wrap cols">
    <div>© ${new Date().getFullYear()} 晨序 網站系統 · PHP 全端接案</div>
    <nav aria-label="服務">
${services.map((s) => `      <a href="/services/${s.slug}/">${s.nav}</a>`).join('\n')}
      <a href="/quote/">線上估價</a>
    </nav>
  </div>
</footer>
<a class="fab-line" href="${LINE_URL}" target="_blank" rel="noopener" aria-label="用 LINE 詢問">${LINE_ICON} LINE 詢問</a>
</body>
</html>
`;
}

function contactBlock(topic) {
  return `<section>
  <div class="wrap">
    <div class="contact">
      <h2>想聊聊你的${esc(topic)}需求？</h2>
      <p>填寫線上估價單，或直接用 LINE 傳訊息，通常一個工作天內回覆。需求諮詢與估價免費。</p>
      <div class="row">
        <a class="btn primary lg" href="/quote/?type=${encodeURIComponent(topic)}">填寫免費估價單 →</a>
        <a class="btn ghost lg" href="${LINE_URL}" target="_blank" rel="noopener">LINE 直接詢問</a>
      </div>
    </div>
  </div>
</section>`;
}

function servicePage(s) {
  const path = `/services/${s.slug}/`;
  const jsonLd = [
    {
      '@context': 'https://schema.org', '@type': 'Service', name: s.nav, serviceType: s.nav,
      description: s.description, areaServed: { '@type': 'Country', name: '台灣' },
      provider: { '@type': 'Organization', name: '晨序 網站系統', url: SITE + '/' }, url: SITE + path,
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: '首頁', item: SITE + '/' },
        { '@type': 'ListItem', position: 2, name: '服務項目', item: SITE + '/#services' },
        { '@type': 'ListItem', position: 3, name: s.nav, item: SITE + path },
      ],
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: s.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    },
  ];
  const body = `<div class="phero">
  <div class="wrap">
    <div class="crumb"><a href="/">首頁</a> › <a href="/#services">服務項目</a> › ${esc(s.nav)}</div>
    <span class="eyebrow">${esc(s.eyebrow)}</span>
    <h1>${s.h1}</h1>
    <p class="lead">${esc(s.lead)}</p>
    <div class="cta">
      <a class="btn primary lg" href="/quote/?type=${encodeURIComponent(s.nav)}">免費估價 →</a>
      <a class="btn line lg" href="${LINE_URL}" target="_blank" rel="noopener">${LINE_ICON} LINE 詢問</a>
    </div>
  </div>
</div>

<section class="band">
  <div class="wrap">
    <div class="sec-head"><div class="k">PROBLEMS</div><h2>你是不是也遇到這些狀況？</h2></div>
    <div class="grid c3">
${s.pains.map(([h, p]) => `      <div class="card"><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('\n')}
    </div>
  </div>
</section>

<section>
  <div class="wrap">
    <div class="sec-head"><div class="k">WHAT I DO</div><h2>可以幫你做的事</h2></div>
    <ul class="checks grid c2">
${s.features.map((f) => `      <li>${esc(f)}</li>`).join('\n')}
    </ul>
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div class="sec-head"><div class="k">CASE STUDIES</div><h2>相關實績</h2><p>皆為實際上線的商業專案，因保密協議不公開客戶名稱，洽談時可提供系統展示。</p></div>
    <div class="grid c3">
${s.cases.map(([cat, h, p, res, tags]) => `      <article class="card case"><div class="cat">${esc(cat)}</div><h3>${esc(h)}</h3><p>${esc(p)}</p><div class="res">${esc(res)}</div><div class="tags">${tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div></article>`).join('\n')}
    </div>
  </div>
</section>

<section>
  <div class="wrap">
    <div class="sec-head"><div class="k">PRICING</div><h2>費用參考</h2></div>
    <div class="price-box">
      <div><div class="amt">${/\d/.test(s.price.amt) ? 'NT$ ' : ''}<b>${esc(s.price.amt)}</b> ${esc(s.price.unit)}</div><p>${esc(s.price.note)}</p></div>
      <a class="btn primary" href="/quote/?type=${encodeURIComponent(s.nav)}">取得免費估價 →</a>
    </div>
    <div class="sec-head" style="margin-top:56px"><div class="k">PROCESS</div><h2>合作流程</h2></div>
    <div class="grid c2 steps" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">
      <div class="card"><h3>需求訪談</h3><p>免費線上會議，了解你的流程與痛點。</p></div>
      <div class="card"><h3>規劃與報價</h3><p>整理功能清單、時程與分期報價。</p></div>
      <div class="card"><h3>開發與驗收</h3><p>依里程碑交付測試站，邊做邊調整。</p></div>
      <div class="card"><h3>上線與維護</h3><p>協助部署，提供保固與維護方案。</p></div>
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap narrow">
    <div class="sec-head"><div class="k">FAQ</div><h2>常見問題</h2></div>
    <div class="faq">
${s.faqs.map(([q, a]) => `      <details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n')}
    </div>
    <div class="sec-head" style="margin:48px 0 16px"><h2 style="font-size:20px">其他服務</h2></div>
    <div class="related">
${services.filter((o) => o.slug !== s.slug).map((o) => `      <a href="/services/${o.slug}/">${o.nav}</a>`).join('\n')}
      <a href="/">回首頁看全部服務</a>
    </div>
  </div>
</section>

${contactBlock(s.nav)}`;
  return layout({ path, title: s.title, description: s.description, jsonLd, body });
}

// ---------------------------------------------------------------- 估價單
function quotePage() {
  const types = [...services.map((s) => s.nav), '企業管理系統', '形象官網', 'App 後端 API', '其他'];
  const body = `<div class="phero">
  <div class="wrap narrow">
    <div class="crumb"><a href="/">首頁</a> › 線上估價</div>
    <span class="eyebrow">免費估價・一個工作天內回覆</span>
    <h1>告訴我你想做什麼，<br><em>我幫你估價與規劃</em>。</h1>
    <p class="lead">寫得越具體，估價越準確；不確定的地方空著也沒關係，我會再跟你確認。</p>
  </div>
</div>
<section style="padding-top:8px">
  <div class="wrap narrow">
    <div class="card" id="quoteCard">
      <form class="form" id="quoteForm" novalidate>
        <div class="two">
          <div class="field"><label for="f-name">怎麼稱呼你<span class="req">*</span></label><input type="text" id="f-name" name="name" maxlength="60" autocomplete="name" required></div>
          <div class="field"><label for="f-company">公司／店名 <span class="hint">（選填）</span></label><input type="text" id="f-company" name="company" maxlength="80" autocomplete="organization"></div>
        </div>
        <div class="field">
          <label>聯絡方式<span class="req">*</span> <span class="hint">至少填一項</span></label>
          <div class="two">
            <input type="text" name="line" maxlength="60" placeholder="LINE ID" aria-label="LINE ID">
            <input type="tel" name="phone" maxlength="30" placeholder="電話" aria-label="電話" autocomplete="tel">
          </div>
          <input type="email" name="email" maxlength="120" placeholder="Email" aria-label="Email" autocomplete="email">
        </div>
        <fieldset class="field">
          <legend>想做的系統<span class="req">*</span> <span class="hint">可複選</span></legend>
          <div class="chips">
${types.map((t) => `            <label><input type="checkbox" name="types" value="${esc(t)}">${esc(t)}</label>`).join('\n')}
          </div>
        </fieldset>
        <div class="field"><label for="f-detail">需求說明<span class="req">*</span></label><textarea id="f-detail" name="detail" maxlength="3000" required placeholder="例：美容院兩家分店，想讓客人在 LINE 預約，並自動計算美容師抽成。目前預約用 LINE 一則一則回，抽成用 Excel 算。"></textarea></div>
        <div class="two">
          <div class="field"><label for="f-budget">預算範圍</label><select id="f-budget" name="budget"><option value="">還不確定</option><option>NT$ 5 萬以下</option><option>NT$ 5～15 萬</option><option>NT$ 15～30 萬</option><option>NT$ 30 萬以上</option></select></div>
          <div class="field"><label for="f-when">希望上線時間</label><select id="f-when" name="timeline"><option value="">還不確定</option><option>1 個月內</option><option>1～3 個月</option><option>3～6 個月</option><option>半年以上</option></select></div>
        </div>
        <div class="hp" aria-hidden="true"><label>請勿填寫<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
        <div class="msg err" id="formErr" hidden></div>
        <button class="btn primary lg" type="submit" id="submitBtn">送出估價需求 →</button>
        <p class="privacy">你填寫的資料只用於回覆這次的詢問，不會提供給第三方。</p>
      </form>
      <div class="done" id="doneBox" hidden>
        <h2>收到了，謝謝你！</h2>
        <p>我會在一個工作天內用你留下的聯絡方式回覆。<br>想更快聊，也可以直接加 LINE 傳訊息給我。</p>
        <a class="btn line lg" href="${LINE_URL}" target="_blank" rel="noopener">${LINE_ICON} 加入 LINE 好友</a>
      </div>
    </div>
  </div>
</section>
<script>
(function(){
  var form = document.getElementById('quoteForm'), err = document.getElementById('formErr'),
      btn = document.getElementById('submitBtn'), started = Date.now();
  // 從服務頁帶入 ?type=，預先勾選對應項目
  var pre = new URLSearchParams(location.search).get('type');
  if (pre) form.querySelectorAll('input[name=types]').forEach(function(c){ if (c.value === pre) c.checked = true; });
  function showErr(m){ err.textContent = m; err.hidden = false; err.scrollIntoView({block:'center', behavior:'smooth'}); }
  form.addEventListener('submit', function(e){
    e.preventDefault(); err.hidden = true;
    var fd = new FormData(form);
    var data = {
      name: (fd.get('name')||'').trim(), company: (fd.get('company')||'').trim(),
      line: (fd.get('line')||'').trim(), phone: (fd.get('phone')||'').trim(), email: (fd.get('email')||'').trim(),
      types: fd.getAll('types'), detail: (fd.get('detail')||'').trim(),
      budget: fd.get('budget')||'', timeline: fd.get('timeline')||'',
      website: fd.get('website')||'', elapsed: Date.now() - started, page: document.referrer || ''
    };
    if (!data.name) return showErr('請填寫你的稱呼。');
    if (!data.line && !data.phone && !data.email) return showErr('請至少留一種聯絡方式（LINE、電話或 Email）。');
    if (!data.types.length) return showErr('請勾選想做的系統類型。');
    if (data.detail.length < 10) return showErr('需求說明請再多寫一點（至少 10 個字）。');
    btn.disabled = true; btn.textContent = '送出中…';
    fetch('/api/quote', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(data) })
      .then(function(r){ return r.json().catch(function(){ return {}; }).then(function(j){ return {ok:r.ok, j:j}; }); })
      .then(function(res){
        if (!res.ok || !res.j.ok) throw new Error(res.j.error || 'send failed');
        form.hidden = true; document.getElementById('doneBox').hidden = false;
        document.getElementById('quoteCard').scrollIntoView({block:'start', behavior:'smooth'});
      })
      .catch(function(){
        btn.disabled = false; btn.textContent = '送出估價需求 →';
        showErr('送出失敗，請稍後再試，或直接用 LINE（@895emuay）或 Email（boy0039@gmail.com）聯絡我。');
      });
  });
})();
</script>`;
  return layout({
    path: '/quote/', title: '免費線上估價｜晨序 網站系統',
    description: '填寫需求就能取得免費估價：客製系統、Laravel 外包、金流串接、預約 POS、舊系統維護與 LINE 串接，一個工作天內回覆。',
    body,
  });
}

// ---------------------------------------------------------------- 輸出
function out(rel, html) {
  const file = join(ROOT, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  console.log('wrote', rel);
}
for (const s of services) out(`services/${s.slug}/index.html`, servicePage(s));
out('quote/index.html', quotePage());

// sitemap：首頁 + 服務頁 + 估價單（/line/ 是轉址頁，不收錄）
const today = new Date().toISOString().slice(0, 10);
const urls = ['/', ...services.map((s) => `/services/${s.slug}/`), '/quote/'];
out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url>\n    <loc>${SITE}${u}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`).join('\n')}
</urlset>
`);
