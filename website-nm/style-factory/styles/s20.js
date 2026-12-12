window.STYLES = window.STYLES || {};
window.STYLES[20] = {
  name: 'Peach & Olive',
  fonts: 'Josefin+Sans:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400',
  page: '#FCEEE4',
  checks: [
    ['#3A2E25', '#FCEEE4', 'body text on peach cream'],
    ['#3A2E25', '#F7DCCB', 'body text on peach'],
    ['#3A2E25', '#FFF9F5', 'body text on blush white'],
    ['#3A2E25', '#FFFFFF', 'text on polaroid / white cards'],
    ['#3A2E25', '#EDB89C', 'text on apricot tag'],
    ['#5E4636', '#FCEEE4', 'muted brown on peach cream'],
    ['#5E4636', '#FFF9F5', 'muted brown on blush white'],
    ['#5E4636', '#FFFFFF', 'captions on polaroid white'],
    ['#5E4636', '#F7DCCB', 'muted brown on peach'],
    ['#4A552A', '#FCEEE4', 'olive headings on peach cream'],
    ['#4A552A', '#FFF9F5', 'olive headings on blush white'],
    ['#4A552A', '#FFFFFF', 'olive on white'],
    ['#4A552A', '#F7DCCB', 'olive on peach'],
    ['#3E4723', '#EDB89C', 'deep olive price on apricot tag'],
    ['#3E4723', '#F3CBB3', 'deep olive price on tag mid stop'],
    ['#FCEEE4', '#4A552A', 'cream text on olive band / button bottom stop'],
    ['#FCEEE4', '#5E6234', 'cream text on olive button top stop'],
    ['#F7DCCB', '#4A552A', 'peach label on olive'],
    ['#FCEEE4', '#586139', 'cream text on translucent card over olive'],
    ['#F7DCCB', '#586139', 'peach text on translucent card over olive'],
    ['#3E4723', '#FCEEE4', 'peach button text, light stop'],
    ['#3E4723', '#F7DCCB', 'peach button text, deeper stop'],
    ['#4A552A', '#EFE7D6', 'chip text on sage-cream chip'],
    ['#F7DCCB', '#5E6234', 'peach label on olive contact card top stop'],
    ['#FCEEE4', '#6B6D42', 'contact link text on translucent tile over olive'],
    ['#FCEEE4', '#3E4723', 'footer text'],
    ['#E4D3C2', '#3E4723', 'footer muted / policies']
  ],
  css: `
.s20{--p0:#FCEEE4;--p1:#F7DCCB;--apr:#EDB89C;--coral:#E39C78;--ol:#4A552A;--ol2:#5E6234;--ol3:#3E4723;--sage:#A9B27A;--co:#3A2E25;--br:#5E4636;--bl:#FFF9F5;
  font-family:'Josefin Sans',system-ui,-apple-system,'Segoe UI',sans-serif;background:var(--p0);color:var(--co);font-size:18px;line-height:1.7;overflow-x:clip;-webkit-font-smoothing:antialiased}
.s20 *,.s20 *::before,.s20 *::after{box-sizing:border-box}
.s20 img{max-width:100%;height:auto;display:block}
.s20 figure{margin:0}
.s20 p{margin:0}
.s20 a{color:inherit}
.s20 ul,.s20 ol{margin:0;padding:0;list-style:none}
.s20 h1,.s20 h2,.s20 h3{margin:0;color:var(--ol);font-weight:600;overflow-wrap:break-word;text-wrap:balance;letter-spacing:.005em}
.s20 h2{font-size:clamp(26px,4.4vw,42px);line-height:1.15}
.s20 h2 em,.s20 h1 em{font-style:italic;font-weight:300}
.s20 h3{font-size:clamp(20px,2vw,22px);line-height:1.3}
.s20 .wrap{width:min(1160px,100% - 40px);margin-inline:auto}
.s20 .sec{position:relative;padding:56px 0}
.s20 .lbl{display:inline-block;font-size:13px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--br)}
.s20 .dots{display:flex;gap:9px;align-items:center}
.s20 .dots i{width:7px;height:7px;border-radius:50%;background:var(--sage)}
.s20 .dots i:nth-child(2){background:var(--ol)}
.s20 .dots i:nth-child(3){background:var(--coral)}
.s20 .head{display:grid;gap:14px;max-width:680px;margin-bottom:44px}
.s20 .head.c{margin-inline:auto;text-align:center;justify-items:center}
.s20 .head p{color:var(--br);font-size:18px}
.s20 .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:50px;padding:4px 26px 0;border-radius:999px;font:600 15px/1 'Josefin Sans',sans-serif;letter-spacing:.1em;text-transform:uppercase;text-decoration:none;white-space:nowrap;transition:transform .25s ease,box-shadow .25s ease}
.s20 .btn .ic{margin-top:-4px}
.s20 .btn:hover{transform:translateY(-2px)}
.s20 .btn:focus-visible,.s20 a:focus-visible,.s20 summary:focus-visible{outline:2px solid var(--ol);outline-offset:3px}
.s20 .btn-ol{background:linear-gradient(180deg,#5E6234,#4A552A);color:var(--p0);box-shadow:0 14px 28px -14px rgba(74,85,42,.7),inset 0 1px 0 rgba(255,255,255,.15)}
.s20 .btn-pe{background:linear-gradient(180deg,#FCEEE4,#F7DCCB);color:var(--ol3);box-shadow:0 12px 26px -14px rgba(0,0,0,.45)}
.s20 .btn-line{border:1.5px solid var(--ol);color:var(--ol);background:rgba(255,255,255,.35)}
.s20 .btn-line:hover{background:#fff}
.s20 .pol{position:relative;background:#fff;padding:12px 12px 48px;box-shadow:0 22px 40px -22px rgba(58,46,37,.45),0 2px 8px rgba(58,46,37,.08)}
.s20 .pol img{width:100%;height:auto;object-fit:cover}
.s20 .pol figcaption{position:absolute;left:12px;right:12px;bottom:12px;font-size:15px;line-height:1.3;font-style:italic;font-weight:300;color:var(--br);text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s20 .tape::before{content:"";position:absolute;left:50%;top:-12px;width:74px;height:24px;margin-left:-37px;background:linear-gradient(90deg,rgba(237,184,156,.75),rgba(247,220,203,.85),rgba(237,184,156,.75));box-shadow:0 1px 2px rgba(58,46,37,.12);z-index:2}

.s20 .top{display:flex;align-items:center;gap:16px;padding:18px 0}
.s20 .brand{display:flex;align-items:center;gap:12px;min-width:0;margin-right:auto;text-decoration:none}
.s20 .brand img{width:48px;height:48px;border-radius:50%;flex:none;object-fit:cover;box-shadow:0 0 0 3px #fff,0 0 0 4px var(--apr)}
.s20 .brand span{min-width:0}
.s20 .brand b{display:block;font-weight:600;font-size:18px;line-height:1.2;letter-spacing:.1em;text-transform:uppercase;color:var(--ol);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding-top:3px}
.s20 .brand small{display:block;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:var(--br);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s20 .nav{display:none;gap:24px}
.s20 .nav a{white-space:nowrap;text-decoration:none;font-size:16px;color:var(--co);padding:8px 0;background:linear-gradient(var(--coral),var(--coral)) 0 100%/0 1.5px no-repeat;transition:background-size .3s ease}
.s20 .nav a:hover{background-size:100% 1.5px}
.s20 .top .book{display:none;min-height:46px;padding:4px 20px 0;font-size:14px}
.s20 details[data-menu]{position:relative;flex:none}
.s20 details[data-menu] summary{list-style:none;cursor:pointer;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;background:#fff;color:var(--ol);box-shadow:0 8px 18px -10px rgba(58,46,37,.4),0 0 0 1px rgba(74,85,42,.18)}
.s20 details[data-menu] summary::-webkit-details-marker{display:none}
.s20 details[data-menu] summary span{display:flex;gap:4px}
.s20 details[data-menu] summary span i{width:5px;height:5px;border-radius:50%;background:var(--sage)}
.s20 details[data-menu] summary span i:nth-child(2){background:var(--ol)}
.s20 details[data-menu] summary span i:nth-child(3){background:var(--coral)}
.s20 details[data-menu][open] summary{background:var(--ol)}
.s20 details[data-menu][open] summary span i:nth-child(2){background:var(--p0)}
.s20 .panel{position:absolute;right:0;top:calc(100% + 12px);width:min(280px,calc(100vw - 40px));padding:12px;border-radius:22px;background:#fff;box-shadow:0 30px 60px -24px rgba(58,46,37,.5),0 0 0 1px rgba(237,184,156,.6);z-index:30}
.s20 .panel a:not(.btn){display:flex;align-items:center;justify-content:space-between;padding:13px 14px 10px;border-radius:14px;text-decoration:none;font-size:17px;color:var(--co)}
.s20 .panel a:not(.btn):hover{background:var(--p0)}
.s20 .panel a .ic{color:var(--coral)}
.s20 .panel .btn{display:flex;margin-top:6px;width:100%;color:var(--p0)}

.s20 .hero{position:relative;padding:20px 0 88px;background:radial-gradient(42% 46% at 84% 30%,rgba(237,184,156,.55),transparent 72%),radial-gradient(30% 34% at 70% 86%,rgba(169,178,122,.28),transparent 70%),radial-gradient(34% 40% at 2% 92%,rgba(237,184,156,.4),transparent 70%),linear-gradient(180deg,#FCEEE4 0%,#F9E3D4 100%)}
.s20 .h-in{display:grid;gap:48px;align-items:center;padding-top:28px}
.s20 .hero h1{margin-top:18px;font-size:clamp(34px,7vw,64px);line-height:1.08;font-weight:600}
.s20 .hero h1 em{display:block;color:var(--ol2)}
.s20 .hero .dots{margin-top:24px}
.s20 .hero .lead{margin-top:22px;font-size:19px;max-width:520px}
.s20 .hero .mr{margin-top:18px;font-size:18px;color:var(--br)}
.s20 .hero .mr b{display:block;font-weight:300;font-style:italic;font-size:21px;color:var(--ol)}
.s20 .ctas{margin-top:30px;display:flex;flex-wrap:wrap;gap:12px}
.s20 .trio{position:relative;width:min(460px,100%);margin-inline:auto;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 14px;padding-top:12px}
.s20 .trio .pa{grid-column:1/-1;justify-self:center;width:58%;z-index:1}
.s20 .trio .pa img{aspect-ratio:2/3}
.s20 .trio .pb,.s20 .trio .pc{z-index:2}
.s20 .trio .pb img,.s20 .trio .pc img{aspect-ratio:3/2}
.s20 .trio .seal{position:absolute;right:0;top:0;z-index:4;width:96px;height:96px;border-radius:50%;display:grid;place-items:center;text-align:center;padding:10px;background:radial-gradient(circle at 35% 30%,#5E6234,#4A552A);color:var(--p0);font-size:13px;line-height:1.25;font-weight:600;letter-spacing:.06em;text-transform:uppercase;box-shadow:0 0 0 4px #FCEEE4,0 0 0 5px var(--ol),0 16px 30px -12px rgba(58,46,37,.5)}
.s20 .trio .seal b{display:block;font-size:24px;letter-spacing:0;line-height:1}

.s20 .journey{background:var(--bl)}
.s20 .scal-top::before{content:"";position:absolute;left:0;right:0;top:-14px;height:15px;background:radial-gradient(circle at 14px 14px,var(--sc) 13.5px,transparent 14px) 0 0/28px 15px repeat-x}
.s20 .journey{--sc:#FFF9F5}
.s20 .dur{display:inline-flex;align-items:center;gap:10px;padding:10px 18px 7px;border-radius:999px;background:#fff;color:var(--ol);font-weight:600;font-size:16px;box-shadow:0 0 0 1px rgba(237,184,156,.8)}
.s20 .dur .ic{margin-top:-3px;color:var(--coral)}
.s20 .stations{position:relative;display:grid;gap:30px}
.s20 .st{position:relative;display:grid;grid-template-columns:64px 1fr;gap:18px;align-items:start}
.s20 .st .c{position:relative;z-index:1;width:64px;height:64px;border-radius:50%;display:grid;place-items:center;color:var(--ol);background:linear-gradient(150deg,#FCEEE4,#EDB89C);box-shadow:0 0 0 6px var(--bl),0 0 0 7px rgba(237,184,156,.9)}
.s20 .st:not(:last-child)::before{content:"";position:absolute;left:31px;top:72px;bottom:-30px;border-left:2px dotted var(--sage)}
.s20 .st .k{display:block;font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--br)}
.s20 .st h3{margin-top:4px}
.s20 .st p{margin-top:6px;font-size:17px}
.s20 .st .pr{display:inline-block;margin-top:10px;padding:5px 12px 2px;border-radius:999px;background:var(--p1);font-weight:600;color:var(--ol);font-size:16px}
.s20 .j-low{margin-top:56px;display:grid;gap:22px}
.s20 .exp{position:relative;display:grid;gap:26px;align-items:center;padding:30px 26px;border-radius:28px;background:linear-gradient(140deg,#F7DCCB,#FCEEE4 70%)}
.s20 .exp .pol{width:min(250px,100%);margin-inline:auto}
.s20 .exp .pol img{aspect-ratio:4/5}
.s20 .exp blockquote{margin:12px 0 0;font-size:clamp(19px,2.2vw,22px);line-height:1.6;font-style:italic;font-weight:300;color:var(--co)}
.s20 .exp .note{margin-top:16px;font-size:16px;color:var(--br)}
.s20 .homev{padding:30px 26px;border-radius:28px;background:#fff;box-shadow:0 0 0 1px rgba(74,85,42,.25),0 20px 40px -30px rgba(58,46,37,.4);outline:1px dashed rgba(169,178,122,.9);outline-offset:-10px}
.s20 .homev h3{display:flex;gap:12px;align-items:center}
.s20 .homev h3 .ic{flex:none;color:var(--coral);margin-top:-3px}
.s20 .homev>p{margin-top:8px;color:var(--br);font-size:17px}
.s20 .homev ul{margin-top:16px;display:grid;gap:12px}
.s20 .homev li{position:relative;padding-left:24px;font-size:16.5px;line-height:1.6}
.s20 .homev li::before{content:"";position:absolute;left:0;top:.45em;width:9px;height:9px;border-radius:50%;background:var(--sage);box-shadow:0 0 0 3px #EFE7D6}

.s20 .care{background:linear-gradient(180deg,#FCEEE4,#F9E3D4)}
.s20 .grid{display:grid;gap:22px;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))}
.s20 .spec{position:relative;padding:34px 28px 30px;border-radius:26px;background:#fff;box-shadow:0 24px 44px -30px rgba(58,46,37,.45);outline:1px solid rgba(237,184,156,.7);outline-offset:-10px;transition:transform .3s ease}
.s20 .spec:hover{transform:translateY(-4px)}
.s20 .spec .ci{width:62px;height:62px;border-radius:50%;display:grid;place-items:center;color:var(--ol);background:radial-gradient(circle at 35% 30%,#FCEEE4,#EDB89C);box-shadow:0 0 0 5px #fff,0 0 0 6px rgba(169,178,122,.8)}
.s20 .spec h3{margin-top:22px}
.s20 .spec p{margin-top:8px;font-size:17px}

.s20 .about{background:var(--bl);--sc:#FFF9F5}
.s20 .ab{display:grid;gap:44px;align-items:center}
.s20 .ab .pol{width:min(300px,78%);margin-inline:auto;padding-bottom:58px}
.s20 .ab .pol img{aspect-ratio:746/734;object-position:50% 30%}
.s20 .ab .pol figcaption{bottom:18px;font-size:17px}
.s20 .ab h2{margin-top:12px}
.s20 .ab .bio{margin-top:18px}
.s20 .ab blockquote{margin:24px 0 0;padding:6px 0 6px 22px;border-left:3px solid var(--coral);font-size:clamp(20px,2.4vw,23px);line-height:1.5;font-style:italic;font-weight:300;color:var(--ol)}
.s20 .creds{margin-top:24px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:10px 24px}
.s20 .creds li{position:relative;padding-left:22px;font-size:16px;line-height:1.55}
.s20 .creds li::before{content:"";position:absolute;left:0;top:.42em;width:8px;height:8px;border-radius:50%;background:var(--ol2)}
.s20 .pac{margin-top:18px;font-size:16px;color:var(--br);font-style:italic}

.s20 .band{position:relative;color:var(--p0);--sc:#4A552A;background:radial-gradient(40% 34% at 86% 42%,rgba(252,238,228,.07),transparent 70%),radial-gradient(34% 34% at 6% 55%,rgba(169,178,122,.14),transparent 70%),#4A552A;padding:72px 0}
.s20 .band::after{content:"";position:absolute;left:0;right:0;bottom:-14px;height:15px;background:radial-gradient(circle at 14px 1px,#4A552A 13.5px,transparent 14px) 0 0/28px 15px repeat-x;z-index:1}
.s20 .band .lbl{color:var(--p1)}
.s20 .band h2{color:var(--p0)}
.s20 .band .head p{color:var(--p1)}
.s20 .bey{display:grid;gap:22px;align-items:start}
.s20 .couns{padding:34px 28px;border-radius:30px;background:linear-gradient(160deg,#FCEEE4,#F7DCCB);color:var(--co);box-shadow:0 30px 60px -30px rgba(0,0,0,.5)}
.s20 .couns h3{font-size:clamp(21px,2.2vw,23px);display:flex;align-items:center;gap:14px}
.s20 .couns h3 .ic{flex:none;color:var(--ol);margin-top:-3px}
.s20 .couns p{margin-top:12px;font-size:17px}
.s20 .chips{margin-top:20px;display:flex;flex-wrap:wrap;gap:8px}
.s20 .chips span{padding:8px 14px 5px;border-radius:999px;background:#EFE7D6;color:var(--ol);font-size:15px;font-weight:600}
.s20 .feat{margin-top:20px;display:grid;gap:10px}
.s20 .feat li{display:flex;gap:10px;align-items:flex-start;font-size:16.5px}
.s20 .feat .ic{flex:none;color:var(--ol);margin-top:2px}
.s20 .ev{display:grid;gap:16px}
.s20 .ev article{display:grid;grid-template-columns:auto 1fr;gap:16px;padding:24px 24px;border-radius:24px;background:rgba(252,238,228,.08);border:1px solid rgba(247,220,203,.22)}
.s20 .ev .ic{color:var(--p1)}
.s20 .ev .ib{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;border:1px dashed rgba(247,220,203,.6)}
.s20 .ev h3{color:var(--p0);font-size:20px}
.s20 .ev p{margin-top:6px;color:var(--p1);font-size:16.5px}
.s20 .ev .lbl{color:var(--p1);display:block;margin-bottom:4px}

.s20 .collab{background:radial-gradient(40% 50% at 100% 0%,rgba(237,184,156,.45),transparent 70%),#FCEEE4;padding-top:84px}
.s20 .cm{display:grid;gap:22px;grid-template-columns:minmax(0,1fr);max-width:560px;margin-inline:auto}
.s20 .cm article{padding:30px 26px;border-radius:26px;background:#fff;box-shadow:0 22px 44px -32px rgba(58,46,37,.5)}
.s20 .cm .ci{width:54px;height:54px;border-radius:18px;display:grid;place-items:center;color:var(--p0);background:linear-gradient(150deg,#5E6234,#4A552A)}
.s20 .cm h3{margin-top:20px}
.s20 .cm p{margin-top:8px;font-size:17px}
.s20 .csteps{margin-top:48px;display:grid;gap:18px;counter-reset:s20}
.s20 .csteps li{position:relative;display:grid;grid-template-columns:52px 1fr;gap:16px;align-items:start}
.s20 .csteps li::before{counter-increment:s20;content:counter(s20);width:52px;height:52px;border-radius:50%;display:grid;place-items:center;padding-top:4px;font-size:20px;font-weight:600;color:var(--ol);background:#fff;box-shadow:0 0 0 1px var(--apr),0 0 0 6px rgba(247,220,203,.7)}
.s20 .csteps b{display:block;font-size:19px;color:var(--ol);font-weight:600;padding-top:4px}
.s20 .csteps span{display:block;margin-top:4px;font-size:16.5px;color:var(--br)}
.s20 .collab .ctas{justify-content:center;margin-top:40px}

.s20 .fees{background:linear-gradient(180deg,#FCEEE4,#FFF9F5)}
.s20 .prices{display:grid;gap:26px;grid-template-columns:minmax(0,1fr);max-width:520px;margin-inline:auto;align-items:stretch}
.s20 .tag{position:relative;display:flex;flex-direction:column;border-radius:26px;background:#fff;overflow:hidden;box-shadow:0 26px 50px -30px rgba(58,46,37,.5),0 0 0 1px rgba(237,184,156,.55)}
.s20 .tag .tp{position:relative;padding:44px 26px 26px;text-align:center;background:linear-gradient(160deg,#F7DCCB 0%,#F3CBB3 50%,#EDB89C 100%)}
.s20 .tag .tp::before{content:"";position:absolute;left:50%;top:16px;width:16px;height:16px;margin-left:-8px;border-radius:50%;background:var(--p0);box-shadow:inset 0 1px 3px rgba(58,46,37,.3),0 0 0 3px rgba(255,255,255,.6)}
.s20 .tag .tp::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:12px;background:radial-gradient(circle at 12px 12px,#FFFFFF 11.5px,transparent 12px) 0 0/24px 12px repeat-x}
.s20 .tag .amt{display:block;font-size:46px;line-height:1;font-weight:300;color:var(--ol3);padding-top:6px}
.s20 .tag .tp h3{margin-top:12px;color:var(--co);font-size:21px}
.s20 .tag .tp .sub{display:block;margin-top:4px;font-size:16px;font-weight:400;font-style:italic;color:var(--co)}
.s20 .tag .bd{flex:1;display:flex;flex-direction:column;padding:24px 26px 28px}
.s20 .tag .bd p{flex:1;font-size:17px}
.s20 .tag .bd .btn{margin-top:22px;width:100%}
.s20 .tag .rib{position:absolute;right:16px;top:14px;padding:6px 12px 3px;border-radius:999px;background:var(--ol);color:var(--p0);font-size:13px;font-weight:600;letter-spacing:.12em;text-transform:uppercase}
.s20 .pnote{margin-top:24px;text-align:center;color:var(--br);font-size:16px}

.s20 .stories{background:var(--bl)}
.s20 .rev{max-width:820px;margin:0 auto 52px;text-align:center}
.s20 .rev p{font-size:clamp(21px,2.6vw,26px);line-height:1.55;font-style:italic;font-weight:300;color:var(--ol)}
.s20 .rev cite{display:block;margin-top:16px;font-style:normal;font-size:16px;color:var(--br)}
.s20 .rev .dots{justify-content:center;margin-bottom:22px}
.s20 .shots{display:flex;gap:24px;overflow-x:auto;scroll-snap-type:x mandatory;padding:18px 8px 26px;scrollbar-width:thin;scrollbar-color:#EDB89C transparent}
.s20 .shots .pol{flex:0 0 min(260px,76%);scroll-snap-align:start;padding:10px 10px 44px}
.s20 .shots .pol img{aspect-ratio:1/1}
.s20 .shots .pol figcaption{left:10px;right:10px;bottom:11px}

.s20 .contact{position:relative;padding:64px 0 0;background:radial-gradient(50% 60% at 15% 10%,rgba(237,184,156,.55),transparent 70%),radial-gradient(40% 50% at 95% 40%,rgba(169,178,122,.3),transparent 70%),linear-gradient(180deg,#FFF9F5,#F7DCCB)}
.s20 .cc{position:relative;max-width:880px;margin-inline:auto;text-align:center;padding:44px 24px 40px;border-radius:34px;background:linear-gradient(160deg,#5E6234,#4A552A);color:var(--p0);box-shadow:0 40px 70px -40px rgba(58,46,37,.7)}
.s20 .cc::before{content:"";position:absolute;inset:10px;border-radius:26px;border:1px solid rgba(247,220,203,.3);pointer-events:none}
.s20 .cc img{width:72px;height:72px;border-radius:50%;margin:0 auto;box-shadow:0 0 0 4px rgba(252,238,228,.25)}
.s20 .cc .lbl{margin-top:18px;color:var(--p1)}
.s20 .cc h2{margin-top:10px;color:var(--p0)}
.s20 .cc .locs{margin-top:16px;display:flex;flex-wrap:wrap;justify-content:center;gap:6px 14px;font-size:16px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--p1)}
.s20 .cc .locs span+span::before{content:"";display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--coral);margin:0 14px 3px 0;vertical-align:middle}
.s20 .cc .ctas{justify-content:center}
.s20 .cl{position:relative;margin-top:28px;display:flex;flex-wrap:wrap;justify-content:center;gap:10px}
.s20 .cl a{flex:0 1 auto;max-width:100%;display:flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:12px 14px 9px;border-radius:16px;text-decoration:none;color:var(--p0);background:rgba(252,238,228,.08);border:1px solid rgba(247,220,203,.24);font-size:16px;overflow-wrap:anywhere;transition:background .25s ease}
.s20 .cl a:hover{background:rgba(252,238,228,.16)}
.s20 .cl .ic{flex:none;color:var(--p1);margin-top:-3px}
.s20 .foot{margin-top:64px;background:var(--ol3);color:var(--p0);padding:34px 0 30px;position:relative}
.s20 .foot::before{content:"";position:absolute;left:0;right:0;top:-14px;height:15px;background:radial-gradient(circle at 14px 14px,#3E4723 13.5px,transparent 14px) 0 0/28px 15px repeat-x}
.s20 .foot-in{display:grid;gap:22px}
.s20 .foot .brand{margin:0}
.s20 .foot .brand b{color:var(--p0)}
.s20 .foot .brand small{color:#E4D3C2}
.s20 .foot .brand img{box-shadow:0 0 0 2px rgba(252,238,228,.3)}
.s20 .foot nav{display:flex;flex-wrap:wrap;gap:8px 22px;font-size:16px}
.s20 .foot nav a{text-decoration:none}
.s20 .foot nav a:hover{text-decoration:underline}
.s20 .foot ul{display:flex;flex-wrap:wrap;gap:6px 20px;font-size:14px;color:#E4D3C2}
.s20 .foot .copy{font-size:14px;color:#E4D3C2}
.s20 .foot .bar{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;padding-top:18px;border-top:1px solid rgba(247,220,203,.2)}

@media (min-width:720px){
  .s20 .sec{padding:96px 0}
  .s20 .band{padding:104px 0}
  .s20 .collab{padding-top:112px}
  .s20 .top .book{display:inline-flex}
  .s20 .pol{padding:14px 14px 54px}
  .s20 .pol figcaption{left:14px;right:14px;bottom:15px;font-size:16px}
  .s20 .stations{grid-template-columns:repeat(4,minmax(0,1fr));gap:22px}
  .s20 .st{grid-template-columns:1fr;text-align:center;justify-items:center}
  .s20 .st:not(:last-child)::before{left:calc(50% + 44px);right:calc(-50% + 22px);top:31px;bottom:auto;border-left:0;border-top:2px dotted var(--sage)}
  .s20 .exp{grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);padding:36px 36px}
  .s20 .csteps{grid-template-columns:repeat(3,minmax(0,1fr));gap:26px}
  .s20 .cc{padding:56px 48px 48px}
}
@media (min-width:760px){
  .s20 .trio{display:block;width:min(540px,100%);aspect-ratio:1/1.1;padding-top:0}
  .s20 .trio .pol{position:absolute}
  .s20 .trio .pa{left:28%;top:0;width:44%}
  .s20 .trio .pc{right:0;top:53%;width:50%}
  .s20 .trio .pb{left:0;top:60%;width:50%;z-index:3}
  .s20 .trio .seal{right:4%;top:8%}
}
@media (min-width:1080px){
  .s20 .nav{display:flex}
  .s20 details[data-menu]{display:none}
}
@media (min-width:900px){
  .s20 .h-in{grid-template-columns:1fr 1fr;gap:56px}
  .s20 .j-low{grid-template-columns:1.35fr 1fr;align-items:stretch}
  .s20 .ab{grid-template-columns:.85fr 1.15fr;gap:72px}
  .s20 .bey{grid-template-columns:1.1fr 1fr;gap:28px}
  .s20 .couns{padding:42px 40px}
  .s20 .prices,.s20 .cm{grid-template-columns:repeat(3,minmax(0,1fr));max-width:none}
  .s20 .foot-in{grid-template-columns:auto 1fr;align-items:center}
  .s20 .foot nav{justify-content:flex-end}
}
@media (max-width:440px){
  .s20 .brand small{display:none}
  .s20 .brand b{font-size:16px;letter-spacing:.08em}
  .s20 .trio .seal{width:76px;height:76px;font-size:13px;padding:6px}
  .s20 .trio .seal b{font-size:20px}
  .s20 .pol figcaption{font-size:13px}
  .s20 .btn{padding:4px 20px 0}
}
`,
  html: function (C, I) {
    var wa = 'href="' + C.whatsapp + '" target="_blank" rel="noopener"';
    var ig = 'href="' + C.instagramUrl + '" target="_blank" rel="noopener"';
    var dots = '<span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>';
    var nav = [['s20-journey', 'Your visit'], ['s20-care', 'Care'], ['s20-about', 'About'], ['s20-beyond', 'Beyond'], ['s20-collab', 'Collaborate'], ['s20-fees', 'Fees'], ['s20-contact', 'Contact']];
    var ph = C.photos;
    var pol = function (p, cls, cap, tape) {
      return '<figure class="pol ' + cls + (tape ? ' tape' : '') + '"><img src="' + p.src + '" alt="' + p.alt + '" loading="lazy" width="' + p.w + '" height="' + p.h + '" style="object-position:' + p.pos + '"><figcaption>' + cap + '</figcaption></figure>';
    };
    var call = C.pricing.items[0];
    var stations = [{ k: 'Before you come', t: call.t, d: call.d, i: 'phone', pr: call.p }].concat(C.session.steps.map(function (s, n) {
      return { k: 'Step ' + (n + 1), t: s.t, d: s.d, i: ['hand', 'spark', 'leaf'][n] };
    }));
    var comm = C.services.groups[2].items;

    return '<div class="s20">' +
      '<section class="hero" aria-label="Welcome"><div class="wrap">' +
        '<header class="top" id="s20-top">' +
          '<a class="brand" href="#s20-top"><img src="' + C.logo + '" alt="' + C.brand + ' logo" loading="lazy" width="600" height="600"><span><b>' + C.shortName + '</b><small>' + C.role + '</small></span></a>' +
          '<nav class="nav" aria-label="Main">' + nav.map(function (n) { return '<a href="#' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav>' +
          '<a class="btn btn-ol book" ' + wa + '>Book</a>' +
          '<details data-menu><summary aria-label="Open menu"><span aria-hidden="true"><i></i><i></i><i></i></span></summary><div class="panel">' +
            nav.map(function (n) { return '<a href="#' + n[0] + '">' + n[1] + I('chevron', 16) + '</a>'; }).join('') +
            '<a class="btn btn-ol" ' + wa + '>Book a visit</a></div></details>' +
        '</header>' +
        '<div class="h-in">' +
          '<div>' +
            '<span class="lbl">' + C.role + ' · ' + C.locations.join(' · ') + '</span>' +
            '<h1>' + C.hero.t1 + ' <em>' + C.hero.t2 + '</em></h1>' +
            dots +
            '<p class="lead">' + C.hero.desc + '</p>' +
            '<p class="mr"><b>' + C.tagline + '</b><span lang="mr">' + C.taglineMr + '</span></p>' +
            '<div class="ctas"><a class="btn btn-ol" ' + wa + '>' + I('whatsapp', 18) + 'Book a visit</a><a class="btn btn-line" href="#s20-journey">Your visit</a></div>' +
          '</div>' +
          '<div class="trio">' +
            pol(ph[3], 'pa', 'Gentle presence', true) +
            pol(ph[0], 'pc', 'The treatment room', false) +
            pol(ph[1], 'pb', 'A gentle session', false) +
            '<span class="seal"><span><b>' + C.stats[0].v + '</b>years</span></span>' +
          '</div>' +
        '</div>' +
      '</div></section>' +

      '<section class="sec journey scal-top" id="s20-journey"><div class="wrap">' +
        '<div class="head c"><span class="lbl">Your visit, start to finish</span><h2>From the first call <em>to deep rest</em></h2>' + dots + '<span class="dur">' + I('clock', 18) + C.session.duration + '</span></div>' +
        '<ol class="stations">' + stations.map(function (s) {
          return '<li class="st"><span class="c">' + I(s.i, 26) + '</span><div><span class="k">' + s.k + '</span><h3>' + s.t + '</h3><p>' + s.d + '</p>' + (s.pr ? '<span class="pr">' + s.pr + '</span>' : '') + '</div></li>';
        }).join('') + '</ol>' +
        '<div class="j-low">' +
          '<div class="exp">' + pol(ph[2], '', 'Light touch', true) +
            '<div><span class="lbl">During your session</span><blockquote>' + C.session.expect + '</blockquote><p class="note">' + C.cst.note + '</p></div></div>' +
          '<div class="homev"><h3>' + I('home', 24) + C.pricing.home.t + '</h3><p>' + C.pricing.home.d + '</p><ul>' + C.pricing.home.pts.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul></div>' +
        '</div>' +
      '</div></section>' +

      '<section class="sec care" id="s20-care"><div class="wrap">' +
        '<div class="head c"><span class="lbl">Specialities</span><h2>' + C.specialties.title.replace('Specialities', '<em>Specialities</em>') + '</h2>' + dots + '<p>' + C.specialties.desc + '</p></div>' +
        '<div class="grid">' + C.specialties.items.map(function (s) {
          return '<article class="spec"><span class="ci">' + I(s.icon, 26) + '</span><h3>' + s.t + '</h3><p>' + s.d + '</p></article>';
        }).join('') + '</div>' +
      '</div></section>' +

      '<section class="sec about scal-top" id="s20-about"><div class="wrap ab">' +
        '<figure class="pol tape"><img src="' + C.about.photo + '" alt="' + C.about.photoAlt + '" loading="lazy" width="746" height="734"><figcaption>' + C.name + '</figcaption></figure>' +
        '<div><span class="lbl">Meet Narayni</span><h2>' + C.about.title.replace('Relief & Healing', '<em>Relief &amp; Healing</em>') + '</h2>' +
          '<p class="bio">' + C.about.bio + '</p><blockquote>' + C.about.quote + '</blockquote>' +
          '<ul class="creds">' + C.about.creds.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul>' +
          '<p class="pac">' + C.pacific + '</p></div>' +
      '</div></section>' +

      '<section class="band scal-top" id="s20-beyond"><div class="wrap">' +
        '<div class="head"><span class="lbl">Beyond the session</span><h2>Care that <em>carries on</em></h2><p>' + C.services.desc + '</p></div>' +
        '<div class="bey">' +
          '<article class="couns"><span class="lbl">Online · one to one</span><h3 style="margin-top:10px">' + I('video', 28) + C.counselling.title + '</h3><p>' + C.counselling.p1 + '</p><p>' + C.counselling.p2 + '</p>' +
            '<div class="chips">' + C.counselling.helps.map(function (h) { return '<span>' + h + '</span>'; }).join('') + '</div>' +
            '<ul class="feat">' + C.counselling.features.map(function (f) { return '<li>' + I('check', 18, 2) + '<span>' + f + '</span></li>'; }).join('') + '</ul></article>' +
          '<div class="ev">' +
            '<article><span class="ib">' + I('sun', 24) + '</span><div><span class="lbl">Outdoors</span><h3>' + comm[2].t + '</h3><p>' + comm[2].d + '</p></div></article>' +
            '<article><span class="ib">' + I('home', 24) + '</span><div><span class="lbl">At your venue</span><h3>' + comm[0].t + '</h3><p>' + comm[0].d + '</p></div></article>' +
            '<article><span class="ib">' + I('lotus', 24) + '</span><div><span class="lbl">Groups</span><h3>' + comm[1].t + '</h3><p>' + comm[1].d + '</p></div></article>' +
          '</div>' +
        '</div>' +
      '</div></section>' +

      '<section class="sec collab" id="s20-collab"><div class="wrap">' +
        '<div class="head c"><span class="lbl">Partnerships</span><h2>' + C.collab.title.replace('Collaborate', '<em>Collaborate</em>') + '</h2>' + dots + '<p>' + C.collab.desc + '</p></div>' +
        '<div class="cm">' + C.collab.main.map(function (m, i) {
          return '<article><span class="ci">' + I(['handshake', 'building', 'users'][i], 24) + '</span><h3>' + m.t + '</h3><p>' + m.d + '</p></article>';
        }).join('') + '</div>' +
        '<ol class="csteps">' + C.collab.steps.map(function (s) { return '<li><div><b>' + s.t + '</b><span>' + s.d + '</span></div></li>'; }).join('') + '</ol>' +
        '<div class="ctas"><a class="btn btn-ol" ' + wa + '>' + I('whatsapp', 18) + 'Reach out</a><a class="btn btn-line" href="' + C.mailto + '">' + I('mail', 18) + 'Email</a></div>' +
      '</div></section>' +

      '<section class="sec fees" id="s20-fees"><div class="wrap">' +
        '<div class="head c"><span class="lbl">Fees</span><h2>Sessions &amp; <em>fees</em></h2>' + dots + '</div>' +
        '<div class="prices">' + C.pricing.items.map(function (p) {
          return '<article class="tag">' + (p.tag ? '<span class="rib">' + p.tag + '</span>' : '') +
            '<div class="tp"><span class="amt">' + p.p + '</span><h3>' + p.t + '</h3>' + (p.sub ? '<span class="sub">' + p.sub + '</span>' : '') + '</div>' +
            '<div class="bd"><p>' + p.d + '</p><a class="btn btn-ol" ' + wa + '>' + p.cta + '</a></div></article>';
        }).join('') + '</div>' +
        '<p class="pnote">' + C.pricing.note + '</p>' +
      '</div></section>' +

      '<section class="sec stories" id="s20-stories"><div class="wrap">' +
        '<div class="head c"><span class="lbl">Client stories</span><h2>Kind words, <em>shared</em></h2></div>' +
        '<figure class="rev">' + dots + '<p>“' + C.review.q + '”</p><cite>' + C.review.who + '</cite></figure>' +
        '<div class="shots" role="list" aria-label="Messages from clients">' + C.reviewImgs.map(function (r) {
          return '<figure class="pol" role="listitem"><img src="' + r.src + '" alt="' + r.alt + '" loading="lazy" width="600" height="600"><figcaption>' + r.t + '</figcaption></figure>';
        }).join('') + '</div>' +
      '</div></section>' +

      '<section class="contact" id="s20-contact"><div class="wrap">' +
        '<div class="cc">' +
          '<img src="' + C.logo + '" alt="' + C.brand + ' logo" loading="lazy" width="600" height="600">' +
          '<span class="lbl">Contact</span><h2>Book your <em>visit</em></h2>' +
          '<div class="locs">' + C.locations.map(function (l) { return '<span>' + l + '</span>'; }).join('') + '</div>' +
          '<div class="ctas"><a class="btn btn-pe" ' + wa + '>' + I('whatsapp', 18) + 'Book on WhatsApp</a></div>' +
          '<div class="cl">' +
            '<a href="' + C.tel + '">' + I('phone', 18) + C.phone + '</a>' +
            '<a href="' + C.mailto + '">' + I('mail', 18) + C.email + '</a>' +
            '<a ' + ig + '>' + I('instagram', 18) + C.instagram + '</a>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<footer class="foot"><div class="wrap">' +
        '<div class="foot-in">' +
          '<a class="brand" href="#s20-top"><img src="' + C.logo + '" alt="' + C.brand + ' logo" loading="lazy" width="600" height="600"><span><b>' + C.brand + '</b><small>' + C.web + '</small></span></a>' +
          '<nav aria-label="Footer"><a href="' + C.tel + '">' + C.phone + '</a><a ' + wa + '>WhatsApp</a><a href="' + C.mailto + '">' + C.email + '</a><a ' + ig + '>' + C.instagram + '</a></nav>' +
        '</div>' +
        '<div class="bar" style="margin-top:22px"><ul>' + C.policies.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul><span class="copy">© 2026 CST with Narayni · ' + C.locations.join(' · ') + '</span></div>' +
      '</div></footer></section>' +
    '</div>';
  }
};
