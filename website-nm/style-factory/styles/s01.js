window.STYLES = window.STYLES || {};
window.STYLES[1] = {
  name: 'Classic Gold Ring',
  fonts: 'Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Lato:wght@400;700&family=Noto+Serif+Devanagari:wght@500',
  page: '#F8F5E9',
  checks: [
    ['#1E352D', '#F8F5E9', 'body text on cream'],
    ['#1E352D', '#FFFDF7', 'body text on ivory card'],
    ['#1E352D', '#F1E8CF', 'body text on champagne (about) gradient end'],
    ['#46574F', '#F8F5E9', 'muted text on cream'],
    ['#46574F', '#FFFDF7', 'muted text on ivory'],
    ['#46574F', '#F1E8CF', 'muted text on champagne'],
    ['#16362D', '#F8F5E9', 'headings on cream'],
    ['#16362D', '#FFFDF7', 'headings / chips on ivory'],
    ['#16362D', '#F1E8CF', 'headings on champagne'],
    ['#7A5C0A', '#F8F5E9', 'deep gold labels on cream'],
    ['#7A5C0A', '#FFFDF7', 'deep gold labels on ivory'],
    ['#7A5C0A', '#F1E8CF', 'deep gold labels on champagne'],
    ['#F1EDDF', '#16362D', 'cream text on forest'],
    ['#F1EDDF', '#0E2922', 'cream text on deep forest'],
    ['#F1EDDF', '#344A2F', 'cream text over hero gold glow'],
    ['#F2D27A', '#16362D', 'bright gold on forest'],
    ['#F2D27A', '#0E2922', 'bright gold on deep forest'],
    ['#F2D27A', '#344A2F', 'bright gold over hero glow'],
    ['#F7E3A0', '#16362D', 'hero gold gradient text stop 1', 3],
    ['#E3BC4A', '#16362D', 'hero gold gradient text stop 2', 3],
    ['#E3BC4A', '#0E2922', 'hero gold gradient text stop 2 on deep', 3],
    ['#E3BC4A', '#344A2F', 'hero gold gradient text over glow', 3],
    ['#F3E5AB', '#16362D', 'champagne outline button / kicker on forest'],
    ['#F3E5AB', '#0E2922', 'champagne on deep forest'],
    ['#0E2922', '#F7E3A0', 'gold button text stop 1'],
    ['#0E2922', '#E3BC4A', 'gold button text stop 2'],
    ['#0E2922', '#C9982A', 'gold button text stop 3'],
    ['#F8F5E9', '#16362D', 'green button text'],
    ['#E9E4D3', '#24423A', 'text on translucent system cards'],
    ['#F2D27A', '#24423A', 'gold titles on system cards'],
    ['#E9E4D3', '#16362D', 'text in green pricing card'],
    ['#D9D3BF', '#0E2922', 'footer text'],
    ['#C2BCA8', '#0E2922', 'footer policies / legal'],
    ['#F2D27A', '#1C3F35', 'gold on contact glass cards'],
    ['#E9E4D3', '#1C3F35', 'text on contact glass cards'],
    ['#F2D27A', '#1A4237', 'gold on hero badge / note gradient'],
    ['#F1EDDF', '#1A4237', 'cream text in note card'],
    ['#F3E5AB', '#1F4A3E', 'champagne label on medal'],
    ['#F2D27A', '#1F4A3E', 'gold numerals on medal'],
    ['#E9E4D3', '#3B5637', 'text in featured price card glow'],
    ['#F2D27A', '#3B5637', 'gold price in featured card glow'],
    ['#FBF8EE', '#16362D', 'light headings on forest'],
    ['#16362D', '#F4EDD6', 'menu link hover'],
    ['#46574F', '#FBF7EA', 'muted label on stats panel'],
    ['#46574F', '#F3EEDD', 'muted lead on specialities gradient end'],
    ['#16362D', '#F6EFD5', 'heading on pricing glow'],
    ['#7A5C0A', '#F6EFD5', 'label on pricing glow']
  ],
  css: `
.s1{--g:#16362D;--gd:#0E2922;--cr:#F8F5E9;--iv:#FFFDF7;--ink:#1E352D;--mu:#46574F;--gi:#7A5C0A;--gb:#F2D27A;--ch:#F3E5AB;--ct:#F1EDDF;
  --goldgrad:linear-gradient(135deg,#F7E3A0 0%,#E3BC4A 45%,#C9982A 100%);
  --ringgrad:conic-gradient(from 200deg,#F7E3A0,#C9982A 18%,#F3E5AB 32%,#AA820A 48%,#F7E3A0 62%,#D4AF37 78%,#F7E3A0);
  --glow:inset 0 0 0 1px rgba(212,175,55,.4),0 0 25px rgba(212,175,55,.15);
  --soft:0 10px 30px -5px rgba(22,54,45,.08),0 0 0 1px rgba(212,175,55,.25);
  overflow-x:clip;background:var(--cr);color:var(--ink);font:400 17px/1.7 Lato,system-ui,sans-serif}
.s1 *,.s1 *::before,.s1 *::after{box-sizing:border-box}
.s1 img{max-width:100%;display:block}
.s1 a{color:inherit}
.s1 h1,.s1 h2,.s1 h3{font-family:'Cormorant Garamond',Georgia,serif;margin:0;overflow-wrap:break-word;text-wrap:balance;line-height:1.12}
.s1 p{margin:0}
.s1 ul{list-style:none;margin:0;padding:0}
.s1 .wrap{width:min(1160px,100% - 40px);margin-inline:auto}
.s1 .sec{padding:96px 0;position:relative}
.s1 .kick{display:inline-flex;align-items:center;gap:10px;font:700 13px/1.3 Lato,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--gi)}
.s1 .kick::before,.s1 .kick::after{content:'';width:22px;height:1px;background:linear-gradient(90deg,transparent,#C9982A)}
.s1 .kick::after{background:linear-gradient(90deg,#C9982A,transparent)}
.s1 .h2{font-size:clamp(30px,4.4vw,42px);font-weight:600;color:var(--g);margin-top:12px}
.s1 .h2 em{font-style:italic;font-weight:500;color:var(--gi)}
.s1 .lead{color:var(--mu);max-width:640px;margin:0 auto}
.s1 .head{text-align:center;margin-bottom:54px}
.s1 .head .lead{margin-top:6px}
.s1 .dv{display:flex;align-items:center;justify-content:center;gap:12px;margin:18px auto 20px;max-width:340px}
.s1 .dv span{flex:1;height:1px;background:linear-gradient(90deg,transparent,rgba(212,175,55,.75))}
.s1 .dv span:last-child{background:linear-gradient(90deg,rgba(212,175,55,.75),transparent)}
.s1 .dv svg{flex:none;color:#B8892A}
.s1 .dv.l{justify-content:flex-start;margin-left:0}
.s1 .dv.l span:first-child{display:none}
.s1 .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:50px;padding:0 26px;border-radius:14px;font:700 14px/1 Lato,sans-serif;letter-spacing:.08em;text-transform:uppercase;text-decoration:none;white-space:nowrap;transition:transform .3s,box-shadow .3s,background .3s}
.s1 .btn-gold{background:var(--goldgrad);color:var(--gd);border:1px solid #B8892A;text-shadow:0 1px 0 rgba(255,255,255,.35);box-shadow:inset 0 1px 0 rgba(255,255,255,.6),inset 0 -2px 0 rgba(120,85,10,.25),0 6px 18px rgba(170,130,10,.3)}
.s1 .btn-gold:hover{transform:translateY(-2px);box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 10px 26px rgba(212,175,55,.42)}
.s1 .btn-line{border:1px solid rgba(243,229,171,.55);color:var(--ch);background:rgba(255,255,255,.03)}
.s1 .btn-line:hover{background:rgba(243,229,171,.1);border-color:var(--ch)}
.s1 .btn-green{background:linear-gradient(160deg,#1E4A3D,#16362D);color:var(--cr);border:1px solid rgba(212,175,55,.45);box-shadow:0 8px 20px -8px rgba(14,41,34,.5)}
.s1 .btn-green:hover{transform:translateY(-2px)}
.s1 .ring{position:relative;border-radius:50%;padding:3px;background:var(--ringgrad)}
.s1 .ring>*{border-radius:50%}
.s1 .top{background:var(--gd);border-bottom:1px solid rgba(212,175,55,.22)}
.s1 .hd{position:relative;display:flex;align-items:center;gap:16px;height:84px}
.s1 .brand{display:flex;align-items:center;gap:12px;min-width:0;flex:1;text-decoration:none}
.s1 .brand .ring{flex:none;width:52px;height:52px}
.s1 .brand .ring img{width:100%;height:100%;object-fit:cover;border:2px solid var(--gd)}
.s1 .bn{min-width:0}
.s1 .bn b{display:block;font:600 25px/1.05 'Cormorant Garamond',serif;color:var(--gb);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s1 .bn small{display:block;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:var(--ch);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:3px}
.s1 .nav{display:flex;gap:26px}
.s1 .nav a{font-size:14px;letter-spacing:.06em;color:var(--ct);text-decoration:none;padding:8px 0;position:relative}
.s1 .nav a::after{content:'';position:absolute;left:0;right:0;bottom:2px;height:1px;background:var(--goldgrad);transform:scaleX(0);transition:transform .3s}
.s1 .nav a:hover::after{transform:scaleX(1)}
.s1 .hd .btn{min-height:46px;padding:0 20px}
.s1 .menu{display:none}
.s1 .menu summary{list-style:none;cursor:pointer;width:46px;height:46px;border-radius:12px;border:1px solid rgba(212,175,55,.5);display:grid;place-items:center;color:var(--gb)}
.s1 .menu summary::-webkit-details-marker{display:none}
.s1 .menu summary span,.s1 .menu summary span::before,.s1 .menu summary span::after{display:block;width:20px;height:1.5px;background:currentColor;position:relative;content:''}
.s1 .menu summary span::before{position:absolute;top:-6px}
.s1 .menu summary span::after{position:absolute;top:6px}
.s1 .menu[open] summary{background:rgba(212,175,55,.12)}
.s1 .menu .panel{position:absolute;right:0;top:calc(100% - 4px);width:min(290px,100%);background:var(--iv);border-radius:16px;padding:12px;z-index:30;box-shadow:0 24px 50px -12px rgba(0,0,0,.45),0 0 0 1px rgba(212,175,55,.45)}
.s1 .menu .panel a{display:block;padding:12px 14px;border-radius:10px;color:var(--g);text-decoration:none;font:600 20px/1.2 'Cormorant Garamond',serif}
.s1 .menu .panel a:hover{background:#F4EDD6}
.s1 .menu .panel .btn{display:flex;margin-top:8px;font:700 14px/1 Lato,sans-serif;color:var(--gd)}
.s1 .hero{position:relative;color:var(--ct);background:radial-gradient(640px 520px at 76% 44%,rgba(212,175,55,.16),transparent 70%),radial-gradient(900px 600px at 10% -10%,#1F4A3E 0%,transparent 60%),linear-gradient(165deg,#16362D 0%,#0E2922 100%);padding:76px 0 150px;overflow:hidden}
.s1 .hero::after{content:'';position:absolute;left:0;right:0;bottom:0;height:1px;background:linear-gradient(90deg,transparent,rgba(242,210,122,.7),transparent)}
.s1 .hero-g{display:grid;grid-template-columns:1.08fr .92fr;gap:56px;align-items:center}
.s1 .pill{display:inline-flex;align-items:center;gap:10px;padding:8px 16px;border-radius:999px;border:1px solid rgba(212,175,55,.45);background:rgba(212,175,55,.08);color:var(--ch);font-size:14px;letter-spacing:.06em}
.s1 .pill .ic{color:var(--gb)}
.s1 .hero h1{font-size:clamp(40px,6.4vw,64px);font-weight:600;color:#FBF8EE;margin-top:26px;line-height:1.06}
.s1 .hero h1 em{display:block;font-style:italic;font-weight:500;background:linear-gradient(100deg,#F7E3A0 0%,#E3BC4A 55%,#F3E5AB 100%);-webkit-background-clip:text;background-clip:text;color:transparent;padding-bottom:6px}
.s1 .hero .dv{margin:22px 0}
.s1 .hero .dv span:first-child{display:none}
.s1 .hero .dv svg{color:var(--gb)}
.s1 .hero p.d{font-size:18px;max-width:560px}
.s1 .acts{display:flex;flex-wrap:wrap;gap:14px;margin-top:34px}
.s1 .locs{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;margin-top:34px;font-size:14px;letter-spacing:.12em;text-transform:uppercase;color:var(--ch)}
.s1 .locs .ic{color:var(--gb)}
.s1 .locs i{width:5px;height:5px;background:#D4AF37;transform:rotate(45deg);display:inline-block}
.s1 .por{position:relative;width:min(364px,100%);margin-inline:auto;aspect-ratio:1}
.s1 .por .halo{position:absolute;inset:-6%;border-radius:50%;border:1px solid rgba(242,210,122,.32)}
.s1 .por .halo::before{content:'';position:absolute;inset:6%;border-radius:50%;border:1px dashed rgba(242,210,122,.22)}
.s1 .por .halo b{position:absolute;width:9px;height:9px;background:var(--goldgrad);transform:rotate(45deg);box-shadow:0 0 12px rgba(242,210,122,.7)}
.s1 .por .halo b:nth-child(1){top:-5px;left:calc(50% - 4.5px)}
.s1 .por .halo b:nth-child(2){bottom:-5px;left:calc(50% - 4.5px)}
.s1 .por .halo b:nth-child(3){left:-5px;top:calc(50% - 4.5px)}
.s1 .por .halo b:nth-child(4){right:-5px;top:calc(50% - 4.5px)}
.s1 .por .ring{width:100%;height:100%;padding:12px;box-shadow:0 40px 80px -30px rgba(0,0,0,.65),0 0 60px rgba(212,175,55,.22)}
.s1 .por .inner{width:100%;height:100%;padding:10px;background:linear-gradient(160deg,#16362D,#0E2922);box-shadow:inset 0 0 0 1px rgba(242,210,122,.55)}
.s1 .por .inner img{width:100%;height:100%;object-fit:cover;object-position:50% 30%;border-radius:50%}
.s1 .badge{position:absolute;left:50%;bottom:-26px;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:2px;padding:12px 22px;border-radius:16px;background:linear-gradient(160deg,#1A4237,#0E2922);box-shadow:0 18px 40px -12px rgba(0,0,0,.6),inset 0 0 0 1px rgba(212,175,55,.5);text-align:center;width:max-content;max-width:100%}
.s1 .badge b{font:600 19px/1.2 'Cormorant Garamond',serif;color:var(--gb)}
.s1 .badge span{font:500 16px/1.4 'Noto Serif Devanagari',serif;color:var(--ct)}
.s1 .stats{position:relative;margin-top:-92px;z-index:2}
.s1 .stats .panel{background:linear-gradient(180deg,#FFFDF7,#FBF7EA);border-radius:28px;box-shadow:var(--glow),0 30px 60px -28px rgba(14,41,34,.35);padding:40px 28px;display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.s1 .stat{text-align:center;position:relative}
.s1 .stat+.stat::before{content:'';position:absolute;left:-10px;top:24px;bottom:24px;width:1px;background:linear-gradient(180deg,transparent,rgba(212,175,55,.6),transparent)}
.s1 .stat .ring{width:148px;height:148px;margin:0 auto;padding:4px;box-shadow:0 12px 30px -12px rgba(170,130,10,.45)}
.s1 .stat .ring>div{width:100%;height:100%;display:grid;place-items:center;background:radial-gradient(circle at 50% 35%,#FFFDF7,#F4ECD3);box-shadow:inset 0 0 0 6px #FFFDF7,inset 0 0 0 7px rgba(212,175,55,.5)}
.s1 .stat strong{font:600 44px/1 'Cormorant Garamond',serif;color:var(--g)}
.s1 .stat p{margin-top:16px;font-weight:700;font-size:14px;letter-spacing:.1em;text-transform:uppercase;color:var(--mu)}
.s1 .helps{padding-top:110px}
.s1 .two{display:grid;grid-template-columns:1fr 1fr;gap:72px;align-items:center}
.s1 .frame{position:relative;margin:0 18px 18px 0}
.s1 .frame::before{content:'';position:absolute;inset:18px -18px -18px 18px;border:1px solid rgba(201,152,42,.7);border-radius:24px}
.s1 .frame img{position:relative;width:100%;aspect-ratio:3/2;object-fit:cover;border-radius:24px;box-shadow:var(--glow),0 24px 50px -20px rgba(14,41,34,.4)}
.s1 .frame.tall img{aspect-ratio:4/5}
.s1 .frame.tall{width:min(440px,100% - 18px);margin:0 auto 18px}
.s1 .seal{position:absolute;width:104px;height:104px;right:-6px;top:-30px;padding:4px;box-shadow:0 14px 30px -10px rgba(14,41,34,.5)}
.s1 .seal img{width:100%;height:100%;object-fit:cover;border:3px solid var(--gd)}
.s1 .ticks li{display:flex;gap:14px;align-items:flex-start;padding:12px 0;border-bottom:1px solid rgba(212,175,55,.25)}
.s1 .ticks li:last-child{border-bottom:0}
.s1 .mini{flex:none;width:34px;height:34px;padding:1.5px}
.s1 .mini>span{width:100%;height:100%;display:grid;place-items:center;background:var(--g);color:var(--gb)}
.s1 .ticks b{font-weight:700;color:var(--g)}
.s1 .chips{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}
.s1 .chip{padding:9px 18px;border-radius:999px;border:1px solid transparent;background:linear-gradient(#FFFDF7,#FFFDF7) padding-box,linear-gradient(135deg,#F3E5AB,#D4AF37,#AA820A) border-box;color:var(--g);font-weight:700;font-size:15px}
.s1 .note{display:flex;gap:16px;margin-top:28px;padding:20px 22px;border-radius:18px;background:linear-gradient(150deg,#1A4237,#16362D);color:var(--ct);box-shadow:inset 0 0 0 1px rgba(212,175,55,.35)}
.s1 .note .ic{flex:none;color:var(--gb);margin-top:3px}
.s1 .sub-l{margin-top:28px;font:700 13px/1.3 Lato,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--gi)}
.s1 .spec{background:linear-gradient(180deg,#F8F5E9,#F3EEDD)}
.s1 .grid3{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:28px}
.s1 .card{position:relative;padding:34px 30px 26px;border-radius:22px;background:var(--iv);box-shadow:var(--soft);transition:transform .35s,box-shadow .35s}
.s1 .card:hover{transform:translateY(-4px);box-shadow:var(--glow),0 24px 40px -16px rgba(22,54,45,.18)}
.s1 .card::before,.s1 .card::after{content:'';position:absolute;width:26px;height:26px;border:1px solid #C9982A;opacity:.7}
.s1 .card::before{top:12px;left:12px;border-right:0;border-bottom:0;border-top-left-radius:10px}
.s1 .card::after{bottom:12px;right:12px;border-left:0;border-top:0;border-bottom-right-radius:10px}
.s1 .ico{width:66px;height:66px;padding:2px;box-shadow:0 8px 20px -8px rgba(170,130,10,.6)}
.s1 .ico>span{width:100%;height:100%;display:grid;place-items:center;background:radial-gradient(circle at 40% 30%,#1F4A3E,#0E2922);color:var(--gb);box-shadow:inset 0 0 0 4px #16362D,inset 0 0 0 5px rgba(242,210,122,.45)}
.s1 .card h3{font-size:23px;font-weight:700;color:var(--g);margin-top:22px}
.s1 .card p{color:var(--mu);margin-top:10px;font-size:16px}
.s1 .card .no{display:flex;align-items:center;gap:12px;margin-top:22px;font:italic 500 18px/1 'Cormorant Garamond',serif;color:var(--gi)}
.s1 .card .no::after{content:'';flex:1;height:1px;background:linear-gradient(90deg,rgba(212,175,55,.6),transparent)}
.s1 .dark{background:radial-gradient(700px 500px at 85% 20%,rgba(212,175,55,.1),transparent 70%),linear-gradient(170deg,#16362D,#0E2922);color:var(--ct)}
.s1 .dark .kick{color:var(--gb)}
.s1 .dark .h2{color:#FBF8EE}
.s1 .dark .h2 em{color:var(--gb)}
.s1 .dark .dv svg{color:var(--gb)}
.s1 .cst-g{display:grid;grid-template-columns:1.15fr .85fr;gap:72px;align-items:center}
.s1 .cst-g p+p{margin-top:18px}
.s1 .cst-g .first{font:500 23px/1.5 'Cormorant Garamond',serif;color:#FBF8EE}
.s1 .medal{position:absolute;left:-34px;bottom:34px;width:128px;height:128px;padding:3px;box-shadow:0 20px 40px -12px rgba(0,0,0,.6)}
.s1 .medal>div{width:100%;height:100%;display:grid;place-items:center;text-align:center;background:radial-gradient(circle at 50% 30%,#1F4A3E,#0E2922);box-shadow:inset 0 0 0 5px #0E2922,inset 0 0 0 6px rgba(242,210,122,.5)}
.s1 .medal small{display:block;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:var(--ch)}
.s1 .medal strong{display:block;font:600 34px/1 'Cormorant Garamond',serif;color:var(--gb)}
.s1 .dark .frame::before{border-color:rgba(242,210,122,.45)}
.s1 .sys{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:60px 28px;margin-top:96px}
.s1 .trio,.s1 .sys{grid-template-columns:1fr;max-width:620px;margin-inline:auto}@media (min-width:900px){.s1 .trio,.s1 .sys{grid-template-columns:repeat(3,minmax(0,1fr));max-width:none}}
.s1 .sy{position:relative;text-align:center;padding:62px 28px 32px;border-radius:22px;background:linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,.025));box-shadow:inset 0 0 0 1px rgba(212,175,55,.35),0 0 30px rgba(212,175,55,.06)}
.s1 .sy .ico{position:absolute;top:-33px;left:calc(50% - 33px)}
.s1 .sy h3{font-size:23px;font-weight:600;color:var(--gb)}
.s1 .sy p{margin-top:10px;font-size:16px;color:#E9E4D3}
.s1 .dur{display:inline-flex;align-items:center;gap:10px;margin-top:20px;padding:10px 20px;border-radius:999px;background:var(--g);color:var(--gb);font-weight:700;font-size:15px;letter-spacing:.06em;box-shadow:inset 0 0 0 1px rgba(242,210,122,.5)}
.s1 .steps{display:grid;grid-template-columns:repeat(3,1fr);gap:32px;position:relative;counter-reset:st}
.s1 .steps::before{content:'';position:absolute;top:40px;left:16%;right:16%;height:1px;background:linear-gradient(90deg,transparent,#C9982A 15%,#C9982A 85%,transparent)}
.s1 .step{text-align:center;position:relative}
.s1 .step .ring{width:80px;height:80px;margin:0 auto;padding:3px;box-shadow:0 10px 24px -8px rgba(170,130,10,.55)}
.s1 .step .ring>span{width:100%;height:100%;display:grid;place-items:center;background:var(--iv);font:600 34px/1 'Cormorant Garamond',serif;color:var(--g);box-shadow:inset 0 0 0 5px var(--iv),inset 0 0 0 6px rgba(212,175,55,.55)}
.s1 .step h3{font-size:23px;font-weight:700;color:var(--g);margin-top:20px}
.s1 .step p{color:var(--mu);margin-top:8px;font-size:16px;max-width:320px;margin-inline:auto}
.s1 .expect{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:0;margin-top:64px;border-radius:26px;overflow:hidden;background:var(--iv);box-shadow:var(--glow),0 30px 60px -30px rgba(14,41,34,.3)}
.s1 .expect img{width:100%;height:100%;aspect-ratio:16/9;object-fit:cover}
.s1 .expect .tx{padding:48px 46px;display:flex;flex-direction:column;justify-content:center}
.s1 .expect h3{font-size:23px;font-weight:600;color:var(--g)}
.s1 .expect p{margin:14px 0 26px;color:var(--ink)}
.s1 .expect .btn{align-self:flex-start}
.s1 .couns{background:var(--iv)}
.s1 .dbl{position:relative;padding:60px 56px;border-radius:30px;background:radial-gradient(500px 300px at 0% 0%,rgba(243,229,171,.35),transparent 70%),linear-gradient(180deg,#FFFDF7,#FAF5E6);box-shadow:inset 0 0 0 1px rgba(201,152,42,.7),inset 0 0 0 8px #FFFDF7,inset 0 0 0 9px rgba(212,175,55,.4),0 30px 60px -32px rgba(14,41,34,.3)}
.s1 .dbl-g{display:grid;grid-template-columns:1.1fr .9fr;gap:56px}
.s1 .dbl p.b{margin-top:16px}
.s1 .dbl .btn{margin-top:30px}
.s1 .lists h3{font-size:22px;font-weight:700;color:var(--g);margin-bottom:12px}
.s1 .lists ul+h3{margin-top:28px}
.s1 .lists li{display:flex;gap:12px;align-items:center;padding:8px 0}
.s1 .lists li .ic{flex:none;color:#9A7414}
.s1 .price{background:radial-gradient(800px 400px at 50% 0%,rgba(243,229,171,.45),transparent 70%),var(--cr)}
.s1 .pgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;align-items:stretch}
.s1 .pc{position:relative;display:flex;flex-direction:column;padding:40px 32px 34px;border-radius:26px;background:var(--iv);box-shadow:var(--soft)}
.s1 .pc h3{font-size:23px;font-weight:700;color:var(--g)}
.s1 .pc .sb{font:italic 500 19px/1.3 'Cormorant Garamond',serif;color:var(--gi);margin-top:4px}
.s1 .pc .amt{font:600 52px/1 'Cormorant Garamond',serif;color:var(--g);margin:22px 0 4px;display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 10px}
.s1 .pc .amt small{font:700 13px/1 Lato,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--mu)}
.s1 .pc .rule{height:1px;margin:18px 0;background:linear-gradient(90deg,rgba(212,175,55,.7),transparent)}
.s1 .pc p{color:var(--mu);font-size:16px;flex:1}
.s1 .pc .btn{margin-top:26px;width:100%}
.s1 .pc.feat{background:radial-gradient(400px 260px at 50% 0%,rgba(212,175,55,.18),transparent 70%),linear-gradient(170deg,#1A4237,#16362D 60%,#0E2922);box-shadow:inset 0 0 0 1px rgba(242,210,122,.6),0 0 30px rgba(212,175,55,.18),0 30px 60px -24px rgba(14,41,34,.55);transform:translateY(-14px)}
.s1 .pc.feat h3{color:#FBF8EE}
.s1 .pc.feat .amt{color:var(--gb)}
.s1 .pc.feat .amt small,.s1 .pc.feat p{color:#E9E4D3}
.s1 .pc.feat .rule{background:linear-gradient(90deg,rgba(242,210,122,.7),transparent)}
.s1 .tag{position:absolute;top:-14px;right:26px;padding:7px 16px;border-radius:999px;background:var(--goldgrad);color:var(--gd);font-weight:700;font-size:13px;letter-spacing:.12em;text-transform:uppercase;box-shadow:0 6px 16px -6px rgba(170,130,10,.6)}
.s1 .home{display:grid;grid-template-columns:auto 1fr 1.3fr;gap:30px;align-items:center;margin-top:56px;padding:34px 38px;border-radius:24px;background:var(--iv);box-shadow:var(--glow)}
.s1 .home h3{font-size:23px;font-weight:700;color:var(--g)}
.s1 .home p{color:var(--mu);margin-top:6px;font-size:16px}
.s1 .home li{display:flex;gap:12px;padding:5px 0;font-size:16px}
.s1 .home li::before{content:'';flex:none;width:7px;height:7px;margin-top:10px;background:var(--goldgrad);transform:rotate(45deg)}
.s1 .pnote{text-align:center;margin-top:28px;font:italic 500 19px/1.5 'Cormorant Garamond',serif;color:var(--mu)}
.s1 .about{background:linear-gradient(160deg,#F8F5E9,#F1E8CF)}
.s1 .ab-g{display:grid;grid-template-columns:.8fr 1.2fr;gap:80px;align-items:center}
.s1 .cap{position:relative;width:min(380px,100%);margin-inline:auto}
.s1 .cap .ring{border-radius:999px;padding:10px;box-shadow:0 40px 70px -30px rgba(14,41,34,.55)}
.s1 .cap .ring>div{border-radius:999px;padding:8px;background:var(--iv);box-shadow:inset 0 0 0 1px rgba(201,152,42,.6)}
.s1 .cap img{width:100%;aspect-ratio:2/3;object-fit:cover;border-radius:999px}
.s1 .cap::before{content:'';position:absolute;inset:-16px;border-radius:999px;border:1px solid rgba(201,152,42,.45)}
.s1 .quote{position:relative;margin:30px 0;padding:6px 0 6px 30px;font:italic 500 clamp(23px,2.6vw,29px)/1.4 'Cormorant Garamond',serif;color:var(--g)}
.s1 .quote::before{content:'';position:absolute;left:0;top:0;bottom:0;width:2px;background:linear-gradient(180deg,#F7E3A0,#C9982A,#F7E3A0)}
.s1 .creds{display:grid;grid-template-columns:1fr 1fr;gap:4px 28px;margin-top:8px}
.s1 .creds li{display:flex;gap:12px;padding:8px 0;font-size:16px;border-bottom:1px solid rgba(212,175,55,.22)}
.s1 .creds li::before{content:'';flex:none;width:7px;height:7px;margin-top:10px;background:var(--goldgrad);transform:rotate(45deg)}
.s1 .sign{display:flex;align-items:center;gap:16px;margin-top:30px}
.s1 .sign .ring{flex:none;width:58px;height:58px}
.s1 .sign .ring img{width:100%;height:100%;object-fit:cover;border:2px solid var(--gd)}
.s1 .sign b{display:block;font:600 24px/1.1 'Cormorant Garamond',serif;color:var(--g)}
.s1 .sign span{display:block;font-size:15px;color:var(--mu)}
.s1 .rev{position:relative;max-width:860px;margin:40px auto 0;text-align:center;padding:66px 54px 44px;border-radius:28px;background:var(--iv);box-shadow:var(--glow),0 30px 60px -32px rgba(14,41,34,.3)}
.s1 .rev .ico{position:absolute;top:-33px;left:calc(50% - 33px)}
.s1 .rev blockquote{margin:0;font:italic 500 clamp(23px,2.8vw,30px)/1.45 'Cormorant Garamond',serif;color:var(--g)}
.s1 .rev cite{display:block;margin-top:22px;font-style:normal;font-weight:700;font-size:14px;letter-spacing:.1em;text-transform:uppercase;color:var(--mu)}
.s1 .shots{display:flex;gap:24px;overflow-x:auto;scroll-snap-type:x mandatory;padding:12px 6px 26px;margin-top:64px;scrollbar-width:thin;scrollbar-color:#C9982A transparent}
.s1 .shot{flex:0 0 min(270px,78%);scroll-snap-align:start;margin:0}
.s1 .shot .fr{padding:8px;border-radius:22px;background:var(--iv);box-shadow:var(--soft)}
.s1 .shot img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:16px}
.s1 .shot figcaption{display:flex;align-items:center;justify-content:center;gap:10px;margin-top:14px;font:600 20px/1.2 'Cormorant Garamond',serif;color:var(--g);text-align:center}
.s1 .shot figcaption::before,.s1 .shot figcaption::after{content:'';width:5px;height:5px;background:#C9982A;transform:rotate(45deg)}
.s1 .hint{text-align:center;font-size:14px;color:var(--mu);letter-spacing:.06em}
.s1 .collab{background:var(--iv)}
.s1 .collab .card{background:linear-gradient(180deg,#FFFDF7,#FBF7EA)}
.s1 .ribbon{display:grid;grid-template-columns:repeat(3,1fr);margin-top:56px;border-radius:24px;overflow:hidden;background:linear-gradient(165deg,#16362D,#0E2922);box-shadow:inset 0 0 0 1px rgba(212,175,55,.45)}
.s1 .rb{position:relative;padding:34px 32px;color:#E9E4D3}
.s1 .rb+.rb::before{content:'';position:absolute;left:0;top:24px;bottom:24px;width:1px;background:linear-gradient(180deg,transparent,rgba(242,210,122,.55),transparent)}
.s1 .rb em{font:italic 600 40px/1 'Cormorant Garamond',serif;color:var(--gb)}
.s1 .rb h3{font-size:23px;font-weight:600;color:#FBF8EE;margin:10px 0 6px}
.s1 .rb p{font-size:16px}
.s1 .cta-c{text-align:center;margin-top:40px}
.s1 .contact{text-align:center}
.s1 .contact .big{width:150px;height:150px;margin:0 auto 26px;padding:6px;box-shadow:0 0 50px rgba(212,175,55,.3)}
.s1 .contact .big img{width:100%;height:100%;object-fit:cover;border:4px solid var(--gd)}
.s1 .contact .tg{font:italic 500 24px/1.4 'Cormorant Garamond',serif;color:var(--ch);margin-top:8px}
.s1 .contact .acts{justify-content:center}
.s1 .cards4{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,380px),1fr));gap:20px;max-width:940px;margin:56px auto 0;text-align:left}
.s1 .cc{display:flex;align-items:center;gap:16px;padding:20px;border-radius:18px;background:#1C3F35;box-shadow:inset 0 0 0 1px rgba(212,175,55,.35);text-decoration:none;transition:box-shadow .3s,transform .3s;min-width:0}
.s1 .cc:hover{transform:translateY(-3px);box-shadow:inset 0 0 0 1px rgba(242,210,122,.75),0 0 24px rgba(212,175,55,.2)}
.s1 .cc .ico{flex:none;width:52px;height:52px}
.s1 .cc small{display:block;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:var(--gb)}
.s1 .cc b{display:block;font-weight:700;color:#E9E4D3;font-size:16px;overflow-wrap:anywhere}
.s1 .cc div{min-width:0}
.s1 .contact .locs{justify-content:center;margin-top:40px}
.s1 .foot{background:#0E2922;color:#D9D3BF;position:relative;padding:64px 0 30px}
.s1 .foot::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,#AA820A,#F7E3A0,#D4AF37,#F7E3A0,#AA820A)}
.s1 .fg{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:48px}
.s1 .fg h4{margin:0 0 14px;font:700 13px/1.3 Lato,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--gb)}
.s1 .fg a{display:flex;align-items:center;gap:10px;padding:6px 0;text-decoration:none;font-size:16px;min-height:44px}
.s1 .fg a .ic,.s1 .fg li .ic{color:var(--gb);flex:none}
.s1 .fg a:hover{color:var(--gb)}
.s1 .fg h4.mt{margin-top:22px}
.s1 .fg li{display:flex;align-items:center;gap:10px;padding:6px 0}
.s1 .fb{display:flex;align-items:center;gap:14px}
.s1 .fb .ring{flex:none;width:64px;height:64px}
.s1 .fb .ring img{width:100%;height:100%;object-fit:cover;border:2px solid #0E2922}
.s1 .fb b{display:block;font:600 27px/1.1 'Cormorant Garamond',serif;color:var(--gb)}
.s1 .fb span{font-size:14px;color:#D9D3BF}
.s1 .ftag{margin-top:18px;font:italic 500 20px/1.4 'Cormorant Garamond',serif;color:var(--ch)}
.s1 .legal{margin-top:46px;padding-top:24px;border-top:1px solid rgba(212,175,55,.22);display:flex;flex-wrap:wrap;justify-content:space-between;gap:14px;font-size:14px;color:#C2BCA8}
.s1 .legal ul{display:flex;flex-wrap:wrap;gap:6px 20px}
@media (max-width:1080px){
  .s1 .nav{display:none}
  .s1 .menu{display:block}
  .s1 .expect{grid-template-columns:1fr;max-width:760px;margin-inline:auto}
  .s1 .expect img{height:auto;aspect-ratio:3/2}
}
@media (max-width:960px){
  .s1 .hero-g,.s1 .two,.s1 .cst-g,.s1 .ab-g,.s1 .dbl-g{grid-template-columns:1fr;gap:56px}
  .s1 .hero{padding:56px 0 140px;text-align:center}
  .s1 .hero p.d{margin-inline:auto}
  .s1 .hero .dv{justify-content:center;margin-inline:auto}
  .s1 .hero .dv span:first-child{display:block}
  .s1 .acts,.s1 .locs{justify-content:center}
  .s1 .por{width:min(360px,86%);margin-top:10px}
  .s1 .pgrid{grid-template-columns:1fr;max-width:520px;margin-inline:auto}
  .s1 .pc.feat{transform:none}
  .s1 .home{grid-template-columns:1fr;gap:16px}
  .s1 .medal{left:14px;bottom:20px}
  .s1 .fg{grid-template-columns:1fr 1fr}
  .s1 .fg>div:first-child{grid-column:1/-1}
}
@media (max-width:760px){
  .s1{font-size:16px}
  .s1 .sec{padding:60px 0}
  .s1 .helps{padding-top:64px}
  .s1 .head{margin-bottom:38px}
  .s1 .stats{margin-top:-96px}
  .s1 .stats .panel{grid-template-columns:1fr;gap:30px;padding:34px 20px}
  .s1 .stat+.stat::before{left:20%;right:20%;top:-15px;bottom:auto;width:auto;height:1px;background:linear-gradient(90deg,transparent,rgba(212,175,55,.6),transparent)}
  .s1 .stat .ring{width:124px;height:124px}
  .s1 .stat strong{font-size:38px}
  .s1 .steps{grid-template-columns:1fr;gap:36px}
  .s1 .steps::before{top:40px;bottom:40px;left:50%;right:auto;width:1px;height:auto;background:linear-gradient(180deg,transparent,rgba(201,152,42,.5),transparent)}
  .s1 .step{background:var(--cr);padding:6px 0}
  .s1 .expect .tx{padding:32px 24px}
  .s1 .dbl{padding:40px 24px}
  .s1 .creds{grid-template-columns:1fr}
  .s1 .ribbon{grid-template-columns:1fr}
  .s1 .rb+.rb::before{left:24px;right:24px;top:0;bottom:auto;width:auto;height:1px;background:linear-gradient(90deg,transparent,rgba(242,210,122,.55),transparent)}
  .s1 .rev{padding:58px 22px 34px}
  .s1 .pc{padding:36px 24px 28px}
  .s1 .home{padding:28px 22px}
  .s1 .cap{width:min(380px,100% - 36px)}
  .s1 .cc{padding:16px;gap:14px}
  .s1 .card{padding:30px 24px 22px}
  .s1 .fg{grid-template-columns:1fr}
  .s1 .legal{flex-direction:column}
  .s1 .frame{margin:0 12px 12px 0}
  .s1 .frame::before{inset:12px -12px -12px 12px}
  .s1 .frame.tall{width:min(440px,100% - 12px);margin:0 auto 12px}
  .s1 .seal{width:84px;height:84px;top:-22px}
}
@media (max-width:560px){
  .s1 .hd{height:72px;gap:10px}
  .s1 .hd>.btn{display:none}
  .s1 .brand .ring{width:44px;height:44px}
  .s1 .bn b{font-size:22px}
  .s1 .bn small{font-size:13px;letter-spacing:.08em}
  .s1 .acts .btn{flex:1 1 100%}
  .s1 .medal{width:104px;height:104px;bottom:20px}
  .s1 .medal strong{font-size:28px}
  .s1 .badge{padding:10px 16px}
  .s1 .btn{white-space:normal;text-align:center;line-height:1.25;padding:12px 22px}
  .s1 .dbl .btn{width:100%}
  .s1 .dbl{padding:36px 20px}
}
`,
  html: function (C, I) {
    var wa = 'href="' + C.whatsapp + '" target="_blank" rel="noopener"';
    var ig = 'href="' + C.instagramUrl + '" target="_blank" rel="noopener"';
    var dia = '<svg width="96" height="14" viewBox="0 0 96 14" aria-hidden="true"><path d="M2 7h26M68 7h26" stroke="currentColor" stroke-width=".8" opacity=".6"/><path d="M32 7l3-3 3 3-3 3z" fill="currentColor"/><path d="M58 7l3-3 3 3-3 3z" fill="currentColor"/><path d="M48 1l6 6-6 6-6-6z" fill="none" stroke="currentColor" stroke-width="1.1"/><path d="M48 4.5l2.5 2.5-2.5 2.5-2.5-2.5z" fill="currentColor"/></svg>';
    var dv = function (cls) { return '<div class="dv' + (cls ? ' ' + cls : '') + '" aria-hidden="true"><span></span>' + dia + '<span></span></div>'; };
    var ring = function (inner, cls) { return '<div class="ring ' + (cls || '') + '">' + inner + '</div>'; };
    var ico = function (name, size) { return ring('<span>' + I(name, size || 28, 1.5) + '</span>', 'ico'); };
    var logo = function (cls) { return ring('<img src="' + C.logo + '" alt="CST with Narayni logo" width="600" height="600" loading="lazy">', cls || ''); };
    var head = function (kick, title, lead) {
      return '<div class="head"><span class="kick">' + kick + '</span><h2 class="h2">' + title + '</h2>' + dv() + (lead ? '<p class="lead">' + lead + '</p>' : '') + '</div>';
    };
    var nav = [['s1-cst', 'About CST'], ['s1-specialities', 'Specialities'], ['s1-session', 'Sessions'], ['s1-pricing', 'Pricing'], ['s1-about', 'About'], ['s1-stories', 'Stories']];
    var locs = '<div class="locs">' + I('pin', 18) + C.locations.map(function (l, i) { return (i ? '<i aria-hidden="true"></i>' : '') + '<span>' + l + '</span>'; }).join('') + '</div>';
    var P = C.photos;
    var sysIcons = ['nerve', 'drop', 'web'];
    var pr = C.pricing.items;

    return '<div class="s1">' +
        '<header class="top"><div class="wrap hd">' +
      '<a class="brand" href="#s1-top">' + logo() + '<span class="bn"><b>' + C.brand + '</b><small>' + C.role + '</small></span></a>' +
      '<nav class="nav" aria-label="Main">' + nav.map(function (n) { return '<a href="#' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<a class="btn btn-gold" ' + wa + '>Book a session</a>' +
      '<details class="menu" data-menu><summary aria-label="Open menu"><span></span></summary><div class="panel">' +
        nav.map(function (n) { return '<a href="#' + n[0] + '">' + n[1] + '</a>'; }).join('') + '<a href="#s1-contact">Contact</a>' +
        '<a class="btn btn-gold" ' + wa + '>Book a session</a></div></details>' +
    '</div></header>' +

        '<section class="hero" id="s1-top"><div class="wrap hero-g">' +
      '<div>' +
        '<span class="pill">' + I('leaf', 18) + C.tagline + '</span>' +
        '<h1>' + C.hero.t1 + ' <em>' + C.hero.t2 + '</em></h1>' +
        dv() +
        '<p class="d">' + C.hero.desc + '</p>' +
        '<div class="acts"><a class="btn btn-gold" ' + wa + '>' + I('whatsapp', 18) + 'Book a session</a><a class="btn btn-line" href="#s1-about">Meet Narayni</a></div>' +
        locs +
      '</div>' +
      '<div class="por"><div class="halo" aria-hidden="true"><b></b><b></b><b></b><b></b></div>' +
        '<div class="ring"><div class="inner"><img src="' + C.about.photo + '" alt="' + C.about.photoAlt + '" width="746" height="734" loading="lazy"></div></div>' +
        '<div class="badge"><b>' + C.title + '</b><span lang="mr">' + C.taglineMr + '</span></div>' +
      '</div>' +
    '</div></section>' +

        '<div class="stats"><div class="wrap"><div class="panel">' +
      C.stats.map(function (s) { return '<div class="stat">' + ring('<div><strong>' + s.v + '</strong></div>') + '<p>' + s.l + '</p></div>'; }).join('') +
    '</div></div></div>' +

    /* how CST helps */
    '<section class="sec helps" id="s1-helps"><div class="wrap two">' +
      '<div class="frame">' + '<img src="' + P[1].src + '" alt="' + P[1].alt + '" width="1024" height="683" style="object-position:' + P[1].pos + '" loading="lazy">' + logo('seal') + '</div>' +
      '<div>' +
        '<span class="kick">How CST Helps</span><h2 class="h2">Gentle relief for <em>body and mind</em></h2>' + dv('l') +
        '<ul class="ticks">' + C.cst.benefits.map(function (b) { return '<li>' + ring('<span>' + I('check', 18, 2) + '</span>', 'mini') + '<span><b>' + b + '</b></span></li>'; }).join('') + '</ul>' +
        '<p class="sub-l">Everyday benefits</p>' +
        '<div class="chips">' + C.cst.chips.map(function (c) { return '<span class="chip">' + c + '</span>'; }).join('') + '</div>' +
        '<div class="note">' + I('shield', 24) + '<p>' + C.cst.note + '</p></div>' +
      '</div>' +
    '</div></section>' +

        '<section class="sec spec" id="s1-specialities"><div class="wrap">' +
      head('How We Can Help You', C.specialties.title, C.specialties.desc) +
      '<div class="grid3">' + C.specialties.items.map(function (s, i) {
        return '<article class="card">' + ico(s.icon) + '<h3>' + s.t + '</h3><p>' + s.d + '</p><span class="no">0' + (i + 1) + '</span></article>';
      }).join('') + '</div>' +
    '</div></section>' +

    /* understanding CST */
    '<section class="sec dark" id="s1-cst"><div class="wrap">' +
      '<div class="cst-g">' +
        '<div><span class="kick">The Therapy</span><h2 class="h2">' + C.cst.title.replace('Craniosacral Therapy', '<em>Craniosacral Therapy</em>') + '</h2>' + dv('l') +
          '<p class="first">' + C.cst.p1 + '</p><p>' + C.cst.p2 + '</p>' +
          '<div class="acts"><a class="btn btn-gold" ' + wa + '>Ask Narayni</a></div></div>' +
        '<div class="frame tall">' + '<img src="' + P[4].src + '" alt="' + P[4].alt + '" width="683" height="1024" style="object-position:' + P[4].pos + '" loading="lazy">' +
          ring('<div><span><small>Roots in</small><strong>1929</strong></span></div>', 'medal') + '</div>' +
      '</div>' +
      '<div class="sys">' + C.cst.systems.map(function (s, i) { return '<article class="sy">' + ico(sysIcons[i]) + '<h3>' + s.t + '</h3><p>' + s.d + '</p></article>'; }).join('') + '</div>' +
    '</div></section>' +

        '<section class="sec" id="s1-session"><div class="wrap">' +
      '<div class="head"><span class="kick">What to Expect</span><h2 class="h2">Your session, <em>step by step</em></h2>' + dv() +
        '<span class="dur">' + I('clock', 18) + C.session.duration + '</span></div>' +
      '<div class="steps">' + C.session.steps.map(function (s, i) { return '<div class="step">' + ring('<span>' + (i + 1) + '</span>') + '<h3>' + s.t + '</h3><p>' + s.d + '</p></div>'; }).join('') + '</div>' +
      '<div class="expect"><img src="' + P[0].src + '" alt="' + P[0].alt + '" width="1024" height="683" style="object-position:' + P[0].pos + '" loading="lazy"><div class="tx">' +
        '<span class="kick">The Experience</span><h3>A calm, softly lit space</h3><p>' + C.session.expect + '</p>' +
        '<a class="btn btn-green" ' + wa + '>' + I('calendar', 18) + 'Plan your visit</a></div></div>' +
    '</div></section>' +

        '<section class="sec couns" id="s1-counselling"><div class="wrap"><div class="dbl"><div class="dbl-g">' +
      '<div><span class="kick">Online, One to One</span><h2 class="h2">' + C.counselling.title + '</h2>' + dv('l') +
        '<p>' + C.counselling.p1 + '</p><p class="b">' + C.counselling.p2 + '</p>' +
        '<a class="btn btn-green" ' + wa + '>' + I('video', 18) + 'Ask about counselling</a></div>' +
      '<div class="lists"><h3>Sessions can help with</h3><ul>' + C.counselling.helps.map(function (h) { return '<li>' + I('leaf', 20) + h + '</li>'; }).join('') + '</ul>' +
        '<h3>How it works</h3><ul>' + C.counselling.features.map(function (f, i) { return '<li>' + I(['video', 'shield', 'heart'][i], 20) + f + '</li>'; }).join('') + '</ul></div>' +
    '</div></div></div></section>' +

        '<section class="sec price" id="s1-pricing"><div class="wrap">' +
      head('Sessions & Fees', 'Simple, <em>transparent</em> pricing', '') +
      '<div class="pgrid">' + pr.map(function (p, i) {
        return '<article class="pc' + (i === 1 ? ' feat' : '') + '">' + (p.tag ? '<span class="tag">' + p.tag + '</span>' : '') +
          '<h3>' + p.t + '</h3>' + (p.sub ? '<p class="sb">' + p.sub + '</p>' : '') +
          '<div class="amt">' + p.p + '<small>per ' + (i === 0 ? 'call' : 'session') + '</small></div><div class="rule"></div>' +
          '<p>' + p.d + '</p><a class="btn ' + (i === 1 ? 'btn-gold' : 'btn-green') + '" ' + wa + '>' + p.cta + '</a></article>';
      }).join('') + '</div>' +
      '<div class="home">' + ico('home') + '<div><h3>' + C.pricing.home.t + '</h3><p>' + C.pricing.home.d + '</p></div><ul>' +
        C.pricing.home.pts.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' +
      '<p class="pnote">' + C.pricing.note + '</p>' +
    '</div></section>' +

        '<section class="sec about" id="s1-about"><div class="wrap ab-g">' +
      '<div class="cap"><div class="ring"><div><img src="' + P[3].src + '" alt="' + P[3].alt + '" width="683" height="1024" style="object-position:' + P[3].pos + '" loading="lazy"></div></div></div>' +
      '<div><span class="kick">Meet Narayni</span><h2 class="h2">' + C.about.title + '</h2>' + dv('l') +
        '<p>' + C.about.bio + '</p>' +
        '<blockquote class="quote">' + C.about.quote + '</blockquote>' +
        '<ul class="creds">' + C.about.creds.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul>' +
        '<div class="sign">' + logo() + '<div><b>' + C.name + '</b><span>' + C.pacific + '</span></div></div>' +
      '</div>' +
    '</div></section>' +

        '<section class="sec" id="s1-stories"><div class="wrap">' +
      head('Client Stories', 'Words from <em>our clients</em>', '') +
      '<figure class="rev">' + ico('quote') + '<blockquote>' + C.review.q + '</blockquote><cite>' + C.review.who + '</cite></figure>' +
      '<div class="shots" role="list" aria-label="Client messages">' + C.reviewImgs.map(function (r) {
        return '<figure class="shot" role="listitem"><div class="fr"><img src="' + r.src + '" alt="' + r.alt + '" width="600" height="600" loading="lazy"></div><figcaption>' + r.t + '</figcaption></figure>';
      }).join('') + '</div>' +
      '<p class="hint">Swipe to read more client messages</p>' +
    '</div></section>' +

        '<section class="sec collab" id="s1-collab"><div class="wrap">' +
      head('Partnerships', C.collab.title, C.collab.desc) +
      '<div class="grid3 trio">' + C.collab.main.map(function (m, i) {
        return '<article class="card">' + ico(['users', 'building', 'handshake'][i]) + '<h3>' + m.t + '</h3><p>' + m.d + '</p></article>';
      }).join('') + '</div>' +
      '<div class="ribbon">' + C.collab.steps.map(function (s, i) { return '<div class="rb"><em>0' + (i + 1) + '</em><h3>' + s.t + '</h3><p>' + s.d + '</p></div>'; }).join('') + '</div>' +
      '<div class="cta-c"><a class="btn btn-green" ' + wa + '>' + I('handshake', 18) + 'Start a conversation</a></div>' +
    '</div></section>' +

        '<section class="sec dark contact" id="s1-contact"><div class="wrap">' +
      logo('big') +
      '<span class="kick">Get in Touch</span><h2 class="h2">Book your <em>session</em></h2>' + dv() +
      '<p class="tg">' + C.tagline + '</p>' +
      '<div class="acts"><a class="btn btn-gold" ' + wa + '>' + I('whatsapp', 18) + 'WhatsApp Narayni</a><a class="btn btn-line" href="' + C.tel + '">' + I('phone', 18) + 'Call now</a></div>' +
      '<div class="cards4">' +
        '<a class="cc" href="' + C.tel + '">' + ico('phone', 22) + '<div><small>Phone</small><b>' + C.phone + '</b></div></a>' +
        '<a class="cc" ' + wa + '>' + ico('whatsapp', 22) + '<div><small>WhatsApp</small><b>' + C.phone + '</b></div></a>' +
        '<a class="cc" href="' + C.mailto + '">' + ico('mail', 22) + '<div><small>Email</small><b>' + C.email + '</b></div></a>' +
        '<a class="cc" ' + ig + '>' + ico('instagram', 22) + '<div><small>Instagram</small><b>' + C.instagram + '</b></div></a>' +
      '</div>' + locs +
    '</div></section>' +

        '<footer class="foot"><div class="wrap"><div class="fg">' +
      '<div><div class="fb">' + logo() + '<div><b>' + C.brand + '</b><span>' + C.title + '</span></div></div><p class="ftag">' + C.tagline + ' ' + C.subtitle + '.</p></div>' +
      '<div><h4>Contact</h4>' +
        '<a href="' + C.tel + '">' + I('phone', 18) + C.phone + '</a>' +
        '<a ' + wa + '>' + I('whatsapp', 18) + 'WhatsApp</a>' +
        '<a href="' + C.mailto + '">' + I('mail', 18) + C.email + '</a>' +
        '<a ' + ig + '>' + I('instagram', 18) + C.instagram + '</a></div>' +
      '<div><h4>Locations</h4><ul>' + C.locations.map(function (l) { return '<li>' + I('pin', 18) + l + '</li>'; }).join('') + '</ul><h4 class="mt">Online</h4><ul><li>' + I('globe', 18) + C.web + '</li></ul></div>' +
    '</div><div class="legal"><ul>' + C.policies.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul><span>© 2026 CST with Narayni</span></div></div></footer>' +
    '</div>';
  }
};
