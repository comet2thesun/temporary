window.STYLES = window.STYLES || {};
window.STYLES[15] = {
  name: 'Navy & Copper',
  fonts: 'Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Source+Sans+3:wght@400;600;700',
  page: '#F7F4EE',
  checks: [
    ['#2A3446', '#F7F4EE', 'body text on ivory'],
    ['#2A3446', '#FFFFFF', 'body text on white'],
    ['#2A3446', '#EDE8DE', 'body text on stone'],
    ['#5A6474', '#F7F4EE', 'muted text on ivory'],
    ['#5A6474', '#FFFFFF', 'muted text on white'],
    ['#5A6474', '#EDE8DE', 'muted text on stone'],
    ['#14233B', '#F7F4EE', 'headings on ivory'],
    ['#14233B', '#FFFFFF', 'headings on white'],
    ['#14233B', '#EDE8DE', 'headings on stone'],
    ['#8E5424', '#F7F4EE', 'deep copper labels on ivory'],
    ['#8E5424', '#FFFFFF', 'deep copper labels / numerals on white'],
    ['#8E5424', '#EDE8DE', 'deep copper labels on stone'],
    ['#F7F4EE', '#14233B', 'ivory text on navy'],
    ['#F7F4EE', '#1B2F4D', 'ivory text on navy light stop / panels'],
    ['#F7F4EE', '#0D1829', 'ivory text on deep navy'],
    ['#C9D0DC', '#14233B', 'body text on navy'],
    ['#C9D0DC', '#1B2F4D', 'body text on navy light stop / panels'],
    ['#C9D0DC', '#0D1829', 'body text on deep navy'],
    ['#D39A68', '#14233B', 'light copper labels on navy'],
    ['#D39A68', '#1B2F4D', 'light copper labels on navy panels'],
    ['#D39A68', '#0D1829', 'light copper on deep navy'],
    ['#14233B', '#D39A68', 'button text on copper gradient light stop'],
    ['#14233B', '#C4864F', 'button text on copper gradient dark stop'],
    ['#FFFFFF', '#14233B', 'navy button / table head text'],
    ['#B9C2D0', '#0D1829', 'utility bar and footer muted text'],
    ['#FFFFFF', '#0D1829', 'utility bar links'],
    ['#14233B', '#F3E7DA', 'navy text on copper tint']
  ],
  css: `
.s15{overflow-x:clip;background:#F7F4EE;color:#2A3446;font-family:'Source Sans 3','Segoe UI',system-ui,sans-serif;font-size:17px;line-height:1.7}
.s15 *,.s15 *::before,.s15 *::after{box-sizing:border-box}
.s15 img{max-width:100%;display:block}
.s15 a{color:inherit}
.s15 h1,.s15 h2,.s15 h3{font-family:'Libre Baskerville',Georgia,'Times New Roman',serif;color:#14233B;margin:0;font-weight:400;overflow-wrap:break-word;text-wrap:balance}
.s15 p{margin:0}
.s15 .wrap{width:min(1160px,100% - 40px);margin-inline:auto}
.s15 .ic{flex:none}
.s15 .eyebrow{display:flex;align-items:center;gap:14px;font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#8E5424;margin-bottom:16px}
.s15 .eyebrow::before{content:"";width:36px;height:2px;background:linear-gradient(90deg,#8E5424,#D39A68)}
.s15 .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:50px;padding:0 24px;border-radius:2px;font-family:inherit;font-size:15px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;text-decoration:none;white-space:nowrap;transition:transform .2s,box-shadow .2s,background .2s}
.s15 .btn.cu{background:linear-gradient(180deg,#D39A68 0%,#C4864F 100%);color:#14233B;box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 10px 22px -12px rgba(142,84,36,.8)}
.s15 .btn.cu:hover{transform:translateY(-1px);box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 14px 26px -12px rgba(142,84,36,.9)}
.s15 .btn.nv{background:#14233B;color:#fff}
.s15 .btn.nv:hover{background:#0D1829}
.s15 .btn.ol{background:transparent;color:#F7F4EE;box-shadow:inset 0 0 0 1px rgba(247,244,238,.6)}
.s15 .btn.ol:hover{box-shadow:inset 0 0 0 1px #D39A68;color:#D39A68}
.s15 .btn.ol-d{background:transparent;color:#14233B;box-shadow:inset 0 0 0 1px #14233B}
.s15 .btn.ol-d:hover{background:#14233B;color:#fff}

.s15 .util{background:#0D1829;color:#B9C2D0;font-size:14px}
.s15 .util .wrap{display:flex;justify-content:space-between;align-items:center;gap:16px;min-height:42px}
.s15 .util .grp{display:flex;align-items:center;gap:22px;min-width:0}
.s15 .util a{display:inline-flex;align-items:center;gap:8px;color:#fff;text-decoration:none;white-space:nowrap}
.s15 .util a:hover{color:#D39A68}
.s15 .util .ic{color:#D39A68}
.s15 .util .locs{letter-spacing:.12em;text-transform:uppercase;font-size:13px}
.s15 .hdr{position:relative;z-index:30;background:#fff;border-bottom:1px solid #C9CFD8;box-shadow:0 1px 0 #fff,0 3px 0 #EDE8DE}
.s15 .hdr .wrap{display:flex;align-items:center;justify-content:space-between;gap:24px;min-height:88px}
.s15 .crest{display:flex;align-items:center;gap:16px;text-decoration:none;min-width:0}
.s15 .crest img{width:60px;height:60px;border-radius:50%;border:2px solid #D39A68;box-shadow:0 0 0 3px #fff,0 0 0 4px #8E5424}
.s15 .crest span{display:flex;flex-direction:column;min-width:0;line-height:1.25}
.s15 .crest b{font-family:'Libre Baskerville',Georgia,serif;font-size:21px;font-weight:700;color:#14233B;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s15 .crest small{margin-top:4px;font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#8E5424;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s15 .nav{display:flex;align-items:center;gap:6px}
.s15 .nav a:not(.btn){position:relative;padding:10px 12px;font-size:15px;font-weight:600;color:#14233B;text-decoration:none}
.s15 .nav a:not(.btn)::after{content:"";position:absolute;left:12px;right:12px;bottom:4px;height:2px;background:#8E5424;transform:scaleX(0);transform-origin:left;transition:transform .25s}
.s15 .nav a:not(.btn):hover::after{transform:scaleX(1)}
.s15 .nav .btn{margin-left:10px;min-height:46px;padding:0 20px;font-size:14px}
.s15 .menu{display:none;position:relative}
.s15 .menu summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:10px;min-height:46px;padding:0 16px;background:#14233B;color:#fff;font-size:14px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;border-radius:2px}
.s15 .menu summary::-webkit-details-marker{display:none}
.s15 .menu summary i{display:block;width:16px;height:12px;border-top:2px solid #D39A68;border-bottom:2px solid #D39A68;position:relative}
.s15 .menu summary i::after{content:"";position:absolute;left:0;right:0;top:3px;height:2px;background:#D39A68}
.s15 .menu-panel{position:absolute;right:0;top:calc(100% + 10px);z-index:30;width:min(300px,calc(100vw - 40px));background:#fff;border-top:3px solid #8E5424;box-shadow:0 24px 50px -20px rgba(13,24,41,.5),0 0 0 1px #C9CFD8;padding:8px 18px 18px}
.s15 .menu-panel a:not(.btn){display:block;padding:12px 0;border-bottom:1px solid #E1E4EA;font-family:'Libre Baskerville',Georgia,serif;font-size:17px;color:#14233B;text-decoration:none}
.s15 .menu-panel .btn{display:flex;margin-top:14px;width:100%}

.s15 .hero{position:relative;color:#C9D0DC;padding:84px 0 140px;background:radial-gradient(42% 60% at 82% 34%,rgba(211,154,104,.16) 0%,rgba(211,154,104,0) 70%),linear-gradient(135deg,#1B2F4D 0%,#14233B 45%,#0D1829 100%)}
.s15 .hero::before{content:"";position:absolute;inset:22px;border:1px solid rgba(211,154,104,.28);pointer-events:none}
.s15 .hero::after{content:"";position:absolute;right:22px;bottom:22px;width:56px;height:56px;border-right:2px solid #D39A68;border-bottom:2px solid #D39A68}
.s15 .hero .corner{position:absolute;left:22px;top:22px;width:56px;height:56px;border-left:2px solid #D39A68;border-top:2px solid #D39A68}
.s15 .hero-grid{position:relative;display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);gap:64px;align-items:center}
.s15 .hero .eyebrow{color:#D39A68}
.s15 .hero .eyebrow::before{background:#D39A68}
.s15 .hero h1{color:#F7F4EE;font-size:clamp(34px,5.6vw,58px);line-height:1.12;letter-spacing:-.01em}
.s15 .hero h1 em{display:block;font-style:italic;color:#F7F4EE}
.s15 .hero .lead{margin-top:22px;font-size:18px;max-width:36em}
.s15 .cred{margin:30px 0 0;border-top:1px solid rgba(211,154,104,.5);max-width:600px}
.s15 .cred div{display:grid;grid-template-columns:150px minmax(0,1fr);gap:18px;padding:12px 0;border-bottom:1px solid rgba(201,208,220,.2)}
.s15 .cred dt{font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#D39A68;padding-top:3px}
.s15 .cred dd{margin:0;color:#F7F4EE;font-size:16px;line-height:1.55}
.s15 .acts{display:flex;flex-wrap:wrap;gap:14px;margin-top:32px}
.s15 .portrait{margin:0;position:relative;max-width:min(328px,78vw);justify-self:end;width:100%}
.s15 .portrait .mat{position:relative;padding:14px;background:linear-gradient(160deg,#F7F4EE,#EDE8DE);box-shadow:0 40px 70px -30px rgba(0,0,0,.7)}
.s15 .portrait .mat::before{content:"";position:absolute;inset:6px;border:1px solid #D39A68;pointer-events:none}
.s15 .portrait img{width:100%;aspect-ratio:1/1;object-fit:cover;object-position:50% 30%;border-radius:4px}
.s15 .portrait figcaption{background:#0D1829;color:#F7F4EE;padding:14px 18px;border-top:3px solid #D39A68}
.s15 .portrait figcaption b{display:block;font-family:'Libre Baskerville',Georgia,serif;font-weight:400;font-size:17px}
.s15 .portrait figcaption span{font-size:14px;color:#D39A68;letter-spacing:.06em}

.s15 .stats{position:relative;z-index:2;margin-top:-72px}
.s15 .stats .wrap{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));background:#fff;border-top:4px solid #8E5424;box-shadow:0 30px 60px -36px rgba(13,24,41,.55),0 0 0 1px #E1E4EA}
.s15 .stat{padding:28px 32px;display:flex;align-items:center;gap:20px}
.s15 .stat+.stat{border-left:1px solid #E1E4EA}
.s15 .stat b{font-family:'Libre Baskerville',Georgia,serif;font-size:clamp(30px,3.6vw,42px);font-weight:700;color:#14233B;line-height:1}
.s15 .stat span{font-size:14px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#5A6474;line-height:1.45}

.s15 .sec{padding:96px 0}
.s15 .white{background:#fff}
.s15 .stone{background:linear-gradient(180deg,#EDE8DE 0%,#F7F4EE 100%)}
.s15 .shd{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:48px;align-items:end;padding-bottom:30px;margin-bottom:48px;border-bottom:1px solid #C9CFD8;position:relative}
.s15 .shd::after{content:"";position:absolute;left:0;bottom:-2px;width:96px;height:3px;background:#8E5424}
.s15 h2{font-size:clamp(28px,4.2vw,40px);line-height:1.2}
.s15 .shd p{color:#2A3446}

.s15 .prof{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:64px;align-items:start}
.s15 .fig{margin:0}
.s15 .fig .im{position:relative;padding:10px;background:#fff;box-shadow:0 0 0 1px #C9CFD8,0 24px 50px -30px rgba(13,24,41,.45)}
.s15 .fig img{width:100%;object-fit:cover}
.s15 .fig figcaption{margin-top:12px;font-size:14px;color:#5A6474;line-height:1.5}
.s15 .fig figcaption b{color:#8E5424;font-weight:700;letter-spacing:.06em;margin-right:6px}
.s15 .prof .fig{max-width:500px}
.s15 .prof .fig img{aspect-ratio:4/5}
.s15 .summary{margin:32px 0 0;border-top:3px solid #14233B}
.s15 .summary div{display:grid;grid-template-columns:150px minmax(0,1fr);gap:16px;padding:12px 0;border-bottom:1px solid #C9CFD8}
.s15 .summary dt{font-size:13px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#8E5424;padding-top:2px}
.s15 .summary dd{margin:0;color:#14233B;font-size:16px;line-height:1.55}
.s15 .bio{font-size:18px}
.s15 .bq{margin:30px 0;padding:6px 0 6px 28px;border-left:3px solid #8E5424;font-family:'Libre Baskerville',Georgia,serif;font-style:italic;font-size:clamp(20px,2.3vw,24px);line-height:1.5;color:#14233B}
.s15 .bq cite{display:block;margin-top:12px;font-family:'Source Sans 3',sans-serif;font-style:normal;font-size:14px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#8E5424}
.s15 .h3s{font-size:21px;margin-bottom:14px;padding-bottom:12px;border-bottom:1px solid #C9CFD8}
.s15 .numl{list-style:none;margin:0;padding:0;counter-reset:n}
.s15 .numl li{counter-increment:n;display:grid;grid-template-columns:44px minmax(0,1fr);gap:8px;padding:12px 0;border-bottom:1px solid #E1E4EA;line-height:1.55}
.s15 .numl li::before{content:counter(n,decimal-leading-zero);font-family:'Libre Baskerville',Georgia,serif;color:#8E5424;font-size:16px}

.s15 .svc{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border:1px solid #C9CFD8;background:#fff}
.s15 .svc-col+.svc-col{border-left:1px solid #C9CFD8}
.s15 .svc-h{display:flex;align-items:center;gap:14px;padding:20px 24px;background:linear-gradient(180deg,#1B2F4D,#14233B);color:#fff;border-bottom:3px solid #D39A68}
.s15 .svc-h h3{color:#fff;font-size:20px}
.s15 .svc-h .ic{color:#D39A68}
.s15 .svc-i{padding:22px 24px;border-bottom:1px solid #E1E4EA}
.s15 .svc-i:last-child{border-bottom:0}
.s15 .svc-i h4{margin:0 0 6px;font-family:'Libre Baskerville',Georgia,serif;font-size:17px;font-weight:700;color:#14233B;line-height:1.4}
.s15 .svc-i p{font-size:16px;color:#2A3446}

.s15 .research{position:relative;color:#C9D0DC;background:radial-gradient(50% 70% at 0% 0%,rgba(211,154,104,.12) 0%,rgba(211,154,104,0) 70%),linear-gradient(160deg,#1B2F4D 0%,#14233B 50%,#0D1829 100%)}
.s15 .research h2,.s15 .research h3{color:#F7F4EE}
.s15 .research .eyebrow{color:#D39A68}
.s15 .research .eyebrow::before{background:#D39A68}
.s15 .research .shd{border-bottom-color:rgba(201,208,220,.3)}
.s15 .research .shd::after{background:#D39A68}
.s15 .research .shd p{color:#C9D0DC}
.s15 .who{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}
.s15 .who article{background:#1B2F4D;padding:30px 28px;border-top:3px solid #D39A68;box-shadow:inset 0 0 0 1px rgba(201,208,220,.12)}
.s15 .who .ib{width:54px;height:54px;border-radius:50%;display:grid;place-items:center;border:1px solid #D39A68;color:#D39A68;margin-bottom:18px}
.s15 .who h3{font-size:20px;margin-bottom:8px}
.s15 .rp{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0;margin-top:48px;border:1px solid rgba(201,208,220,.25)}
.s15 .rp>div{padding:30px 28px}
.s15 .rp>div+div{border-left:1px solid rgba(201,208,220,.25)}
.s15 .rp h3{display:flex;align-items:center;gap:12px;font-size:19px;padding-bottom:14px;margin-bottom:6px;border-bottom:1px solid rgba(211,154,104,.5)}
.s15 .rp h3 .ic{color:#D39A68}
.s15 .rp ul{list-style:none;margin:0;padding:0}
.s15 .rp li{position:relative;padding:11px 0 11px 22px;border-bottom:1px solid rgba(201,208,220,.14);line-height:1.55}
.s15 .rp li::before{content:"";position:absolute;left:2px;top:20px;width:7px;height:7px;background:#D39A68;transform:rotate(45deg)}
.s15 .rp li:last-child{border-bottom:0}
.s15 .rp .inv{background:#F7F4EE;color:#2A3446}
.s15 .rp .inv h3{color:#14233B;border-bottom-color:#C9CFD8}
.s15 .rp .inv h3 .ic{color:#8E5424}
.s15 .rp .inv li{border-bottom-color:#E1E4EA}
.s15 .rp .inv li::before{background:#8E5424}

.s15 .steps{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:40px;position:relative}
.s15 .steps::before{content:"";position:absolute;left:30px;right:30px;top:30px;height:1px;background:linear-gradient(90deg,#8E5424,#C9CFD8)}
.s15 .steps li{position:relative}
.s15 .steps .n{position:relative;width:60px;height:60px;border-radius:50%;display:grid;place-items:center;background:#F7F4EE;border:1px solid #8E5424;box-shadow:0 0 0 6px #F7F4EE;font-family:'Libre Baskerville',Georgia,serif;font-size:22px;color:#8E5424;margin-bottom:20px}
.s15 .steps h3{font-size:20px;margin-bottom:8px}
.s15 .areas{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin-top:56px;border-top:3px solid #14233B}
.s15 .areas div{padding:22px 24px 22px 0;border-bottom:1px solid #C9CFD8}
.s15 .areas div:nth-child(3n+2),.s15 .areas div:nth-child(3n){padding-left:24px;border-left:1px solid #C9CFD8}
.s15 .areas h4{margin:0 0 6px;font-family:'Libre Baskerville',Georgia,serif;font-size:17px;font-weight:700;color:#14233B}
.s15 .areas p{font-size:16px}
.s15 .collab-cta{display:flex;flex-wrap:wrap;gap:14px;margin-top:40px}

.s15 .ov{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:64px;align-items:start}
.s15 .ov p+p{margin-top:16px}
.s15 .ov .fig{margin-top:32px}
.s15 .ov .fig img{aspect-ratio:3/2}
.s15 .tbl{width:100%;border-collapse:collapse;border-top:3px solid #14233B}
.s15 .tbl caption{text-align:left;font-family:'Libre Baskerville',Georgia,serif;font-size:19px;color:#14233B;padding-bottom:12px}
.s15 .tbl th,.s15 .tbl td{text-align:left;vertical-align:top;padding:16px 14px;border-bottom:1px solid #C9CFD8}
.s15 .tbl thead th{background:#14233B;color:#fff;font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;padding:12px 14px}
.s15 .tbl tbody th{font-family:'Libre Baskerville',Georgia,serif;font-weight:700;color:#14233B;font-size:16px;width:38%}
.s15 .tbl tbody th span{display:flex;gap:10px;align-items:flex-start}
.s15 .tbl tbody th .ic{color:#8E5424;margin-top:2px}
.s15 .notice{display:flex;gap:16px;margin-top:28px;padding:20px 22px;background:#F3E7DA;border-left:3px solid #8E5424;color:#14233B}
.s15 .notice .ic{color:#8E5424;margin-top:3px}
.s15 .focus{margin-top:64px}
.s15 .focus-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:48px;border-top:3px solid #14233B}
.s15 .focus-grid>div{display:grid;grid-template-columns:46px minmax(0,1fr);gap:14px;padding:20px 0;border-bottom:1px solid #C9CFD8}
.s15 .focus-grid .ib{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;border:1px solid #8E5424;color:#8E5424}
.s15 .focus-grid h4{margin:0 0 4px;font-family:'Libre Baskerville',Georgia,serif;font-size:17px;font-weight:700;color:#14233B}
.s15 .focus-grid p{font-size:16px}
.s15 .bens{list-style:none;margin:24px 0 0;padding:0;display:grid;gap:10px}
.s15 .bens li{display:flex;gap:12px;align-items:flex-start;line-height:1.55}
.s15 .bens .ic{color:#8E5424;margin-top:3px}

.s15 .fees td{font-size:16px}
.s15 .fees .svcname{font-family:'Libre Baskerville',Georgia,serif;font-weight:700;color:#14233B;font-size:17px;display:block}
.s15 .fees .sub{display:block;margin-top:4px;font-style:italic;font-family:'Libre Baskerville',Georgia,serif;font-size:15px;color:#5A6474}
.s15 .fees .tg{display:inline-block;margin-top:8px;padding:2px 10px;border:1px solid #8E5424;color:#8E5424;font-size:13px;font-weight:700;letter-spacing:.12em;text-transform:uppercase}
.s15 .fees .fee{font-family:'Libre Baskerville',Georgia,serif;font-size:24px;font-weight:700;color:#14233B;white-space:nowrap}
.s15 .fees .bk{text-align:right}
.s15 .fees .bk .btn{min-height:44px;padding:0 16px;font-size:13px}
.s15 .feemeta{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px 24px;margin-top:18px;font-size:15px;color:#5A6474}
.s15 .feemeta span{display:inline-flex;align-items:center;gap:8px}
.s15 .feemeta .ic{color:#8E5424}
.s15 .fee-extra{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:28px;margin-top:44px}
.s15 .box{background:#fff;border-top:3px solid #8E5424;padding:30px;box-shadow:0 0 0 1px #E1E4EA,0 20px 40px -30px rgba(13,24,41,.4)}
.s15 .box h3{display:flex;align-items:center;gap:12px;font-size:20px;margin-bottom:8px}
.s15 .box h3 .ic{color:#8E5424}
.s15 .box .numl{margin-top:12px}
.s15 .box .fig{margin-top:18px}
.s15 .box .fig img{aspect-ratio:16/10}

.s15 .enq{position:relative;color:#C9D0DC;background:radial-gradient(45% 70% at 100% 100%,rgba(211,154,104,.14) 0%,rgba(211,154,104,0) 70%),linear-gradient(160deg,#1B2F4D 0%,#14233B 55%,#0D1829 100%)}
.s15 .enq h2,.s15 .enq h3{color:#F7F4EE}
.s15 .enq .eyebrow{color:#D39A68}
.s15 .enq .eyebrow::before{background:#D39A68}
.s15 .enq-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:64px;align-items:start}
.s15 .enq .intro{margin:16px 0 28px;max-width:34em}
.s15 .ctab{border-top:1px solid rgba(211,154,104,.6)}
.s15 .ctab div{display:grid;grid-template-columns:140px minmax(0,1fr);gap:16px;align-items:center;padding:14px 0;border-bottom:1px solid rgba(201,208,220,.2)}
.s15 .ctab dt{font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#D39A68}
.s15 .ctab dd{margin:0;color:#F7F4EE;min-width:0;overflow-wrap:anywhere}
.s15 .ctab a{color:#F7F4EE;text-decoration:none;display:inline-flex;align-items:center;gap:10px;min-height:32px;max-width:100%}
.s15 .ctab a span{min-width:0}
.s15 .ctab a:hover{color:#D39A68}
.s15 .enq-cards{display:grid;gap:22px}
.s15 .ecard{background:#1B2F4D;padding:32px;border-top:3px solid #D39A68;box-shadow:inset 0 0 0 1px rgba(201,208,220,.14),0 30px 60px -36px rgba(0,0,0,.7)}
.s15 .ecard h3{font-size:21px;margin-bottom:10px}
.s15 .ecard p{margin-bottom:22px}

.s15 .ftr{background:#0D1829;color:#B9C2D0;padding:60px 0 28px;font-size:15px}
.s15 .ftr-grid{display:grid;grid-template-columns:minmax(0,1.4fr) repeat(3,minmax(0,1fr));gap:40px;padding-bottom:36px;border-bottom:1px solid rgba(201,208,220,.18)}
.s15 .ftr .crest b{color:#F7F4EE}
.s15 .ftr .crest small{color:#D39A68}
.s15 .ftr .crest img{box-shadow:0 0 0 3px #0D1829,0 0 0 4px #D39A68}
.s15 .ftr p{margin-top:18px;line-height:1.6}
.s15 .ftr h3{font-family:'Source Sans 3',sans-serif;font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#D39A68;margin-bottom:14px}
.s15 .ftr ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.s15 .ftr a{display:inline-flex;align-items:center;gap:10px;color:#fff;text-decoration:none;min-height:30px}
.s15 .ftr a:hover{color:#D39A68}
.s15 .ftr-bot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;padding-top:22px;font-size:14px}

@media (max-width:1100px){
  .s15 .nav{display:none}
  .s15 .menu{display:block}
  .s15 .stat{flex-direction:column;align-items:flex-start;gap:10px;padding:24px 26px}
}
@media (max-width:980px){
  .s15 .rp{grid-template-columns:1fr}
  .s15 .rp>div+div{border-left:0;border-top:1px solid rgba(201,208,220,.25)}
  .s15 .ftr-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:32px}
  .s15 .ftr-grid>div:first-child{grid-column:1/-1}
}
@media (max-width:860px){
  .s15 .util .locs{display:none}
  .s15 .sec{padding:56px 0}
  .s15 .hero{padding:52px 0 112px}
  .s15 .hero::before{inset:12px}
  .s15 .hero::after,.s15 .hero .corner{display:none}
  .s15 .hero-grid,.s15 .prof,.s15 .ov,.s15 .enq-grid,.s15 .fee-extra{grid-template-columns:1fr;gap:40px}
  .s15 .portrait{justify-self:start;max-width:min(300px,78vw)}
  .s15 .shd{grid-template-columns:1fr;gap:16px;margin-bottom:36px}
  .s15 .svc{grid-template-columns:1fr}
  .s15 .svc-col+.svc-col{border-left:0;border-top:1px solid #C9CFD8}
  .s15 .who{grid-template-columns:1fr}
  .s15 .steps{grid-template-columns:1fr;gap:26px}
  .s15 .steps::before{left:30px;right:auto;top:30px;bottom:30px;width:1px;height:auto;background:linear-gradient(180deg,#8E5424,#C9CFD8)}
  .s15 .steps li{display:grid;grid-template-columns:60px minmax(0,1fr);gap:20px}
  .s15 .steps .n{margin-bottom:0}
  .s15 .focus-grid{grid-template-columns:1fr}
  .s15 .areas{grid-template-columns:1fr}
  .s15 .areas div,.s15 .areas div:nth-child(3n+2),.s15 .areas div:nth-child(3n){padding:18px 0;border-left:0}
  .s15 .stats .wrap{grid-template-columns:1fr}
  .s15 .stat{padding:20px 22px;flex-direction:row;align-items:center;gap:20px}
  .s15 .stat+.stat{border-left:0;border-top:1px solid #E1E4EA}
  .s15 .tbl.fees,.s15 .tbl.fees tbody,.s15 .tbl.fees tr,.s15 .tbl.fees td{display:block;width:100%}
  .s15 .tbl.fees thead{display:none}
  .s15 .tbl.fees tr{padding:20px 0;border-bottom:1px solid #C9CFD8}
  .s15 .tbl.fees td{border:0;padding:4px 0}
  .s15 .tbl.fees .bk{text-align:left;padding-top:12px}
  .s15 .tbl.fees .bk .btn{width:100%}
}
@media (max-width:600px){
  .s15{font-size:16.5px}
  .s15 .hdr .wrap{gap:12px}
  .s15 .crest{gap:12px}
  .s15 .crest img{width:48px;height:48px}
  .s15 .crest b{font-size:18px}
  .s15 .crest small{font-size:13px;letter-spacing:.08em}
  .s15 .menu summary b{display:none}
  .s15 .menu summary{padding:0 14px}
  .s15 .util .mail-t{display:none}
  .s15 .cred div,.s15 .summary div,.s15 .ctab div{grid-template-columns:1fr;gap:2px}
  .s15 .acts .btn{flex:1 1 100%}
  .s15 .ftr-grid{grid-template-columns:1fr}
  .s15 .box,.s15 .ecard{padding:24px 20px}
  .s15 .tbl.sys thead{display:none}
  .s15 .tbl.sys,.s15 .tbl.sys tbody,.s15 .tbl.sys tr,.s15 .tbl.sys th,.s15 .tbl.sys td{display:block;width:100%}
  .s15 .tbl.sys tbody th{border-bottom:0;padding:16px 0 4px}
  .s15 .tbl.sys td{padding:0 0 16px}
}
`,
  html: function (C, I) {
    var wa = 'href="' + C.whatsapp + '" target="_blank" rel="noopener"';
    var p = C.photos;
    var unq = function (s) { return s.replace(/^["“]+|["”]+$/g, ''); };
    var nav = [['s15-profile', 'Profile'], ['s15-services', 'Institutions'], ['s15-research', 'Research'], ['s15-overview', 'Clinical overview'], ['s15-fees', 'Fees']];
    var link = function (n) { return '<a href="#' + n[0] + '">' + n[1] + '</a>'; };
    var gIc = ['user', 'building', 'users'];
    var wIc = ['plus', 'building', 'school'];
    var sIc = ['nerve', 'drop', 'web'];
    var shd = function (eb, title, txt) { return '<div class="shd"><div><p class="eyebrow">' + eb + '</p><h2>' + title + '</h2></div>' + (txt ? '<p>' + txt + '</p>' : '<span></span>') + '</div>'; };
    var areas = C.collab.main.concat(C.collab.more);

    return `<div class="s15">
<div class="util"><div class="wrap">
  <div class="grp"><a href="${C.tel}">${I('phone', 16)}${C.phone}</a><a href="${C.mailto}" aria-label="Email ${C.email}">${I('mail', 16)}<span class="mail-t">${C.email}</span></a></div>
  <div class="grp locs">${I('pin', 16)}<span>${C.locations.join(' &middot; ')}</span></div>
</div></div>
<header class="hdr"><div class="wrap">
  <a class="crest" href="#s15-top"><img src="${C.logo}" alt="${C.brand} logo" width="60" height="60"><span><b>${C.shortName}</b><small>${C.role}</small></span></a>
  <nav class="nav" aria-label="Main">${nav.map(link).join('')}<a class="btn nv" href="#s15-enquiry">Enquire</a></nav>
  <details class="menu" data-menu><summary aria-label="Open menu"><b>Menu</b><i></i></summary>
    <nav class="menu-panel" aria-label="Menu">${nav.map(link).join('')}<a href="#s15-collab">Collaboration</a><a class="btn nv" href="#s15-enquiry">Enquire</a></nav>
  </details>
</div></header>

<section class="hero" id="s15-top">
  <span class="corner" aria-hidden="true"></span>
  <div class="wrap hero-grid">
    <div>
      <p class="eyebrow">${C.title}</p>
      <h1>${C.hero.t1} <em>${C.hero.t2}</em></h1>
      <p class="lead">${C.hero.desc}</p>
      <dl class="cred">
        <div><dt>Practitioner</dt><dd>${C.name}</dd></div>
        <div><dt>Designation</dt><dd>${C.title}</dd></div>
        <div><dt>Professional body</dt><dd>${C.pacific}</dd></div>
        <div><dt>Practice</dt><dd>${C.locations.join(' &middot; ')}</dd></div>
      </dl>
      <div class="acts"><a class="btn cu" href="${C.mailto}">${I('mail', 18)}Institutional enquiry</a><a class="btn ol" ${wa}>${I('whatsapp', 18)}Book a session</a></div>
    </div>
    <figure class="portrait"><div class="mat"><img src="${C.about.photo}" alt="${C.about.photoAlt}" width="746" height="734"></div><figcaption><b>${C.name}</b><span>${C.role} &middot; ${C.subtitle}</span></figcaption></figure>
  </div>
</section>

<div class="stats"><div class="wrap">${C.stats.map(function (s) { return '<div class="stat"><b>' + s.v + '</b><span>' + s.l + '</span></div>'; }).join('')}</div></div>

<section class="sec" id="s15-profile">
  <div class="wrap">
    ${shd('Practitioner profile', C.about.title, C.name + ' &middot; ' + C.about.creds[0] + '.')}
    <div class="prof">
      <div>
        <figure class="fig"><div class="im"><img src="${p[3].src}" alt="${p[3].alt}" width="${p[3].w}" height="${p[3].h}" style="object-position:${p[3].pos}" loading="lazy"></div><figcaption><b>Plate 1.</b>${p[3].alt}.</figcaption></figure>
        <dl class="summary">
          <div><dt>Name</dt><dd>${C.name}</dd></div>
          <div><dt>Role</dt><dd>${C.role}</dd></div>
          <div><dt>Experience</dt><dd>${C.stats[0].v} ${C.stats[0].l.toLowerCase()}</dd></div>
          <div><dt>Treatments</dt><dd>${C.stats[1].v} ${C.stats[1].l.toLowerCase()}</dd></div>
          <div><dt>Locations</dt><dd>${C.locations.join(', ')}</dd></div>
        </dl>
      </div>
      <div>
        <p class="bio">${C.about.bio}</p>
        <blockquote class="bq">${unq(C.about.quote)}<cite>${C.name}</cite></blockquote>
        <h3 class="h3s">Credentials &amp; experience</h3>
        <ol class="numl">${C.about.creds.map(function (c) { return '<li><span>' + c + '</span></li>'; }).join('')}<li><span>${C.pacific}</span></li></ol>
      </div>
    </div>
  </div>
</section>

<section class="sec white" id="s15-services">
  <div class="wrap">
    ${shd('Services for institutions', C.services.title, C.services.desc)}
    <div class="svc">${C.services.groups.map(function (g, i) {
      return '<div class="svc-col"><div class="svc-h">' + I(gIc[i], 26, 1.4) + '<h3>' + g.g + '</h3></div>' + g.items.map(function (it) { return '<div class="svc-i"><h4>' + it.t + '</h4><p>' + it.d + '</p></div>'; }).join('') + '</div>';
    }).join('')}</div>
  </div>
</section>

<section class="sec research" id="s15-research">
  <div class="wrap">
    ${shd('Research collaboration', C.research.title, C.research.desc)}
    <div class="who">${C.research.who.map(function (w, i) { return '<article><div class="ib">' + I(wIc[i], 26, 1.4) + '</div><h3>' + w.t + '</h3><p>' + w.d + '</p></article>'; }).join('')}</div>
    <div class="rp">
      <div><h3>${I('flask', 22)}Study types</h3><ul>${C.research.types.map(function (x) { return '<li>' + x + '</li>'; }).join('')}</ul></div>
      <div><h3>${I('handshake', 22)}What Narayni brings</h3><ul>${C.research.brings.map(function (x) { return '<li>' + x + '</li>'; }).join('')}</ul></div>
      <div class="inv"><h3>${I('shield', 22)}Research principles</h3><ul>${C.research.principles.map(function (x) { return '<li>' + x + '</li>'; }).join('')}</ul></div>
    </div>
  </div>
</section>

<section class="sec stone" id="s15-collab">
  <div class="wrap">
    ${shd('Collaboration process', C.collab.title, C.collab.desc)}
    <ol class="steps">${C.collab.steps.map(function (s, i) { return '<li><span class="n">' + (i + 1) + '</span><div><h3>' + s.t + '</h3><p>' + s.d + '</p></div></li>'; }).join('')}</ol>
    <div class="areas">${areas.map(function (a) { return '<div><h4>' + a.t + '</h4><p>' + a.d + '</p></div>'; }).join('')}</div>
    <div class="collab-cta"><a class="btn nv" href="${C.mailto}">${I('mail', 18)}Send a note</a><a class="btn ol-d" ${wa}>${I('whatsapp', 18)}WhatsApp</a></div>
  </div>
</section>

<section class="sec white" id="s15-overview">
  <div class="wrap">
    ${shd('Clinical overview', C.cst.title, C.specialties.desc)}
    <div class="ov">
      <div>
        <p>${C.cst.p1}</p><p>${C.cst.p2}</p>
        <figure class="fig"><div class="im"><img src="${p[1].src}" alt="${p[1].alt}" width="${p[1].w}" height="${p[1].h}" style="object-position:${p[1].pos}" loading="lazy"></div><figcaption><b>Plate 2.</b>${p[1].alt}.</figcaption></figure>
      </div>
      <div>
        <table class="tbl sys"><caption>Systems CST works with</caption>
          <thead><tr><th scope="col">System</th><th scope="col">Description</th></tr></thead>
          <tbody>${C.cst.systems.map(function (s, i) { return '<tr><th scope="row"><span>' + I(sIc[i], 20) + s.t + '</span></th><td>' + s.d + '</td></tr>'; }).join('')}</tbody>
        </table>
        <ul class="bens">${C.cst.benefits.map(function (b) { return '<li>' + I('checkCircle', 19) + '<span>' + b + '</span></li>'; }).join('')}</ul>
        <div class="notice">${I('shield', 22)}<p>${C.cst.note}</p></div>
      </div>
    </div>
    <div class="focus">
      <h3 class="h3s">Areas of clinical focus</h3>
      <div class="focus-grid">${C.specialties.items.map(function (s) { return '<div><span class="ib">' + I(s.icon, 22, 1.4) + '</span><div><h4>' + s.t + '</h4><p>' + s.d + '</p></div></div>'; }).join('')}</div>
    </div>
  </div>
</section>

<section class="sec" id="s15-fees">
  <div class="wrap">
    ${shd('Individual sessions', 'Sessions &amp; fees', C.pricing.note)}
    <table class="tbl fees">
      <thead><tr><th scope="col">Service</th><th scope="col">Description</th><th scope="col">Fee</th><th scope="col" class="bk">Booking</th></tr></thead>
      <tbody>${C.pricing.items.map(function (it) {
        return '<tr><td><span class="svcname">' + it.t + '</span>' + (it.sub ? '<span class="sub">' + it.sub + '</span>' : '') + (it.tag ? '<span class="tg">' + it.tag + '</span>' : '') + '</td><td>' + it.d + '</td><td class="fee">' + it.p + '</td><td class="bk"><a class="btn nv" ' + wa + '>' + it.cta + '</a></td></tr>';
      }).join('')}</tbody>
    </table>
    <div class="feemeta"><span>${I('clock', 18)}${C.session.duration}</span><span>${I('pin', 18)}${C.locations.join(' &middot; ')}</span></div>
    <div class="fee-extra">
      <div class="box"><h3>${I('home', 22)}${C.pricing.home.t}</h3><p>${C.pricing.home.d}</p><ol class="numl">${C.pricing.home.pts.map(function (x) { return '<li><span>' + x + '</span></li>'; }).join('')}</ol></div>
      <div class="box"><h3>${I('video', 22)}${C.counselling.title}</h3><p>${C.counselling.p1}</p><figure class="fig"><div class="im"><img src="${p[0].src}" alt="${p[0].alt}" width="${p[0].w}" height="${p[0].h}" style="object-position:${p[0].pos}" loading="lazy"></div><figcaption><b>Plate 3.</b>${p[0].alt}.</figcaption></figure></div>
    </div>
  </div>
</section>

<section class="sec enq" id="s15-enquiry">
  <div class="wrap enq-grid">
    <div>
      <p class="eyebrow">Contact &amp; enquiries</p>
      <h2>Write, call or message</h2>
      <p class="intro">${C.collab.steps[0].d}</p>
      <dl class="ctab">
        <div><dt>Telephone</dt><dd><a href="${C.tel}">${I('phone', 17)}${C.phone}</a></dd></div>
        <div><dt>WhatsApp</dt><dd><a ${wa}>${I('whatsapp', 17)}${C.phone}</a></dd></div>
        <div><dt>Email</dt><dd><a href="${C.mailto}">${I('mail', 17)}<span>${C.email.replace('@', '@<wbr>')}</span></a></dd></div>
        <div><dt>Instagram</dt><dd><a href="${C.instagramUrl}" target="_blank" rel="noopener">${I('instagram', 17)}${C.instagram}</a></dd></div>
        <div><dt>Locations</dt><dd>${C.locations.join(' &middot; ')}</dd></div>
      </dl>
    </div>
    <div class="enq-cards">
      <article class="ecard"><h3>Institutional &amp; research enquiries</h3><p>${C.research.desc}</p><a class="btn cu" href="${C.mailto}">${I('mail', 18)}Email an enquiry</a></article>
      <article class="ecard"><h3>${C.pricing.items[0].t}</h3><p>${C.pricing.items[0].d}</p><a class="btn ol" ${wa}>${I('whatsapp', 18)}${C.pricing.items[0].cta}</a></article>
    </div>
  </div>
</section>

<footer class="ftr">
  <div class="wrap">
    <div class="ftr-grid">
      <div><a class="crest" href="#s15-top"><img src="${C.logo}" alt="${C.brand} logo" width="60" height="60" loading="lazy"><span><b>${C.brand}</b><small>${C.role}</small></span></a><p>${C.name}, ${C.title}. ${C.pacific}.</p></div>
      <div><h3>Contact</h3><ul>
        <li><a href="${C.tel}">${I('phone', 16)}${C.phone}</a></li>
        <li><a ${wa}>${I('whatsapp', 16)}WhatsApp</a></li>
        <li><a href="${C.mailto}">${I('mail', 16)}Email</a></li>
        <li><a href="${C.instagramUrl}" target="_blank" rel="noopener">${I('instagram', 16)}${C.instagram}</a></li>
      </ul></div>
      <div><h3>Locations</h3><ul>${C.locations.map(function (l) { return '<li>' + l + '</li>'; }).join('')}</ul><p>${C.web}</p></div>
      <div><h3>Policies</h3><ul>${C.policies.map(function (x) { return '<li>' + x + '</li>'; }).join('')}</ul></div>
    </div>
    <div class="ftr-bot"><span>&copy; 2026 CST with Narayni</span><span>${C.tagline}</span></div>
  </div>
</footer>
</div>`;
  }
};
