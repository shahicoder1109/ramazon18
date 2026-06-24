import { useState, useEffect } from "react";

// ─── DATA ───────────────────────────────────────────────────────────
const RAMAZON_DAYS = [
  { kun:1,  sana:"18-Fevral (Chorshanba)", sahar:"05:36", bomdod:"05:41", peshin:"12:36", asr:"15:35", shom:"18:01", iftor:"18:03", xufton:"19:27", tarovih:"19:42" },
  { kun:2,  sana:"19-Fevral (Payshanba)",  sahar:"05:34", bomdod:"05:39", peshin:"12:36", asr:"15:36", shom:"18:02", iftor:"18:04", xufton:"19:28", tarovih:"19:43" },
  { kun:3,  sana:"20-Fevral (Juma)",       sahar:"05:33", bomdod:"05:38", peshin:"12:36", asr:"15:37", shom:"18:03", iftor:"18:05", xufton:"19:29", tarovih:"19:44" },
  { kun:4,  sana:"21-Fevral (Shanba)",     sahar:"05:32", bomdod:"05:37", peshin:"12:36", asr:"15:37", shom:"18:05", iftor:"18:07", xufton:"19:30", tarovih:"19:45" },
  { kun:5,  sana:"22-Fevral (Yakshanba)",  sahar:"05:30", bomdod:"05:35", peshin:"12:36", asr:"15:38", shom:"18:06", iftor:"18:08", xufton:"19:31", tarovih:"19:46" },
  { kun:6,  sana:"23-Fevral (Dushanba)",   sahar:"05:29", bomdod:"05:34", peshin:"12:36", asr:"15:39", shom:"18:07", iftor:"18:09", xufton:"19:32", tarovih:"19:47" },
  { kun:7,  sana:"24-Fevral (Seshanba)",   sahar:"05:28", bomdod:"05:33", peshin:"12:36", asr:"15:40", shom:"18:08", iftor:"18:10", xufton:"19:33", tarovih:"19:48" },
  { kun:8,  sana:"25-Fevral (Chorshanba)", sahar:"05:26", bomdod:"05:31", peshin:"12:35", asr:"15:41", shom:"18:09", iftor:"18:11", xufton:"19:34", tarovih:"19:49" },
  { kun:9,  sana:"26-Fevral (Payshanba)",  sahar:"05:25", bomdod:"05:30", peshin:"12:35", asr:"15:41", shom:"18:10", iftor:"18:12", xufton:"19:36", tarovih:"19:51" },
  { kun:10, sana:"27-Fevral (Juma)",       sahar:"05:23", bomdod:"05:28", peshin:"12:35", asr:"15:42", shom:"18:12", iftor:"18:14", xufton:"19:37", tarovih:"19:52" },
  { kun:11, sana:"28-Fevral (Shanba)",     sahar:"05:22", bomdod:"05:27", peshin:"12:35", asr:"15:43", shom:"18:13", iftor:"18:15", xufton:"19:38", tarovih:"19:53" },
  { kun:12, sana:"1-Mart (Yakshanba)",     sahar:"05:21", bomdod:"05:26", peshin:"12:35", asr:"15:44", shom:"18:14", iftor:"18:16", xufton:"19:39", tarovih:"19:54" },
  { kun:13, sana:"2-Mart (Dushanba)",      sahar:"05:19", bomdod:"05:24", peshin:"12:35", asr:"15:44", shom:"18:15", iftor:"18:17", xufton:"19:40", tarovih:"19:55" },
  { kun:14, sana:"3-Mart (Seshanba)",      sahar:"05:18", bomdod:"05:23", peshin:"12:34", asr:"15:45", shom:"18:16", iftor:"18:18", xufton:"19:41", tarovih:"19:56" },
  { kun:15, sana:"4-Mart (Chorshanba)",    sahar:"05:16", bomdod:"05:21", peshin:"12:34", asr:"15:46", shom:"18:17", iftor:"18:19", xufton:"19:42", tarovih:"19:57" },
  { kun:16, sana:"5-Mart (Payshanba)",     sahar:"05:14", bomdod:"05:19", peshin:"12:34", asr:"15:47", shom:"18:18", iftor:"18:20", xufton:"19:43", tarovih:"19:58" },
  { kun:17, sana:"6-Mart (Juma)",          sahar:"05:13", bomdod:"05:18", peshin:"12:34", asr:"15:47", shom:"18:19", iftor:"18:21", xufton:"19:44", tarovih:"19:59" },
  { kun:18, sana:"7-Mart (Shanba)",        sahar:"05:11", bomdod:"05:16", peshin:"12:33", asr:"15:48", shom:"18:20", iftor:"18:22", xufton:"19:45", tarovih:"20:00" },
  { kun:19, sana:"8-Mart (Yakshanba)",     sahar:"05:10", bomdod:"05:15", peshin:"12:33", asr:"15:49", shom:"18:21", iftor:"18:23", xufton:"19:46", tarovih:"20:01" },
  { kun:20, sana:"9-Mart (Dushanba)",      sahar:"05:08", bomdod:"05:13", peshin:"12:33", asr:"15:49", shom:"18:23", iftor:"18:25", xufton:"19:48", tarovih:"20:03" },
  { kun:21, sana:"10-Mart (Seshanba)",     sahar:"05:07", bomdod:"05:12", peshin:"12:33", asr:"15:50", shom:"18:24", iftor:"18:26", xufton:"19:49", tarovih:"20:04" },
  { kun:22, sana:"11-Mart (Chorshanba)",   sahar:"05:05", bomdod:"05:10", peshin:"12:32", asr:"15:50", shom:"18:25", iftor:"18:27", xufton:"19:50", tarovih:"20:05" },
  { kun:23, sana:"12-Mart (Payshanba)",    sahar:"05:03", bomdod:"05:08", peshin:"12:32", asr:"15:51", shom:"18:26", iftor:"18:28", xufton:"19:51", tarovih:"20:06" },
  { kun:24, sana:"13-Mart (Juma)",         sahar:"05:02", bomdod:"05:07", peshin:"12:32", asr:"15:52", shom:"18:27", iftor:"18:29", xufton:"19:52", tarovih:"20:07" },
  { kun:25, sana:"14-Mart (Shanba)",       sahar:"05:00", bomdod:"05:05", peshin:"12:32", asr:"15:52", shom:"18:28", iftor:"18:30", xufton:"19:53", tarovih:"20:08" },
  { kun:26, sana:"15-Mart (Yakshanba)",    sahar:"04:58", bomdod:"05:03", peshin:"12:31", asr:"15:53", shom:"18:29", iftor:"18:31", xufton:"19:54", tarovih:"20:09" },
  { kun:27, sana:"16-Mart (Dushanba)",     sahar:"04:56", bomdod:"05:01", peshin:"12:31", asr:"15:53", shom:"18:30", iftor:"18:32", xufton:"19:55", tarovih:"20:10" },
  { kun:28, sana:"17-Mart (Seshanba)",     sahar:"04:55", bomdod:"05:00", peshin:"12:31", asr:"15:54", shom:"18:31", iftor:"18:33", xufton:"19:56", tarovih:"20:11" },
  { kun:29, sana:"18-Mart (Chorshanba)",   sahar:"04:53", bomdod:"04:58", peshin:"12:31", asr:"15:54", shom:"18:32", iftor:"18:34", xufton:"19:58", tarovih:"20:13" },
  { kun:30, sana:"19-Mart (Payshanba)",    sahar:"04:51", bomdod:"04:56", peshin:"12:30", asr:"15:55", shom:"18:33", iftor:"18:35", xufton:"19:59", tarovih:"20:14" },
];

