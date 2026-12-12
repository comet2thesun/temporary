window.STYLES = window.STYLES || {};
window.STYLES[13] = {
  name: 'Editorial Mono',
  fonts: 'Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,500;0,6..96,700;1,6..96,400;1,6..96,500&family=Libre+Franklin:wght@400;500;600',
  page: '#FFFFFF',
  checks: [
    ['#111111', '#FFFFFF', 'body text on white'],
    ['#000000', '#FFFFFF', 'headings on white'],
    ['#555555', '#FFFFFF', 'muted text / captions on white'],
    ['#111111', '#F4F3EF', 'body text on paper'],
    ['#000000', '#F4F3EF', 'headings on paper'],
    ['#555555', '#F4F3EF', 'muted text on paper'],
    ['#111111', '#ECEAE4', 'text on hero gradient end stop'],
    ['#555555', '#ECEAE4', 'muted text on hero gradient end stop'],
    ['#FFFFFF', '#000000', 'button text on black / cover tag / table head'],
    ['#000000', '#FFFFFF', 'inverted button text'],
    ['#FFFFFF', '#0B0B0B', 'text on black band'],
    ['#FFFFFF', '#262626', 'text on black band gradient light stop'],
    ['#BDBDBD', '#262626', 'muted text on black band light stop'],
    ['#BDBDBD', '#0B0B0B', 'muted text on black band'],
    ['#BDBDBD', '#000000', 'colophon muted text'],
    ['#FFFFFF', '#1A1A1A', 'button hover on black'],
    ['#111111', '#FAFAF8', 'clipping caption on mat']
  ],
  css: `
.s13{overflow-x:clip;background:#fff;color:#111;font-family:'Libre Franklin',Helvetica,Arial,sans-serif;font-size:17px;line-height:1.7;-webkit-font-smoothing:antialiased}
.s13 *,.s13 *::before,.s13 *::after{box-sizing:border-box}
.s13 img{max-width:100%;display:block}
.s13 a{color:inherit}
.s13 h1,.s13 h2,.s13 h3,.s13 .serif{font-family:'Bodoni Moda','Didot','Bodoni 72',Georgia,serif;font-optical-sizing:auto;overflow-wrap:break-word;text-wrap:balance;margin:0;color:#000}
.s13 p{margin:0}
.s13 .wrap{width:min(1160px,100% - 40px);margin-inline:auto}
.s13 .lbl{font-size:13px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;line-height:1.4}
.s13 .ic{flex:none}

.s13 .folio{border-bottom:1px solid #000}
.s13 .folio .wrap{display:flex;justify-content:space-between;align-items:center;gap:16px;min-height:38px;font-size:13px;letter-spacing:.14em;text-transform:uppercase;font-weight:500}
.s13 .folio i{font-family:'Bodoni Moda',Georgia,serif;font-style:italic;text-transform:none;letter-spacing:0;font-size:15px}
.s13 .mast{position:relative;z-index:30;background:#fff}
.s13 .mast::before{content:"";display:block;height:6px;background:#000}
.s13 .mast-row{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:24px;min-height:92px;border-bottom:1px solid #000}
.s13 .nv{display:flex;align-items:center;gap:26px}
.s13 .nv.r{justify-content:flex-end}
.s13 .nv a:not(.btn){font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;text-decoration:none;padding:10px 0;background:linear-gradient(#000,#000) left bottom/0 1px no-repeat;transition:background-size .3s}
.s13 .nv a:not(.btn):hover{background-size:100% 1px}
.s13 .plate{display:flex;align-items:center;gap:14px;text-decoration:none;min-width:0}
.s13 .plate img{width:46px;height:46px;border-radius:50%;filter:grayscale(1) contrast(1.15);box-shadow:0 0 0 1px #000,0 0 0 4px #fff,0 0 0 5px #000}
.s13 .plate b{font-family:'Bodoni Moda',Georgia,serif;font-weight:700;font-size:34px;line-height:1;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s13 .plate b em{font-weight:400}
.s13 .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:48px;padding:0 26px;background:#000;color:#fff;border:1px solid #000;font-family:'Libre Franklin',sans-serif;font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;text-decoration:none;white-space:nowrap;transition:background .25s,color .25s}
.s13 .btn{max-width:100%}
.s13 .btn:hover{background:#1A1A1A}
.s13 .btn.line{background:transparent;color:#000}
.s13 .btn.line:hover{background:#000;color:#fff}
.s13 .btn.inv{background:#fff;color:#000;border-color:#fff}
.s13 .btn.inv:hover{background:#000;color:#fff}
.s13 .mast .btn{min-height:44px;padding:0 18px}
.s13 .menu{display:none;position:relative;justify-self:end}
.s13 .menu summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:10px;min-height:44px;padding:0 14px;border:1px solid #000;font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase}
.s13 .menu summary::-webkit-details-marker{display:none}
.s13 .menu summary i{display:block;width:18px;height:9px;border-top:1px solid #000;border-bottom:1px solid #000}
.s13 .menu[open] summary{background:#000;color:#fff}
.s13 .menu[open] summary i{border-color:#fff}
.s13 .menu-panel{position:absolute;right:0;top:calc(100% + 10px);z-index:20;width:min(300px,calc(100vw - 40px));background:#fff;border:1px solid #000;box-shadow:8px 8px 0 #000;padding:10px 20px 20px}
.s13 .menu-panel a{display:block;padding:13px 0;border-bottom:1px solid #000;text-decoration:none;font-family:'Bodoni Moda',Georgia,serif;font-size:21px}
.s13 .menu-panel .btn{display:flex;margin-top:16px;font-size:13px;font-family:'Libre Franklin',sans-serif;border-bottom:1px solid #000}

.s13 .cover{background:linear-gradient(180deg,#fff 0%,#fff 55%,#ECEAE4 100%);padding:56px 0 72px}
.s13 .cover-grid{display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,.88fr);grid-template-areas:"head photo" "body photo";column-gap:64px;align-items:start}
.s13 .cover-head{grid-area:head}
.s13 .cover-body{grid-area:body}
.s13 .cover-photo{grid-area:photo;margin:0}
.s13 .kick{display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px;padding-bottom:18px;margin-bottom:28px;border-bottom:1px solid #000}
.s13 .kick span+span{padding-left:18px;border-left:1px solid #000}
.s13 .cover h1{font-size:clamp(34px,7vw,64px);line-height:1.02;font-weight:700;letter-spacing:-.015em}
.s13 .cover h1 em{display:block;font-weight:400;font-style:italic;letter-spacing:-.01em;margin-top:.08em}
.s13 .tag{font-family:'Bodoni Moda',Georgia,serif;font-style:italic;font-size:22px;margin-top:22px}
.s13 .deck{font-family:'Bodoni Moda',Georgia,serif;font-size:21px;line-height:1.55;margin-top:30px;max-width:34em}
.s13 .byline{margin-top:22px;font-size:14px;color:#555;letter-spacing:.04em}
.s13 .byline b{color:#111;font-weight:600}
.s13 .cta-row{display:flex;flex-wrap:wrap;gap:14px;margin-top:32px}
.s13 .lines{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin-top:48px;border-top:6px solid #000}
.s13 .lines div{padding:18px 18px 4px 0}
.s13 .lines div+div{padding-left:18px;border-left:1px solid #000}
.s13 .lines b{display:block;font-family:'Bodoni Moda',Georgia,serif;font-size:clamp(30px,4vw,44px);line-height:1;font-weight:700}
.s13 .lines span{display:block;margin-top:10px;font-size:13px;letter-spacing:.12em;text-transform:uppercase;font-weight:600;line-height:1.45}
.s13 .frame{position:relative;border:1px solid #000;padding:12px;background:#fff;box-shadow:0 30px 60px -30px rgba(0,0,0,.35)}
.s13 .frame img{width:100%;aspect-ratio:2/3;object-fit:cover;filter:grayscale(1) contrast(1.05)}
.s13 .frame .ctag{position:absolute;left:12px;top:12px;background:#000;color:#fff;padding:7px 12px;font-size:13px;font-weight:600;letter-spacing:.16em;text-transform:uppercase}
.s13 figcaption{margin-top:12px;font-family:'Bodoni Moda',Georgia,serif;font-style:italic;font-size:15px;line-height:1.5;color:#555}
.s13 figcaption b{font-family:'Libre Franklin',sans-serif;font-style:normal;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:#111;margin-right:8px}

.s13 .sec{padding:96px 0}
.s13 .paper{background:#F4F3EF}
.s13 .sh{border-top:6px solid #000;padding-top:14px;margin-bottom:44px}
.s13 .sh-top{display:flex;justify-content:space-between;gap:16px;align-items:baseline;padding-bottom:14px;border-bottom:1px solid #000;margin-bottom:30px}
.s13 .sh-top .pg{font-family:'Bodoni Moda',Georgia,serif;font-style:italic;font-size:16px;letter-spacing:0;text-transform:none;font-weight:400}
.s13 h2{font-size:clamp(28px,4.4vw,42px);line-height:1.12;font-weight:700;letter-spacing:-.01em}
.s13 h2 em{font-weight:400}
.s13 .stand{font-family:'Bodoni Moda',Georgia,serif;font-style:italic;font-size:clamp(19px,2.2vw,23px);line-height:1.5;margin-top:18px;max-width:40em}
.s13 .sh-split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:48px;align-items:end}
.s13 .sh-split p{color:#111}

.s13 .wide{margin:0 auto 48px;max-width:1024px}
.s13 .wide img{width:100%;aspect-ratio:16/9;object-fit:cover;filter:grayscale(1) contrast(1.05)}
.s13 .article{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:56px;align-items:start}
.s13 .cols{columns:2 280px;column-gap:44px;column-rule:1px solid #000}
.s13 .cols p{margin-bottom:1.1em;text-align:left;hyphens:auto}
.s13 .cols p:first-child::first-letter{float:left;font-family:'Bodoni Moda',Georgia,serif;font-weight:700;font-size:86px;line-height:.82;padding:8px 12px 0 0;color:#000}
.s13 .side{border:1px solid #000;background:#fff}
.s13 .side h3{background:#000;color:#fff;font-size:20px;padding:14px 20px;font-weight:500;font-style:italic}
.s13 .side ul{list-style:none;margin:0;padding:6px 20px 4px}
.s13 .side li{display:flex;gap:12px;align-items:flex-start;padding:13px 0;border-bottom:1px solid #000;line-height:1.5}
.s13 .side li:last-child{border-bottom:0}
.s13 .side li .ic{margin-top:3px}
.s13 .side .chips{padding:16px 20px 20px;border-top:6px solid #000}
.s13 .side .chips p{font-family:'Bodoni Moda',Georgia,serif;font-style:italic;font-size:19px;line-height:1.6}
.s13 .side .chips .lbl{font-family:'Libre Franklin',sans-serif;font-style:normal;font-size:13px;margin-bottom:8px}
.s13 .side .chips p span+span::before{content:"\\00B7";padding:0 .45em;font-style:normal}

.s13 .band{background:radial-gradient(120% 90% at 88% 0%,#262626 0%,#0B0B0B 52%,#000 100%);color:#fff}
.s13 .band h2,.s13 .band h3{color:#fff}
.s13 .band .sh{border-top-color:#fff}
.s13 .band .sh-top{border-bottom-color:#fff}
.s13 .band .stand{color:#BDBDBD}
.s13 .method{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}
.s13 .method article{padding:6px 34px 10px}
.s13 .method article:first-child{padding-left:0}
.s13 .method article:last-child{padding-right:0}
.s13 .method article+article{border-left:1px solid #fff}
.s13 .num{display:flex;justify-content:space-between;align-items:flex-end;padding-bottom:18px;margin-bottom:22px;border-bottom:1px solid #fff}
.s13 .num b{font-family:'Bodoni Moda',Georgia,serif;font-style:italic;font-weight:400;font-size:56px;line-height:.9}
.s13 .method h3{font-size:23px;font-weight:500;margin-bottom:12px}
.s13 .method p{color:#BDBDBD}

.s13 .session{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:64px;align-items:start}
.s13 .session .frame img{aspect-ratio:3/2}
.s13 .dur{display:inline-flex;align-items:center;gap:10px;border:1px solid #000;padding:8px 14px;margin-bottom:26px}
.s13 .steps{list-style:none;margin:0;padding:0;border-top:1px solid #000}
.s13 .steps li{display:grid;grid-template-columns:88px minmax(0,1fr);gap:18px;padding:20px 0;border-bottom:1px solid #000}
.s13 .steps li span{font-family:'Bodoni Moda',Georgia,serif;font-style:italic;font-size:20px;line-height:1.3}
.s13 .steps h3{font-size:21px;font-weight:700;margin-bottom:4px}
.s13 .expect{margin-top:26px;font-family:'Bodoni Moda',Georgia,serif;font-size:19px;line-height:1.6}

.s13 .index{list-style:none;margin:0;padding:0;border-top:1px solid #000;border-bottom:1px solid #000}
.s13 .ix{display:grid;grid-template-columns:72px 56px minmax(0,1fr) minmax(0,1.25fr);gap:20px;align-items:center;padding:26px 0;transition:background .3s}
.s13 .ix+.ix{border-top:1px solid #000}
.s13 .ix:hover{background:linear-gradient(90deg,rgba(0,0,0,.035),rgba(0,0,0,0))}
.s13 .ix-no{font-family:'Bodoni Moda',Georgia,serif;font-style:italic;font-size:26px}
.s13 .ix-ic{width:48px;height:48px;border:1px solid #000;border-radius:50%;display:grid;place-items:center}
.s13 .ix h3{font-size:clamp(21px,2.4vw,27px);font-weight:500;line-height:1.2}
.s13 .ix p{color:#111}

.s13 .conv{display:grid;grid-template-columns:minmax(0,.78fr) minmax(0,1.22fr);gap:64px;align-items:start}
.s13 .portrait{max-width:min(340px,86%)}
.s13 .portrait img{aspect-ratio:1/1;object-fit:cover;object-position:50% 30%;filter:grayscale(1) contrast(1.06)}
.s13 .creds{margin-top:32px;border-top:6px solid #000}
.s13 .creds h3{font-size:20px;font-style:italic;font-weight:500;padding:14px 0 8px}
.s13 .creds ul{list-style:none;margin:0;padding:0}
.s13 .creds li{padding:11px 0;border-top:1px solid #000;font-size:15px;line-height:1.55}
.s13 .creds li.pac{font-family:'Bodoni Moda',Georgia,serif;font-style:italic;font-size:16px}
.s13 .qa{margin-top:36px}
.s13 .q{font-family:'Bodoni Moda',Georgia,serif;font-weight:700;font-size:22px;line-height:1.35;display:flex;gap:14px;align-items:baseline;padding-top:22px;border-top:1px solid #000}
.s13 .q span,.s13 .a-lead{font-family:'Libre Franklin',sans-serif;font-size:13px;font-weight:600;letter-spacing:.14em;flex:none}
.s13 .a{margin:14px 0 34px;padding-left:34px;font-size:18px}
.s13 .believe{margin:18px 0 0;padding:34px 0 30px 34px;font-family:'Bodoni Moda',Georgia,serif;font-style:italic;font-size:clamp(25px,3.4vw,36px);line-height:1.3;color:#000;border-bottom:6px solid #000}
.s13 .believe cite{display:block;margin-top:16px;font-family:'Libre Franklin',sans-serif;font-style:normal;font-size:13px;letter-spacing:.14em;text-transform:uppercase;font-weight:600}

.s13 .dept{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);border:1px solid #000;background:#fff;box-shadow:0 30px 60px -40px rgba(0,0,0,.4)}
.s13 .dept>div{padding:44px}
.s13 .dept>div+div{border-left:1px solid #000;background:linear-gradient(160deg,#fff 0%,#F4F3EF 100%)}
.s13 .dept p+p{margin-top:14px}
.s13 .dept h3{font-size:20px;font-style:italic;font-weight:500;margin-bottom:10px}
.s13 .dept ul{list-style:none;margin:0 0 26px;padding:0}
.s13 .dept li{display:flex;gap:12px;align-items:flex-start;padding:9px 0;border-bottom:1px solid #000;line-height:1.5}
.s13 .dept li .ic{margin-top:3px}

.s13 .ledger{width:100%;border-collapse:collapse;border-top:6px solid #000}
.s13 .ledger th{background:#000;color:#fff;text-align:left;font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;padding:12px 18px}
.s13 .ledger td{padding:28px 18px;border-bottom:1px solid #000;vertical-align:top}
.s13 .ledger td:first-child{padding-left:0;width:30%}
.s13 .ledger th:first-child{padding-left:14px}
.s13 .ledger h3{font-size:23px;font-weight:700;line-height:1.2}
.s13 .ledger .sub{display:block;margin-top:6px;font-family:'Bodoni Moda',Georgia,serif;font-style:italic;font-size:17px}
.s13 .ledger .pill{display:inline-block;margin-top:10px;border:1px solid #000;padding:3px 10px;font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase}
.s13 .ledger .fee{font-family:'Bodoni Moda',Georgia,serif;font-weight:700;font-size:34px;line-height:1;white-space:nowrap;text-align:right}
.s13 .ledger .go{text-align:right;width:1%}
.s13 .ledger .go .btn{min-height:44px;padding:0 18px}
.s13 .foot-note{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:48px;margin-top:44px;align-items:start}
.s13 .foot-note .note{font-family:'Bodoni Moda',Georgia,serif;font-style:italic;font-size:19px;line-height:1.55}
.s13 .home{border:1px solid #000;padding:28px 30px;background:#fff}
.s13 .home h3{display:flex;align-items:center;gap:12px;font-size:21px;font-weight:700;margin-bottom:8px}
.s13 .home ol{margin:14px 0 0;padding:0;list-style:none;counter-reset:h}
.s13 .home li{counter-increment:h;display:grid;grid-template-columns:34px minmax(0,1fr);padding:9px 0;border-top:1px solid #000;line-height:1.55}
.s13 .home li::before{content:counter(h) ".";font-family:'Bodoni Moda',Georgia,serif;font-style:italic;font-size:18px}

.s13 .faq{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:56px}
.s13 .faq div{padding:24px 0;border-top:1px solid #000}
.s13 .faq h3{font-size:21px;font-weight:700;line-height:1.3;margin-bottom:8px}

.s13 .pull{position:relative;text-align:center;padding:40px 0 56px;border-top:6px solid #000;border-bottom:1px solid #000;background:radial-gradient(60% 80% at 50% 0%,#F4F3EF 0%,rgba(255,255,255,0) 70%)}
.s13 .pull .mk{font-family:'Bodoni Moda',Georgia,serif;font-size:120px;line-height:.6;height:56px;display:block;color:#000}
.s13 .pull blockquote{margin:12px auto 0;max-width:22em;font-family:'Bodoni Moda',Georgia,serif;font-style:italic;font-size:clamp(25px,3.6vw,40px);line-height:1.28;color:#000;text-wrap:balance}
.s13 .pull cite{display:block;margin-top:24px;font-style:normal;font-size:14px;color:#555;letter-spacing:.06em}
.s13 .clip-head{display:flex;justify-content:space-between;align-items:baseline;gap:16px;margin:56px 0 22px}
.s13 .clips{display:flex;gap:22px;overflow-x:auto;scroll-snap-type:x mandatory;padding:4px 2px 22px;scrollbar-width:thin;scrollbar-color:#000 #F4F3EF}
.s13 .clip{flex:0 0 min(270px,78vw);scroll-snap-align:start;margin:0;background:linear-gradient(180deg,#fff,#FAFAF8);border:1px solid #000;padding:10px 10px 14px}
.s13 .clip img{width:100%;aspect-ratio:1/1;object-fit:cover;filter:grayscale(1) contrast(1.04)}
.s13 .clip figcaption{display:flex;justify-content:space-between;gap:10px;margin-top:12px;color:#111;font-size:15px}
.s13 .clip figcaption b{margin:0}

.s13 .cta{border-top:1px solid #000;padding:64px 0;background:#fff}
.s13 .cta .wrap{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:24px 40px}
.s13 .cta h2{max-width:20em}
.s13 .colo{background:radial-gradient(90% 120% at 10% 0%,#262626 0%,#0B0B0B 45%,#000 100%);color:#fff;padding:72px 0 36px}
.s13 .colo-top{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:20px;padding-bottom:26px;border-bottom:1px solid #fff}
.s13 .colo-top b{font-family:'Bodoni Moda',Georgia,serif;font-weight:700;font-size:clamp(38px,7vw,64px);line-height:1;color:#fff}
.s13 .colo-top b em{font-weight:400}
.s13 .colo-top i{font-family:'Bodoni Moda',Georgia,serif;font-size:22px;color:#fff}
.s13 .colo-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:36px;padding:36px 0;border-bottom:1px solid #fff}
.s13 .colo h3{font-family:'Libre Franklin',sans-serif;font-size:13px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:#fff;padding-bottom:12px;margin-bottom:14px;border-bottom:1px solid #fff}
.s13 .colo p,.s13 .colo li{color:#BDBDBD;font-size:15px;line-height:1.65}
.s13 .colo ul{list-style:none;margin:0;padding:0}
.s13 .colo li+li{margin-top:6px}
.s13 .colo a{display:inline-flex;align-items:center;gap:10px;color:#fff;text-decoration:none;min-height:32px}
.s13 .colo a:hover{text-decoration:underline;text-underline-offset:4px}
.s13 .colo-bot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;padding-top:26px}
.s13 .colo-bot div{display:flex;align-items:center;gap:14px}
.s13 .colo-bot img{width:52px;height:52px;border-radius:50%;filter:grayscale(1) contrast(1.15);box-shadow:0 0 0 1px #fff,0 0 0 4px #000,0 0 0 5px #fff}
.s13 .colo-bot p{font-size:13px;color:#BDBDBD;letter-spacing:.06em}

.s13 .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.s13 .ledger th.r{text-align:right}
.s13 .nm{margin:0}
.s13 .sh.tight{margin-bottom:26px}
.s13 .dept ul.last{margin-bottom:28px}
.s13 .h2s{font-size:clamp(26px,3vw,32px)}
.s13 .mut{color:#555}
.s13 .it{font-style:italic}
.s13 .colo .pac2{margin-top:10px;font-style:italic;font-family:'Bodoni Moda',Georgia,serif}
.s13 .colo .web{margin-top:10px}

@media (max-width:1100px){
  .s13 .mast-row{grid-template-columns:minmax(0,1fr) auto;min-height:76px;gap:14px}
  .s13 .nv{display:none}
  .s13 .menu{display:block}
  .s13 .plate b{font-size:28px}
}
@media (max-width:1020px){
  .s13 .article{grid-template-columns:1fr}
  .s13 .colo-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@media (max-width:860px){
  .s13 .mast-row{min-height:68px}
  .s13 .plate img{width:38px;height:38px}
  .s13 .plate b{font-size:24px}
  .s13 .folio .wrap{justify-content:center}
  .s13 .folio .wrap span:not(.loc){display:none}
  .s13 .cover{padding:36px 0 56px}
  .s13 .cover-grid{grid-template-columns:1fr;grid-template-areas:"head" "photo" "body";row-gap:30px}
  .s13 .cover-photo{max-width:500px}
  .s13 .deck{margin-top:0}
  .s13 .sec{padding:56px 0}
  .s13 .sh{margin-bottom:32px}
  .s13 .sh-split{grid-template-columns:1fr;gap:18px}
  .s13 .method{grid-template-columns:1fr}
  .s13 .method article,.s13 .method article:first-child,.s13 .method article:last-child{padding:0 0 30px}
  .s13 .method article+article{border-left:0;padding-top:6px}
  .s13 .session,.s13 .conv,.s13 .dept,.s13 .foot-note{grid-template-columns:1fr;gap:36px}
  .s13 .dept>div{padding:30px 22px}
  .s13 .dept>div+div{border-left:0;border-top:1px solid #000}
  .s13 .faq{grid-template-columns:1fr}
  .s13 .ix{grid-template-columns:56px minmax(0,1fr);gap:10px 14px;align-items:start;padding:22px 0}
  .s13 .ix-no{grid-column:1;grid-row:1;font-size:22px}
  .s13 .ix-ic{grid-column:1;grid-row:2;width:44px;height:44px}
  .s13 .ix h3{grid-column:2;grid-row:1}
  .s13 .ix p{grid-column:2;grid-row:2}
  .s13 .ledger,.s13 .ledger tbody,.s13 .ledger tr,.s13 .ledger td{display:block;width:100%}
  .s13 .ledger thead{display:none}
  .s13 .ledger tr{padding:22px 0;border-bottom:1px solid #000}
  .s13 .ledger td,.s13 .ledger td:first-child{padding:0;border:0;width:100%}
  .s13 .ledger td+td{margin-top:12px}
  .s13 .ledger .fee,.s13 .ledger .go{text-align:left}
  .s13 .ledger .go .btn{width:100%}
  .s13 .a{padding-left:0}
  .s13 .believe{padding-left:0}
}
@media (max-width:560px){
  .s13{font-size:16.5px}
  .s13 .lines{grid-template-columns:1fr}
  .s13 .lines div,.s13 .lines div+div{padding:16px 0;border-left:0}
  .s13 .lines div+div{border-top:1px solid #000}
  .s13 .lines div{display:flex;align-items:baseline;gap:16px}
  .s13 .lines span{margin-top:0}
  .s13 .menu summary b{display:none}
  .s13 .cta-row .btn{flex:1 1 100%}
  .s13 .colo-grid{grid-template-columns:1fr;gap:28px}
  .s13 .cols p:first-child::first-letter{font-size:70px}
  .s13 .steps li{grid-template-columns:1fr;gap:4px}
  .s13 .home{padding:22px 18px}
  .s13 .kick span+span{padding-left:0;border-left:0}
  .s13 .btn{white-space:normal;text-align:center;line-height:1.3;padding-block:10px}
}
@media (max-width:400px){
  .s13 .plate{gap:10px}
  .s13 .plate b{font-size:22px}
}
`,
  html: function (C, I) {
    var wa = 'href="' + C.whatsapp + '" target="_blank" rel="noopener"';
    var p = C.photos;
    var unq = function (s) { return s.replace(/^["“]+|["”]+$/g, ''); };
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    var words = ['One', 'Two', 'Three'];
    var sh = function (label, pg, title, stand) {
      return '<div class="sh"><div class="sh-top"><span class="lbl">' + label + '</span><span class="pg">' + pg + '</span></div>' +
        '<h2>' + title + '</h2>' + (stand ? '<p class="stand">' + stand + '</p>' : '') + '</div>';
    };
    var nav = [['s13-practice', 'Practice'], ['s13-method', 'Method'], ['s13-index', 'Index'], ['s13-conversation', 'Conversation'], ['s13-fees', 'Fees'], ['s13-colophon', 'Contact']];
    var link = function (n) { return '<a href="#' + n[0] + '">' + n[1] + '</a>'; };
    var sysIc = ['nerve', 'drop', 'web'];

    return `<div class="s13">
<div class="folio"><div class="wrap"><span>Craniosacral Therapy</span><span><i>${C.tagline}</i></span><span class="loc">${C.locations.join(' / ')}</span></div></div>
<header class="mast"><div class="wrap mast-row">
  <nav class="nv" aria-label="Sections">${nav.slice(0, 3).map(link).join('')}</nav>
  <a class="plate" href="#s13-cover" aria-label="${C.brand}, back to top"><img src="${C.logo}" alt="${C.brand} logo" width="46" height="46"><b>CST <em>with</em> Narayni</b></a>
  <nav class="nv r" aria-label="More sections">${nav.slice(3, 5).map(link).join('')}<a class="btn" ${wa}>Book</a></nav>
  <details class="menu" data-menu><summary aria-label="Open menu"><b>Menu</b><i></i></summary>
    <nav class="menu-panel" aria-label="Menu">${nav.map(link).join('')}<a class="btn" ${wa}>Book a session</a></nav>
  </details>
</div></header>

<section class="cover" id="s13-cover">
  <div class="wrap cover-grid">
    <div class="cover-head">
      <div class="kick lbl"><span>The Cover Story</span><span>${C.subtitle}</span></div>
      <h1>${C.hero.t1}<em>${C.hero.t2}</em></h1>
      <p class="tag">${C.tagline}</p>
    </div>
    <figure class="cover-photo">
      <div class="frame"><span class="ctag">Cover</span><img src="${p[3].src}" alt="${p[3].alt}" width="${p[3].w}" height="${p[3].h}" style="object-position:${p[3].pos}"></div>
      <figcaption><b>Photograph</b>${p[3].alt}.</figcaption>
    </figure>
    <div class="cover-body">
      <p class="deck">${C.hero.desc}</p>
      <p class="byline">With <b>${C.name}</b> &middot; ${C.title}</p>
      <div class="cta-row"><a class="btn" ${wa}>${I('whatsapp', 18)}Book a session</a><a class="btn line" href="#s13-practice">Read the story</a></div>
      <div class="lines">${C.stats.map(function (s) { return '<div><b>' + s.v + '</b><span>' + s.l + '</span></div>'; }).join('')}</div>
    </div>
  </div>
</section>

<section class="sec" id="s13-practice">
  <div class="wrap">
    ${sh('The Practice', 'An introduction', C.cst.title, C.cst.note)}
    <figure class="wide"><img src="${p[1].src}" alt="${p[1].alt}" width="${p[1].w}" height="${p[1].h}" style="object-position:${p[1].pos}" loading="lazy"><figcaption><b>In session</b>${p[1].alt}.</figcaption></figure>
    <div class="article">
      <div class="cols"><p>${C.cst.p1}</p><p>${C.cst.p2}</p></div>
      <aside class="side" aria-label="How CST helps">
        <h3>How CST helps</h3>
        <ul>${C.cst.benefits.map(function (b) { return '<li>' + I('check', 18, 1.8) + '<span>' + b + '</span></li>'; }).join('')}</ul>
        <div class="chips"><p class="lbl">Clients often notice</p><p>${C.cst.chips.map(function (c) { return '<span>' + c + '</span>'; }).join('')}</p></div>
      </aside>
    </div>
  </div>
</section>

<section class="sec band" id="s13-method">
  <div class="wrap">
    ${sh('The Method', 'Three systems', 'Where gentle touch <em>does its work</em>', '')}
    <div class="method">${C.cst.systems.map(function (s, i) {
      return '<article><div class="num"><b>No. ' + (i + 1) + '</b>' + I(sysIc[i], 30, 1.3) + '</div><h3>' + s.t + '</h3><p>' + s.d + '</p></article>';
    }).join('')}</div>
  </div>
</section>

<section class="sec" id="s13-session">
  <div class="wrap session">
    <figure class="nm"><div class="frame"><img src="${p[0].src}" alt="${p[0].alt}" width="${p[0].w}" height="${p[0].h}" style="object-position:${p[0].pos}" loading="lazy"></div><figcaption><b>The room</b>${p[0].alt}.</figcaption></figure>
    <div>
      <div class="sh tight"><div class="sh-top"><span class="lbl">The Session</span><span class="pg">What to expect</span></div><h2>A session, <em>step by step</em></h2></div>
      <span class="dur lbl">${I('clock', 18)}${C.session.duration}</span>
      <ol class="steps">${C.session.steps.map(function (s, i) { return '<li><span>' + words[i] + '</span><div><h3>' + s.t + '</h3><p>' + s.d + '</p></div></li>'; }).join('')}</ol>
      <p class="expect">${C.session.expect}</p>
    </div>
  </div>
</section>

<section class="sec paper" id="s13-index">
  <div class="wrap">
    <div class="sh"><div class="sh-top"><span class="lbl">Index</span><span class="pg">Six areas of care</span></div>
      <div class="sh-split"><h2>${C.specialties.title}</h2><p>${C.specialties.desc}</p></div></div>
    <ol class="index">${C.specialties.items.map(function (s, i) {
      return '<li class="ix"><span class="ix-no">' + pad(i + 1) + '</span><span class="ix-ic">' + I(s.icon, 24, 1.4) + '</span><h3>' + s.t + '</h3><p>' + s.d + '</p></li>';
    }).join('')}</ol>
  </div>
</section>

<section class="sec" id="s13-conversation">
  <div class="wrap conv">
    <div>
      <figure class="portrait nm"><div class="frame"><img src="${C.about.photo}" alt="${C.about.photoAlt}" width="746" height="734" loading="lazy"></div><figcaption><b>Portrait</b>${C.name}, ${C.role}.</figcaption></figure>
      <div class="creds"><h3>Credentials</h3><ul>${C.about.creds.map(function (c) { return '<li>' + c + '</li>'; }).join('')}<li class="pac">${C.pacific}</li></ul></div>
    </div>
    <div>
      ${sh('In Conversation', 'Meet Narayni', C.about.title, '')}
      <div class="qa">
        <h3 class="q"><span>Q.</span>How did you come to Craniosacral Therapy?</h3>
        <p class="a">${C.about.bio}</p>
        <h3 class="q"><span>Q.</span>What do you believe?</h3>
        <blockquote class="believe">${unq(C.about.quote)}<cite>${C.name}</cite></blockquote>
      </div>
    </div>
  </div>
</section>

<section class="sec paper" id="s13-counselling">
  <div class="wrap">
    <div class="dept">
      <div>
        <div class="sh tight"><div class="sh-top"><span class="lbl">Beyond the table</span><span class="pg">Online</span></div><h2>${C.counselling.title}</h2></div>
        <p>${C.counselling.p1}</p><p>${C.counselling.p2}</p>
      </div>
      <div>
        <h3>Sessions can help with</h3>
        <ul>${C.counselling.helps.map(function (h) { return '<li>' + I('check', 18, 1.8) + '<span>' + h + '</span></li>'; }).join('')}</ul>
        <h3>How it works</h3>
        <ul class="last">${C.counselling.features.map(function (f) { return '<li>' + I('video', 18) + '<span>' + f + '</span></li>'; }).join('')}</ul>
        <a class="btn" ${wa}>Ask about counselling</a>
      </div>
    </div>
  </div>
</section>

<section class="sec" id="s13-fees">
  <div class="wrap">
    ${sh('Fees', 'The ledger', 'Sessions <em>&amp;</em> fees', '')}
    <table class="ledger">
      <thead><tr><th scope="col">Service</th><th scope="col">Details</th><th scope="col" class="r">Fee</th><th scope="col"><span class="sr">Book</span></th></tr></thead>
      <tbody>${C.pricing.items.map(function (it) {
        return '<tr><td><h3>' + it.t + '</h3>' + (it.sub ? '<span class="sub">' + it.sub + '</span>' : '') + (it.tag ? '<span class="pill">' + it.tag + '</span>' : '') + '</td><td>' + it.d + '</td><td class="fee">' + it.p + '</td><td class="go"><a class="btn line" ' + wa + '>' + it.cta + '</a></td></tr>';
      }).join('')}</tbody>
    </table>
    <div class="foot-note">
      <p class="note">${C.pricing.note}</p>
      <div class="home"><h3>${I('home', 22)}${C.pricing.home.t}</h3><p>${C.pricing.home.d}</p><ol>${C.pricing.home.pts.map(function (x) { return '<li><span>' + x + '</span></li>'; }).join('')}</ol></div>
    </div>
  </div>
</section>

<section class="sec paper" id="s13-questions">
  <div class="wrap">
    ${sh('Questions', 'Answered plainly', 'Before your <em>first visit</em>', '')}
    <div class="faq">${C.faq.map(function (f) { return '<div><h3>' + f.q + '</h3><p>' + f.a + '</p></div>'; }).join('')}</div>
  </div>
</section>

<section class="sec" id="s13-review">
  <div class="wrap">
    <div class="pull"><span class="lbl">In their words</span><span class="mk" aria-hidden="true">&ldquo;</span><blockquote>${C.review.q}</blockquote><cite>${C.review.who}</cite></div>
    <div class="clip-head"><h2 class="h2s">From <em>client messages</em></h2><span class="lbl mut">Scroll</span></div>
    <div class="clips" role="list">${C.reviewImgs.map(function (r, i) {
      return '<figure class="clip" role="listitem"><img src="' + r.src + '" alt="' + r.alt + '" width="600" height="600" loading="lazy"><figcaption><span class="serif it">' + r.t + '</span><b class="lbl">' + pad(i + 1) + '</b></figcaption></figure>';
    }).join('')}</div>
  </div>
</section>

<section class="cta"><div class="wrap"><h2>Begin with a <em>Pre-Consultation Call</em></h2><a class="btn" ${wa}>${I('whatsapp', 18)}Book on WhatsApp</a></div></section>

<footer class="colo" id="s13-colophon">
  <div class="wrap">
    <div class="colo-top"><b>CST <em>with</em> Narayni</b><i>${C.tagline}</i></div>
    <div class="colo-grid">
      <div><h3>Practitioner</h3><p>${C.name}</p><p>${C.title}</p><p class="pac2">${C.pacific}</p></div>
      <div><h3>Contact</h3><ul>
        <li><a href="${C.tel}">${I('phone', 17)}${C.phone}</a></li>
        <li><a ${wa}>${I('whatsapp', 17)}WhatsApp</a></li>
        <li><a href="${C.mailto}">${I('mail', 17)}${C.email}</a></li>
        <li><a href="${C.instagramUrl}" target="_blank" rel="noopener">${I('instagram', 17)}${C.instagram}</a></li>
      </ul></div>
      <div><h3>Locations</h3><ul>${C.locations.map(function (l) { return '<li>' + l + '</li>'; }).join('')}</ul><p class="web">${C.web}</p></div>
      <div><h3>Notices</h3><ul>${C.policies.map(function (x) { return '<li>' + x + '</li>'; }).join('')}</ul></div>
    </div>
    <div class="colo-bot"><div><img src="${C.logo}" alt="${C.brand} logo" width="52" height="52" loading="lazy"><p>&copy; 2026 CST with Narayni</p></div><p>${C.role} &middot; ${C.locations.join(' &middot; ')}</p></div>
  </div>
</footer>
</div>`;
  }
};
