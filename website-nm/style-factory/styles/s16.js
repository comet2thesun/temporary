window.STYLES = window.STYLES || {};
window.STYLES[16] = {
  name: 'Maroon & Saffron',
  fonts: 'Poppins:wght@400;500;600&family=Tiro+Devanagari+Marathi:ital@0;1',
  page: '#FBF3E4',
  checks: [
    ['#3A2226', '#FBF3E4', 'body text on cream'],
    ['#3A2226', '#F5E6CC', 'body text on deep cream'],
    ['#3A2226', '#FFF9EE', 'body text on card ivory'],
    ['#6B4A45', '#FBF3E4', 'muted text on cream'],
    ['#6B4A45', '#F5E6CC', 'muted text on deep cream'],
    ['#6B4A45', '#FFF9EE', 'muted text on card ivory'],
    ['#5A1A22', '#FBF3E4', 'maroon headings on cream'],
    ['#5A1A22', '#F5E6CC', 'maroon headings on deep cream'],
    ['#5A1A22', '#FFF9EE', 'maroon headings on card ivory'],
    ['#8A4F06', '#FBF3E4', 'saffron-brown labels on cream'],
    ['#8A4F06', '#F5E6CC', 'saffron-brown labels on deep cream'],
    ['#8A4F06', '#FFF9EE', 'saffron-brown labels on card ivory'],
    ['#F2A93B', '#5A1A22', 'saffron text on maroon'],
    ['#F2A93B', '#3B1418', 'saffron text on deep maroon'],
    ['#F2A93B', '#6E2430', 'saffron text on maroon light stop'],
    ['#F2A93B', '#7A2A35', 'saffron text on hero glow stop'],
    ['#FBEFD9', '#5A1A22', 'cream text on maroon'],
    ['#FBEFD9', '#3B1418', 'cream text on deep maroon'],
    ['#FBEFD9', '#7A2A35', 'cream text on hero glow stop'],
    ['#FBEFD9', '#6E2430', 'cream text on maroon light stop'],
    ['#EBD6C2', '#5A1A22', 'soft body text on maroon'],
    ['#EBD6C2', '#3B1418', 'soft body text on deep maroon'],
    ['#EBD6C2', '#6E2430', 'soft body text on maroon light stop'],
    ['#EBD6C2', '#7A2A35', 'soft body text on hero glow stop'],
    ['#3B1418', '#F6C26B', 'button text on saffron gradient light stop'],
    ['#3B1418', '#F2A93B', 'button text on saffron gradient mid stop'],
    ['#3B1418', '#E9962A', 'button / band text on saffron gradient dark stop'],
    ['#5A1A22', '#F6C26B', 'maroon heading on saffron band light stop'],
    ['#5A1A22', '#E9962A', 'maroon heading on saffron band dark stop'],
    ['#FBEFD9', '#5A1A22', 'maroon button text']
  ],
  css: `
.s16{overflow-x:clip;background:#FBF3E4;color:#3A2226;font-family:'Poppins',system-ui,sans-serif;font-size:16.5px;line-height:1.75}
.s16 *,.s16 *::before,.s16 *::after{box-sizing:border-box}
.s16 img{max-width:100%;height:auto;display:block}
.s16 a{color:inherit}
.s16 h1,.s16 h2,.s16 h3,.s16 .tiro{font-family:'Tiro Devanagari Marathi','Noto Serif Devanagari',Georgia,serif;font-weight:400;margin:0;color:#5A1A22;overflow-wrap:break-word;text-wrap:balance}
.s16 p{margin:0}
.s16 .wrap{width:min(1160px,100% - 40px);margin-inline:auto}
.s16 .ic{flex:none}
.s16 .lbl{display:inline-flex;align-items:center;gap:10px;font-size:13px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:#8A4F06}
.s16 .dvd{display:block;color:#8A4F06;margin:16px 0}
.s16 .center .dvd{margin-inline:auto}
.s16 .toran{height:14px;background:radial-gradient(circle at 0 4px,#F6C26B 2.5px,transparent 3px) 0 0/28px 14px repeat-x,conic-gradient(from -45deg at 50% 100%,#F2A93B 90deg,transparent 0) 0 0/28px 14px repeat-x}
.s16 .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:50px;padding:0 26px;border-radius:999px;font-family:'Poppins',sans-serif;font-size:15px;font-weight:600;letter-spacing:.02em;text-decoration:none;white-space:nowrap;transition:transform .25s,box-shadow .25s,background .25s}
.s16 .btn.sf{background:linear-gradient(135deg,#F6C26B 0%,#F2A93B 50%,#E9962A 100%);color:#3B1418;box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 10px 24px -12px rgba(233,150,42,.9)}
.s16 .btn.sf:hover{transform:translateY(-2px)}
.s16 .btn.mr{background:linear-gradient(135deg,#6E2430,#5A1A22);color:#FBEFD9;box-shadow:0 10px 24px -14px rgba(59,20,24,.9)}
.s16 .btn.mr:hover{transform:translateY(-2px)}
.s16 .btn.ol{color:#FBEFD9;box-shadow:inset 0 0 0 1.5px rgba(242,169,59,.75)}
.s16 .btn.ol:hover{background:rgba(242,169,59,.12)}
.s16 .btn.old{color:#5A1A22;box-shadow:inset 0 0 0 1.5px #5A1A22}
.s16 .btn.old:hover{background:#5A1A22;color:#FBEFD9}
.s16 .sec{padding:96px 0;position:relative}
.s16 .center{text-align:center}
.s16 .head{max-width:740px;margin:0 auto 56px}
.s16 h2{font-size:clamp(28px,4.4vw,42px);line-height:1.3}
.s16 .head p{color:#6B4A45;margin-top:4px}

.s16 .hdr{position:relative;z-index:10;background:linear-gradient(180deg,#3B1418 0%,#4A161D 100%)}
.s16 .hdr .wrap{display:flex;align-items:center;justify-content:space-between;gap:20px;min-height:84px}
.s16 .brand{display:flex;align-items:center;gap:14px;text-decoration:none;min-width:0}
.s16 .brand img{width:54px;height:54px;border-radius:50%;border:2px solid #F2A93B;box-shadow:0 0 0 4px #3B1418,0 0 0 5px rgba(242,169,59,.5)}
.s16 .brand span{display:flex;flex-direction:column;min-width:0;line-height:1.3}
.s16 .brand small{line-height:1.55;padding-top:1px}
.s16 .brand b{font-family:'Tiro Devanagari Marathi',Georgia,serif;font-weight:400;font-size:22px;color:#FBEFD9;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s16 .brand small{font-family:'Tiro Devanagari Marathi',serif;font-size:15px;color:#F2A93B;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s16 .nav{display:flex;align-items:center;gap:2px}
.s16 .nav a:not(.btn){padding:10px 13px;font-size:15px;font-weight:500;color:#FBEFD9;text-decoration:none;border-radius:999px;transition:background .2s,color .2s}
.s16 .nav a:not(.btn):hover{color:#F2A93B;background:rgba(242,169,59,.1)}
.s16 .nav .btn{margin-left:10px;min-height:46px;padding:0 22px}
.s16 .menu{display:none;position:relative}
.s16 .menu summary{list-style:none;cursor:pointer;width:48px;height:48px;border-radius:50%;display:grid;place-items:center;border:1.5px solid #F2A93B;color:#F2A93B}
.s16 .menu summary::-webkit-details-marker{display:none}
.s16 .menu summary i{display:block;width:18px;height:2px;background:currentColor;box-shadow:0 -6px 0 currentColor,0 6px 0 currentColor;border-radius:2px}
.s16 .menu[open] summary{background:#F2A93B;color:#3B1418}
.s16 .menu-panel{position:absolute;right:0;top:calc(100% + 14px);z-index:40;width:min(300px,calc(100vw - 40px));background:#FBF3E4;border-radius:18px;padding:12px;box-shadow:0 28px 56px -22px rgba(59,20,24,.75),0 0 0 1px #E8CFA8}
.s16 .menu-panel a:not(.btn){display:block;padding:11px 16px;border-radius:12px;color:#5A1A22;font-weight:500;text-decoration:none}
.s16 .menu-panel a:not(.btn):hover{background:#F5E6CC}
.s16 .menu-panel .btn{display:flex;width:100%;margin-top:8px}

.s16 .hero{position:relative;overflow:hidden;color:#EBD6C2;padding:72px 0 96px;background:radial-gradient(55% 75% at 76% 42%,#7A2A35 0%,#5A1A22 48%,#3B1418 100%)}
.s16 .hero-grid{position:relative;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:56px;align-items:center}
.s16 .hero .lbl{color:#F2A93B}
.s16 .hero h1{font-size:clamp(36px,6.2vw,62px);line-height:1.45;color:#F2A93B;margin-top:18px}
.s16 .hero .dvd{color:#F2A93B;margin:10px 0 14px}
.s16 .en{font-family:'Tiro Devanagari Marathi',Georgia,serif;font-style:italic;font-size:clamp(23px,2.8vw,30px);line-height:1.35;color:#FBEFD9}
.s16 .hero .sub{margin-top:26px;font-size:clamp(19px,2vw,22px);font-weight:500;color:#FBEFD9;line-height:1.45}
.s16 .hero .desc{margin-top:12px;max-width:34em}
.s16 .acts{display:flex;flex-wrap:wrap;gap:14px;margin-top:30px}
.s16 .stats{display:flex;flex-wrap:wrap;align-items:center;gap:14px 22px;margin-top:38px;padding-top:24px;border-top:1px solid rgba(242,169,59,.35)}
.s16 .stats div b{display:block;font-family:'Tiro Devanagari Marathi',Georgia,serif;font-weight:400;font-size:clamp(28px,3.4vw,36px);line-height:1.1;color:#F2A93B}
.s16 .stats div span{display:block;font-size:13px;letter-spacing:.06em;color:#EBD6C2;line-height:1.4}
.s16 .stats i{width:8px;height:8px;background:#F2A93B;transform:rotate(45deg);flex:none}
.s16 .hero-grid>div:first-child,.s16 .cst-grid>div:first-child,.s16 .care>.wrap,.s16 .voices>.wrap,.s16 .panel>div{position:relative;z-index:1}
.s16 .defs{position:absolute;width:0;height:0;overflow:hidden}
.s16 .stage{position:relative;width:min(440px,100%);margin-inline:auto;padding:44px 26px 64px;isolation:isolate}
.s16 .stage::before{content:"";position:absolute;inset:-12% -30%;z-index:-1;pointer-events:none;background:radial-gradient(closest-side,rgba(242,169,59,.22),rgba(242,169,59,.06) 60%,transparent),repeating-linear-gradient(45deg,rgba(242,169,59,.09) 0 1px,transparent 1px 18px),repeating-linear-gradient(-45deg,rgba(242,169,59,.09) 0 1px,transparent 1px 18px);-webkit-mask:radial-gradient(closest-side,#000 35%,transparent);mask:radial-gradient(closest-side,#000 35%,transparent)}
.s16 .stage::after{content:"";position:absolute;left:50%;top:14px;width:min(220px,60%);height:10px;transform:translateX(-50%);background:linear-gradient(90deg,transparent,#F2A93B 30%,#F2A93B 70%,transparent) 0 50%/100% 1px no-repeat,radial-gradient(circle,#F2A93B 3px,transparent 3.5px) 50% 50%/10px 10px no-repeat}
.s16 .gilt{position:relative;padding:10px;border-radius:32px;background:linear-gradient(150deg,#FBD58C 0%,#E3962C 38%,#B86A18 62%,#F2B456 100%);box-shadow:0 0 0 1px rgba(251,239,217,.35),0 0 70px -12px rgba(242,169,59,.45),0 44px 70px -36px rgba(0,0,0,.75)}
.s16 .gilt::before{content:"";position:absolute;inset:4px;border-radius:28px;border:1px solid rgba(255,244,222,.75);pointer-events:none;z-index:2}
.s16 .gilt img{display:block;width:100%;height:auto;aspect-ratio:3/4;object-fit:cover;border-radius:23px;border:3px solid #4A1219}
.s16 .gilt .gc{position:absolute;width:34px;height:34px;color:#F2A93B;line-height:0;pointer-events:none}
.s16 .gilt .gc svg{width:100%;height:100%}
.s16 .gilt .gc.a{left:-24px;top:-24px}.s16 .gilt .gc.b{right:-24px;top:-24px;transform:scaleX(-1)}.s16 .gilt .gc.c{left:-24px;bottom:-24px;transform:scaleY(-1)}.s16 .gilt .gc.d{right:-24px;bottom:-24px;transform:scale(-1)}
.s16 .gilt .tag{position:absolute;left:50%;bottom:-27px;transform:translateX(-50%);z-index:3;display:inline-flex;align-items:center;gap:8px;white-space:nowrap;padding:9px 18px;border-radius:999px;background:#4A1219;color:#FBEFD9;font-size:14px;letter-spacing:.04em;box-shadow:0 0 0 1px #F2A93B,0 0 0 4px #4A1219,0 0 0 5px rgba(242,169,59,.45),0 14px 24px -14px rgba(0,0,0,.7)}
.s16 .gilt .tag svg{color:#F2A93B;flex:none}

.s16 .places{position:relative;padding:64px 0;background:linear-gradient(120deg,#F6C26B 0%,#F2A93B 50%,#E9962A 100%);color:#3B1418}
.s16 .places::before,.s16 .places::after{content:"";position:absolute;left:0;right:0;height:10px;background:conic-gradient(from -45deg at 50% 100%,#5A1A22 90deg,transparent 0) 0 0/20px 10px repeat-x}
.s16 .places::before{top:0}
.s16 .places::after{bottom:0;transform:scaleY(-1)}
.s16 .places-grid{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:48px;align-items:center}
.s16 .places .lbl{color:#3B1418}
.s16 .places h2{color:#5A1A22;margin:10px 0 12px}
.s16 .cities{position:relative;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;list-style:none;margin:0;padding:0}
.s16 .cities::before{content:"";position:absolute;left:16%;right:16%;top:56px;border-top:2px dotted #5A1A22}
.s16 .city{position:relative;text-align:center}
.s16 .city .md{position:relative;width:112px;height:112px;margin:0 auto 12px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle,#FFF9EE 0%,#FBF3E4 58%,rgba(251,243,228,0) 59%);color:#5A1A22}
.s16 .city .md svg.mandala{position:absolute;inset:0;width:100%;height:100%;color:#5A1A22;opacity:.7}
.s16 .city .md .ic{position:relative;z-index:1}
.s16 .city b{display:block;font-family:'Tiro Devanagari Marathi',Georgia,serif;font-weight:400;font-size:clamp(23px,2.6vw,28px);color:#5A1A22;line-height:1.2}
.s16 .city small{display:block;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:#3B1418;margin-top:2px}

.s16 .camps-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:28px}
.s16 .frame{position:relative;background:#FFF9EE;padding:40px 36px 50px;border:1.5px solid #5A1A22;outline:1px solid #C9A46E;outline-offset:-9px;box-shadow:0 26px 50px -34px rgba(59,20,24,.55)}
.s16 .frame .cn{position:absolute;width:46px;height:46px;color:#8A4F06}
.s16 .frame .cn.a{left:12px;top:12px}
.s16 .frame .cn.b{right:12px;top:12px;transform:scaleX(-1)}
.s16 .frame .cn.c{left:12px;bottom:12px;transform:scaleY(-1)}
.s16 .frame .cn.d{right:12px;bottom:12px;transform:scale(-1,-1)}
.s16 .frame-h{display:flex;align-items:center;gap:16px;padding:0 0 18px 34px;margin-bottom:6px;border-bottom:1px solid #E8CFA8}
.s16 .frame-h .md{width:56px;height:56px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#6E2430,#5A1A22);color:#F2A93B;box-shadow:0 0 0 4px #FFF9EE,0 0 0 5px #C9A46E}
.s16 .frame-h h3{font-size:clamp(23px,2.4vw,27px);line-height:1.3}
.s16 .items{list-style:none;margin:0;padding:0}
.s16 .items li{position:relative;padding:18px 0 18px 30px;border-bottom:1px dashed #E8CFA8}
.s16 .items li:last-child{border-bottom:0}
.s16 .items li::before{content:"";position:absolute;left:4px;top:28px;width:9px;height:9px;background:linear-gradient(135deg,#F2A93B,#8A4F06);transform:rotate(45deg)}
.s16 .items h4{margin:0 0 4px;font-family:'Tiro Devanagari Marathi',Georgia,serif;font-weight:400;font-size:20px;color:#5A1A22;line-height:1.35}
.s16 .items p{color:#6B4A45;font-size:15.5px}
.s16 .host{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:24px;align-items:center;margin-top:32px;padding:28px 34px;border-radius:20px;color:#EBD6C2;background:radial-gradient(60% 120% at 0% 0%,#6E2430 0%,rgba(110,36,48,0) 70%),linear-gradient(135deg,#5A1A22,#3B1418)}
.s16 .host .md{width:64px;height:64px;border-radius:50%;display:grid;place-items:center;border:1.5px solid #F2A93B;color:#F2A93B}
.s16 .host h3{color:#FBEFD9;font-size:23px;line-height:1.3;margin-bottom:4px}

.s16 .care{background:linear-gradient(180deg,#F5E6CC 0%,#FBF3E4 100%);overflow:hidden}
.s16 .care .bgm{position:absolute;right:-180px;top:-180px;width:520px;height:520px;color:#8A4F06;opacity:.1;pointer-events:none}
.s16 .care-grid{position:relative;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px}
.s16 .card{position:relative;background:#FFF9EE;border-radius:18px;padding:34px 28px 30px;text-align:center;box-shadow:0 0 0 1px #E8CFA8,0 20px 40px -30px rgba(59,20,24,.5);transition:transform .3s,box-shadow .3s;overflow:hidden}
.s16 .card::before{content:"";position:absolute;left:0;right:0;top:0;height:4px;background:linear-gradient(90deg,#5A1A22,#F2A93B,#5A1A22)}
.s16 .card:hover{transform:translateY(-4px);box-shadow:0 0 0 1px #C9A46E,0 26px 46px -28px rgba(59,20,24,.6)}
.s16 .card .md{width:74px;height:74px;margin:0 auto 20px;border-radius:50%;display:grid;place-items:center;color:#5A1A22;background:radial-gradient(circle,#FBF3E4 0%,#F5E6CC 100%);border:1.5px solid #8A4F06;outline:1.5px dashed #F2A93B;outline-offset:5px}
.s16 .card h3{font-size:21px;line-height:1.35;margin-bottom:8px}
.s16 .card p{color:#6B4A45;font-size:15.5px}

.s16 .cst{color:#EBD6C2;background:radial-gradient(50% 60% at 100% 0%,#6E2430 0%,rgba(110,36,48,0) 70%),linear-gradient(180deg,#5A1A22 0%,#3B1418 100%);overflow:hidden}
.s16 .cst h2,.s16 .cst h3{color:#FBEFD9}
.s16 .cst .lbl{color:#F2A93B}
.s16 .cst .dvd{color:#F2A93B}
.s16 .cst-grid{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);gap:64px;align-items:center}
.s16 .cst-grid p+p{margin-top:14px}
.s16 .cst-grid .p1{margin-top:18px}
.s16 .bens{list-style:none;margin:24px 0 0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 24px}
.s16 .bens li{position:relative;padding-left:22px;line-height:1.55}
.s16 .bens li::before{content:"";position:absolute;left:2px;top:9px;width:8px;height:8px;background:#F2A93B;transform:rotate(45deg)}
.s16 .chips{display:flex;flex-wrap:wrap;gap:10px;margin-top:24px}
.s16 .chips span{border:1px solid rgba(242,169,59,.7);color:#F2A93B;border-radius:999px;padding:6px 16px;font-size:14px;font-weight:500}
.s16 .cst .stage{width:min(380px,100%);padding:40px 24px 60px}
.s16 .sys{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px;margin-top:72px}
.s16 .dome{position:relative;text-align:center;padding:64px 28px 32px;border-radius:50% 50% 16px 16px/110px 110px 16px 16px;background:linear-gradient(180deg,#6E2430 0%,#5A1A22 100%);box-shadow:inset 0 0 0 1px rgba(242,169,59,.55),inset 0 0 0 7px #5A1A22,inset 0 0 0 8px rgba(242,169,59,.25),0 30px 60px -36px rgba(0,0,0,.8)}
.s16 .dome::before{content:"";position:absolute;left:50%;top:-7px;width:14px;height:14px;background:#F2A93B;transform:translateX(-50%) rotate(45deg);box-shadow:0 0 0 4px #4A161D}
.s16 .dome .md{width:62px;height:62px;margin:0 auto 18px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#F6C26B,#E9962A);color:#3B1418}
.s16 .dome h3{font-size:22px;line-height:1.3;margin-bottom:8px}
.s16 .dome p{font-size:15.5px}

.s16 .ses-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:64px;align-items:center}
.s16 .rangoli{margin:0;position:relative;padding:22px;border-radius:26px;background:radial-gradient(circle,#C9A46E 1.6px,transparent 2px) 0 0/14px 14px,#FBF3E4;box-shadow:0 0 0 1.5px #5A1A22,0 30px 60px -36px rgba(59,20,24,.6)}
.s16 .rangoli img{width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;border-radius:14px;box-shadow:0 0 0 6px #FBF3E4,0 0 0 7px #8A4F06}
.s16 .dur{display:inline-flex;align-items:center;gap:10px;margin:18px 0 8px;padding:8px 18px;border-radius:999px;background:linear-gradient(135deg,#6E2430,#5A1A22);color:#F2A93B;font-weight:500;font-size:15px}
.s16 .steps{list-style:none;margin:20px 0 0;padding:0;position:relative}
.s16 .steps::before{content:"";position:absolute;left:23px;top:24px;bottom:24px;border-left:2px dotted #C9A46E}
.s16 .steps li{position:relative;display:grid;grid-template-columns:48px minmax(0,1fr);gap:20px;padding:12px 0}
.s16 .steps .n{position:relative;width:48px;height:48px;display:grid;place-items:center}
.s16 .steps .n::before{content:"";position:absolute;inset:7px;background:linear-gradient(135deg,#6E2430,#5A1A22);transform:rotate(45deg);box-shadow:0 0 0 4px #FBF3E4,0 0 0 5px #C9A46E}
.s16 .steps .n b{position:relative;font-family:'Tiro Devanagari Marathi',Georgia,serif;font-weight:400;font-size:19px;color:#F2A93B}
.s16 .steps h3{font-size:21px;line-height:1.35;margin:8px 0 2px}
.s16 .steps p{color:#6B4A45}
.s16 .expect{margin-top:22px;padding:18px 22px;border-left:3px solid #F2A93B;background:#FFF9EE;border-radius:0 14px 14px 0}

.s16 .fees{background:linear-gradient(180deg,#FBF3E4 0%,#F5E6CC 100%)}
.s16 .price-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px;align-items:stretch}
.s16 .price{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;padding:70px 30px 32px;border-radius:50% 50% 18px 18px/120px 120px 18px 18px;background:#FFF9EE;box-shadow:inset 0 0 0 1.5px #C9A46E,inset 0 0 0 8px #FFF9EE,inset 0 0 0 9px #E8CFA8,0 26px 50px -34px rgba(59,20,24,.55)}
.s16 .price .md{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;color:#8A4F06;border:1px solid #C9A46E;margin-bottom:16px}
.s16 .price h3{font-size:22px;line-height:1.3}
.s16 .price .sub{margin-top:4px;font-size:14px;color:#8A4F06;font-weight:500}
.s16 .price .amt{font-family:'Tiro Devanagari Marathi',Georgia,serif;font-size:46px;line-height:1.1;color:#5A1A22;margin:18px 0 12px}
.s16 .price p{color:#6B4A45;font-size:15.5px;flex:1}
.s16 .price .btn{margin-top:24px}
.s16 .price .tag{position:absolute;top:30px;left:50%;transform:translateX(-50%);background:#F2A93B;color:#3B1418;border-radius:999px;padding:3px 14px;font-size:13px;font-weight:600;letter-spacing:.06em}
.s16 .price.hi{background:radial-gradient(80% 50% at 50% 0%,#7A2A35 0%,rgba(122,42,53,0) 70%),linear-gradient(180deg,#6E2430 0%,#5A1A22 100%);box-shadow:inset 0 0 0 1.5px #F2A93B,inset 0 0 0 8px #5A1A22,inset 0 0 0 9px rgba(242,169,59,.35),0 30px 60px -30px rgba(59,20,24,.8)}
.s16 .price.hi h3{color:#FBEFD9}
.s16 .price.hi .sub,.s16 .price.hi .amt{color:#F2A93B}
.s16 .price.hi p{color:#EBD6C2}
.s16 .price.hi .md{color:#F2A93B;border-color:rgba(242,169,59,.6)}
.s16 .pnote{margin-top:28px;text-align:center;color:#6B4A45}
.s16 .home{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:32px;margin-top:40px;padding:34px 36px;background:#FFF9EE;border:1.5px solid #5A1A22;outline:1px solid #C9A46E;outline-offset:-9px;border-radius:6px}
.s16 .home h3{display:flex;align-items:center;gap:12px;font-size:23px;line-height:1.3;margin-bottom:6px}
.s16 .home h3 .ic{color:#8A4F06}
.s16 .home ul{list-style:none;margin:0;padding:0}
.s16 .home li{position:relative;padding:9px 0 9px 24px;border-bottom:1px dashed #E8CFA8;line-height:1.55}
.s16 .home li:last-child{border-bottom:0}
.s16 .home li::before{content:"";position:absolute;left:3px;top:18px;width:8px;height:8px;background:#8A4F06;transform:rotate(45deg)}

.s16 .about-grid{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:72px;align-items:center}
.s16 .halo{position:relative;width:min(400px,100%);aspect-ratio:1;margin-inline:auto}
.s16 .halo .mandala{position:absolute;inset:-14%;width:128%;height:128%;color:#8A4F06;opacity:.45}
.s16 .halo img{position:absolute;inset:13%;width:74%;height:74%;border-radius:50%;object-fit:cover;object-position:50% 30%;border:5px solid #FBF3E4;box-shadow:0 0 0 2px #F2A93B,0 0 0 8px #FBF3E4,0 0 0 9px #5A1A22,0 30px 60px -30px rgba(59,20,24,.7)}
.s16 .about h2{margin:10px 0 0}
.s16 .about .bio{margin-top:4px}
.s16 .q{margin:22px 0;font-family:'Tiro Devanagari Marathi',Georgia,serif;font-style:italic;font-size:clamp(21px,2.4vw,26px);line-height:1.5;color:#5A1A22}
.s16 .creds{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 26px}
.s16 .creds li{position:relative;padding-left:22px;font-size:15px;line-height:1.55}
.s16 .creds li::before{content:"";position:absolute;left:2px;top:8px;width:8px;height:8px;background:#F2A93B;transform:rotate(45deg);box-shadow:0 0 0 2px #FBF3E4,0 0 0 3px #8A4F06}
.s16 .pac{margin-top:18px;font-size:15px;color:#6B4A45}
.s16 .counsel{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px;margin-top:72px;padding:40px;border-radius:24px;background:#FFF9EE;box-shadow:0 0 0 1px #E8CFA8,0 26px 50px -36px rgba(59,20,24,.5)}
.s16 .counsel h3{font-size:clamp(23px,2.6vw,28px);line-height:1.3;margin:8px 0 12px}
.s16 .counsel p+p{margin-top:12px}
.s16 .helps{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:22px}
.s16 .helps span{background:#F5E6CC;color:#5A1A22;border-radius:999px;padding:6px 16px;font-size:14px;font-weight:500}
.s16 .feat{list-style:none;margin:0 0 24px;padding:0;display:grid;gap:10px}
.s16 .feat li{display:flex;gap:12px;align-items:flex-start;line-height:1.55}
.s16 .feat .ic{color:#8A4F06;margin-top:3px}

.s16 .voices{color:#EBD6C2;background:radial-gradient(60% 60% at 50% 0%,#6E2430 0%,rgba(110,36,48,0) 70%),#3B1418;overflow:hidden}
.s16 .voices .bgm{position:absolute;left:50%;top:-260px;width:620px;height:620px;transform:translateX(-50%);color:#F2A93B;opacity:.12;pointer-events:none}
.s16 .voices .lbl{color:#F2A93B}
.s16 .voices .dvd{color:#F2A93B}
.s16 .rev{position:relative;max-width:860px;margin:0 auto;text-align:center}
.s16 .rev blockquote{margin:14px 0 0;font-family:'Tiro Devanagari Marathi',Georgia,serif;font-style:italic;font-size:clamp(23px,3.2vw,34px);line-height:1.5;color:#FBEFD9}
.s16 .rev cite{display:block;font-style:normal;font-size:15px;color:#EBD6C2}
.s16 .rows-h{position:relative;display:flex;justify-content:space-between;align-items:center;gap:16px;margin:64px 0 20px}
.s16 .rows-h h3{color:#FBEFD9;font-size:24px}
.s16 .rows-h span{display:inline-flex;align-items:center;gap:8px;color:#F2A93B;font-size:14px}
.s16 .scroll{position:relative;display:flex;gap:22px;overflow-x:auto;scroll-snap-type:x mandatory;padding:4px 2px 24px;scrollbar-width:thin;scrollbar-color:#F2A93B #5A1A22}
.s16 .shot{flex:0 0 min(270px,78vw);scroll-snap-align:start;margin:0;padding:10px 10px 14px;border-radius:18px;background:linear-gradient(160deg,#6E2430,#5A1A22);box-shadow:inset 0 0 0 1px rgba(242,169,59,.5)}
.s16 .shot img{width:100%;height:auto;aspect-ratio:1/1;object-fit:cover;border-radius:12px;border:3px solid #FBF3E4}
.s16 .shot figcaption{display:flex;align-items:center;gap:10px;margin-top:12px;padding:0 4px;color:#F2A93B;font-size:15px;font-weight:500}
.s16 .shot figcaption i{width:8px;height:8px;background:#F2A93B;transform:rotate(45deg);flex:none}

.s16 .panel{position:relative;overflow:hidden;display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:48px;align-items:center;padding:60px 56px;border-radius:28px;color:#EBD6C2;background:radial-gradient(55% 80% at 100% 50%,#7A2A35 0%,rgba(122,42,53,0) 70%),linear-gradient(135deg,#5A1A22 0%,#3B1418 100%);box-shadow:0 40px 80px -40px rgba(59,20,24,.8)}
.s16 .panel .bgm{position:absolute;right:-120px;top:50%;width:460px;height:460px;transform:translateY(-50%);color:#F2A93B;opacity:.18;pointer-events:none}
.s16 .panel h2{color:#FBEFD9;margin:10px 0 6px}
.s16 .panel .mr-t{font-family:'Tiro Devanagari Marathi',serif;font-size:24px;line-height:1.5;color:#F2A93B}
.s16 .panel .lbl{color:#F2A93B}
.s16 .cbtns{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
.s16 .clist{position:relative;list-style:none;margin:0;padding:0;display:grid;gap:12px}
.s16 .clist a,.s16 .clist div{display:flex;align-items:center;gap:14px;color:#FBEFD9;text-decoration:none;min-height:44px;min-width:0;overflow-wrap:anywhere}
.s16 .clist a:hover{color:#F2A93B}
.s16 .clist .md{width:44px;height:44px;flex:none;border-radius:50%;display:grid;place-items:center;border:1px solid rgba(242,169,59,.6);color:#F2A93B}

.s16 .ftr{background:#3B1418;color:#EBD6C2;font-size:15px}
.s16 .ftr .in{padding:56px 0 28px}
.s16 .ftr-grid{display:grid;grid-template-columns:minmax(0,1.4fr) repeat(3,minmax(0,1fr));gap:36px;padding-bottom:32px;border-bottom:1px solid rgba(242,169,59,.25)}
.s16 .ftr .brand small{font-size:15px}
.s16 .ftr p{margin-top:16px}
.s16 .ftr h3{font-family:'Poppins',sans-serif;font-size:13px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:#F2A93B;margin-bottom:12px}
.s16 .ftr ul{list-style:none;margin:0;padding:0;display:grid;gap:6px}
.s16 .ftr a{display:inline-flex;align-items:center;gap:10px;color:#FBEFD9;text-decoration:none;min-height:30px}
.s16 .ftr a:hover{color:#F2A93B}
.s16 .ftr-bot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;padding-top:22px;font-size:14px}

@media (max-width:1100px){
  .s16 .nav{display:none}
  .s16 .menu{display:block}
}
@media (max-width:980px){
  .s16 .care-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .s16 .price-grid{grid-template-columns:1fr;max-width:480px;margin-inline:auto;gap:36px}
  .s16 .ftr-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .s16 .panel{grid-template-columns:1fr;padding:44px 30px}
  .s16 .host{grid-template-columns:auto minmax(0,1fr)}
  .s16 .host .btn{grid-column:1/-1;justify-self:start}
}
@media (max-width:860px){
  .s16 .sec{padding:56px 0}
  .s16 .hero{padding:44px 0 64px}
  .s16 .hero-grid,.s16 .places-grid,.s16 .cst-grid,.s16 .ses-grid,.s16 .about-grid,.s16 .counsel,.s16 .home{grid-template-columns:1fr;gap:40px}
  .s16 .stage{width:min(340px,86%)}
  .s16 .camps-grid,.s16 .sys{grid-template-columns:1fr}
  .s16 .sys{margin-top:56px;gap:36px}
  .s16 .head{margin-bottom:40px}
  .s16 .counsel{margin-top:56px;padding:30px 24px}
  .s16 .cst .stage{order:-1}
}
@media (max-width:600px){
  .s16{font-size:16px}
  .s16 .brand img{width:44px;height:44px}
  .s16 .brand b{font-size:19px}
  .s16 .brand small{font-size:14px}
  .s16 .care-grid,.s16 .bens,.s16 .creds{grid-template-columns:1fr}
  .s16 .halo{width:min(270px,76%)}
  .s16 .acts .btn{flex:1 1 100%}
  .s16 .stats{gap:14px}
  .s16 .stats i{display:none}
  .s16 .stats div{flex:1 1 40%}
  .s16 .cities{gap:6px}
  .s16 .cities::before{top:42px}
  .s16 .city .md{width:84px;height:84px}
  .s16 .city small{font-size:13px;letter-spacing:.02em;text-transform:none}
  .s16 .frame{padding:36px 20px 24px}
  .s16 .frame-h{padding-left:20px}
  .s16 .frame .cn{width:34px;height:34px}
  .s16 .host{grid-template-columns:1fr;padding:26px 22px}
  .s16 .rangoli{padding:14px}
  .s16 .home{padding:30px 22px}
  .s16 .price{padding:64px 22px 30px}
  .s16 .panel{padding:36px 22px}
  .s16 .cbtns .btn{flex:1 1 100%}
  .s16 .clist{font-size:15px}
  .s16 .ftr-grid{grid-template-columns:1fr}
}
`,
  html: function (C, I) {
    var wa = 'href="' + C.whatsapp + '" target="_blank" rel="noopener"';
    var p = C.photos;
    var unq = function (s) { return s.replace(/^["“]+|["”]+$/g, ''); };
    var mr = function (txt) { return '<span lang="mr">' + txt + '</span>'; };
    var mandalaDef = (function () {
      var g = '', f = '', i;
      [96, 84, 62, 40, 18].forEach(function (r) { g += '<circle r="' + r + '"/>'; });
      for (i = 0; i < 16; i++) g += '<ellipse cy="-73" rx="7" ry="11" transform="rotate(' + (i * 22.5) + ')"/>';
      for (i = 0; i < 12; i++) g += '<path d="M0 -22Q9 -40 0 -58Q-9 -40 0 -22Z" transform="rotate(' + (i * 30) + ')"/>';
      for (i = 0; i < 24; i++) g += '<path d="M0 -40Q4 -48 0 -54Q-4 -48 0 -40Z" transform="rotate(' + (i * 15 + 7.5) + ')"/>';
      for (i = 0; i < 24; i++) f += '<circle cy="-90" r="2" transform="rotate(' + (i * 15) + ')"/>';
      for (i = 0; i < 8; i++) f += '<path d="M0 -6L4 -12L0 -16L-4 -12Z" transform="rotate(' + (i * 45 + 22.5) + ')"/>';
      return '<svg class="defs" width="0" height="0" aria-hidden="true" focusable="false"><defs><g id="s16-mandala"><g fill="none" stroke="currentColor" stroke-width=".8">' + g + '</g><g fill="currentColor">' + f + '</g></g></defs></svg>';
    })();
    var mandala = function (cls) {
      return '<svg class="mandala ' + (cls || '') + '" viewBox="-100 -100 200 200" aria-hidden="true" focusable="false"><use href="#s16-mandala"/></svg>';
    };
    var dvd = '<svg class="dvd" width="120" height="10" viewBox="0 0 120 10" aria-hidden="true"><path d="M0 5h50M70 5h50" stroke="currentColor" stroke-width="1"/><path d="M60 0l5 5-5 5-5-5z" fill="currentColor"/><circle cx="50" cy="5" r="1.6" fill="currentColor"/><circle cx="70" cy="5" r="1.6" fill="currentColor"/></svg>';
    var corner = '<svg viewBox="0 0 46 46" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M2 44V14A12 12 0 0 1 14 2h30"/><path d="M8 44V18a10 10 0 0 1 10-10h26"/><circle cx="19" cy="19" r="4"/><path d="M19 9v-2M19 31v-2M9 19H7M31 19h-2"/></svg>';
    var gilt = function (ph, eager, pos, tag) {
      return '<figure class="gilt" style="margin:0"><span class="gc a">' + corner + '</span><span class="gc b">' + corner + '</span><span class="gc c">' + corner + '</span><span class="gc d">' + corner + '</span><img src="' + ph.src + '" alt="' + ph.alt + '" width="' + ph.w + '" height="' + ph.h + '" style="object-position:' + (pos || ph.pos) + '"' + (eager ? '' : ' loading="lazy"') + '><figcaption class="tag">' + I('leaf', 16, 1.6) + tag + '</figcaption></figure>';
    };
    var nav = [['s16-places', 'Locations'], ['s16-camps', 'Camps'], ['s16-care', 'Specialities'], ['s16-cst', 'About CST'], ['s16-fees', 'Fees'], ['s16-about', 'Narayni']];
    var link = function (n) { return '<a href="#' + n[0] + '">' + n[1] + '</a>'; };
    var groups = C.services.groups.slice(1);
    var gIc = ['building', 'users'];
    var sysIc = ['nerve', 'drop', 'web'];
    var priceIc = ['phone', 'lotus', 'flower'];

    return `<div class="s16">${mandalaDef}
<header class="hdr"><div class="wrap">
  <a class="brand" href="#s16-top"><img src="${C.logo}" alt="${C.brand} logo" width="600" height="600"><span><b>${C.brand}</b><small>${mr(C.taglineMr)}</small></span></a>
  <nav class="nav" aria-label="Main">${nav.map(link).join('')}<a class="btn sf" ${wa}>Book a session</a></nav>
  <details class="menu" data-menu><summary aria-label="Open menu"><i></i></summary>
    <nav class="menu-panel" aria-label="Menu">${nav.map(link).join('')}<a href="#s16-contact">Contact</a><a class="btn mr" ${wa}>${I('whatsapp', 18)}Book a session</a></nav>
  </details>
</div><div class="toran" aria-hidden="true"></div></header>

<section class="hero" id="s16-top">
  <div class="wrap hero-grid">
    <div>
      <span class="lbl">${I('pin', 16)}${C.locations.join(' &middot; ')}</span>
      <h1 lang="mr">${C.taglineMr}</h1>
      ${dvd}
      <p class="en">${C.tagline}</p>
      <p class="sub">${C.hero.t1} ${C.hero.t2}</p>
      <p class="desc">${C.hero.desc}</p>
      <div class="acts"><a class="btn sf" ${wa}>${I('whatsapp', 19)}Book a session</a><a class="btn ol" href="${C.tel}">${I('phone', 18)}${C.phone}</a></div>
      <div class="stats">${C.stats.map(function (s, i) { return (i ? '<i aria-hidden="true"></i>' : '') + '<div><b>' + s.v + '</b><span>' + s.l + '</span></div>'; }).join('')}</div>
    </div>
    <div class="stage">${gilt(p[3], true, '50% 8%', 'Medicine-free · Non-invasive')}</div>
  </div>
</section>

<section class="places" id="s16-places">
  <div class="wrap places-grid">
    <div>
      <span class="lbl">${I('pin', 16)}Sessions across Maharashtra</span>
      <h2>Pune &middot; Satara &middot; Sangli</h2>
      <p>${C.faq[3].a}</p>
    </div>
    <ol class="cities">${C.locations.map(function (l) { return '<li class="city"><span class="md">' + mandala() + I('pin', 26, 1.6) + '</span><b>' + l + '</b><small>Maharashtra</small></li>'; }).join('')}</ol>
  </div>
</section>

<section class="sec" id="s16-camps">
  <div class="wrap">
    <div class="head center"><span class="lbl">Camps &amp; events</span>${dvd}<h2>Wellbeing for workplaces &amp; communities</h2><p>${C.services.desc}</p></div>
    <div class="camps-grid">${groups.map(function (g, i) {
      return '<article class="frame"><span class="cn a">' + corner + '</span><span class="cn b">' + corner + '</span><span class="cn c">' + corner + '</span><span class="cn d">' + corner + '</span><div class="frame-h"><span class="md">' + I(gIc[i], 26, 1.5) + '</span><h3>' + g.g + '</h3></div><ul class="items">' + g.items.map(function (it) { return '<li><h4>' + it.t + '</h4><p>' + it.d + '</p></li>'; }).join('') + '</ul></article>';
    }).join('')}</div>
    <div class="host"><span class="md">${I('calendar', 28, 1.5)}</span><div><h3>${C.collab.main[2].t}</h3><p>${C.collab.main[2].d}</p></div><a class="btn sf" ${wa}>Plan a camp</a></div>
  </div>
</section>

<section class="sec care" id="s16-care">
  ${mandala('bgm')}
  <div class="wrap">
    <div class="head center"><span class="lbl">How CST helps</span>${dvd}<h2>${C.specialties.title}</h2><p>${C.specialties.desc}</p></div>
    <div class="care-grid">${C.specialties.items.map(function (s) { return '<article class="card"><span class="md">' + I(s.icon, 30, 1.5) + '</span><h3>' + s.t + '</h3><p>' + s.d + '</p></article>'; }).join('')}</div>
  </div>
</section>

<section class="sec cst" id="s16-cst">
  <div class="wrap">
    <div class="cst-grid">
      <div>
        <span class="lbl">Understanding CST</span>
        ${dvd}
        <h2>${C.cst.title}</h2>
        <p class="p1">${C.cst.p1}</p><p>${C.cst.p2}</p>
        <ul class="bens">${C.cst.benefits.map(function (b) { return '<li>' + b + '</li>'; }).join('')}</ul>
        <div class="chips">${C.cst.chips.map(function (c) { return '<span>' + c + '</span>'; }).join('')}</div>
      </div>
      <div class="stage">${gilt(p[4], false, '', C.session.duration)}</div>
    </div>
    <div class="sys">${C.cst.systems.map(function (s, i) { return '<article class="dome"><span class="md">' + I(sysIc[i], 28, 1.5) + '</span><h3>' + s.t + '</h3><p>' + s.d + '</p></article>'; }).join('')}</div>
  </div>
</section>

<section class="sec" id="s16-session">
  <div class="wrap ses-grid">
    <figure class="rangoli"><img src="${p[1].src}" alt="${p[1].alt}" width="${p[1].w}" height="${p[1].h}" style="object-position:${p[1].pos}" loading="lazy"></figure>
    <div>
      <span class="lbl">Your session</span>
      ${dvd}
      <h2>What happens in a session</h2>
      <span class="dur">${I('clock', 18)}${C.session.duration}</span>
      <ol class="steps">${C.session.steps.map(function (s, i) { return '<li><span class="n"><b>' + (i + 1) + '</b></span><div><h3>' + s.t + '</h3><p>' + s.d + '</p></div></li>'; }).join('')}</ol>
      <p class="expect">${C.session.expect}</p>
    </div>
  </div>
</section>

<section class="sec fees" id="s16-fees">
  <div class="wrap">
    <div class="head center"><span class="lbl">Fees</span>${dvd}<h2>Sessions &amp; fees</h2></div>
    <div class="price-grid">${C.pricing.items.map(function (it, i) {
      return '<article class="price' + (it.tag ? ' hi' : '') + '">' + (it.tag ? '<span class="tag">' + it.tag + '</span>' : '') + '<span class="md">' + I(priceIc[i], 24, 1.5) + '</span><h3>' + it.t + '</h3>' + (it.sub ? '<span class="sub">' + it.sub + '</span>' : '') + '<div class="amt">' + it.p + '</div><p>' + it.d + '</p><a class="btn ' + (it.tag ? 'sf' : 'mr') + '" ' + wa + '>' + it.cta + '</a></article>';
    }).join('')}</div>
    <p class="pnote">${C.pricing.note}</p>
    <div class="home"><div><h3>${I('home', 26, 1.5)}${C.pricing.home.t}</h3><p>${C.pricing.home.d}</p></div><ul>${C.pricing.home.pts.map(function (x) { return '<li>' + x + '</li>'; }).join('')}</ul></div>
  </div>
</section>

<section class="sec about" id="s16-about">
  <div class="wrap">
    <div class="about-grid">
      <div class="halo">${mandala()}<img src="${C.about.photo}" alt="${C.about.photoAlt}" width="746" height="734" loading="lazy"></div>
      <div>
        <span class="lbl">Meet Narayni</span>
        <h2>${C.about.title}</h2>
        ${dvd}
        <p class="bio">${C.about.bio}</p>
        <blockquote class="q">${unq(C.about.quote)}</blockquote>
        <ul class="creds">${C.about.creds.map(function (c) { return '<li>' + c + '</li>'; }).join('')}</ul>
        <p class="pac">${C.pacific}</p>
      </div>
    </div>
    <div class="counsel">
      <div><span class="lbl">${I('video', 18)}Online</span><h3>${C.counselling.title}</h3><p>${C.counselling.p1}</p><p>${C.counselling.p2}</p></div>
      <div><div class="helps">${C.counselling.helps.map(function (h) { return '<span>' + h + '</span>'; }).join('')}</div><ul class="feat">${C.counselling.features.map(function (f) { return '<li>' + I('checkCircle', 19) + '<span>' + f + '</span></li>'; }).join('')}</ul><a class="btn old" ${wa}>Ask about counselling</a></div>
    </div>
  </div>
</section>

<section class="sec voices" id="s16-voices">
  ${mandala('bgm')}
  <div class="wrap">
    <div class="rev"><span class="lbl">Client words</span><blockquote>${C.review.q}</blockquote>${dvd}<cite>${C.review.who}</cite></div>
    <div class="rows-h"><h3>Messages from clients</h3><span>Swipe ${I('arrow', 18)}</span></div>
    <div class="scroll" role="list">${C.reviewImgs.map(function (r) { return '<figure class="shot" role="listitem"><img src="' + r.src + '" alt="' + r.alt + '" width="600" height="600" loading="lazy"><figcaption><i></i>' + r.t + '</figcaption></figure>'; }).join('')}</div>
  </div>
</section>

<section class="sec" id="s16-contact">
  <div class="wrap">
    <div class="panel">
      ${mandala('bgm')}
      <div>
        <span class="lbl">Book a session</span>
        <h2>Begin with a gentle touch</h2>
        <p class="mr-t" lang="mr">${C.taglineMr}</p>
        <p>${C.pricing.items[0].t}: ${C.pricing.items[0].d}</p>
        <div class="cbtns"><a class="btn sf" ${wa}>${I('whatsapp', 19)}WhatsApp</a><a class="btn ol" href="${C.tel}">${I('phone', 18)}Call</a></div>
      </div>
      <ul class="clist">
        <li><a href="${C.tel}"><span class="md">${I('phone', 19)}</span>${C.phone}</a></li>
        <li><a href="${C.mailto}"><span class="md">${I('mail', 19)}</span>${C.email}</a></li>
        <li><a href="${C.instagramUrl}" target="_blank" rel="noopener"><span class="md">${I('instagram', 19)}</span>${C.instagram}</a></li>
        <li><div><span class="md">${I('pin', 19)}</span>${C.locations.join(' &middot; ')}</div></li>
      </ul>
    </div>
  </div>
</section>

<footer class="ftr">
  <div class="toran" aria-hidden="true"></div>
  <div class="wrap in">
    <div class="ftr-grid">
      <div><a class="brand" href="#s16-top"><img src="${C.logo}" alt="${C.brand} logo" width="600" height="600" loading="lazy"><span><b>${C.brand}</b><small>${mr(C.taglineMr)}</small></span></a><p>${C.name}, ${C.title}.</p></div>
      <div><h3>Contact</h3><ul>
        <li><a href="${C.tel}">${I('phone', 16)}${C.phone}</a></li>
        <li><a ${wa}>${I('whatsapp', 16)}WhatsApp</a></li>
        <li><a href="${C.mailto}">${I('mail', 16)}Email</a></li>
        <li><a href="${C.instagramUrl}" target="_blank" rel="noopener">${I('instagram', 16)}${C.instagram}</a></li>
      </ul></div>
      <div><h3>Locations</h3><ul>${C.locations.map(function (l) { return '<li>' + l + '</li>'; }).join('')}</ul></div>
      <div><h3>Policies</h3><ul>${C.policies.map(function (x) { return '<li>' + x + '</li>'; }).join('')}</ul></div>
    </div>
    <div class="ftr-bot"><span>&copy; 2026 CST with Narayni</span><span>${C.web}</span></div>
  </div>
</footer>
</div>`;
  }
};