const QURON_DATA = [
  {k:1,j:"1",s:"Al-Fotiha, Al-Baqara (1–141)"},
  {k:2,j:"2",s:"Al-Baqara (142–252)"},
  {k:3,j:"3",s:"Al-Baqara (253–286), Al-Imron (1–91)"},
  {k:4,j:"4",s:"Al-Imron (92–200), An-Niso (1–23)"},
  {k:5,j:"5",s:"An-Niso (24–147)"},
  {k:6,j:"6",s:"An-Niso (148–176), Al-Moida (1–81)"},
  {k:7,j:"7",s:"Al-Moida (82–120), Al-An'om (1–110)"},
  {k:8,j:"8",s:"Al-An'om (111–165), Al-A'rof (1–87)"},
  {k:9,j:"9",s:"Al-A'rof (88–206), Al-Anfol (1–40)"},
  {k:10,j:"10",s:"Al-Anfol (41–75), At-Tavba (1–92)"},
  {k:11,j:"11",s:"At-Tavba (93–129), Yunus (1–109)"},
  {k:12,j:"12",s:"Hud (1–123), Yusuf (1–52)"},
  {k:13,j:"13",s:"Yusuf (53–111), Ar-Ra'd, Ibrohim, Al-Hijr"},
  {k:14,j:"14",s:"An-Nahl (1–128)"},
  {k:15,j:"15",s:"Al-Kahf (1–74) va boshqalar"},
  {k:16,j:"16",s:"Al-Kahf (75–110), Maryam, Toha (1–135)"},
  {k:17,j:"17",s:"Toha (136+), Al-Anbiyo, Al-Haj (1–78)"},
  {k:18,j:"18",s:"Al-Muminun, An-Nur, Al-Furqon (1–20)"},
  {k:19,j:"19",s:"Al-Furqon (21–77), Ash-Shuaro, An-Naml (1–55)"},
  {k:20,j:"20",s:"An-Naml (56–93), Al-Qasas, Al-Ankabut (1–44)"},
  {k:21,j:"21",s:"Al-Ankabut (45–69), Ar-Rum, Luqmon, As-Sajda, Al-Ahzob (1–30)"},
  {k:22,j:"22",s:"Al-Ahzob (31–73), Saba, Fotir (1–45)"},
  {k:23,j:"23",s:"Yo Sin, As-Soffot, Sod, Az-Zumar (1–31)"},
  {k:24,j:"24",s:"Az-Zumar (32–75), G'ofir (1–85)"},
  {k:25,j:"25",s:"Fussilat, Ash-Shuro (1–53)"},
  {k:26,j:"26",s:"Az-Zuxruf, Ad-Duxon, Al-Josiya, Al-Ahqof (1–35)"},
  {k:27,j:"27",s:"Muhammad, Al-Fath, Al-Hujurot, Qof, Az-Zoriyot"},
  {k:28,j:"28",s:"At-Tur, An-Najm, Al-Qamar, Ar-Rohmon, Al-Voqia, Al-Hadid"},
  {k:29,j:"29",s:"Al-Mujodala dan Al-Mursalot"},
  {k:30,j:"30",s:"An-Naba'dan An-Nos (oxirigacha)"},
];

const SAVOB_ITEMS = [
  "🕌 5 vaqt namozni o'z vaqtida o'qish",
  "📖 Qur'on tilovat qilish (1 juz)",
  "💰 Sadaqa berish",
  "🫂 Silai rahm — qarindoshlarni ziyorat",
  "🌙 Tahajjud namozi o'qish",
  "🍽️ Birovni iftorga taklif qilish",
  "🤲 Ko'p istag'for aytish",
  "🌟 Tasbeh aytish (33×3)",
  "📚 Islomiy kitob o'qish",
  "🏥 Kasallarni ko'rishga borish",
  "🤝 Kimgadir yordam berish",
  "🗣️ G'iybat va yolg'ondan saqlanish",
];

const ESLATMALAR = [
  { icon:"🌙", title:"Qadr Kechasi", text:"27-kuni kechasi — ming oydan afzal Qadr kechasi. Shu kechani ibodatda o'tkaz!" },
  { icon:"⭐", title:"Tarovih Namozi", text:"Tarovih namozini masjidda jamoa bilan o'qish afzal. Har kuni kechqurun." },
  { icon:"🌴", title:"Xurmo bilan Iftor", text:"Iftor qilishni xurmo yoki suv bilan boshlash — Payg'ambarimizning sunnatidir." },
  { icon:"💵", title:"Zakotul-Fitr", text:"Ramazon oxirida zakotul-fitr berish farz. Ro'za tutgan har bir kishi uchun beriladi." },
  { icon:"🤲", title:"Ko'p Duo Qilish", text:"Iftor oldidan qilingan duo rad etilmaydi — eng qimmatli dua vaqti!" },
  { icon:"📿", title:"Zikr va Tasbeh", text:"SubhanAlloh, Alhamdulillah, AllohuAkbar — 33 martadan kuniga aytish katta savob." },
  { icon:"🚫", title:"Ro'za Odobi", text:"G'iybat, yolg'on, qo'pol so'zlar ro'zaning savobi ketishiga sabab bo'ladi." },
  { icon:"🍽️", title:"Saharlik Muhim", text:"Saharlik yeb qo'ying, unda baraka bor. Payg'ambarimiz saharlikni tark qilmaganlar." },
  { icon:"💝", title:"Sadaqa Savob", text:"Ramazonda sadaqa berish oddiy vaqtga nisbatan ko'proq savob beradi." },
  { icon:"🏡", title:"Oila Bilan", text:"Ramazonda oila bilan birga iftor qilish, birga namoz o'qish — ulkan ne'mat." },
  { icon:"📖", title:"Qur'on Xatmi", text:"Har kuni 1 juz tilovati — 30 kunda butun Qur'onni xatm qilasiz!" },
  { icon:"☪️", title:"Laylatul Qadr", text:"Ramazonning oxirgi o'n kunida, toq kechalarda Qadr kechasi qidiring." },
];

