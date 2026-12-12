window.STYLES = window.STYLES || {};
window.STYLES[19] = {
  name: 'Typographic Ivory',
  fonts: 'Syne:wght@500;600;700;800&family=Inter:ital,wght@0,400;0,500;0,600;1,400',
  page: '#F4F0E8',
  checks: [
    ['#111111', '#F4F0E8', 'body text and headings on ivory'],
    ['#111111', '#FAF7F1', 'text on paper panel'],
    ['#111111', '#EAE4D8', 'text on sand panel'],
    ['#2A2723', '#F4F0E8', 'secondary headline line on ivory'],
    ['#55514A', '#F4F0E8', 'muted text on ivory'],
    ['#55514A', '#FAF7F1', 'muted text on paper'],
    ['#55514A', '#EAE4D8', 'muted text on sand'],
    ['#F4F0E8', '#111111', 'ivory text on ink band / ink button bottom stop'],
    ['#F4F0E8', '#2A2723', 'ink button text, top stop'],
    ['#C9C3B8', '#111111', 'muted text on ink band'],
    ['#9A958B', '#111111', 'stone labels on ink band'],
    ['#111111', '#FAF7F1', 'ivory button text, top stop'],
    ['#111111', '#EAE4D8', 'ivory button text, bottom stop'],
    ['#F4F0E8', '#1E1C1A', 'text in contact rows on ink band'],
    ['#C9C3B8', '#1E1C1A', 'muted text in contact rows']
  ],
  css: `
.s19{--iv:#F4F0E8;--paper:#FAF7F1;--sand:#EAE4D8;--ink:#111111;--ink2:#2A2723;--mu:#55514A;--stone:#9A958B;
  font-family:'Inter',system-ui,-apple-system,'Segoe UI',sans-serif;background:var(--iv);color:var(--ink);font-size:17px;line-height:1.7;overflow-x:clip;-webkit-font-smoothing:antialiased}
.s19 *,.s19 *::before,.s19 *::after{box-sizing:border-box}
.s19 img{max-width:100%;height:auto;display:block}
.s19 figure{margin:0}
.s19 p{margin:0}
.s19 a{color:inherit}
.s19 ul,.s19 ol{margin:0;padding:0;list-style:none}
.s19 h1,.s19 h2,.s19 h3{margin:0;font-family:'Syne',sans-serif;color:var(--ink);overflow-wrap:break-word;text-wrap:balance}
.s19 h2{font-size:clamp(26px,4.4vw,42px);line-height:1.08;font-weight:700;letter-spacing:-.02em}
.s19 h3{font-size:clamp(19px,2vw,23px);line-height:1.25;font-weight:700;letter-spacing:-.01em}
.s19 .wrap{width:min(1160px,100% - 40px);margin-inline:auto}
.s19 .sec{padding:56px 0}
.s19 .lbl{font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--ink)}
.s19 .btn{display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:50px;padding:0 24px;border-radius:2px;font:600 15px/1 'Inter',sans-serif;letter-spacing:.02em;text-decoration:none;white-space:nowrap;transition:gap .25s ease,transform .25s ease}
.s19 .btn:hover{gap:18px}
.s19 .btn:focus-visible,.s19 a:focus-visible,.s19 summary:focus-visible{outline:2px solid var(--ink);outline-offset:3px}
.s19 .btn-ink{background:linear-gradient(180deg,#2A2723,#111111);color:var(--iv);box-shadow:0 14px 26px -16px rgba(17,17,17,.7)}
.s19 .btn-line{border:1.5px solid var(--ink);color:var(--ink);background:transparent}
.s19 .btn-line:hover{background:var(--paper)}
.s19 .btn-iv{background:linear-gradient(180deg,#FAF7F1,#EAE4D8);color:var(--ink)}
.s19 .crop{position:relative}
.s19 .crop::before,.s19 .crop::after{content:"";position:absolute;width:18px;height:18px;pointer-events:none;z-index:2}
.s19 .crop::before{left:-9px;top:-9px;border-left:1px solid var(--ink);border-top:1px solid var(--ink)}
.s19 .crop::after{right:-9px;bottom:-9px;border-right:1px solid var(--ink);border-bottom:1px solid var(--ink)}
.s19 .cap{display:flex;gap:12px;align-items:baseline;margin-top:12px;font-size:14px;line-height:1.5;color:var(--mu)}
.s19 .cap b{font-family:'Syne',sans-serif;font-weight:700;color:var(--ink);font-size:14px;flex:none}

.s19 .top{display:flex;align-items:center;gap:18px;padding:18px 0;border-bottom:2px solid var(--ink)}
.s19 .brand{display:flex;align-items:center;gap:12px;min-width:0;margin-right:auto;text-decoration:none}
.s19 .brand img{width:42px;height:42px;border-radius:50%;flex:none;object-fit:cover}
.s19 .brand b{font-family:'Syne',sans-serif;font-weight:800;font-size:21px;letter-spacing:-.02em;line-height:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s19 .nav{display:none;gap:22px}
.s19 .nav a{position:relative;white-space:nowrap;text-decoration:none;font-size:14px;font-weight:500;padding:8px 0}
.s19 .nav a::after{content:"";position:absolute;left:0;right:100%;bottom:2px;height:1.5px;background:var(--ink);transition:right .3s ease}
.s19 .nav a:hover::after{right:0}
.s19 .top .book{display:none;min-height:44px;padding:0 18px;font-size:14px}
.s19 details[data-menu]{position:relative;flex:none}
.s19 details[data-menu] summary{list-style:none;cursor:pointer;height:44px;padding:0 16px;display:flex;align-items:center;gap:10px;border:1.5px solid var(--ink);font-weight:600;font-size:14px;letter-spacing:.06em;text-transform:uppercase}
.s19 details[data-menu] summary::-webkit-details-marker{display:none}
.s19 details[data-menu] summary i{width:14px;height:14px;position:relative}
.s19 details[data-menu] summary i::before,.s19 details[data-menu] summary i::after{content:"";position:absolute;left:0;right:0;top:50%;height:1.5px;margin-top:-.75px;background:var(--ink)}
.s19 details[data-menu] summary i::after{transform:rotate(90deg);transition:transform .25s ease}
.s19 details[data-menu][open] summary i::after{transform:rotate(0)}
.s19 details[data-menu][open] summary{background:var(--ink);color:var(--iv)}
.s19 details[data-menu][open] summary i::before,.s19 details[data-menu][open] summary i::after{background:var(--iv)}
.s19 .panel{position:absolute;right:0;top:calc(100% + 8px);width:min(290px,calc(100vw - 40px));background:var(--paper);border:1.5px solid var(--ink);padding:8px 18px 18px;z-index:30;box-shadow:10px 10px 0 -1px var(--sand)}
.s19 .panel a{display:flex;align-items:baseline;gap:14px;padding:12px 0;border-bottom:1px solid #D9D3C7;text-decoration:none;font-family:'Syne',sans-serif;font-weight:700;font-size:19px}
.s19 .panel a span{font-family:'Inter',sans-serif;font-size:13px;font-weight:600;color:var(--mu)}
.s19 .panel .btn{align-items:center;margin-top:16px;width:100%;border:0;font-family:'Inter',sans-serif;font-size:15px;font-weight:600}

.s19 .hero{padding:26px 0 64px}
.s19 .meta{display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px 20px;padding-bottom:14px;border-bottom:1px solid var(--ink)}
.s19 .meta span{font-size:13px;font-weight:600;letter-spacing:.12em;text-transform:uppercase}
.s19 .hero h1{margin-top:36px;font-size:clamp(34px,7vw,64px);line-height:1.02;font-weight:800;letter-spacing:-.035em;max-width:980px}
.s19 .hero h1 span{display:block;font-weight:500;color:var(--ink2)}
.s19 .h-grid{margin-top:44px;display:grid;gap:40px}
.s19 .h-side p.d{font-size:17px;color:var(--ink)}
.s19 .h-side .tg{margin-top:22px;padding-top:18px;border-top:1px solid var(--ink);display:grid;gap:4px}
.s19 .h-side .tg b{font-family:'Syne',sans-serif;font-weight:700;font-size:20px;letter-spacing:-.01em}
.s19 .h-side .tg span{font-size:17px;color:var(--mu)}
.s19 .ctas{margin-top:28px;display:flex;flex-wrap:wrap;gap:12px}
.s19 .stagger{display:grid;grid-template-columns:5fr 4fr 3.4fr;gap:14px;align-items:start}
.s19 .stagger figure:nth-child(2){margin-top:38px}
.s19 .stagger figure:nth-child(3){margin-top:16px}
.s19 .stagger img{width:100%;height:auto;aspect-ratio:2/3;object-fit:cover;filter:saturate(.85) contrast(1.02)}
.s19 .stagger .cap{font-size:13px}
.s19 .stagger .cap span{display:none}

.s19 .shead{display:grid;grid-template-columns:auto 1fr;gap:6px 18px;align-items:end;padding-bottom:18px;border-bottom:1px solid var(--ink);margin-bottom:40px}
.s19 .shead .no{grid-row:span 2;font-family:'Syne',sans-serif;font-weight:700;font-size:clamp(40px,6vw,56px);line-height:.9;letter-spacing:-.04em}
.s19 .shead .lbl{color:var(--mu)}
.s19 .shead h2{grid-column:2}

.s19 .practice{display:grid;gap:36px}
.s19 .statement{font-family:'Syne',sans-serif;font-weight:600;font-size:clamp(20px,2.5vw,28px);line-height:1.4;letter-spacing:-.015em;color:var(--ink)}
.s19 .p-cols{margin-top:28px;display:grid;gap:22px;color:var(--mu)}
.s19 .p-cols p{font-size:16.5px}
.s19 .figs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:2px solid var(--ink);margin-top:44px}
.s19 .figs div{padding:20px 14px 0 0}
.s19 .figs div+div{padding-left:16px;border-left:1px solid var(--ink)}
.s19 .figs b{display:block;font-family:'Syne',sans-serif;font-weight:800;font-size:clamp(24px,5vw,56px);line-height:1;letter-spacing:-.04em}
.s19 .figs span{display:block;margin-top:10px;font-size:14px;line-height:1.45;color:var(--mu)}

.s19 .gallery{display:grid;gap:40px}
.s19 .gallery img{width:100%;height:auto;aspect-ratio:3/2;object-fit:cover}
.s19 .gallery .g3{width:100%;max-width:440px}
.s19 .gallery .g3 img{aspect-ratio:4/5}
.s19 .g-note{align-self:end;border-top:1px solid var(--ink);padding-top:16px}
.s19 .g-note p{font-size:16px;color:var(--mu)}
.s19 .g-note .lbl{display:block;margin-bottom:10px}

.s19 .idx-intro{max-width:620px;color:var(--mu);margin:-12px 0 32px}
.s19 .idx li{display:grid;grid-template-columns:44px 1fr auto;gap:6px 18px;align-items:start;padding:24px 0;border-top:1px solid var(--ink);transition:background .3s ease,padding .3s ease}
.s19 .idx li:last-child{border-bottom:1px solid var(--ink)}
.s19 .idx li:hover{background:var(--paper)}
.s19 .idx .n{font-family:'Syne',sans-serif;font-weight:700;font-size:15px;padding-top:4px}
.s19 .idx p{grid-column:2/4;color:var(--mu);font-size:16px}
.s19 .idx .ic{color:var(--ink)}

.s19 .method{display:grid;border-top:2px solid var(--ink)}
.s19 .method article{padding:28px 0;border-bottom:1px solid var(--ink)}
.s19 .method .ic{color:var(--ink)}
.s19 .method .k{display:flex;align-items:center;justify-content:space-between}
.s19 .method .k span{font-family:'Syne',sans-serif;font-weight:700;font-size:15px}
.s19 .method h3{margin-top:22px}
.s19 .method p{margin-top:10px;color:var(--mu);font-size:16px}
.s19 .ben{margin-top:44px;display:grid;gap:28px}
.s19 .ben ul{display:grid;gap:0}
.s19 .ben li{display:flex;gap:14px;align-items:flex-start;padding:14px 0;border-bottom:1px solid #CFC8BB;font-size:16.5px}
.s19 .ben li .ic{flex:none;margin-top:3px}
.s19 .tags{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.s19 .tags span{padding:10px 16px;border:1.5px solid var(--ink);border-radius:999px;font-weight:600;font-size:15px}
.s19 .note{margin-top:22px;font-size:16px;color:var(--mu)}

.s19 .session{background:linear-gradient(180deg,#EAE4D8,#F4F0E8)}
.s19 .dur{display:inline-block;font-family:'Syne',sans-serif;font-weight:700;font-size:clamp(22px,3vw,30px);letter-spacing:-.02em;padding:10px 0;border-bottom:2px solid var(--ink)}
.s19 .steps{margin-top:36px;display:grid;gap:0;counter-reset:s19}
.s19 .steps li{position:relative;padding:26px 0 26px 72px;border-top:1px solid var(--ink)}
.s19 .steps li::before{counter-increment:s19;content:counter(s19);position:absolute;left:0;top:22px;width:50px;height:50px;border-radius:50%;border:1.5px solid var(--ink);display:grid;place-items:center;font-family:'Syne',sans-serif;font-weight:700;font-size:20px;background:var(--paper)}
.s19 .steps p{margin-top:8px;color:var(--mu);font-size:16px}
.s19 .expect{margin-top:44px;padding:30px 28px;background:var(--ink);color:var(--iv);position:relative}
.s19 .expect p{font-family:'Syne',sans-serif;font-weight:500;font-size:clamp(19px,2.3vw,24px);line-height:1.5;letter-spacing:-.01em}
.s19 .expect .lbl{display:block;color:var(--stone);margin-bottom:12px}

.s19 .about{display:grid;gap:44px;align-items:start}
.s19 .ab-ph{position:relative;width:min(300px,76vw,calc(100% - 18px))}
.s19 .ab-ph .fr{position:relative;z-index:0}
.s19 .ab-ph img{width:100%;height:auto;aspect-ratio:746/734;object-fit:cover;object-position:50% 30%;position:relative;z-index:1}
.s19 .ab-ph .fr::after{content:"";position:absolute;inset:18px -18px -18px 18px;border:1px solid var(--ink);z-index:0}
.s19 .ab-ph .cap{margin-top:34px}
.s19 .about h2{margin-top:14px}
.s19 .bio{margin-top:22px;font-size:17px}
.s19 .quote{margin:30px 0 0;padding:24px 0;border-top:2px solid var(--ink);border-bottom:1px solid var(--ink);font-family:'Syne',sans-serif;font-weight:600;font-size:clamp(21px,2.6vw,28px);line-height:1.35;letter-spacing:-.015em}
.s19 .creds{margin-top:28px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:0 28px;counter-reset:s19c}
.s19 .creds li{display:grid;grid-template-columns:32px 1fr;gap:8px;padding:12px 0;border-bottom:1px solid #CFC8BB;font-size:16px;line-height:1.55}
.s19 .creds li::before{counter-increment:s19c;content:counter(s19c,decimal-leading-zero);font-family:'Syne',sans-serif;font-weight:700;font-size:14px;padding-top:2px}
.s19 .pac{margin-top:18px;font-size:15px;color:var(--mu)}
.s19 .also{margin-top:32px;padding:26px;background:var(--paper);border:1px solid var(--ink)}
.s19 .also h3{margin-top:10px}
.s19 .also p{margin-top:10px;font-size:16px;color:var(--mu)}
.s19 .also ul{margin-top:16px;display:flex;flex-wrap:wrap;gap:8px}
.s19 .also li{padding:7px 14px;border-radius:999px;background:var(--sand);font-size:14.5px;font-weight:500}

.s19 .ledger{border-top:2px solid var(--ink)}
.s19 .row{display:grid;gap:10px;padding:28px 0;border-bottom:1px solid var(--ink)}
.s19 .row h3 small{display:block;margin-top:4px;font-family:'Inter',sans-serif;font-weight:500;font-size:15px;letter-spacing:0;color:var(--mu)}
.s19 .row .tag{display:inline-block;margin-left:10px;padding:3px 10px;border:1.5px solid var(--ink);border-radius:999px;font-family:'Inter',sans-serif;font-size:13px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;vertical-align:middle}
.s19 .row p{color:var(--mu);font-size:16px}
.s19 .row .amt{font-family:'Syne',sans-serif;font-weight:800;font-size:clamp(32px,4vw,44px);letter-spacing:-.03em;line-height:1}
.s19 .row .go{justify-self:start;display:inline-flex;align-items:center;gap:10px;min-height:44px;font-weight:600;font-size:15px;text-decoration:none;border-bottom:1.5px solid var(--ink);white-space:nowrap}
.s19 .home{margin-top:36px;display:grid;gap:22px;padding:28px;background:var(--paper);border:1px solid var(--ink)}
.s19 .home p{margin-top:8px;color:var(--mu);font-size:16px}
.s19 .home li{display:grid;grid-template-columns:24px 1fr;gap:8px;padding:10px 0;border-bottom:1px solid #D9D3C7;font-size:16px}
.s19 .home li:last-child{border-bottom:0}
.s19 .home li::before{content:"";width:9px;height:9px;margin-top:.6em;background:var(--ink)}
.s19 .pnote{margin-top:18px;font-size:15px;color:var(--mu)}

.s19 .rev{display:grid;gap:30px}
.s19 .rev blockquote{margin:0;position:relative;padding-top:56px;font-family:'Syne',sans-serif;font-weight:600;font-size:clamp(22px,3.2vw,34px);line-height:1.3;letter-spacing:-.02em}
.s19 .rev blockquote::before{content:"\\201C";position:absolute;left:-4px;top:-6px;font-family:'Syne',sans-serif;font-weight:800;font-size:56px;line-height:1}
.s19 .rev cite{display:block;margin-top:20px;font-family:'Inter',sans-serif;font-style:normal;font-weight:500;font-size:15px;color:var(--mu)}
.s19 .shots{margin-top:44px;display:flex;gap:26px;overflow-x:auto;scroll-snap-type:x mandatory;padding:12px 12px 18px;scrollbar-width:thin;scrollbar-color:#111111 transparent}
.s19 .shots figure{flex:0 0 min(250px,74%);scroll-snap-align:start}
.s19 .shots img{width:100%;height:auto;aspect-ratio:1/1;object-fit:cover;border:1px solid var(--ink)}

.s19 .contact{background:var(--ink);color:var(--iv);padding:72px 0 0}
.s19 .contact .lbl{color:var(--stone)}
.s19 .contact h2{color:var(--iv);font-size:clamp(28px,4.4vw,42px);line-height:1.08;font-weight:800;letter-spacing:-.035em;margin-top:18px}
.s19 .contact .lead{margin-top:20px;color:#C9C3B8;max-width:520px}
.s19 .c-grid{display:grid;gap:40px}
.s19 .c-list{border-top:2px solid var(--iv)}
.s19 .c-list a{display:grid;grid-template-columns:96px 1fr auto;gap:12px;align-items:center;min-height:64px;padding:14px 10px;border-bottom:1px solid #3A3732;text-decoration:none;transition:background .25s ease}
.s19 .c-list a:hover{background:#1E1C1A}
.s19 .c-list small{font-size:13px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--stone)}
.s19 .c-list b{font-weight:500;font-size:16px;color:var(--iv);overflow-wrap:anywhere}
.s19 .c-list .ic{color:var(--iv)}
.s19 .foot{margin-top:72px;padding:28px 0 30px;border-top:1px solid #3A3732;display:grid;gap:22px}
.s19 .foot .brand{margin:0}
.s19 .foot .brand b{color:var(--iv)}
.s19 .foot ul{display:flex;flex-wrap:wrap;gap:6px 22px;font-size:14px;color:#C9C3B8}
.s19 .foot .copy{font-size:13px;color:#C9C3B8}
.s19 .foot .locs{font-family:'Syne',sans-serif;font-weight:700;font-size:20px;color:var(--iv);letter-spacing:-.01em}

@media (min-width:700px){
  .s19 .sec{padding:96px 0}
  .s19 .top .book{display:inline-flex}
  .s19 .stagger figure:nth-child(2){margin-top:96px}
  .s19 .stagger figure:nth-child(3){margin-top:44px}
  .s19 .stagger .cap{font-size:14px}
  .s19 .stagger .cap span{display:inline}
  .s19 .p-cols{grid-template-columns:1fr 1fr;gap:32px}
  .s19 .method{grid-template-columns:repeat(3,minmax(0,1fr))}
  .s19 .method article{padding:30px 28px 34px;border-bottom:0}
  .s19 .method article:first-child{padding-left:0}
  .s19 .method article:last-child{padding-right:0}
  .s19 .method article+article{border-left:1px solid var(--ink)}
  .s19 .ben{grid-template-columns:1.3fr 1fr;gap:56px;align-items:start}
  .s19 .steps{grid-template-columns:repeat(3,minmax(0,1fr));gap:28px}
  .s19 .steps li{padding:84px 0 0;border-top:2px solid var(--ink)}
  .s19 .steps li::before{top:20px}
  .s19 .row{grid-template-columns:minmax(0,1fr) auto auto;gap:8px 28px;align-items:center}
  .s19 .row p{grid-column:1;grid-row:2}
  .s19 .row .amt,.s19 .row .go{grid-row:1/3}
  .s19 .row .go{justify-self:end}
  .s19 .home{grid-template-columns:1fr 1.3fr;padding:32px 36px}
  .s19 .expect{padding:40px 44px}
  .s19 .contact{padding-top:104px}
  .s19 .foot{grid-template-columns:auto 1fr auto;align-items:center}
  .s19 .foot ul{justify-content:center}
}
@media (min-width:1000px){
  .s19 .row{grid-template-columns:minmax(0,1.1fr) minmax(0,1.4fr) auto auto;gap:28px}
  .s19 .row p{grid-column:auto;grid-row:auto}
  .s19 .row .amt,.s19 .row .go{grid-row:auto}
}
@media (min-width:1040px){
  .s19 .nav{display:flex}
  .s19 details[data-menu]{display:none}
}
@media (min-width:900px){
  .s19 .h-grid{grid-template-columns:repeat(12,minmax(0,1fr));gap:24px}
  .s19 .h-side{grid-column:1/5;align-self:end;padding-bottom:12px}
  .s19 .stagger{grid-column:6/13}
  .s19 .practice{grid-template-columns:repeat(12,minmax(0,1fr));gap:24px}
  .s19 .practice>div{grid-column:3/13}
  .s19 .gallery{grid-template-columns:repeat(12,minmax(0,1fr));gap:24px;row-gap:56px}
  .s19 .g1{grid-column:1/8}
  .s19 .g2{grid-column:9/13;margin-top:140px}
  .s19 .g-note{grid-column:1/5}
  .s19 .gallery .g3{grid-column:7/12;max-width:none}
  .s19 .idx li{grid-template-columns:64px minmax(0,.9fr) minmax(0,1.3fr) 48px;gap:24px;align-items:center;padding:26px 14px}
  .s19 .idx p{grid-column:auto}
  .s19 .idx .ic{grid-column:4;grid-row:1;justify-self:end}
  .s19 .about{grid-template-columns:repeat(12,minmax(0,1fr));gap:24px}
  .s19 .ab-ph{grid-column:1/6}
  .s19 .ab-tx{grid-column:7/13}
  .s19 .rev{grid-template-columns:repeat(12,minmax(0,1fr));gap:24px}
  .s19 .rev blockquote{grid-column:2/12}
  .s19 .c-grid{grid-template-columns:1fr 1fr;gap:64px;align-items:end}
}
@media (max-width:899px){
  .s19 .idx .ic{grid-column:3;grid-row:1}
}
@media (max-width:400px){
  .s19 .mt{display:none}
  .s19 details[data-menu] summary{padding:0 14px}
}
@media (max-width:520px){
  .s19 .c-list a{grid-template-columns:minmax(0,1fr) auto;gap:2px 12px;padding:14px 4px}
  .s19 .c-list small{grid-column:1}
  .s19 .c-list b{grid-column:1;grid-row:2}
  .s19 .c-list .ic{grid-column:2;grid-row:1/3}
}
@media (max-width:420px){
  .s19 .brand b{font-size:19px}
  .s19 .figs span{font-size:13px}
  .s19 .figs div{padding-right:8px}
  .s19 .figs div+div{padding-left:12px}
}
`,
  html: function (C, I) {
    var wa = 'href="' + C.whatsapp + '" target="_blank" rel="noopener"';
    var ig = 'href="' + C.instagramUrl + '" target="_blank" rel="noopener"';
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    var nav = [['s19-practice', 'Practice'], ['s19-gallery', 'Gallery'], ['s19-index', 'Index'], ['s19-method', 'Method'], ['s19-about', 'About'], ['s19-prices', 'Prices'], ['s19-contact', 'Contact']];
    var ph = C.photos;
    var shead = function (no, label, title) {
      return '<div class="shead"><span class="no">' + no + '</span><span class="lbl">' + label + '</span><h2>' + title + '</h2></div>';
    };
    var fig = function (p, n, cls) {
      return '<figure class="' + cls + '"><div class="crop"><img src="' + p.src + '" alt="' + p.alt + '" loading="lazy" width="' + p.w + '" height="' + p.h + '" style="object-position:' + p.pos + '"></div><figcaption class="cap"><b>' + n + '</b><span>' + p.alt + '</span></figcaption></figure>';
    };
    var sysIcons = ['nerve', 'drop', 'web'];

    return '<div class="s19">' +
      '<div class="wrap">' +
        '<header class="top" id="s19-top">' +
          '<a class="brand" href="#s19-top"><img src="' + C.logo + '" alt="' + C.brand + ' logo" loading="lazy" width="600" height="600"><b>' + C.shortName + '</b></a>' +
          '<nav class="nav" aria-label="Main">' + nav.map(function (n) { return '<a href="#' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav>' +
          '<a class="btn btn-ink book" ' + wa + '>Book' + I('arrow', 16) + '</a>' +
          '<details data-menu><summary aria-label="Open menu"><i aria-hidden="true"></i><span class="mt">Menu</span></summary><div class="panel">' +
            nav.map(function (n, i) { return '<a href="#' + n[0] + '"><span>' + pad(i + 1) + '</span>' + n[1] + '</a>'; }).join('') +
            '<a class="btn btn-ink" ' + wa + '>Book a session' + I('arrow', 16) + '</a></div></details>' +
        '</header>' +

        '<section class="hero" aria-label="Welcome">' +
          '<div class="meta"><span>' + C.role + '</span><span>' + C.locations.join(' — ') + '</span></div>' +
          '<h1>' + C.hero.t1 + ' <span>' + C.hero.t2 + '</span></h1>' +
          '<div class="h-grid">' +
            '<div class="h-side"><p class="d">' + C.hero.desc + '</p>' +
              '<div class="tg"><b>' + C.tagline + '</b><span lang="mr">' + C.taglineMr + '</span></div>' +
              '<div class="ctas"><a class="btn btn-ink" ' + wa + '>Book a session' + I('arrow', 16) + '</a><a class="btn btn-line" href="#s19-practice">The practice</a></div></div>' +
            '<div class="stagger">' + fig(ph[3], '01', '') + fig(ph[4], '02', '') + fig(ph[5], '03', '') + '</div>' +
          '</div>' +
        '</section>' +
      '</div>' +

      '<section class="sec" id="s19-practice" style="padding-top:24px"><div class="wrap">' +
        shead('01', 'Practice', C.cst.title) +
        '<div class="practice"><div>' +
          '<p class="statement">' + C.cst.p1 + '</p>' +
          '<div class="p-cols"><p>' + C.cst.p2 + '</p><p>' + C.specialties.desc + '</p></div>' +
          '<div class="figs">' + C.stats.map(function (s) { return '<div><b>' + s.v + '</b><span>' + s.l + '</span></div>'; }).join('') + '</div>' +
        '</div></div>' +
      '</div></section>' +

      '<section class="sec" id="s19-gallery" style="padding-top:0"><div class="wrap">' +
        shead('02', 'Gallery', 'Inside a session') +
        '<div class="gallery">' +
          fig(ph[0], 'Plate 01', 'g1') +
          fig(ph[1], 'Plate 02', 'g2') +
          '<div class="g-note"><span class="lbl">' + C.subtitle + '</span><p>' + C.cst.note + '</p></div>' +
          fig(ph[2], 'Plate 03', 'g3') +
        '</div>' +
      '</div></section>' +

      '<section class="sec" id="s19-index" style="padding-top:0"><div class="wrap">' +
        shead('03', 'Index', C.specialties.title) +
        '<ol class="idx">' + C.specialties.items.map(function (s, i) {
          return '<li><span class="n">' + pad(i + 1) + '</span><h3>' + s.t + '</h3><p>' + s.d + '</p>' + I(s.icon, 30, 1.4) + '</li>';
        }).join('') + '</ol>' +
      '</div></section>' +

      '<section class="sec" id="s19-method" style="padding-top:0"><div class="wrap">' +
        shead('04', 'Method', 'Three systems, one gentle touch') +
        '<div class="method">' + C.cst.systems.map(function (s, i) {
          return '<article><div class="k">' + I(sysIcons[i], 40, 1.3) + '<span>' + pad(i + 1) + '</span></div><h3>' + s.t + '</h3><p>' + s.d + '</p></article>';
        }).join('') + '</div>' +
        '<div class="ben">' +
          '<ul>' + C.cst.benefits.map(function (b) { return '<li>' + I('check', 20, 2) + '<span>' + b + '</span></li>'; }).join('') + '</ul>' +
          '<div><span class="lbl">Everyday benefits</span><div class="tags">' + C.cst.chips.map(function (c) { return '<span>' + c + '</span>'; }).join('') + '</div></div>' +
        '</div>' +
      '</div></section>' +

      '<section class="sec session" id="s19-session"><div class="wrap">' +
        shead('05', 'Session', 'What to expect') +
        '<span class="dur">' + C.session.duration + '</span>' +
        '<ol class="steps">' + C.session.steps.map(function (s) { return '<li><h3>' + s.t + '</h3><p>' + s.d + '</p></li>'; }).join('') + '</ol>' +
        '<div class="expect"><span class="lbl">During your session</span><p>' + C.session.expect + '</p></div>' +
      '</div></section>' +

      '<section class="sec" id="s19-about"><div class="wrap">' +
        shead('06', 'About', 'Meet Narayni') +
        '<div class="about">' +
          '<figure class="ab-ph"><div class="fr"><img src="' + C.about.photo + '" alt="' + C.about.photoAlt + '" loading="lazy" width="746" height="734"></div><figcaption class="cap"><b>' + C.name + '</b><span>' + C.title + '</span></figcaption></figure>' +
          '<div class="ab-tx">' +
            '<span class="lbl">' + C.role + '</span><h2>' + C.about.title + '</h2>' +
            '<p class="bio">' + C.about.bio + '</p>' +
            '<blockquote class="quote">' + C.about.quote + '</blockquote>' +
            '<ol class="creds">' + C.about.creds.map(function (c) { return '<li><span>' + c + '</span></li>'; }).join('') + '</ol>' +
            '<p class="pac">' + C.pacific + '</p>' +
            '<div class="also"><span class="lbl">Also offered</span><h3>' + C.counselling.title + '</h3><p>' + C.counselling.p1 + '</p>' +
              '<ul>' + C.counselling.helps.map(function (h) { return '<li>' + h + '</li>'; }).join('') + '</ul></div>' +
          '</div>' +
        '</div>' +
      '</div></section>' +

      '<section class="sec" id="s19-prices" style="padding-top:0"><div class="wrap">' +
        shead('07', 'Prices', 'Sessions &amp; fees') +
        '<div class="ledger">' + C.pricing.items.map(function (p) {
          return '<div class="row"><h3>' + p.t + (p.tag ? '<span class="tag">' + p.tag + '</span>' : '') + (p.sub ? '<small>' + p.sub + '</small>' : '') + '</h3>' +
            '<p>' + p.d + '</p><span class="amt">' + p.p + '</span><a class="go" ' + wa + '>' + p.cta + I('arrow', 16) + '</a></div>';
        }).join('') + '</div>' +
        '<div class="home"><div><span class="lbl">On request</span><h3 style="margin-top:8px">' + C.pricing.home.t + '</h3><p>' + C.pricing.home.d + '</p></div>' +
          '<ul>' + C.pricing.home.pts.map(function (p) { return '<li><span>' + p + '</span></li>'; }).join('') + '</ul></div>' +
        '<p class="pnote">' + C.pricing.note + '</p>' +
      '</div></section>' +

      '<section class="sec" id="s19-review" style="padding-top:0"><div class="wrap">' +
        shead('08', 'Review', 'In clients’ words') +
        '<div class="rev"><blockquote>' + C.review.q + '<cite>' + C.review.who + '</cite></blockquote></div>' +
        '<div class="shots" role="list" aria-label="Messages from clients">' + C.reviewImgs.map(function (r, i) {
          return '<figure role="listitem"><img src="' + r.src + '" alt="' + r.alt + '" loading="lazy" width="600" height="600"><figcaption class="cap"><b>' + pad(i + 1) + '</b><span>' + r.t + '</span></figcaption></figure>';
        }).join('') + '</div>' +
      '</div></section>' +

      '<section class="contact" id="s19-contact"><div class="wrap">' +
        '<div class="c-grid">' +
          '<div><span class="lbl">09 — Contact</span><h2>' + C.locations.join(' • ') + '</h2><p class="lead">Book a session or a short Pre-Consultation Call on WhatsApp.</p>' +
            '<div class="ctas"><a class="btn btn-iv" ' + wa + '>' + I('whatsapp', 18) + 'Book on WhatsApp</a></div></div>' +
          '<div class="c-list">' +
            '<a href="' + C.tel + '"><small>Phone</small><b>' + C.phone + '</b>' + I('arrow', 18) + '</a>' +
            '<a ' + wa + '><small>WhatsApp</small><b>' + C.phone + '</b>' + I('arrow', 18) + '</a>' +
            '<a href="' + C.mailto + '"><small>Email</small><b>' + C.email + '</b>' + I('arrow', 18) + '</a>' +
            '<a ' + ig + '><small>Instagram</small><b>' + C.instagram + '</b>' + I('arrow', 18) + '</a>' +
          '</div>' +
        '</div>' +
        '<footer class="foot">' +
          '<a class="brand" href="#s19-top"><img src="' + C.logo + '" alt="' + C.brand + ' logo" loading="lazy" width="600" height="600"><b>' + C.brand + '</b></a>' +
          '<ul>' + C.policies.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul>' +
          '<div><div class="locs">' + C.web + '</div><div class="copy">© 2026 CST with Narayni</div></div>' +
        '</footer>' +
      '</div></section>' +
    '</div>';
  }
};
