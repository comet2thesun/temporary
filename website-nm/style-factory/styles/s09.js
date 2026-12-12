window.STYLES = window.STYLES || {};
window.STYLES[9] = {
  name: 'Scandinavian Minimal',
  fonts: 'Inter:wght@300;400;500;600',
  page: '#FFFFFF',
  checks: [
    ['#2B2B2B', '#FFFFFF', 'body text on white'],
    ['#2B2B2B', '#F2F2F0', 'body text on warm grey'],
    ['#1F1F1F', '#FFFFFF', 'headings on white'],
    ['#1F1F1F', '#F2F2F0', 'headings on warm grey'],
    ['#5F5F5F', '#FFFFFF', 'muted text on white'],
    ['#5F5F5F', '#F2F2F0', 'muted text on warm grey'],
    ['#4F6656', '#FFFFFF', 'sage labels and links on white'],
    ['#4F6656', '#F2F2F0', 'sage labels on warm grey'],
    ['#3E5345', '#E4E9E3', 'sage icon / chip text on sage mist'],
    ['#FFFFFF', '#333333', 'primary button text, gradient top'],
    ['#FFFFFF', '#1F1F1F', 'primary button text, gradient bottom'],
    ['#2B2B2B', '#FFFFFF', 'secondary button text'],
    ['#1F1F1F', '#FFFFFF', 'photo chip text on solid white chip'],
    ['#5F5F5F', '#FAFAF9', 'table header labels'],
    ['#2B2B2B', '#FAFAF9', 'table cell text on light row']
  ],
  css: `
.s9{--ink:#2B2B2B;--head:#1F1F1F;--muted:#5F5F5F;--line:#E2E1DD;--line2:#CFCFCB;--grey:#F2F2F0;--sage:#4F6656;--sage-d:#3E5345;--mist:#E4E9E3;
  font-family:Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--ink);background:#FFFFFF;font-size:17px;line-height:1.7;font-weight:400;overflow-x:clip;-webkit-font-smoothing:antialiased}
.s9 *,.s9 *::before,.s9 *::after{box-sizing:border-box}
.s9 img{max-width:100%;display:block}
.s9 a{color:inherit}
.s9 h1,.s9 h2,.s9 h3{color:var(--head);margin:0;overflow-wrap:break-word;text-wrap:balance;font-weight:300;letter-spacing:-.02em}
.s9 p{margin:0}
.s9 ul,.s9 ol{margin:0;padding:0;list-style:none}
.s9 .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.s9 .wrap{width:min(1160px,100% - 40px);margin-inline:auto}
.s9 .sec{padding:96px 0}
.s9 .grey{background:var(--grey)}
.s9 .lbl{display:flex;align-items:center;gap:12px;font-size:13px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:var(--sage);margin-bottom:22px}
.s9 .lbl::before{content:"";width:28px;height:1px;background:currentColor;flex:none}
.s9 h2{font-size:clamp(28px,4.4vw,42px);line-height:1.15}
.s9 h3{font-size:19px;font-weight:500;letter-spacing:-.01em;line-height:1.35}
.s9 .lead{font-size:18px;color:var(--muted);max-width:56ch}

.s9 .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:50px;padding:0 24px;border-radius:10px;font-size:16px;font-weight:500;text-decoration:none;white-space:nowrap;transition:transform .25s ease,box-shadow .25s ease,background-color .25s ease,border-color .25s ease}
.s9 .btn-ink{background:linear-gradient(180deg,#333333,#1F1F1F);color:#FFFFFF;box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 8px 20px -10px rgba(0,0,0,.45)}
.s9 .btn-ink:hover{transform:translateY(-1px);box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 14px 26px -12px rgba(0,0,0,.5)}
.s9 .btn-line{background:#FFFFFF;color:var(--ink);border:1px solid var(--line2)}
.s9 .btn-line:hover{border-color:var(--ink)}
.s9 .btn:focus-visible,.s9 a:focus-visible,.s9 summary:focus-visible{outline:2px solid var(--sage);outline-offset:3px}
.s9 .btns{display:flex;flex-wrap:wrap;gap:12px}

.s9 .hd{position:relative;z-index:30;background:#FFFFFF;border-bottom:1px solid var(--line)}
.s9 .hd .wrap{display:flex;align-items:center;gap:24px;height:76px}
.s9 .brand{display:flex;align-items:center;gap:12px;min-width:0;margin-right:auto;text-decoration:none;color:var(--head)}
.s9 .brand img{width:42px;height:42px;border-radius:50%;flex:none;object-fit:cover}
.s9 .brand span{display:flex;flex-direction:column;min-width:0;line-height:1.25}
.s9 .brand b{font-weight:500;font-size:17px;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s9 .brand small{font-size:13px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s9 .nav{display:flex;gap:26px}
.s9 .nav a{font-size:15px;color:var(--muted);text-decoration:none;padding:6px 0;background:linear-gradient(var(--ink),var(--ink)) left bottom/0 1px no-repeat;transition:background-size .3s ease,color .2s}
.s9 .nav a:hover{color:var(--ink);background-size:100% 1px}
.s9 .hd .btn{min-height:44px;padding:0 18px;font-size:15px}
.s9 .menu{display:none;position:relative}
.s9 .menu summary{list-style:none;display:flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 14px;border:1px solid var(--line2);border-radius:10px;font-size:15px;font-weight:500;cursor:pointer;color:var(--ink);background:#FFFFFF}
.s9 .menu summary::-webkit-details-marker{display:none}
.s9 .menu summary i{display:block;width:16px;height:1px;background:currentColor;box-shadow:0 -5px 0 currentColor,0 5px 0 currentColor}
.s9 .menu[open] summary{border-color:var(--ink)}
.s9 .menu-panel{position:absolute;right:0;top:calc(100% + 10px);width:min(280px,calc(100vw - 40px));background:#FFFFFF;border:1px solid var(--line);border-radius:12px;padding:8px;box-shadow:0 24px 48px -20px rgba(0,0,0,.25)}
.s9 .menu-panel a{display:flex;align-items:center;justify-content:space-between;min-height:48px;padding:0 14px;border-radius:8px;text-decoration:none;font-size:16px;color:var(--ink)}
.s9 .menu-panel a:hover{background:var(--grey)}
.s9 .menu-panel a.btn-ink{justify-content:center;margin-top:6px;color:#FFFFFF}
@media (max-width:999px){.s9 .nav{display:none}.s9 .menu{display:block}}
@media (max-width:559px){.s9 .hd .hd-book{display:none}.s9 .hd .wrap{gap:12px;height:68px}.s9 .brand img{width:38px;height:38px}}

.s9 .hero{padding:72px 0 0;background:linear-gradient(180deg,#FFFFFF,#FFFFFF 70%,#FAFAF9)}
.s9 .hero-meta{display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px 24px;padding-bottom:22px;margin-bottom:44px;border-bottom:1px solid var(--line);font-size:13px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}
.s9 .hero-grid{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:48px;align-items:end}
.s9 .hero h1{font-size:clamp(36px,6.4vw,64px);line-height:1.04;letter-spacing:-.035em}
.s9 .hero h1 span{display:block;color:var(--muted)}
.s9 .hero-side{display:grid;gap:26px;padding-bottom:6px}
.s9 .hero-side p{font-size:17px;color:var(--muted)}
.s9 .rule{width:36px;height:1px;background:var(--line2)}
.s9 .hero-photo{position:relative;z-index:2;max-width:1024px;margin:56px auto -140px;border-radius:12px;overflow:hidden;background:#E9E8E4;box-shadow:0 30px 60px -40px rgba(0,0,0,.35)}
.s9 .hero-photo img{width:100%;aspect-ratio:16/9;object-fit:cover}
.s9 .hero-photo::after{content:"";position:absolute;inset:0;border-radius:12px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.06);background:linear-gradient(180deg,rgba(255,255,255,0) 60%,rgba(0,0,0,.12));pointer-events:none}
.s9 .chip{position:absolute;left:20px;bottom:20px;z-index:2;display:inline-flex;align-items:center;gap:8px;background:#FFFFFF;color:var(--head);font-size:14px;font-weight:500;padding:10px 16px;border-radius:999px;box-shadow:0 8px 20px -10px rgba(0,0,0,.4)}
.s9 .chip svg{color:var(--sage)}

.s9 .facts{padding:212px 0 96px}
.s9 .facts-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:24px 40px}
.s9 .fact{border-top:1px solid var(--line2);padding-top:26px}
@media (min-width:600px){.s9 .facts-grid{grid-template-columns:repeat(3,minmax(0,1fr));column-gap:32px}}
.s9 .fact b{display:block;font-size:clamp(44px,5.6vw,64px);line-height:1;font-weight:300;letter-spacing:-.04em;color:var(--head)}
.s9 .fact span{display:block;margin-top:14px;font-size:15px;color:var(--muted)}

.s9 .split{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:64px}
.s9 .help-intro{display:grid;gap:22px;align-content:start}
.s9 .help-intro p{color:var(--muted)}
.s9 .note{display:flex;gap:14px;padding:20px;border-radius:12px;background:var(--mist);color:var(--sage-d);font-size:16px;line-height:1.6}
.s9 .note svg{flex:none;margin-top:2px}
.s9 .chips{display:flex;flex-wrap:wrap;gap:8px}
.s9 .chips li{font-size:14px;padding:7px 14px;border:1px solid var(--line2);border-radius:999px;color:var(--ink)}
.s9 .help-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));column-gap:48px}
.s9 .help-list li{display:grid;grid-template-columns:44px minmax(0,1fr);gap:18px;padding:28px 0;border-top:1px solid var(--line)}
.s9 .ico{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:var(--mist);color:var(--sage-d)}
.s9 .help-list p{margin-top:6px;font-size:16px;color:var(--muted);line-height:1.65}

.s9 .sess{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:72px;align-items:center}
.s9 .sess-photo{margin:0;width:100%;max-width:440px}
.s9 .sess-photo img{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:12px}
.s9 .sess-photo figcaption{margin-top:12px;font-size:14px;color:var(--muted)}
.s9 .steps{margin-top:36px;counter-reset:st}
.s9 .steps li{display:grid;grid-template-columns:44px minmax(0,1fr);gap:20px;padding:22px 0;border-top:1px solid var(--line2)}
.s9 .steps li:last-child{border-bottom:1px solid var(--line2)}
.s9 .steps li::before{counter-increment:st;content:counter(st);width:44px;height:44px;border-radius:50%;border:1px solid var(--line2);display:grid;place-items:center;font-size:16px;font-weight:500;color:var(--head);background:#FFFFFF}
.s9 .steps p{margin-top:4px;font-size:16px;color:var(--muted)}
.s9 .expect{margin-top:28px;padding:24px 26px;border-radius:12px;background:#FFFFFF;box-shadow:0 1px 0 var(--line),0 18px 40px -30px rgba(0,0,0,.3)}
.s9 .expect h3{margin-bottom:8px}
.s9 .expect p{font-size:16px;color:var(--muted)}
.s9 .callnote{display:flex;flex-wrap:wrap;align-items:center;gap:6px 16px;margin-top:22px;font-size:16px;color:var(--muted)}
.s9 .tlink{display:inline-flex;align-items:center;gap:8px;min-height:44px;color:var(--sage);font-weight:500;text-decoration:none;border-bottom:1px solid transparent}
.s9 .tlink:hover{border-bottom-color:currentColor}

.s9 .faq details{border-bottom:1px solid var(--line)}
.s9 .faq details:first-child{border-top:1px solid var(--line)}
.s9 .faq summary{list-style:none;display:flex;align-items:center;justify-content:space-between;gap:20px;min-height:68px;padding:14px 0;cursor:pointer;font-size:18px;font-weight:500;color:var(--head);letter-spacing:-.01em}
.s9 .faq summary::-webkit-details-marker{display:none}
.s9 .faq summary::after{content:"";flex:none;width:32px;height:32px;border-radius:50%;border:1px solid var(--line2);background:linear-gradient(var(--ink),var(--ink)) center/12px 1px no-repeat,linear-gradient(var(--ink),var(--ink)) center/1px 12px no-repeat;transition:transform .3s ease,background-color .3s}
.s9 .faq details[open] summary::after{transform:rotate(45deg);background-color:var(--grey)}
.s9 .faq details p{padding:0 56px 24px 0;color:var(--muted);font-size:17px}
.s9 .faq-side{display:grid;gap:20px;align-content:start}
.s9 .faq-side p{color:var(--muted)}

.s9 .p-head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:20px 40px;margin-bottom:44px}
.s9 .p-head p{max-width:44ch;color:var(--muted);font-size:16px}
.s9 .ptable{width:100%;border-collapse:separate;border-spacing:0;background:#FFFFFF;border-radius:12px;box-shadow:0 0 0 1px var(--line),0 30px 60px -45px rgba(0,0,0,.35);overflow:hidden}
.s9 .ptable th{text-align:left;font-size:13px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);background:#FAFAF9;padding:18px 24px;border-bottom:1px solid var(--line)}
.s9 .ptable td{padding:28px 24px;vertical-align:top;border-bottom:1px solid var(--line);font-size:16px;color:var(--muted)}
.s9 .ptable tr:last-child td{border-bottom:0}
.s9 .ptable td.nm{color:var(--head);width:28%}
.s9 .ptable td.nm b{display:block;font-size:19px;font-weight:500;letter-spacing:-.01em}
.s9 .ptable td.nm small{display:block;margin-top:4px;font-size:14px;color:var(--muted)}
.s9 .tag{display:inline-block;margin-top:10px;font-size:13px;font-weight:500;color:var(--sage-d);background:var(--mist);padding:4px 10px;border-radius:999px}
.s9 .ptable td.pr{font-size:30px;font-weight:300;letter-spacing:-.03em;color:var(--head);white-space:nowrap;width:14%}
.s9 .ptable td.bk{text-align:right;width:18%}
.s9 .ptable td.bk .btn{min-height:46px;padding:0 18px;font-size:15px}
.s9 .home{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:24px 56px;margin-top:28px;padding:32px;border-radius:12px;border:1px solid var(--line2)}
.s9 .home p{color:var(--muted);font-size:16px;margin-top:8px}
.s9 .home li{display:grid;grid-template-columns:22px minmax(0,1fr);gap:12px;padding:10px 0;border-top:1px solid var(--line);font-size:16px}
.s9 .home li:first-child{border-top:0;padding-top:0}
.s9 .home li svg{color:var(--sage);margin-top:3px}
@media (max-width:759px){
  .s9 .ptable,.s9 .ptable tbody,.s9 .ptable tr,.s9 .ptable td{display:block;width:100%}
  .s9 .ptable{background:transparent;box-shadow:none;border-radius:0;overflow:visible}
  .s9 .ptable thead{display:none}
  .s9 .ptable tr{background:#FFFFFF;border-radius:12px;box-shadow:0 0 0 1px var(--line);padding:6px 22px;margin-bottom:14px}
  .s9 .ptable td{padding:14px 0;border-bottom:1px solid var(--line)}
  .s9 .ptable td.nm,.s9 .ptable td.pr,.s9 .ptable td.bk{width:100%}
  .s9 .ptable td[data-l]::before{content:attr(data-l);display:block;font-size:13px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin-bottom:6px}
  .s9 .ptable td.bk{text-align:left;border-bottom:0;padding-bottom:18px}
  .s9 .ptable td.bk .btn{width:100%}
  .s9 .home{padding:24px 20px}
}

.s9 .about{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:72px;align-items:start}
.s9 .portrait{margin:0;width:100%;max-width:min(320px,78vw)}
.s9 .portrait img{width:100%;aspect-ratio:1/1;object-fit:cover;object-position:50% 30%;border-radius:12px;background:#EFEDE8}
.s9 .portrait figcaption{display:grid;gap:4px;padding:20px 0 0;border-bottom:1px solid var(--line);padding-bottom:20px}
.s9 .portrait figcaption b{font-size:19px;font-weight:500;color:var(--head)}
.s9 .portrait figcaption span{font-size:15px;color:var(--muted)}
.s9 .about-body{display:grid;gap:24px}
.s9 .about-body>p{color:var(--muted)}
.s9 .about blockquote{margin:6px 0;padding:6px 0 6px 26px;border-left:1px solid var(--sage);font-size:clamp(21px,2.4vw,26px);font-weight:300;line-height:1.45;letter-spacing:-.015em;color:var(--head)}
.s9 .creds{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));column-gap:32px;border-top:1px solid var(--line)}
.s9 .creds li{display:grid;grid-template-columns:22px minmax(0,1fr);gap:12px;padding:14px 0;border-bottom:1px solid var(--line);font-size:16px;line-height:1.55}
.s9 .creds svg{color:var(--sage);margin-top:2px}

.s9 .rev-q{max-width:880px}
.s9 .rev-q svg{color:var(--sage)}
.s9 .rev-q blockquote{margin:18px 0 0;font-size:clamp(22px,2.8vw,32px);line-height:1.4;font-weight:300;letter-spacing:-.02em;color:var(--head)}
.s9 .rev-q cite{display:block;margin-top:20px;font-style:normal;font-size:15px;color:var(--muted)}
.s9 .shots-head{display:flex;justify-content:space-between;align-items:center;gap:16px;margin:64px 0 20px;padding-top:24px;border-top:1px solid var(--line2)}
.s9 .shots-head h3{font-size:19px}
.s9 .shots-head span{font-size:14px;color:var(--muted);display:inline-flex;align-items:center;gap:6px}
.s9 .shots{display:flex;gap:18px;overflow-x:auto;scroll-snap-type:x mandatory;padding:4px 2px 16px;scrollbar-width:thin;scrollbar-color:var(--line2) transparent;overscroll-behavior-x:contain}
.s9 .shots figure{flex:0 0 clamp(220px,24vw,270px);margin:0;scroll-snap-align:start}
.s9 .shots img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:10px;background:#FFFFFF;box-shadow:0 0 0 1px var(--line),0 16px 30px -24px rgba(0,0,0,.4)}
.s9 .shots figcaption{margin-top:12px;font-size:15px;font-weight:500;color:var(--head)}

.s9 .contact{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,5fr) minmax(0,3fr);gap:48px;padding:56px;border-radius:16px;background:linear-gradient(160deg,#F7F7F5,#ECECE9)}
.s9 .contact .c-main{display:grid;gap:22px;align-content:start}
.s9 .contact .c-main p{color:var(--muted)}
.s9 .c-col .ch{font-size:13px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:var(--muted);margin-bottom:14px}
.s9 .c-list a,.s9 .c-list span{display:flex;align-items:center;gap:12px;min-height:48px;border-bottom:1px solid var(--line2);text-decoration:none;font-size:16px;color:var(--ink);overflow-wrap:anywhere}
.s9 .c-list a:hover{color:var(--sage)}
.s9 .c-list svg{flex:none;color:var(--sage)}
.s9 .locs li{display:flex;align-items:baseline;gap:14px;padding:12px 0;border-bottom:1px solid var(--line2);font-size:22px;font-weight:300;letter-spacing:-.02em;color:var(--head)}
.s9 .locs li small{font-size:13px;font-weight:500;letter-spacing:.1em;color:var(--muted)}
.s9 .locs-note{margin-top:14px;font-size:14px;color:var(--muted);line-height:1.6}

.s9 .sec p.lbl{color:var(--sage);font-size:13px}
.s9 .help-intro p.note{color:var(--sage-d)}

.s9 .ft{border-top:1px solid var(--line);padding:56px 0 32px;font-size:15px;color:var(--muted)}
.s9 .ft-top{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,3fr) minmax(0,2fr) minmax(0,2fr);gap:36px}
.s9 .ft-brand{display:flex;gap:14px;align-items:flex-start}
.s9 .ft-brand img{width:52px;height:52px;border-radius:50%;flex:none}
.s9 .ft-brand b{display:block;color:var(--head);font-weight:500;font-size:17px}
.s9 .ft h4{margin:0 0 12px;font-size:13px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:var(--head)}
.s9 .ft li{padding:4px 0}
.s9 .ft a{text-decoration:none;color:var(--muted);overflow-wrap:anywhere}
.s9 .ft a:hover{color:var(--ink)}
.s9 .ft-bot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;margin-top:44px;padding-top:22px;border-top:1px solid var(--line);font-size:13px}

@media (max-width:959px){
  .s9 .split,.s9 .sess,.s9 .about,.s9 .contact,.s9 .home{grid-template-columns:minmax(0,1fr)}
  .s9 .split,.s9 .sess,.s9 .about{gap:44px}
  .s9 .contact{padding:40px 32px;gap:36px}
  .s9 .ft-top{grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr))}
}
@media (max-width:759px){
  .s9{font-size:16px}
  .s9 .sec{padding:56px 0}
  .s9 .hero{padding-top:40px}
  .s9 .hero-meta{margin-bottom:28px;font-size:13px;letter-spacing:.1em}
  .s9 .hero-grid{grid-template-columns:minmax(0,1fr);gap:24px}
  .s9 .hero-photo{margin:36px auto -72px}
  .s9 .hero-photo img{aspect-ratio:4/3}
  .s9 .chip{left:12px;bottom:12px;font-size:13px;padding:8px 12px}
  .s9 .facts{padding:120px 0 56px}
  .s9 .btns .btn{flex:1 1 auto}
  .s9 .faq details p{padding-right:0}
  .s9 .contact{padding:32px 20px;border-radius:12px}
  .s9 .shots-head{margin-top:44px}
}
`,
  html: function (C, I) {
    var wa = 'href="' + C.whatsapp + '" target="_blank" rel="noopener"';
    var nav = [['s9-help', 'Conditions'], ['s9-session', 'First session'], ['s9-faq', 'FAQ'], ['s9-prices', 'Prices'], ['s9-about', 'About'], ['s9-contact', 'Contact']];
    var ph = C.photos;
    var hero = ph[1], sessPh = ph[4];
    return `<div class="s9">
<header class="hd"><div class="wrap">
  <a class="brand" href="#s9-top"><img src="${C.logo}" alt="CST with Narayni logo" width="600" height="600"><span><b>${C.shortName}</b><small>${C.role}</small></span></a>
  <nav class="nav" aria-label="Main">${nav.map(function (n) { return `<a href="#${n[0]}">${n[1]}</a>`; }).join('')}</nav>
  <a class="btn btn-ink hd-book" ${wa}>Book a session</a>
  <details class="menu" data-menu><summary aria-label="Open menu"><i></i>Menu</summary>
    <div class="menu-panel">${nav.map(function (n) { return `<a href="#${n[0]}">${n[1]}${I('chevron', 16)}</a>`; }).join('')}<a class="btn btn-ink" ${wa}>Book on WhatsApp</a></div>
  </details>
</div></header>

<section class="hero" id="s9-top"><div class="wrap">
  <div class="hero-meta"><span>Craniosacral Therapy</span><span>${C.locations.join(' • ')}</span></div>
  <div class="hero-grid">
    <h1>${C.hero.t1}<span>${C.hero.t2}</span></h1>
    <div class="hero-side">
      <div class="rule" aria-hidden="true"></div>
      <p>${C.hero.desc}</p>
      <div class="btns"><a class="btn btn-ink" ${wa}>${I('whatsapp', 18)}Book a session</a><a class="btn btn-line" href="${C.tel}">${I('phone', 18)}Call</a></div>
    </div>
  </div>
  <figure class="hero-photo"><img src="${hero.src}" alt="${hero.alt}" loading="lazy" width="1024" height="683" style="object-position:${hero.pos}"><span class="chip">${I('leaf', 16)}${C.subtitle}</span></figure>
</div></section>

<section class="grey facts" aria-label="Three facts"><div class="wrap">
  <p class="lbl">Three facts</p>
  <div class="facts-grid">${C.stats.map(function (s) { return `<div class="fact"><b>${s.v}</b><span>${s.l}</span></div>`; }).join('')}</div>
</div></section>

<section class="sec" id="s9-help"><div class="wrap split">
  <div class="help-intro">
    <p class="lbl">Conditions</p>
    <h2>What CST can help with</h2>
    <p>${C.specialties.desc}</p>
    <p class="note">${I('shield', 22)}<span>${C.cst.note}</span></p>
    <ul class="chips" aria-label="Benefits">${C.cst.chips.map(function (c) { return `<li>${c}</li>`; }).join('')}</ul>
  </div>
  <ul class="help-list">${C.specialties.items.map(function (s) { return `<li><span class="ico">${I(s.icon, 22)}</span><div><h3>${s.t}</h3><p>${s.d}</p></div></li>`; }).join('')}</ul>
</div></section>

<section class="sec grey" id="s9-session"><div class="wrap sess">
  <figure class="sess-photo"><img src="${sessPh.src}" alt="${sessPh.alt}" loading="lazy" width="683" height="1024" style="object-position:${sessPh.pos}"><figcaption>${sessPh.alt}</figcaption></figure>
  <div>
    <p class="lbl">${C.session.duration}</p>
    <h2>Your first session</h2>
    <ol class="steps">${C.session.steps.map(function (s) { return `<li><div><h3>${s.t}</h3><p>${s.d}</p></div></li>`; }).join('')}</ol>
    <div class="expect"><h3>What to expect</h3><p>${C.session.expect}</p></div>
    <p class="callnote">Not sure yet? Start with a ${C.pricing.items[0].t} (${C.pricing.items[0].p}).<a class="tlink" ${wa}>${C.pricing.items[0].cta}${I('arrow', 16)}</a></p>
  </div>
</div></section>

<section class="sec" id="s9-faq"><div class="wrap split">
  <div class="faq-side">
    <p class="lbl">FAQ</p>
    <h2>Questions, answered</h2>
    <p>Anything else you would like to know? Send a message on WhatsApp or call.</p>
    <a class="tlink" ${wa}>${I('whatsapp', 18)}Ask on WhatsApp</a>
  </div>
  <div class="faq">${C.faq.map(function (f, i) { return `<details${i === 0 ? ' open' : ''}><summary>${f.q}</summary><p>${f.a}</p></details>`; }).join('')}</div>
</div></section>

<section class="sec grey" id="s9-prices"><div class="wrap">
  <div class="p-head"><div><p class="lbl">Prices</p><h2>Sessions and fees</h2></div><p>${C.pricing.note}</p></div>
  <table class="ptable">
    <thead><tr><th scope="col">Session</th><th scope="col">What it includes</th><th scope="col">Fee</th><th scope="col"><span class="sr">Book</span></th></tr></thead>
    <tbody>${C.pricing.items.map(function (p) { return `<tr><td class="nm" data-l="Session"><b>${p.t}</b>${p.sub ? `<small>${p.sub}</small>` : ''}${p.tag ? `<span class="tag">${p.tag}</span>` : ''}</td><td data-l="What it includes">${p.d}</td><td class="pr" data-l="Fee">${p.p}</td><td class="bk"><a class="btn btn-ink" ${wa}>${p.cta}</a></td></tr>`; }).join('')}</tbody>
  </table>
  <div class="home"><div><h3>${C.pricing.home.t}</h3><p>${C.pricing.home.d}</p></div><ul>${C.pricing.home.pts.map(function (t) { return `<li>${I('check', 18)}<span>${t}</span></li>`; }).join('')}</ul></div>
</div></section>

<section class="sec" id="s9-about"><div class="wrap about">
  <figure class="portrait"><img src="${C.about.photo}" alt="${C.about.photoAlt}" loading="lazy" width="746" height="734"><figcaption><b>${C.name}</b><span>${C.title}</span><span>${C.pacific}</span></figcaption></figure>
  <div class="about-body">
    <p class="lbl">About Narayni</p>
    <h2>${C.about.title}</h2>
    <p>${C.about.bio}</p>
    <blockquote>${C.about.quote}</blockquote>
    <ul class="creds">${C.about.creds.map(function (c) { return `<li>${I('check', 18)}<span>${c}</span></li>`; }).join('')}</ul>
  </div>
</div></section>

<section class="sec grey" id="s9-reviews"><div class="wrap">
  <div class="rev-q"><p class="lbl">Client words</p>${I('quote', 34, 1.3)}<blockquote>${C.review.q}</blockquote><cite>${C.review.who}</cite></div>
  <div class="shots-head"><h3>Messages from clients</h3><span>Scroll ${I('arrow', 16)}</span></div>
  <div class="shots">${C.reviewImgs.map(function (r) { return `<figure><img src="${r.src}" alt="${r.alt}" loading="lazy" width="600" height="600"><figcaption>${r.t}</figcaption></figure>`; }).join('')}</div>
</div></section>

<section class="sec" id="s9-contact"><div class="wrap">
  <div class="contact">
    <div class="c-main"><p class="lbl">Contact</p><h2>Book a session</h2><p>${C.tagline} Message on WhatsApp or call to book your session.</p><div class="btns"><a class="btn btn-ink" ${wa}>${I('whatsapp', 18)}WhatsApp</a><a class="btn btn-line" href="${C.tel}">${I('phone', 18)}Call</a></div></div>
    <div class="c-col"><p class="ch">Reach Narayni</p><div class="c-list">
      <a href="${C.tel}">${I('phone', 18)}${C.phone}</a>
      <a ${wa}>${I('whatsapp', 18)}WhatsApp</a>
      <a href="${C.mailto}">${I('mail', 18)}${C.email}</a>
      <a href="${C.instagramUrl}" target="_blank" rel="noopener">${I('instagram', 18)}${C.instagram}</a>
    </div></div>
    <div class="c-col"><p class="ch">Locations</p><ol class="locs">${C.locations.map(function (l, i) { return `<li><small>0${i + 1}</small>${l}</li>`; }).join('')}</ol><p class="locs-note">The session location will be as per venue availability.</p></div>
  </div>
</div></section>

<footer class="ft"><div class="wrap">
  <div class="ft-top">
    <div class="ft-brand"><img src="${C.logo}" alt="CST with Narayni logo" loading="lazy" width="600" height="600"><div><b>${C.brand}</b><span>${C.tagline}</span></div></div>
    <div><h4>Contact</h4><ul><li><a href="${C.tel}">${C.phone}</a></li><li><a ${wa}>WhatsApp</a></li><li><a href="${C.mailto}">${C.email}</a></li><li><a href="${C.instagramUrl}" target="_blank" rel="noopener">${C.instagram}</a></li></ul></div>
    <div><h4>Locations</h4><ul>${C.locations.map(function (l) { return `<li>${l}</li>`; }).join('')}</ul></div>
    <div><h4>Policies</h4><ul>${C.policies.map(function (p) { return `<li>${p}</li>`; }).join('')}</ul></div>
  </div>
  <div class="ft-bot"><span>© 2026 CST with Narayni</span><span>${C.web}</span></div>
</div></footer>
</div>`;
  }
};
