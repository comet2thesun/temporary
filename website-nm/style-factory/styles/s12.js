window.STYLES = window.STYLES || {};
window.STYLES[12] = {
  name: 'Lavender Plum',
  fonts: 'Cormorant:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Nunito+Sans:wght@400;600;700',
  page: '#F4EEF9',
  checks: [
    ['#3A2149', '#F4EEF9', 'body text on mist'],
    ['#3A2149', '#FFFFFF', 'body text on white'],
    ['#3A2149', '#FBF8FD', 'body text on cards'],
    ['#3A2149', '#ECE2F4', 'text on lavender panels'],
    ['#3A2149', '#E3D7EE', 'text on lavender band'],
    ['#5C4870', '#F4EEF9', 'muted text on mist'],
    ['#5C4870', '#FFFFFF', 'muted text on white'],
    ['#5C4870', '#FBF8FD', 'muted text on cards'],
    ['#5C4870', '#E3D7EE', 'muted text on lavender band'],
    ['#6B4A82', '#FFFFFF', 'violet labels on white'],
    ['#6B4A82', '#F4EEF9', 'violet labels on mist'],
    ['#6B4A82', '#FBF8FD', 'violet labels on cards'],
    ['#6B4A82', '#E3D7EE', 'violet labels on lavender band'],
    ['#F4EEF9', '#3A2149', 'headings on plum, darkest stop'],
    ['#F4EEF9', '#5B3A73', 'headings on plum, lightest stop'],
    ['#E3D7EE', '#3A2149', 'body text on plum band start'],
    ['#E3D7EE', '#4B2C5E', 'body text on plum band middle'],
    ['#E3D7EE', '#5B3A73', 'body text on plum band end'],
    ['#E3D7EE', '#583B6A', 'body text on translucent plum cards'],
    ['#E3D7EE', '#604374', 'labels and text under the soft violet glow (blended)'],
    ['#E3D7EE', '#5D446D', 'counselling chips on dark glass (blended worst case)'],
    ['#C9B6DA', '#5B3A73', 'lavender sub-title on featured price card'],
    ['#C9B6DA', '#4B2C5E', 'lavender text on plum'],
    ['#3A2149', '#F4EEF9', 'dark button text on lavender button, top'],
    ['#3A2149', '#D9C8E8', 'dark button text on lavender button, bottom'],
    ['#F4EEF9', '#5B3A73', 'light button text on plum button, top'],
    ['#F4EEF9', '#3A2149', 'light button text on plum button, bottom'],
    ['#E3D7EE', '#2A1736', 'footer text'],
    ['#C9B6DA', '#2A1736', 'footer muted text']
  ],
  css: `
.s12{--plum:#3A2149;--plum2:#4B2C5E;--plum3:#5B3A73;--vio:#6B4A82;--silver:#8E73A3;--lav:#C9B6DA;--lav2:#E3D7EE;--lav3:#ECE2F4;--mist:#F4EEF9;--card:#FBF8FD;--muted:#5C4870;
  font-family:"Nunito Sans",system-ui,-apple-system,"Segoe UI",sans-serif;font-size:17px;line-height:1.72;color:var(--plum);background:var(--mist);overflow-x:clip}
.s12 *,.s12 *::before,.s12 *::after{box-sizing:border-box}
.s12 img{max-width:100%;display:block}
.s12 a{color:inherit}
.s12 p{margin:0}
.s12 ul,.s12 ol{margin:0;padding:0;list-style:none}
.s12 h1,.s12 h2,.s12 h3{font-family:Cormorant,Georgia,serif;font-weight:500;color:var(--plum);margin:0;overflow-wrap:break-word;text-wrap:balance;letter-spacing:.005em}
.s12 h1{font-size:clamp(40px,6.8vw,64px);line-height:1.04}
.s12 h2{font-size:clamp(32px,4.4vw,42px);line-height:1.1}
.s12 h3{font-size:23px;line-height:1.2;font-weight:600}
.s12 em{font-style:italic;font-weight:400}
.s12 .wrap{width:min(1160px,100% - 40px);margin-inline:auto}
.s12 .sec{padding:96px 0;position:relative}
.s12 .white{background:linear-gradient(180deg,#FFFFFF,#FBF8FD)}
.s12 .mistb{background:radial-gradient(ellipse 60% 50% at 0% 0%,rgba(201,182,218,.35),transparent 70%),var(--mist)}
.s12 .dark{color:var(--lav2);background:radial-gradient(ellipse 55% 60% at 85% 15%,rgba(142,115,163,.32),transparent 70%),radial-gradient(ellipse 50% 50% at 5% 95%,rgba(20,8,28,.45),transparent 70%),linear-gradient(150deg,#3A2149 0%,#4B2C5E 55%,#5B3A73 100%)}
.s12 .dark h1,.s12 .dark h2,.s12 .dark h3{color:var(--mist)}
.s12 .lbl{display:inline-flex;align-items:center;gap:12px;font-size:13px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--vio);margin-bottom:18px}
.s12 .dark .lbl{color:var(--lav2)}
.s12 .lbl::before{content:"";width:7px;height:7px;transform:rotate(45deg);background:currentColor;flex:none}
.s12 .dia{display:flex;align-items:center;gap:12px;color:var(--silver);margin:18px 0}
.s12 .dia::before,.s12 .dia::after{content:"";width:56px;height:1px;background:linear-gradient(90deg,transparent,currentColor)}
.s12 .dia::after{background:linear-gradient(90deg,currentColor,transparent)}
.s12 .dia i{width:7px;height:7px;transform:rotate(45deg);border:1px solid currentColor}
.s12 .dark .dia{color:var(--lav)}
.s12 .center{text-align:center}
.s12 .center .dia{justify-content:center}
.s12 .head{max-width:760px;margin-bottom:56px}
.s12 .head.center{margin-inline:auto}
.s12 .head p.sub{margin-top:14px;color:var(--muted)}

.s12 .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 28px;border-radius:999px;font-size:15px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;text-decoration:none;white-space:nowrap;transition:transform .25s ease,box-shadow .25s ease}
.s12 .btn-lav{background:linear-gradient(180deg,#F4EEF9,#D9C8E8);color:var(--plum);box-shadow:inset 0 1px 0 #FFFFFF,0 12px 26px -14px rgba(10,2,16,.7)}
.s12 .btn-plum{background:linear-gradient(180deg,#5B3A73,#3A2149);color:var(--mist);box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 12px 26px -14px rgba(58,33,73,.75)}
.s12 .btn-lav:hover,.s12 .btn-plum:hover{transform:translateY(-2px)}
.s12 .btn-line{border:1px solid var(--lav);color:var(--mist)}
.s12 .btn-line:hover{background:rgba(244,238,249,.08)}
.s12 .btn-lineD{border:1px solid var(--silver);color:var(--plum)}
.s12 .btn-lineD:hover{background:var(--card)}
.s12 .btns{display:flex;flex-wrap:wrap;gap:12px}
.s12 a:focus-visible,.s12 summary:focus-visible{outline:2px solid var(--lav);outline-offset:3px}

.s12 .hd{position:relative;z-index:30;background:linear-gradient(90deg,#3A2149,#4B2C5E);border-bottom:1px solid rgba(201,182,218,.35)}
.s12 .hd .wrap{display:flex;align-items:center;gap:24px;height:82px}
.s12 .brand{display:flex;align-items:center;gap:14px;min-width:0;margin-right:auto;text-decoration:none}
.s12 .brand .ring{flex:none;width:52px;height:52px;border-radius:50%;border:1px solid var(--lav2);display:grid;place-items:center}
.s12 .brand img{width:44px;height:44px;border-radius:50%}
.s12 .brand span{display:flex;flex-direction:column;min-width:0;line-height:1.15}
.s12 .brand b{font-family:Cormorant,Georgia,serif;font-weight:500;font-size:25px;color:var(--mist);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;letter-spacing:.02em}
.s12 .brand small{font-size:13px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--lav2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s12 .nav{display:flex;gap:24px}
.s12 .nav a{font-size:15px;font-weight:600;color:var(--lav2);text-decoration:none;padding:6px 0;background:linear-gradient(var(--lav),var(--lav)) center bottom/0 1px no-repeat;transition:background-size .3s,color .2s}
.s12 .nav a:hover{color:#FFFFFF;background-size:100% 1px}
.s12 .hd .btn{min-height:44px;padding:0 20px;font-size:14px}
.s12 .menu{display:none;position:relative}
.s12 .menu summary{list-style:none;display:grid;place-items:center;width:48px;height:48px;border-radius:50%;border:1px solid var(--lav);color:var(--mist);cursor:pointer}
.s12 .menu summary::-webkit-details-marker{display:none}
.s12 .menu summary i{display:block;width:18px;height:1px;background:currentColor;box-shadow:0 -6px 0 currentColor,0 6px 0 currentColor}
.s12 .menu[open] summary{background:rgba(244,238,249,.12)}
.s12 .menu-panel{position:absolute;right:0;top:calc(100% + 12px);width:min(300px,calc(100vw - 40px));padding:12px;border-radius:18px;background:var(--card);border:1px solid var(--lav);box-shadow:0 30px 60px -24px rgba(26,10,36,.6)}
.s12 .menu-panel a{display:flex;align-items:center;gap:12px;min-height:48px;padding:0 14px;border-radius:12px;text-decoration:none;font-family:Cormorant,Georgia,serif;font-size:21px;font-weight:500;color:var(--plum)}
.s12 .menu-panel a::before{content:"";width:6px;height:6px;transform:rotate(45deg);border:1px solid var(--silver);flex:none}
.s12 .menu-panel a:hover{background:var(--lav3)}
.s12 .menu-panel .btn{justify-content:center;margin-top:8px;font-family:"Nunito Sans",sans-serif;font-size:14px;color:var(--mist)}
.s12 .menu-panel .btn::before{display:none}
@media (max-width:959px){.s12 .nav{display:none}.s12 .menu{display:block}}
@media (max-width:539px){.s12 .hd .hd-book{display:none}.s12 .hd .wrap{height:74px;gap:10px}.s12 .brand{gap:10px}.s12 .brand .ring{width:44px;height:44px}.s12 .brand img{width:36px;height:36px}.s12 .brand b{font-size:22px}.s12 .brand small{letter-spacing:.07em}}

.s12 .hero{padding:28px 0}
.s12 .frame{position:relative;padding:72px 64px;border:1px solid rgba(201,182,218,.45);border-radius:6px}
.s12 .frame::before{content:"";position:absolute;inset:7px;border:1px solid rgba(201,182,218,.18);border-radius:3px;pointer-events:none}
.s12 .hero-grid{position:relative;display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:56px;align-items:center}
.s12 .hero h1 em{display:block;color:var(--lav)}
.s12 .hero .tl{font-family:Cormorant,Georgia,serif;font-style:italic;font-size:clamp(23px,2.6vw,28px);color:var(--lav2);line-height:1.3}
.s12 .hero .desc{max-width:50ch;margin:18px 0 32px}
.s12 .stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin-top:48px;border-top:1px solid rgba(201,182,218,.35)}
.s12 .stats li{padding:22px 18px 0;border-left:1px solid rgba(201,182,218,.35)}
.s12 .stats li:first-child{border-left:0;padding-left:0}
.s12 .stats b{display:block;font-family:Cormorant,Georgia,serif;font-weight:500;font-size:clamp(34px,4vw,46px);line-height:1;color:var(--mist)}
.s12 .stats span{display:block;margin-top:8px;font-size:14px;color:var(--lav2);line-height:1.45}
.s12 .oval{position:relative;justify-self:center;width:min(380px,100%);padding:22px}
.s12 .oval::before,.s12 .oval::after{content:"";position:absolute;border-radius:50%;pointer-events:none}
.s12 .oval::before{inset:0;border:1px solid rgba(201,182,218,.7)}
.s12 .oval::after{inset:-14px 10px;border:1px solid rgba(201,182,218,.25)}
.s12 .oval img{position:relative;width:100%;aspect-ratio:3/4;object-fit:cover;object-position:50% 20%;border-radius:50%;box-shadow:0 30px 70px -30px rgba(10,2,16,.85);background:var(--plum2)}
.s12 .oval .coin{position:absolute;left:50%;bottom:-8px;transform:translateX(-50%);width:84px;height:84px;padding:5px;border-radius:50%;background:linear-gradient(180deg,#4B2C5E,#3A2149);border:1px solid var(--lav);box-shadow:0 12px 30px -10px rgba(10,2,16,.8)}
.s12 .oval .coin img{aspect-ratio:1;border-radius:50%;box-shadow:none}
.s12 .oval.pf{width:min(344px,100%)}
.s12 .oval.pf>img{aspect-ratio:4/5;max-width:300px;margin-inline:auto;object-position:50% 30%}
.s12 .spark{position:absolute;width:10px;height:10px;transform:rotate(45deg);border:1px solid var(--lav);pointer-events:none}
.s12 .sp1{top:12%;left:-4px}
.s12 .sp2{top:44%;right:-8px}

.s12 .women{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:72px;align-items:center}
.s12 .arch{position:relative;margin:0;padding:14px}
.s12 .arch::before{content:"";position:absolute;inset:0;border:1px solid var(--silver);border-radius:999px 999px 10px 10px;pointer-events:none}
.s12 .arch img{width:100%;max-width:480px;aspect-ratio:2/3;object-fit:cover;border-radius:999px 999px 6px 6px;box-shadow:0 30px 60px -34px rgba(58,33,73,.7)}
.s12 .women .lead{font-family:Cormorant,Georgia,serif;font-style:italic;font-size:clamp(24px,2.6vw,29px);line-height:1.35;color:var(--plum2);margin:6px 0 22px}
.s12 .ribbon{display:inline-flex;align-items:center;gap:10px;padding:8px 18px;border-radius:22px;background:var(--lav3);font-size:15px;font-weight:600;color:var(--plum)}
.s12 .ribbon svg{flex:none;color:var(--vio)}
.s12 .wcards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:18px;margin-top:28px}
.s12 .wcard{position:relative;padding:28px 26px;border-radius:16px;background:var(--card);box-shadow:0 0 0 1px rgba(142,115,163,.35),0 24px 44px -32px rgba(58,33,73,.6)}
.s12 .wcard::before{content:"";position:absolute;inset:6px;border:1px solid rgba(201,182,218,.45);border-radius:11px;pointer-events:none}
.s12 .wcard .wi{width:48px;height:48px;border-radius:50%;display:grid;place-items:center;color:var(--vio);border:1px solid var(--lav);margin-bottom:16px}
.s12 .wcard small{display:block;font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--vio);margin-bottom:6px}
.s12 .wcard p{margin-top:10px;font-size:16px;color:var(--muted)}
.s12 .wcard a.more{position:relative;display:inline-flex;align-items:center;gap:8px;min-height:44px;margin-top:8px;font-weight:700;font-size:15px;color:var(--vio);text-decoration:none}
.s12 .wcard a.more:hover{text-decoration:underline;text-underline-offset:4px}

.s12 .coun{display:grid;grid-template-columns:minmax(0,6fr) minmax(0,5fr);gap:64px;align-items:center}
.s12 .coun-txt p{margin-top:16px}
.s12 .coun-txt .btns{margin-top:32px}
.s12 .glass{position:relative;padding:32px 30px;border-radius:18px;background:linear-gradient(160deg,rgba(26,10,36,.22),rgba(26,10,36,.32));box-shadow:inset 0 0 0 1px rgba(201,182,218,.35),0 30px 60px -36px rgba(10,2,16,.8)}
.s12 .glass+.glass{margin-top:18px}
.s12 .glass h3{font-size:23px;margin-bottom:16px}
.s12 .helps{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:10px}
.s12 .helps li{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:12px;background:rgba(244,238,249,.06);font-weight:600;font-size:16px;color:var(--lav2)}
.s12 .helps li::before{content:"";width:6px;height:6px;transform:rotate(45deg);background:var(--lav);flex:none}
.s12 .feat li{display:flex;gap:14px;padding:12px 0;border-top:1px solid rgba(201,182,218,.25);font-size:16px}
.s12 .feat li:first-child{border-top:0;padding-top:0}
.s12 .feat svg{flex:none;color:var(--lav);margin-top:3px}

.s12 .cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:20px 64px;margin-bottom:60px;color:var(--muted)}
.s12 .cols p:first-child{color:var(--plum);font-size:18px}
.s12 .systems{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px}
.s12 .sys{position:relative;padding:90px 34px 36px;text-align:center;border-radius:999px 999px 18px 18px;background:linear-gradient(180deg,#FFFFFF,#F4EEF9);box-shadow:0 0 0 1px rgba(142,115,163,.4),0 26px 46px -34px rgba(58,33,73,.6)}
.s12 .sys::before{content:"";position:absolute;inset:8px;border:1px solid rgba(201,182,218,.55);border-radius:999px 999px 12px 12px;pointer-events:none}
.s12 .sys .si{position:absolute;top:28px;left:50%;transform:translateX(-50%);width:58px;height:58px;border-radius:50%;display:grid;place-items:center;color:var(--mist);background:linear-gradient(160deg,#6B4A82,#3A2149);box-shadow:0 0 0 5px #FFFFFF,0 0 0 6px var(--lav)}
.s12 .sys h3{margin-top:24px}
.s12 .sys p{margin-top:12px;font-size:16px;color:var(--muted)}
.s12 .strip{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:40px;margin-top:56px;padding:36px 40px;border-radius:18px;background:var(--lav3);box-shadow:inset 0 0 0 1px rgba(142,115,163,.3)}
.s12 .strip h3{margin-bottom:12px}
.s12 .ben{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:0 28px}
.s12 .ben li{display:flex;align-items:flex-start;gap:12px;padding:10px 0;border-bottom:1px solid rgba(142,115,163,.3);font-size:16px}
.s12 .ben li::before{content:"";width:6px;height:6px;margin-top:10px;transform:rotate(45deg);background:var(--vio);flex:none}
.s12 .chips{display:flex;flex-wrap:wrap;gap:10px}
.s12 .chips li{padding:8px 18px;border-radius:999px;background:var(--card);box-shadow:0 0 0 1px var(--lav);font-family:Cormorant,Georgia,serif;font-style:italic;font-size:20px;font-weight:500;color:var(--plum)}

.s12 .lavb{background:radial-gradient(ellipse 50% 60% at 100% 0%,rgba(201,182,218,.6),transparent 70%),linear-gradient(180deg,#E3D7EE,#F4EEF9)}
.s12 .sess{display:grid;grid-template-columns:minmax(0,6fr) minmax(0,6fr);gap:64px;align-items:center}
.s12 .sess-ph{position:relative;margin:0;padding:12px}
.s12 .sess-ph::before{content:"";position:absolute;inset:0;border:1px solid var(--silver);border-radius:180px 180px 14px 14px/120px 120px 14px 14px;pointer-events:none}
.s12 .sess-ph img{width:100%;max-width:1024px;aspect-ratio:4/3;object-fit:cover;border-radius:170px 170px 8px 8px/112px 112px 8px 8px}
.s12 .dur{display:inline-flex;align-items:center;gap:10px;margin-bottom:8px;padding:8px 18px;border-radius:999px;background:var(--card);font-weight:700;font-size:15px;color:var(--vio);box-shadow:0 0 0 1px var(--lav)}
.s12 .steps{margin-top:30px}
.s12 .steps li{display:grid;grid-template-columns:64px minmax(0,1fr);gap:20px;padding:20px 0;border-top:1px solid rgba(142,115,163,.35)}
.s12 .steps li:last-child{border-bottom:1px solid rgba(142,115,163,.35)}
.s12 .steps .n{width:64px;height:44px;border-radius:50%;display:grid;place-items:center;border:1px solid var(--silver);font-family:Cormorant,Georgia,serif;font-style:italic;font-size:23px;color:var(--vio)}
.s12 .steps p{margin-top:4px;font-size:16px;color:var(--muted)}
.s12 .expect{margin-top:28px;font-family:Cormorant,Georgia,serif;font-style:italic;font-size:clamp(21px,2.2vw,24px);line-height:1.45;color:var(--plum2)}

.s12 .spec{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:0 40px;border-top:1px solid rgba(142,115,163,.35)}
.s12 .spec li{display:grid;grid-template-columns:52px minmax(0,1fr);gap:18px;padding:26px 0;border-bottom:1px solid rgba(142,115,163,.35)}
.s12 .spec .si{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;color:var(--vio);border:1px solid var(--lav);background:var(--card)}
.s12 .spec h3{font-size:22px}
.s12 .spec p{margin-top:6px;font-size:15.5px;color:var(--muted);line-height:1.6}
.s12 .spec .ft-link{display:inline-flex;align-items:center;gap:6px;min-height:36px;margin-top:4px;font-size:14px;font-weight:700;color:var(--vio);text-decoration:none}

.s12 .prices{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;align-items:stretch}
.s12 .price{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;padding:48px 32px 36px;border-radius:8px;background:var(--card);box-shadow:0 0 0 1px rgba(142,115,163,.4),0 26px 50px -36px rgba(58,33,73,.6)}
.s12 .price::before{content:"";position:absolute;inset:10px;border:1px solid rgba(201,182,218,.6);border-radius:4px;pointer-events:none}
.s12 .price .tag{position:absolute;top:-14px;left:50%;transform:translateX(-50%);padding:5px 16px;border-radius:999px;background:var(--lav2);font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--plum);white-space:nowrap}
.s12 .price h3{font-size:23px}
.s12 .price .sub{margin-top:4px;font-family:Cormorant,Georgia,serif;font-style:italic;font-size:19px;color:var(--vio)}
.s12 .price .dia{margin:16px 0}
.s12 .price .amt{font-family:Cormorant,Georgia,serif;font-weight:500;font-size:clamp(44px,4.6vw,54px);line-height:1;color:var(--plum)}
.s12 .price p.d{margin:16px 0 26px;font-size:16px;color:var(--muted);flex:1}
.s12 .price .btn{position:relative;width:100%}
.s12 .price.hot{background:linear-gradient(160deg,#5B3A73,#4B2C5E 50%,#3A2149);box-shadow:0 0 0 1px #3A2149,0 30px 60px -30px rgba(58,33,73,.8)}
.s12 .price.hot::before{border-color:rgba(201,182,218,.4)}
.s12 .price.hot h3,.s12 .price.hot .amt{color:var(--mist)}
.s12 .price.hot .sub{color:var(--lav)}
.s12 .price.hot p.d{color:var(--lav2)}
.s12 .price.hot .dia{color:var(--lav)}
.s12 .home{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:24px 48px;margin-top:40px;padding:34px 38px;border-radius:14px;background:var(--card);box-shadow:inset 0 0 0 1px rgba(142,115,163,.35)}
.s12 .home p{margin-top:8px;color:var(--muted);font-size:16px}
.s12 .home li{display:flex;gap:12px;padding:10px 0;border-bottom:1px solid rgba(142,115,163,.25);font-size:16px}
.s12 .home li:last-child{border-bottom:0}
.s12 .home li svg{flex:none;color:var(--vio);margin-top:3px}
.s12 .pnote{display:flex;justify-content:center;gap:10px;margin-top:22px;font-size:15px;color:var(--muted);text-align:center}
.s12 .pnote svg{flex:none;color:var(--vio);margin-top:3px}

.s12 .bigq{position:relative;max-width:900px;margin:0 auto 64px;text-align:center}
.s12 .bigq .qm{display:block;font-family:Cormorant,Georgia,serif;font-size:96px;line-height:.6;height:44px;color:var(--lav)}
.s12 .bigq blockquote{margin:0;font-family:Cormorant,Georgia,serif;font-style:italic;font-weight:400;font-size:clamp(26px,3.4vw,38px);line-height:1.32;color:var(--plum)}
.s12 .bigq cite{display:block;font-style:normal;font-size:15px;color:var(--muted)}
.s12 .shots{display:flex;gap:20px;overflow-x:auto;scroll-snap-type:x mandatory;padding:6px 4px 20px;scrollbar-width:thin;scrollbar-color:var(--lav) transparent;overscroll-behavior-x:contain}
.s12 .shot{position:relative;flex:0 0 clamp(230px,24vw,270px);margin:0;scroll-snap-align:start;padding:12px 12px 16px;border-radius:14px;background:var(--card);box-shadow:0 0 0 1px rgba(142,115,163,.4),0 20px 36px -28px rgba(58,33,73,.6)}
.s12 .shot img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:8px}
.s12 .shot figcaption{display:flex;align-items:center;justify-content:center;gap:10px;margin-top:12px;font-family:Cormorant,Georgia,serif;font-style:italic;font-size:20px;color:var(--plum)}
.s12 .shot figcaption::before,.s12 .shot figcaption::after{content:"";width:5px;height:5px;transform:rotate(45deg);background:var(--lav);flex:none}

.s12 .about{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:72px;align-items:center}
.s12 .about .oval{width:min(340px,100%)}
.s12 .about .oval::before{border-color:var(--silver)}
.s12 .about .oval::after{border-color:rgba(142,115,163,.3)}
.s12 .about .oval img{box-shadow:0 30px 60px -34px rgba(58,33,73,.6);background:var(--lav2)}
.s12 .about .who{margin-top:6px;font-weight:600;color:var(--vio);font-size:16px}
.s12 .about .bio{margin-top:20px}
.s12 .about blockquote{margin:24px 0;padding-left:24px;border-left:1px solid var(--silver);font-family:Cormorant,Georgia,serif;font-style:italic;font-size:clamp(22px,2.4vw,27px);line-height:1.4;color:var(--plum2)}
.s12 .creds{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:0 32px}
.s12 .creds li{display:flex;gap:12px;padding:10px 0;border-top:1px solid rgba(142,115,163,.3);font-size:15.5px;line-height:1.55}
.s12 .creds li::before{content:"";width:6px;height:6px;margin-top:9px;transform:rotate(45deg);border:1px solid var(--vio);flex:none}

.s12 .ct-wrap{padding:28px 0}
.s12 .contact .frame{padding:64px}
.s12 .ct{display:grid;grid-template-columns:minmax(0,6fr) minmax(0,5fr);gap:56px;align-items:center}
.s12 .ct p.tl{font-family:Cormorant,Georgia,serif;font-style:italic;font-size:26px;color:var(--lav2)}
.s12 .ct .btns{margin-top:28px}
.s12 .clist a{display:flex;align-items:center;gap:14px;min-height:56px;border-bottom:1px solid rgba(201,182,218,.3);text-decoration:none;font-size:17px;color:var(--lav2);overflow-wrap:anywhere}
.s12 .clist a:hover{color:#FFFFFF}
.s12 .clist svg{flex:none;color:var(--lav)}
.s12 .cities{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:10px 22px;margin-top:48px;padding-top:32px;border-top:1px solid rgba(201,182,218,.3)}
.s12 .cities li{display:flex;align-items:center;gap:22px;font-family:Cormorant,Georgia,serif;font-size:clamp(28px,3.4vw,36px);font-weight:500;color:var(--mist)}
.s12 .cities li+li::before{content:"";width:8px;height:8px;transform:rotate(45deg);border:1px solid var(--lav)}
.s12 .cnote{margin-top:12px;text-align:center;font-size:15px;color:var(--lav2)}

.s12 .ft{background:#2A1736;color:var(--lav2);padding:60px 0 30px;font-size:15px}
.s12 .ft-top{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,3fr) minmax(0,2fr) minmax(0,2fr);gap:36px}
.s12 .ft-brand{display:flex;gap:16px;align-items:flex-start}
.s12 .ft-brand img{width:64px;height:64px;border-radius:50%;flex:none;box-shadow:0 0 0 1px var(--lav),0 0 0 5px #2A1736,0 0 0 6px rgba(201,182,218,.4)}
.s12 .ft-brand b{display:block;font-family:Cormorant,Georgia,serif;font-weight:500;font-size:26px;color:var(--mist)}
.s12 .ft-brand span{color:var(--lav)}
.s12 .ft h4{margin:0 0 12px;font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--lav2)}
.s12 .ft li{padding:4px 0;color:var(--lav)}
.s12 .ft a{text-decoration:none;color:var(--lav);overflow-wrap:anywhere}
.s12 .ft a:hover{color:var(--mist)}
.s12 .ft-bot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;margin-top:44px;padding-top:22px;border-top:1px solid rgba(201,182,218,.2);font-size:13px;color:var(--lav)}

@media (max-width:959px){
  .s12 .hero-grid,.s12 .women,.s12 .coun,.s12 .sess,.s12 .about,.s12 .ct,.s12 .strip,.s12 .home{grid-template-columns:minmax(0,1fr)}
  .s12 .hero-grid,.s12 .women,.s12 .coun,.s12 .sess,.s12 .about,.s12 .ct{gap:48px}
  .s12 .arch{max-width:400px}
  .s12 .systems,.s12 .prices{grid-template-columns:minmax(0,1fr);justify-items:center;row-gap:30px}
  .s12 .sys,.s12 .price{width:100%;max-width:440px}
  .s12 .ft-top{grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr))}
}
@media (max-width:699px){
  .s12{font-size:16px}
  .s12 .sec{padding:60px 0}
  .s12 .hero{padding:16px 0}
  .s12 .frame,.s12 .contact .frame{padding:44px 20px}
  .s12 .wrap.hero-wrap{width:min(1160px,100% - 24px)}
  .s12 .stats li{padding:18px 10px 0}
  .s12 .stats span{font-size:13px}
  .s12 .strip,.s12 .home{padding:26px 22px}
  .s12 .glass{padding:26px 20px}
  .s12 .btns .btn{flex:1 1 auto}
  .s12 .sys{padding:86px 26px 32px}
  .s12 .bigq .qm{font-size:80px}
  .s12 .cities{gap:10px 14px}
  .s12 .cities li{gap:14px;font-size:26px}
}
@media (max-width:479px){
  .s12 .stats{grid-template-columns:minmax(0,1fr)}
  .s12 .stats li,.s12 .stats li:first-child{display:flex;align-items:baseline;gap:16px;padding:14px 0;border-left:0;border-top:1px solid rgba(201,182,218,.35)}
  .s12 .stats li:first-child{border-top:0}
  .s12 .stats b{flex:none;min-width:104px}
  .s12 .stats span{margin-top:0;font-size:14px}
}
`,
  html: function (C, I) {
    var wa = 'href="' + C.whatsapp + '" target="_blank" rel="noopener"';
    var nav = [['s12-women', 'For women'], ['s12-counsel', 'Counselling'], ['s12-cst', 'CST'], ['s12-session', 'Session'], ['s12-prices', 'Prices'], ['s12-contact', 'Contact']];
    var dia = '<div class="dia" aria-hidden="true"><i></i></div>';
    var women = C.specialties.items.filter(function (s) { return s.icon === 'woman'; })[0];
    var others = C.specialties.items;
    var wWork = C.services.groups[1].items.filter(function (x) { return /Women/.test(x.t); })[0];
    var wPh = C.photos[4], sPh = C.photos[1], aPh = C.photos[3];
    var sysIc = ['nerve', 'drop', 'web'];
    var feIc = ['video', 'shield', 'heart'];
    return `<div class="s12">
<header class="hd"><div class="wrap">
  <a class="brand" href="#s12-top"><span class="ring"><img src="${C.logo}" alt="CST with Narayni logo" width="44" height="44"></span><span><b>${C.shortName}</b><small>${C.role}</small></span></a>
  <nav class="nav" aria-label="Main">${nav.map(function (n) { return `<a href="#${n[0]}">${n[1]}</a>`; }).join('')}</nav>
  <a class="btn btn-lav hd-book" ${wa}>Book</a>
  <details class="menu" data-menu><summary aria-label="Menu"><i></i></summary>
    <div class="menu-panel">${nav.map(function (n) { return `<a href="#${n[0]}">${n[1]}</a>`; }).join('')}<a class="btn btn-plum" ${wa}>${I('whatsapp', 18)}Book a session</a></div>
  </details>
</div></header>

<section class="dark hero" id="s12-top"><div class="wrap hero-wrap"><div class="frame">
  <div class="hero-grid">
    <div>
      <p class="lbl">${C.locations.join(' • ')}</p>
      <h1>${C.hero.t1}<em>${C.hero.t2}</em></h1>
      ${dia}
      <p class="tl">${C.tagline}</p>
      <p class="desc">${C.hero.desc}</p>
      <div class="btns"><a class="btn btn-lav" ${wa}>${I('whatsapp', 18)}Book a session</a><a class="btn btn-line" href="#s12-women">Women's health</a></div>
      <ul class="stats">${C.stats.map(function (s) { return `<li><b>${s.v}</b><span>${s.l}</span></li>`; }).join('')}</ul>
    </div>
    <div class="oval pf">
      <span class="spark sp1" aria-hidden="true"></span><span class="spark sp2" aria-hidden="true"></span>
      <img src="${C.about.photo}" alt="${C.about.photoAlt}" loading="lazy" width="746" height="734">
      <span class="coin"><img src="${C.logo}" alt="" width="74" height="74" loading="lazy"></span>
    </div>
  </div>
</div></div></section>

<section class="sec mistb" id="s12-women"><div class="wrap women">
  <figure class="arch"><img src="${wPh.src}" alt="${wPh.alt}" loading="lazy" width="${wPh.w}" height="${wPh.h}" style="object-position:${wPh.pos}"></figure>
  <div>
    <p class="lbl">Spotlight · Women's wellbeing</p>
    <h2>${women.t}</h2>
    <p class="lead">${women.d}</p>
    <span class="ribbon">${I('spark', 18)}${C.about.creds[1]}</span>
    <div class="wcards">
      <article class="wcard"><span class="wi">${I('woman', 24)}</span><small>Expecting mothers</small><h3>Gentle in pregnancy</h3><p>${C.cst.note}</p></article>
      <article class="wcard"><span class="wi">${I('building', 24)}</span><small>${C.services.groups[1].g}</small><h3>${wWork.t}</h3><p>${wWork.d}</p><a class="more" ${wa}>Enquire ${I('arrow', 16)}</a></article>
    </div>
  </div>
</div></section>

<section class="sec dark" id="s12-counsel"><div class="wrap coun">
  <div class="coun-txt">
    <p class="lbl">Online · Video or phone</p>
    <h2>${C.counselling.title}</h2>
    ${dia}
    <p>${C.counselling.p1}</p>
    <p>${C.counselling.p2}</p>
    <div class="btns"><a class="btn btn-lav" ${wa}>${I('video', 18)}Book counselling</a></div>
  </div>
  <div>
    <div class="glass"><h3>A space to talk about</h3><ul class="helps">${C.counselling.helps.map(function (h) { return `<li>${h}</li>`; }).join('')}</ul></div>
    <div class="glass"><h3>How sessions work</h3><ul class="feat">${C.counselling.features.map(function (f, i) { return `<li>${I(feIc[i], 20)}<span>${f}</span></li>`; }).join('')}</ul></div>
  </div>
</div></section>

<section class="sec white" id="s12-cst"><div class="wrap">
  <div class="head center"><p class="lbl">The therapy</p><h2>${C.cst.title}</h2>${dia}</div>
  <div class="cols"><p>${C.cst.p1}</p><p>${C.cst.p2}</p></div>
  <div class="systems">${C.cst.systems.map(function (s, i) { return `<article class="sys"><span class="si">${I(sysIc[i], 28)}</span><h3>${s.t}</h3><p>${s.d}</p></article>`; }).join('')}</div>
  <div class="strip">
    <div><h3>How CST helps</h3><ul class="ben">${C.cst.benefits.map(function (b) { return `<li>${b}</li>`; }).join('')}</ul></div>
    <div><h3>You may notice</h3><ul class="chips">${C.cst.chips.map(function (c) { return `<li>${c}</li>`; }).join('')}</ul></div>
  </div>
</div></section>

<section class="sec lavb" id="s12-session"><div class="wrap sess">
  <figure class="sess-ph"><img src="${sPh.src}" alt="${sPh.alt}" loading="lazy" width="${sPh.w}" height="${sPh.h}" style="object-position:${sPh.pos}"></figure>
  <div>
    <span class="dur">${I('clock', 18)}${C.session.duration}</span>
    <h2>Your session, <em>step by step</em></h2>
    <ol class="steps">${C.session.steps.map(function (s, i) { return `<li><span class="n">0${i + 1}</span><div><h3>${s.t}</h3><p>${s.d}</p></div></li>`; }).join('')}</ol>
    <p class="expect">${C.session.expect}</p>
  </div>
</div></section>

<section class="sec white" id="s12-spec"><div class="wrap">
  <div class="head"><p class="lbl">All specialities</p><h2>${C.specialties.title}</h2><p class="sub">${C.specialties.desc}</p></div>
  <ul class="spec">${others.map(function (s) { return `<li><span class="si">${I(s.icon, 24)}</span><div><h3>${s.t}</h3><p>${s.d}</p>${s.icon === 'woman' ? `<a class="ft-link" href="#s12-women">Featured above ${I('arrow', 14)}</a>` : ''}</div></li>`; }).join('')}</ul>
</div></section>

<section class="sec mistb" id="s12-prices"><div class="wrap">
  <div class="head center"><p class="lbl">Prices</p><h2>Sessions &amp; fees</h2>${dia}</div>
  <div class="prices">${C.pricing.items.map(function (p) { return `<article class="price${p.tag ? ' hot' : ''}">${p.tag ? `<span class="tag">${p.tag}</span>` : ''}<h3>${p.t}</h3>${p.sub ? `<span class="sub">${p.sub}</span>` : ''}${dia}<span class="amt">${p.p}</span><p class="d">${p.d}</p><a class="btn ${p.tag ? 'btn-lav' : 'btn-plum'}" ${wa}>${p.cta}</a></article>`; }).join('')}</div>
  <div class="home"><div><h3>${C.pricing.home.t}</h3><p>${C.pricing.home.d}</p></div><ul>${C.pricing.home.pts.map(function (t) { return `<li>${I('check', 18)}<span>${t}</span></li>`; }).join('')}</ul></div>
  <p class="pnote">${I('pin', 18)}<span>${C.pricing.note}</span></p>
</div></section>

<section class="sec white" id="s12-reviews"><div class="wrap">
  <div class="bigq"><p class="lbl">In a client's words</p><span class="qm" aria-hidden="true">&ldquo;</span><blockquote>${C.review.q}</blockquote>${dia}<cite>${C.review.who}</cite></div>
  <div class="shots">${C.reviewImgs.map(function (r) { return `<figure class="shot"><img src="${r.src}" alt="${r.alt}" loading="lazy" width="600" height="600"><figcaption>${r.t}</figcaption></figure>`; }).join('')}</div>
</div></section>

<section class="sec mistb" id="s12-about"><div class="wrap about">
  <div class="oval"><img src="${aPh.src}" alt="${aPh.alt}" loading="lazy" width="${aPh.w}" height="${aPh.h}" style="object-position:${aPh.pos}"></div>
  <div>
    <p class="lbl">Meet Narayni</p>
    <h2>${C.about.title}</h2>
    <p class="who">${C.name} · ${C.title}</p>
    <p class="bio">${C.about.bio}</p>
    <blockquote>${C.about.quote}</blockquote>
    <ul class="creds">${C.about.creds.map(function (c) { return `<li>${c}</li>`; }).join('')}<li>${C.pacific}</li></ul>
  </div>
</div></section>

<section class="dark contact" id="s12-contact"><div class="wrap ct-wrap"><div class="frame">
  <div class="ct">
    <div><p class="lbl">Contact</p><h2>Book a session</h2>${dia}<p class="tl">${C.tagline}</p><div class="btns"><a class="btn btn-lav" ${wa}>${I('whatsapp', 18)}WhatsApp</a><a class="btn btn-line" href="${C.tel}">${I('phone', 18)}Call</a></div></div>
    <div class="clist">
      <a href="${C.tel}">${I('phone', 20)}${C.phone}</a>
      <a ${wa}>${I('whatsapp', 20)}WhatsApp</a>
      <a href="${C.mailto}">${I('mail', 20)}${C.email}</a>
      <a href="${C.instagramUrl}" target="_blank" rel="noopener">${I('instagram', 20)}${C.instagram}</a>
    </div>
  </div>
  <ul class="cities">${C.locations.map(function (l) { return `<li>${l}</li>`; }).join('')}</ul>
  <p class="cnote">The session location will be as per venue availability.</p>
</div></div></section>

<footer class="ft"><div class="wrap">
  <div class="ft-top">
    <div class="ft-brand"><img src="${C.logo}" alt="CST with Narayni logo" loading="lazy" width="64" height="64"><div><b>${C.brand}</b><span>${C.tagline}</span></div></div>
    <div><h4>Contact</h4><ul><li><a href="${C.tel}">${C.phone}</a></li><li><a ${wa}>WhatsApp</a></li><li><a href="${C.mailto}">${C.email}</a></li><li><a href="${C.instagramUrl}" target="_blank" rel="noopener">${C.instagram}</a></li></ul></div>
    <div><h4>Locations</h4><ul>${C.locations.map(function (l) { return `<li>${l}</li>`; }).join('')}</ul></div>
    <div><h4>Policies</h4><ul>${C.policies.map(function (p) { return `<li>${p}</li>`; }).join('')}</ul></div>
  </div>
  <div class="ft-bot"><span>© 2026 CST with Narayni</span><span>${C.web}</span></div>
</div></footer>
</div>`;
  }
};