const DAFTAR_IBODATLAR = [
  "🕌 Bomdod namozi","🕌 Peshin namozi","🕌 Asr namozi",
  "🕌 Shom namozi","🕌 Xufton namozi","📖 Qur'on tilovat qildim",
  "💰 Sadaqa berdim","🌙 Tarovih o'qidim",
];

const RAMAZON_START = new Date(2026, 1, 18);

function getCurrentRamazonDay() {
  const today = new Date(); today.setHours(0,0,0,0);
  const start = new Date(RAMAZON_START); start.setHours(0,0,0,0);
  const diff = Math.floor((today - start) / 86400000);
  return (diff >= 0 && diff < 30) ? diff : null;
}

function getDaysUntilRamadan() {
  const today = new Date(); today.setHours(0,0,0,0);
  const start = new Date(RAMAZON_START); start.setHours(0,0,0,0);
  return Math.ceil((start - today) / 86400000);
}

// ─── STYLES ─────────────────────────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Cinzel:wght@400;600;700&family=Crimson+Pro:ital,wght@0,300;0,400;0,600;1,300;1,400&display=swap');

  :root {
    --ink: #1a1209;
    --gold: #c8a84b;
    --gold-light: #e8d08a;
    --gold-pale: #f9f1d8;
    --emerald: #1a4a2e;
    --emerald-mid: #2d6a46;
    --emerald-light: #4a9466;
    --cream: #fdf8ee;
    --cream-dark: #f5edda;
    --parchment: #ede0c4;
    --shadow: rgba(26,18,9,0.14);
    --shadow-deep: rgba(26,18,9,0.3);
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html { font-size: 16px; scroll-behavior: smooth; }
  body { background: var(--cream); color: var(--ink); font-family: 'Crimson Pro', Georgia, serif; }
  ::-webkit-scrollbar { width: 6px; height: 6px; }
  ::-webkit-scrollbar-track { background: var(--cream-dark); }
  ::-webkit-scrollbar-thumb { background: var(--gold); border-radius: 3px; }

  /* HEADER */
  .rh { background: linear-gradient(160deg,#1a4a2e 0%,#0f2d1c 60%,#1a1209 100%);
    text-align:center; padding: clamp(36px,7vw,90px) clamp(20px,5vw,80px) clamp(28px,5vw,70px);
    position:relative; overflow:hidden; }
  .rh::before { content:''; position:absolute; inset:0;
    background:radial-gradient(ellipse at 50% 0%,rgba(200,168,75,.18) 0%,transparent 70%); }
  .rh::after { content:''; position:absolute; bottom:-1px; left:0; right:0; height:50px;
    background:var(--cream); clip-path:ellipse(55% 100% at 50% 100%); }
  .rh-content { position:relative; z-index:1; }
  .rh-moon { font-size:clamp(44px,9vw,80px); color:var(--gold); display:block; line-height:1;
    margin-bottom:8px; filter:drop-shadow(0 2px 12px rgba(200,168,75,.5));
    animation: rhShimmer 3s ease-in-out infinite alternate; }
  @keyframes rhShimmer {
    from { filter:drop-shadow(0 2px 8px rgba(200,168,75,.3)); }
    to   { filter:drop-shadow(0 4px 20px rgba(200,168,75,.7)); }
  }
  .rh-arabic { font-family:'Amiri',serif; font-size:clamp(20px,4.5vw,40px); color:var(--gold-light);
    direction:rtl; margin-bottom:8px; }
  .rh-title { font-family:'Cinzel',serif; font-size:clamp(24px,5.5vw,56px); font-weight:700;
    color:#fff; letter-spacing:.04em; line-height:1.1; }
  .rh-title span { color:var(--gold); }
  .rh-sub { font-size:clamp(13px,2.5vw,20px); color:rgba(255,255,255,.6); margin-top:10px; font-style:italic; }
  .rh-dates { display:inline-flex; align-items:center; gap:14px; margin-top:18px;
    padding:9px 24px; border:1px solid rgba(200,168,75,.4); border-radius:100px;
    background:rgba(200,168,75,.1); backdrop-filter:blur(4px); flex-wrap:wrap; justify-content:center; }
  .rh-dates span { font-family:'Cinzel',serif; font-size:clamp(12px,2vw,15px); color:var(--gold-light); }
  .rh-dates .sep { color:var(--gold); opacity:.5; }

  /* NAV */
  .nav-wrap { position:sticky; top:0; z-index:100; background:rgba(253,248,238,.96);
    backdrop-filter:blur(12px); border-bottom:1px solid rgba(200,168,75,.25);
    box-shadow:0 2px 16px rgba(26,18,9,.08); }
  .nav-tabs { display:flex; overflow-x:auto; scrollbar-width:none; max-width:1100px; margin:0 auto;
    padding:0 clamp(8px,2vw,20px); }
  .nav-tabs::-webkit-scrollbar { display:none; }
  .nav-btn-tab { flex-shrink:0; padding:clamp(11px,1.8vw,16px) clamp(12px,2vw,24px);
    font-family:'Cinzel',serif; font-size:clamp(10px,1.6vw,14px); font-weight:600;
    letter-spacing:.03em; color:rgba(26,18,9,.5); cursor:pointer; border:none; background:none;
    border-bottom:3px solid transparent; transition:color .2s,border-color .2s; white-space:nowrap;
    display:flex; align-items:center; gap:6px; }
  .nav-btn-tab:hover { color:var(--emerald-mid); }
  .nav-btn-tab.active { color:var(--emerald); border-bottom-color:var(--gold); }

  /* MAIN */
  .main { max-width:1100px; margin:0 auto; padding:clamp(20px,3.5vw,52px) clamp(14px,3.5vw,44px); }

  /* SECTION HEADING */
  .sec-title { font-family:'Cinzel',serif; font-size:clamp(20px,3.5vw,32px); font-weight:700;
    color:var(--emerald); display:flex; align-items:center; gap:12px; margin-bottom:6px; }
  .sec-divider { height:2px; background:linear-gradient(90deg,var(--gold),var(--gold-light) 40%,transparent);
    margin-bottom:28px; border-radius:2px; }
  .sec-desc { font-size:clamp(13px,1.8vw,16px); color:rgba(26,18,9,.6); font-style:italic;
    margin-bottom:24px; line-height:1.7; }

  /* DUO CARDS */
  .duo-card { background:var(--cream-dark); border:1px solid rgba(200,168,75,.3); border-radius:16px;
    overflow:hidden; margin-bottom:24px; box-shadow:0 4px 20px var(--shadow);
    transition:transform .3s,box-shadow .3s; }
  .duo-card:hover { transform:translateY(-2px); box-shadow:0 8px 32px var(--shadow-deep); }
  .duo-card-hd { background:linear-gradient(135deg,var(--emerald),var(--emerald-mid));
    padding:14px 22px; display:flex; align-items:center; gap:10px; }
  .duo-card-hd h3 { font-family:'Cinzel',serif; font-size:clamp(13px,2.2vw,17px); color:#fff; font-weight:600; }
  .duo-card-hd .ic { font-size:1.3em; color:var(--gold-light); }
  .duo-card-body { padding:clamp(14px,2.5vw,24px); }
  .arabic-t { font-family:'Amiri',serif; font-size:clamp(16px,3vw,24px); color:var(--emerald);
    direction:rtl; text-align:right; line-height:2; padding:14px 18px;
    background:rgba(200,168,75,.08); border-right:4px solid var(--gold); border-radius:8px; margin-bottom:14px; }
  .translit { font-size:clamp(12px,1.8vw,15px); color:var(--emerald-mid); font-style:italic;
    line-height:1.8; padding:10px 14px; background:rgba(45,106,70,.06);
    border-radius:8px; margin-bottom:10px; border-left:3px solid var(--emerald-light); }
  .meaning { font-size:clamp(12px,1.7vw,14px); color:rgba(26,18,9,.6); line-height:1.7;
    padding:10px 14px; border-left:2px solid var(--gold); background:rgba(200,168,75,.04);
    border-radius:0 6px 6px 0; }
  .meaning strong { color:var(--ink); font-style:italic; }

  /* TODAY CARD */
  .today-card { background:linear-gradient(135deg,var(--emerald) 0%,#0f2d1c 100%);
    border-radius:18px; padding:clamp(18px,3.5vw,32px); margin-bottom:28px;
    box-shadow:0 8px 36px rgba(26,74,46,.4); color:white; position:relative; overflow:hidden; }
  .today-card::before { content:'☽'; position:absolute; right:-8px; top:-16px;
    font-size:110px; opacity:.07; line-height:1; }
  .today-card-top { display:flex; align-items:flex-start; justify-content:space-between;
    flex-wrap:wrap; gap:10px; margin-bottom:18px; }
  .today-label { font-family:'Cinzel',serif; font-size:clamp(10px,1.5vw,13px);
    color:var(--gold-light); letter-spacing:.1em; text-transform:uppercase; }
  .today-day-num { font-family:'Cinzel',serif; font-size:clamp(32px,6vw,58px); font-weight:700;
    color:var(--gold); line-height:1; }
  .today-day-num span { font-size:.35em; color:rgba(255,255,255,.6); font-family:'Crimson Pro',serif;
    font-weight:400; font-style:italic; }
  .today-date-str { font-size:clamp(13px,2vw,17px); color:rgba(255,255,255,.75); margin-top:4px; }
  .today-times { display:grid; grid-template-columns:repeat(auto-fit,minmax(100px,1fr)); gap:clamp(6px,1.2vw,14px); }
  .time-chip { background:rgba(255,255,255,.08); border:1px solid rgba(255,255,255,.12);
    border-radius:11px; padding:clamp(9px,1.6vw,14px) 10px; text-align:center; }
  .time-chip.hi { background:rgba(200,168,75,.25); border-color:var(--gold); box-shadow:0 0 18px rgba(200,168,75,.2); }
  .time-chip-label { font-family:'Cinzel',serif; font-size:clamp(8px,1.3vw,10px); letter-spacing:.08em;
    color:rgba(255,255,255,.5); text-transform:uppercase; margin-bottom:3px; }
  .time-chip.hi .time-chip-label { color:var(--gold-light); }
  .time-chip-val { font-family:'Cinzel',serif; font-size:clamp(14px,2.2vw,20px); font-weight:600; color:#fff; }
  .time-chip.hi .time-chip-val { color:var(--gold); }

  /* SEARCH */
  .search-bar { display:flex; align-items:center; gap:10px; background:var(--cream-dark);
    border:1px solid rgba(200,168,75,.3); border-radius:11px; padding:9px 16px;
    margin-bottom:16px; box-shadow:0 2px 10px var(--shadow); }
  .search-bar input { flex:1; border:none; background:transparent; font-family:'Crimson Pro',serif;
    font-size:clamp(13px,1.8vw,15px); color:var(--ink); outline:none; }
  .search-bar input::placeholder { color:rgba(26,18,9,.35); font-style:italic; }

  /* TABLE */
  .table-wrap { border-radius:14px; overflow:hidden; box-shadow:0 4px 28px var(--shadow);
    border:1px solid rgba(200,168,75,.2); overflow-x:auto; -webkit-overflow-scrolling:touch; }
  .jadval { width:100%; border-collapse:collapse; font-size:clamp(11px,1.6vw,14px); min-width:660px; }
  .jadval thead tr { background:linear-gradient(135deg,var(--emerald),var(--emerald-mid)); }
  .jadval thead th { font-family:'Cinzel',serif; font-size:clamp(9px,1.3vw,12px); font-weight:600;
    letter-spacing:.05em; color:var(--gold-light); padding:clamp(9px,1.5vw,14px) clamp(7px,1.2vw,12px);
    text-align:center; white-space:nowrap; border-right:1px solid rgba(255,255,255,.07); }
  .jadval thead th:last-child { border-right:none; }
  .jadval tbody tr { background:var(--cream); border-bottom:1px solid rgba(200,168,75,.1); transition:background .2s; }
  .jadval tbody tr:nth-child(even) { background:var(--cream-dark); }
  .jadval tbody tr:hover { background:rgba(200,168,75,.1); }
  .jadval tbody tr.cur { background:rgba(26,74,46,.08)!important; outline:2px solid rgba(200,168,75,.4); outline-offset:-2px; }
  .jadval tbody td { padding:clamp(7px,1.3vw,12px) clamp(5px,1vw,10px); text-align:center; font-variant-numeric:tabular-nums; }
  .td-day { font-family:'Cinzel',serif; font-size:clamp(12px,1.8vw,15px); font-weight:700; color:var(--emerald); }
  .td-date { font-size:clamp(10px,1.4vw,13px); color:rgba(26,18,9,.6); text-align:left!important; padding-left:clamp(8px,1.2vw,14px)!important; }
  .td-iftor { font-family:'Cinzel',serif; font-weight:600; color:var(--emerald); background:rgba(200,168,75,.08); }
  .day-badge { display:inline-flex; align-items:center; justify-content:center; width:26px; height:26px;
    background:var(--emerald); color:white; border-radius:50%; font-family:'Cinzel',serif; font-size:11px; font-weight:700; }
  .cur .day-badge { background:var(--gold); color:var(--emerald); }

  /* QUR'ON */
  .quron-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(clamp(230px,28vw,280px),1fr)); gap:clamp(10px,1.8vw,18px); }
  .quron-card { background:var(--cream-dark); border:1px solid rgba(200,168,75,.22); border-radius:13px;
    padding:16px 18px; display:flex; gap:12px; box-shadow:0 2px 14px var(--shadow);
    transition:transform .25s,box-shadow .25s; }
  .quron-card:hover { transform:translateY(-3px); box-shadow:0 6px 24px var(--shadow-deep); }
  .quron-card.cur { border-color:var(--gold); background:linear-gradient(135deg,rgba(200,168,75,.1) 0%,var(--cream-dark) 100%); }
  .juz-num { flex-shrink:0; width:42px; height:42px; background:var(--emerald); color:var(--gold-light);
    border-radius:9px; display:flex; flex-direction:column; align-items:center; justify-content:center;
    font-family:'Cinzel',serif; font-weight:700; box-shadow:0 2px 7px rgba(26,74,46,.3); }
  .juz-num .n { font-size:15px; line-height:1; }
  .juz-num .t { font-size:7px; opacity:.7; letter-spacing:.05em; }
  .quron-card.cur .juz-num { background:var(--gold); color:var(--emerald); }
  .quron-day { font-family:'Cinzel',serif; font-size:10px; letter-spacing:.08em; color:var(--gold); text-transform:uppercase; margin-bottom:3px; }
  .quron-suralar { font-size:clamp(11px,1.6vw,13px); color:var(--ink); line-height:1.5; }
  .quron-badge { display:inline-block; background:rgba(26,74,46,.1); color:var(--emerald);
    font-family:'Cinzel',serif; font-size:10px; padding:2px 7px; border-radius:100px; margin-bottom:5px; font-weight:600; }

  /* SAVOB */
  .savob-header { display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-bottom:24px; }
  .savob-stat { background:linear-gradient(135deg,var(--emerald),var(--emerald-mid)); border-radius:14px;
    padding:clamp(14px,2.5vw,24px); text-align:center; color:white; box-shadow:0 4px 18px rgba(26,74,46,.3); }
  .savob-stat .big { font-family:'Cinzel',serif; font-size:clamp(32px,5.5vw,52px); font-weight:700; color:var(--gold); line-height:1; }
  .savob-stat .lbl { font-size:clamp(11px,1.6vw,14px); color:rgba(255,255,255,.7); margin-top:5px; font-style:italic; }
  .savob-item { display:flex; align-items:center; gap:12px; background:var(--cream-dark);
    border:1px solid rgba(200,168,75,.18); border-radius:11px; padding:12px 16px;
    cursor:pointer; transition:all .2s; box-shadow:0 2px 9px var(--shadow); margin-bottom:8px; }
  .savob-item:hover { border-color:rgba(200,168,75,.45); }
  .savob-item.done { background:rgba(26,74,46,.06); border-color:var(--emerald-light); }
  .savob-check { width:26px; height:26px; flex-shrink:0; border-radius:7px; border:2px solid rgba(200,168,75,.45);
    background:transparent; display:flex; align-items:center; justify-content:center; font-size:13px; transition:all .2s; }
  .savob-item.done .savob-check { background:var(--emerald); border-color:var(--emerald); color:white; }
  .savob-text { flex:1; font-size:clamp(12px,1.8vw,15px); color:var(--ink); line-height:1.4; }
  .savob-item.done .savob-text { text-decoration:line-through; color:rgba(26,18,9,.4); }

  /* DAFTAR */
  .daftar-nav { display:flex; align-items:center; justify-content:space-between; gap:10px; margin-bottom:18px; }
  .nav-arrow { width:38px; height:38px; background:var(--emerald); color:var(--gold-light);
    border:none; border-radius:9px; font-size:18px; cursor:pointer; display:flex; align-items:center;
    justify-content:center; transition:background .2s,transform .15s; box-shadow:0 2px 9px rgba(26,74,46,.25); }
  .nav-arrow:hover { background:var(--emerald-mid); }
  .nav-arrow:disabled { opacity:.35; cursor:default; }
  .daftar-day-info { font-family:'Cinzel',serif; font-size:clamp(14px,2.2vw,19px); font-weight:700;
    color:var(--emerald); text-align:center; }
  .daftar-day-info .sub { font-family:'Crimson Pro',serif; font-size:clamp(11px,1.7vw,14px);
    font-weight:300; color:rgba(26,18,9,.5); font-style:italic; display:block; margin-top:1px; }
  .daftar-card { background:var(--cream-dark); border:1px solid rgba(200,168,75,.28); border-radius:18px;
    overflow:hidden; box-shadow:0 4px 24px var(--shadow); }
  .daftar-card-hd { background:linear-gradient(135deg,var(--emerald),var(--emerald-mid));
    padding:14px 20px; display:flex; align-items:center; justify-content:space-between; }
  .daftar-card-hd h3 { font-family:'Cinzel',serif; font-size:clamp(13px,2.2vw,17px); color:white; font-weight:600; }
  .daftar-hd-times { font-family:'Cinzel',serif; font-size:clamp(10px,1.5vw,13px); color:var(--gold-light); text-align:right; }
  .daftar-body { padding:clamp(14px,2.5vw,22px); }
  .daftar-label { font-family:'Cinzel',serif; font-size:clamp(10px,1.5vw,12px); letter-spacing:.07em;
    color:var(--emerald); text-transform:uppercase; margin-bottom:7px; margin-top:14px; }
  .daftar-label:first-child { margin-top:0; }
  .daftar-ta { width:100%; min-height:76px; background:var(--cream); border:1px solid rgba(200,168,75,.28);
    border-radius:9px; padding:11px 13px; font-family:'Crimson Pro',serif;
    font-size:clamp(13px,1.8vw,15px); color:var(--ink); resize:vertical; outline:none;
    transition:border-color .2s; line-height:1.6; }
  .daftar-ta:focus { border-color:var(--gold); box-shadow:0 0 0 3px rgba(200,168,75,.1); }
  .daftar-check-item { display:flex; align-items:center; gap:9px; cursor:pointer; padding:7px 11px;
    background:var(--cream); border:1px solid rgba(200,168,75,.13); border-radius:7px; transition:background .2s;
    margin-bottom:6px; }
  .daftar-check-item:hover { background:rgba(200,168,75,.05); }
  .daftar-check-item.chk { background:rgba(26,74,46,.06); border-color:var(--emerald-light); }
  .check-box { width:21px; height:21px; flex-shrink:0; border-radius:5px; border:2px solid rgba(200,168,75,.38);
    display:flex; align-items:center; justify-content:center; font-size:11px; transition:all .2s; }
  .daftar-check-item.chk .check-box { background:var(--emerald); border-color:var(--emerald); color:white; }
  .check-label { font-size:clamp(12px,1.6vw,14px); color:var(--ink); line-height:1.4; }
  .daftar-check-item.chk .check-label { text-decoration:line-through; color:rgba(26,18,9,.4); }
  .save-btn { width:100%; margin-top:18px; padding:clamp(11px,1.8vw,15px) 22px;
    background:linear-gradient(135deg,var(--emerald),var(--emerald-mid)); color:white; border:none;
    border-radius:11px; font-family:'Cinzel',serif; font-size:clamp(13px,1.8vw,15px); font-weight:600;
    letter-spacing:.05em; cursor:pointer; transition:transform .2s,box-shadow .2s;
    box-shadow:0 4px 14px rgba(26,74,46,.3); display:flex; align-items:center; justify-content:center; gap:9px; }
  .save-btn:hover { transform:translateY(-2px); box-shadow:0 6px 22px rgba(26,74,46,.4); }
  .save-success { text-align:center; font-size:13px; color:var(--emerald-mid); font-style:italic;
    margin-top:8px; transition:opacity .3s; }

  /* ESLATMALAR */
  .eslatma-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(clamp(240px,32vw,320px),1fr)); gap:clamp(10px,1.8vw,18px); }
  .eslatma-card { background:var(--cream-dark); border:1px solid rgba(200,168,75,.22); border-radius:14px;
    padding:clamp(14px,2.2vw,22px); display:flex; gap:14px; box-shadow:0 2px 14px var(--shadow);
    transition:transform .25s,box-shadow .25s; }
  .eslatma-card:hover { transform:translateY(-3px); box-shadow:0 6px 24px var(--shadow-deep); }
  .eslatma-icon { flex-shrink:0; width:46px; height:46px; background:linear-gradient(135deg,var(--emerald),var(--emerald-mid));
    border-radius:11px; display:flex; align-items:center; justify-content:center; font-size:20px;
    box-shadow:0 2px 9px rgba(26,74,46,.25); }
  .eslatma-title { font-family:'Cinzel',serif; font-size:clamp(12px,1.8vw,14px); font-weight:600;
    color:var(--emerald); margin-bottom:6px; }
  .eslatma-text { font-size:clamp(12px,1.6vw,14px); color:rgba(26,18,9,.7); line-height:1.6; }

  /* FOOTER */
  footer { text-align:center; padding:clamp(24px,4vw,44px) clamp(16px,4vw,40px);
    background:var(--cream-dark); border-top:1px solid rgba(200,168,75,.18); margin-top:36px; }
  .footer-arabic { font-family:'Amiri',serif; font-size:clamp(20px,3.5vw,30px); color:var(--emerald); direction:rtl; margin-bottom:7px; }
  .footer-text { font-size:clamp(12px,1.8vw,15px); color:rgba(26,18,9,.5); font-style:italic; line-height:1.8; }
  .footer-gold { color:var(--gold); font-style:normal; font-family:'Cinzel',serif; font-weight:600; }
`;

// ─── TABS ─────────────────────────────────────────────────────────
const TABS = [
  { id:"duolar",     icon:"🤲", label:"Duolar" },
  { id:"vaqtlar",   icon:"🕌", label:"Vaqtlar" },
  { id:"quron",     icon:"📖", label:"Qur'on" },
  { id:"savob",     icon:"✨", label:"Savob Ishlar" },
  { id:"daftar",    icon:"📓", label:"Daftar" },
  { id:"eslatmalar",icon:"💡", label:"Eslatmalar" },
];

// ─── MAIN APP ─────────────────────────────────────────────────────
export default function App() {
  const [activeTab, setActiveTab] = useState("duolar");
  const [savobChecked, setSavobChecked] = useState(new Set());
  const [daftarDay, setDaftarDay] = useState(() => getCurrentRamazonDay() ?? 0);
  const [daftarData, setDaftarData] = useState({});
  const [daftarChecks, setDaftarChecks] = useState({});
  const [saveMsg, setSaveMsg] = useState(false);
  const [filterKun, setFilterKun] = useState("");

  const currentIdx = getCurrentRamazonDay();

  // Today card info
  const todayD = RAMAZON_DAYS[currentIdx ?? 0];
  const daysLeft = getDaysUntilRamadan();

  function toggleSavob(i) {
    setSavobChecked(prev => {
      const s = new Set(prev);
      s.has(i) ? s.delete(i) : s.add(i);
      return s;
    });
  }

  function toggleDaftarCheck(key) {
    setDaftarChecks(prev => ({ ...prev, [key]: !prev[key] }));
  }

  function saveDaftar() {
    setSaveMsg(true);
    setTimeout(() => setSaveMsg(false), 2500);
  }

  const daftarDay_d = RAMAZON_DAYS[daftarDay];
  const saved = daftarData[daftarDay] || {};

  const filteredDays = filterKun
    ? RAMAZON_DAYS.filter(d => d.kun === parseInt(filterKun))
    : RAMAZON_DAYS;

  return (
    <>
      <style>{styles}</style>

      {/* HEADER */}
      <header className="rh">
        <div className="rh-content">
          <span className="rh-moon">☽</span>
          <div className="rh-arabic">رمضان المبارك</div>
          <h1 className="rh-title"><span>RAMAZON</span> OYI DASTURI</h1>
          <p className="rh-sub">1447 Hijriy — Bekobod shahri</p>
          <div className="rh-dates">
            <span>18-Fevral 2026</span>
            <span className="sep">◆</span>
            <span>19-Mart 2026</span>
            <span className="sep">◆</span>
            <span>30 kun</span>
          </div>
        </div>
      </header>

      {/* NAV */}
      <nav className="nav-wrap">
        <div className="nav-tabs">
          {TABS.map(t => (
            <button key={t.id} className={`nav-btn-tab${activeTab===t.id?" active":""}`}
              onClick={() => setActiveTab(t.id)}>
              <span>{t.icon}</span> {t.label}
            </button>
          ))}
        </div>
      </nav>

      <main className="main">

        {/* ── DUOLAR ── */}
        {activeTab === "duolar" && (
          <div>
            <h2 className="sec-title"><span>🤲</span> Saharlik va Iftorlik Duolari</h2>
            <div className="sec-divider" />

            {[
              { icon:"🌅", title:"Saharlik Niyat Duosi",
                arabic:"نَوَيْتُ أَنْ أَصُومَ صَوْمَ شَهْرِ رَمَضَانَ مِنَ الْفَجْرِ إِلَى الْمَغْرِبِ خَالِصًا لِلَّهِ تَعَالَى",
                translit:"Navaytu an asuma sovma shahri Ramazana minal fajri ilal mag'ribi xolisan lillahi ta'ala.",
                meaning:"Ramazon oyining ro'zasini tongdan to kechgacha, xolis Alloh uchun tutmoqni niyat qildim." },
              { icon:"🌙", title:"Iftorlik Duosi",
                arabic:"اللَّهُمَّ لَكَ صُمْتُ وَبِكَ آمَنتُ وَعَلَيكَ تَوَكَّلتُ وَعَلَى رِزقِكَ أَفطَرتُ فَاغفِر لِي مَا قَدَّمتُ وَمَا أَخَّرتُ بِرَحمَتِكَ يَا أَرحَمَ الرَّاحِمِين",
                translit:"Allohumma laka sumtu va bika aamantu va alayka tavakkaltu va ala rizqika aftartu, fag'firliy ma qoddamtu va ma axxartu birohmatika ya arhamar rohimiyn.",
                meaning:"Ey Alloh! Senga ro'za tutdim, Senga iymon keltirdim, Senga tavakkal qildim. Ey mehribonlar mehriboni, gunohlarimni mag'firat qilgil." },
              { icon:"⭐", title:"Tasbeh (Zikr)",
                arabic:"سُبْحَانَ اللّٰهِ  •  الْحَمْدُ لِلّٰهِ  •  اللّٰهُ أَكْبَرُ",
                translit:"SubhonAlloh — Alhamdulillah — Allohu Akbar",
                meaning:"Alloh pok — Alhamdulillah — Alloh eng ulug'dir. Har birini 33 martadan aytish, jami 99 marta — katta savob." },
              { icon:"🙏", title:"Istag'for",
                arabic:"أَسْتَغْفِرُ اللّٰهَ الْعَظِيمَ وَأَتُوبُ إِلَيْهِ",
                translit:"Astaghfirullahal azim va atubu ilayh.",
                meaning:"Ulug' Allohdan mag'firat so'rayman va Unga tavba qilaman. Ramazonda ko'p aytish gunohlarning kechirilishiga sabab bo'ladi." },
            ].map((d, i) => (
              <div key={i} className="duo-card">
                <div className="duo-card-hd">
                  <span className="ic">{d.icon}</span>
                  <h3>{d.title}</h3>
                </div>
                <div className="duo-card-body">
                  <div className="arabic-t">{d.arabic}</div>
                  <div className="translit">{d.translit}</div>
                  <div className="meaning"><strong>Ma'nosi:</strong> {d.meaning}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── VAQTLAR ── */}
        {activeTab === "vaqtlar" && (
          <div>
            <h2 className="sec-title"><span>🕌</span> Namoz va Ro'za Vaqtlari</h2>
            <div className="sec-divider" />

            <div className="today-card">
              <div className="today-card-top">
                <div>
                  <div className="today-label">
                    {currentIdx !== null ? "BUGUNGI KUN" : daysLeft > 0 ? "RAMAZONGA QOLDI" : "RAMAZON TUGADI"}
                  </div>
                  <div className="today-day-num">
                    {currentIdx !== null ? todayD.kun : daysLeft > 0 ? daysLeft : "—"}
                    <span>{currentIdx !== null ? "-kun" : daysLeft > 0 ? "kun" : "☪"}</span>
                  </div>
                  <div className="today-date-str">
                    {currentIdx !== null ? todayD.sana : daysLeft > 0 ? "18-Fevralda boshlanadi 🌙" : "Ramazon 2026 tugadi"}
                  </div>
                </div>
                <div style={{textAlign:"right"}}>
                  <div className="today-label" style={{textAlign:"right"}}>BEKOBOD</div>
                  <div style={{fontFamily:"'Amiri',serif",fontSize:"clamp(16px,2.5vw,26px)",color:"var(--gold-light)",marginTop:4}}>بیکاباد</div>
                </div>
              </div>
              <div className="today-times">
                {[
                  {l:"Sahar",v:todayD.sahar},{l:"Bomdod",v:todayD.bomdod},{l:"Peshin",v:todayD.peshin},
                  {l:"Asr",v:todayD.asr},{l:"Shom",v:todayD.shom},{l:"✦ Iftor",v:todayD.iftor,hi:true},
                  {l:"Xufton",v:todayD.xufton},{l:"Tarovih",v:todayD.tarovih},
                ].map((t,i) => (
                  <div key={i} className={`time-chip${t.hi?" hi":""}`}>
                    <div className="time-chip-label">{t.l}</div>
                    <div className="time-chip-val">{t.v}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="search-bar">
              <span style={{color:"var(--gold)"}}>🔍</span>
              <input type="number" placeholder="Kun raqamini kiriting (1–30)…" min="1" max="30"
                value={filterKun} onChange={e => setFilterKun(e.target.value)} />
            </div>

            <div className="table-wrap">
              <table className="jadval">
                <thead>
                  <tr>
                    {["Kun","Sana","Sahar","Bomdod","Peshin","Asr","Shom","Iftor ✦","Xufton","Tarovih"].map(h => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredDays.map((d, i) => {
                    const isToday = RAMAZON_DAYS.indexOf(d) === currentIdx;
                    return (
                      <tr key={d.kun} className={isToday ? "cur" : ""}>
                        <td className="td-day"><span className="day-badge">{d.kun}</span></td>
                        <td className="td-date">{d.sana}</td>
                        <td>{d.sahar}</td>
                        <td>{d.bomdod}</td>
                        <td>{d.peshin}</td>
                        <td>{d.asr}</td>
                        <td>{d.shom}</td>
                        <td className="td-iftor">{d.iftor}</td>
                        <td>{d.xufton}</td>
                        <td>{d.tarovih}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── QUR'ON ── */}
        {activeTab === "quron" && (
          <div>
            <h2 className="sec-title"><span>📖</span> Qur'on Tilovati Jadvali</h2>
            <div className="sec-divider" />
            <p className="sec-desc">Har kuni 1 juz tilovati bilan 30 kunda butun Qur'onni xatm qilasiz.</p>
            <div className="quron-grid">
              {QURON_DATA.map((d, i) => {
                const isCur = i === currentIdx;
                return (
                  <div key={i} className={`quron-card${isCur?" cur":""}`}>
                    <div className="juz-num"><div className="n">{d.j}</div><div className="t">JUZ</div></div>
                    <div>
                      <div className="quron-day">{isCur ? "⭐ BUGUN — " : ""}{d.k}-kun</div>
                      <div className="quron-badge">{d.j}-juz</div>
                      <div className="quron-suralar">{d.s}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── SAVOB ── */}
        {activeTab === "savob" && (
          <div>
            <h2 className="sec-title"><span>✨</span> Savob Ishlar</h2>
            <div className="sec-divider" />
            <p className="sec-desc">Ramazonda bajarish mumkin bo'lgan amallar. Bajarganlaringizni belgilang!</p>

            <div className="savob-header">
              <div className="savob-stat">
                <div className="big">{savobChecked.size}</div>
                <div className="lbl">Bajarilgan amallar</div>
              </div>
              <div className="savob-stat">
                <div className="big">{SAVOB_ITEMS.length - savobChecked.size}</div>
                <div className="lbl">Qolgan amallar</div>
              </div>
            </div>

            {SAVOB_ITEMS.map((item, i) => {
              const done = savobChecked.has(i);
              return (
                <div key={i} className={`savob-item${done?" done":""}`} onClick={() => toggleSavob(i)}>
                  <div className="savob-check">{done ? "✓" : ""}</div>
                  <div className="savob-text">{item}</div>
                </div>
              );
            })}
          </div>
        )}

        {/* ── DAFTAR ── */}
        {activeTab === "daftar" && (
          <div>
            <h2 className="sec-title"><span>📓</span> Kunlik Savob Daftari</h2>
            <div className="sec-divider" />
            <p className="sec-desc">Har kungi yaxshi amallaring va fikrlaring shu yerda saqlanadi.</p>

            <div className="daftar-nav">
              <button className="nav-arrow" onClick={() => setDaftarDay(p => Math.max(0, p-1))}
                disabled={daftarDay === 0}>‹</button>
              <div className="daftar-day-info">
                {daftarDay_d.kun}-kun
                <span className="sub">{daftarDay_d.sana}</span>
              </div>
              <button className="nav-arrow" onClick={() => setDaftarDay(p => Math.min(29, p+1))}
                disabled={daftarDay === 29}>›</button>
            </div>

            <div className="daftar-card">
              <div className="daftar-card-hd">
                <h3>{daftarDay_d.kun}-kun · Ramazon Daftari</h3>
                <div className="daftar-hd-times">Sahar: {daftarDay_d.sahar} · Iftor: {daftarDay_d.iftor}</div>
              </div>
              <div className="daftar-body">
                <div className="daftar-label">📿 Bugun qilgan savob ishlarim</div>
                <textarea className="daftar-ta" rows={4}
                  placeholder="Bugun nima yaxshi amal qildingiz? Sadaqa, namoz, Qur'on, ziyorat…"
                  value={saved.savob || ""}
                  onChange={e => setDaftarData(prev => ({...prev, [daftarDay]: {...(prev[daftarDay]||{}), savob: e.target.value}}))} />

                <div className="daftar-label">🤍 Shukr va fikrlar</div>
                <textarea className="daftar-ta" rows={3}
                  placeholder="Bugun nimaga shukr qilasiz? Qalbingizda nima bor?"
                  value={saved.shukr || ""}
                  onChange={e => setDaftarData(prev => ({...prev, [daftarDay]: {...(prev[daftarDay]||{}), shukr: e.target.value}}))} />

                <div className="daftar-label">☑ Bajarilgan ibodatlar</div>
                {DAFTAR_IBODATLAR.map((label, i) => {
                  const key = `${daftarDay}-${i}`;
                  const chk = daftarChecks[key] || false;
                  return (
                    <div key={i} className={`daftar-check-item${chk?" chk":""}`}
                      onClick={() => toggleDaftarCheck(key)}>
                      <div className="check-box">{chk ? "✓" : ""}</div>
                      <div className="check-label">{label}</div>
                    </div>
                  );
                })}

                <button className="save-btn" onClick={saveDaftar}>
                  <span>💾</span> Saqlash
                </button>
                {saveMsg && <div className="save-success">✓ Saqlandi!</div>}
              </div>
            </div>
          </div>
        )}

        {/* ── ESLATMALAR ── */}
        {activeTab === "eslatmalar" && (
          <div>
            <h2 className="sec-title"><span>💡</span> Muhim Eslatmalar</h2>
            <div className="sec-divider" />
            <div className="eslatma-grid">
              {ESLATMALAR.map((e, i) => (
                <div key={i} className="eslatma-card">
                  <div className="eslatma-icon">{e.icon}</div>
                  <div>
                    <div className="eslatma-title">{e.title}</div>
                    <div className="eslatma-text">{e.text}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </main>

      <footer>
        <div className="footer-arabic">رَمَضَانَ مُبَارَك</div>
        <p className="footer-text">
          Alloh barcha ro'zalaringizni va ibodatlaringizni qabul qilsin!<br />
          <span className="footer-gold">Bekobod · 2026 · 1447h</span>
        </p>
      </footer>
    </>
  );
}
