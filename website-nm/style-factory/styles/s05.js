window.STYLES = window.STYLES || {};
window.STYLES[5] = {
  name: 'Art Deco Frame',
  fonts: 'Cinzel:wght@400;500;600;700&family=Lora:ital,wght@0,400;0,500;0,600;1,400;1,500',
  page: '#0E2922',
  checks: [
    ['#1E2E28', '#F3EEDC', 'body text on cream'],
    ['#1E2E28', '#F8F5E9', 'body text on ivory'],
    ['#46544E', '#F3EEDC', 'muted text on cream'],
    ['#46544E', '#F8F5E9', 'muted text on ivory'],
    ['#16362D', '#F3EEDC', 'headings on cream'],
    ['#16362D', '#F8F5E9', 'headings on ivory'],
    ['#7A5C0A', '#F3EEDC', 'deep gold labels on cream'],
    ['#7A5C0A', '#F8F5E9', 'deep gold labels on ivory'],
    ['#7A5C0A', '#FFFDF6', 'deep gold labels on white panel'],
    ['#1E2E28', '#FFFDF6', 'body text on white panel'],
    ['#16362D', '#FFFDF6', 'headings on white panel'],
    ['#F3E5AB', '#16362D', 'champagne headings on green'],
    ['#F3E5AB', '#0E2922', 'champagne on deep green'],
    ['#F3E5AB', '#0A211B', 'champagne on darkest green'],
    ['#E6E1CE', '#16362D', 'body text on green'],
    ['#E6E1CE', '#0E2922', 'body text on deep green'],
    ['#E6E1CE', '#1B4136', 'body text on tile top'],
    ['#E6E1CE', '#0A211B', 'footer text'],
    ['#D4AF37', '#16362D', 'gold labels on green'],
    ['#D4AF37', '#0E2922', 'gold labels on deep green'],
    ['#D4AF37', '#0A211B', 'gold labels on darkest green'],
    ['#D4AF37', '#1B4136', 'gold numerals on tile top'],
    ['#F3E5AB', '#1B4136', 'champagne titles on tile top'],
    ['#F7E3A0', '#16362D', 'stat numeral gradient stop 1'],
    ['#D4AF37', '#16362D', 'stat numeral gradient stop 2'],
    ['#0E2922', '#F7E3A0', 'gold button text stop 1'],
    ['#0E2922', '#E3BC4A', 'gold button text stop 2'],
    ['#0E2922', '#C9982A', 'gold button text stop 3'],
    ['#F3E5AB', '#16362D', 'ghost button text on green'],
    ['#16362D', '#F3EEDC', 'outline button text on cream'],
    ['#16362D', '#EFE5C4', 'chip text on chip fill'],
    ['#C9C3AE', '#0A211B', 'legal footer text', 4.5],
    ['#F8F5E9', '#16362D', 'ivory text on green'],
    ['#F3E5AB', '#245243', 'champagne on featured ticket'],
    ['#E6E1CE', '#245243', 'body on featured ticket'],
    ['#46544E', '#FFFDF6', 'muted text on white panel'],
    ['#0E2922', '#D4AF37', 'tag text on metal mid'],
    ['#E6E1CE', '#123029', 'body text on tile bottom'],
    ['#F3E5AB', '#123029', 'champagne on tile bottom']
  ],
  css: `
.s5{--g:#16362D;--gd:#0E2922;--gx:#0A211B;--gold:#D4AF37;--gold2:#AA820A;--champ:#F3E5AB;--cream:#F3EEDC;--ivory:#F8F5E9;--ink:#1E2E28;--muted:#46544E;--dgold:#7A5C0A;--metal:linear-gradient(135deg,#F7E3A0 0%,#E3BC4A 48%,#C9982A 100%);--rule:linear-gradient(90deg,transparent,#D4AF37 18%,#F3E5AB 50%,#D4AF37 82%,transparent);
  font-family:'Lora',Georgia,serif;font-size:17px;line-height:1.7;color:var(--ink);background:var(--cream);overflow-x:clip}
.s5 *,.s5 *::before,.s5 *::after{box-sizing:border-box}
.s5 img{max-width:100%;display:block}
.s5 a{color:inherit}
.s5 h1,.s5 h2,.s5 h3{font-family:'Cinzel',Georgia,serif;font-weight:600;margin:0;overflow-wrap:break-word;text-wrap:balance;letter-spacing:.04em}
.s5 h2{font-size:clamp(26px,4.2vw,40px);line-height:1.2;color:var(--g)}
.s5 h3{font-size:20px;line-height:1.3}
.s5 p{margin:0 0 1em}
.s5 .wrap{width:min(1160px,100% - 40px);margin-inline:auto}
.s5 .sec{padding:56px 0;position:relative}
.s5 .label{font-family:'Cinzel',serif;font-size:13px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--dgold);margin:0 0 12px}
.s5 .dark .label{color:var(--gold)}
.s5 .head{text-align:center;max-width:720px;margin:0 auto 44px}
.s5 .head p.intro{color:var(--muted);margin:18px auto 0;max-width:640px}
.s5 .dark .head p.intro{color:#E6E1CE}
.s5 .dd{display:block;width:150px;height:12px;margin:18px auto 0;color:var(--gold2)}
.s5 .dark .dd{color:var(--gold)}
.s5 .fanrule{display:flex;align-items:center;gap:14px;max-width:420px;margin:20px auto 0;color:var(--gold2)}
.s5 .dark .fanrule{color:var(--gold)}
.s5 .fanrule::before,.s5 .fanrule::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,transparent,currentColor)}
.s5 .fanrule::after{background:linear-gradient(270deg,transparent,currentColor)}
.s5 .fanrule.left{margin:20px 0 26px;max-width:260px}
.s5 .fanrule svg{width:56px;height:30px;flex:none}
.s5 .dark{background:radial-gradient(120% 80% at 50% 0%,#1D4639 0%,#16362D 45%,#0E2922 100%);color:#E6E1CE}
.s5 .dark h2,.s5 .dark h3{color:var(--champ)}
.s5 .dark>.wrap,.s5 .hero>.wrap{position:relative}
.s5 .burst{position:absolute;inset:0;pointer-events:none;background:repeating-conic-gradient(from -90deg at 50% 0%,rgba(212,175,55,.075) 0deg 2.5deg,transparent 2.5deg 9deg);-webkit-mask:radial-gradient(85% 75% at 50% 0%,#000 0%,transparent 75%);mask:radial-gradient(85% 75% at 50% 0%,#000 0%,transparent 75%)}
.s5 .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:48px;padding:0 26px;font-family:'Cinzel',serif;font-size:14px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;text-decoration:none;white-space:nowrap;border-radius:0;transition:transform .25s ease,box-shadow .25s ease,background .25s ease}
.s5 .btn-gold{background:var(--metal);color:#0E2922;border:1px solid #B8892A;box-shadow:inset 0 1px 0 rgba(255,255,255,.6),inset 0 -2px 0 rgba(120,85,10,.25),0 6px 18px rgba(170,130,10,.28);clip-path:polygon(8px 0,calc(100% - 8px) 0,100% 8px,100% calc(100% - 8px),calc(100% - 8px) 100%,8px 100%,0 calc(100% - 8px),0 8px)}
.s5 .btn-gold:hover{transform:translateY(-2px);background:linear-gradient(135deg,#FBEDBE 0%,#EBC95E 48%,#D4A635 100%)}
.s5 .btn-ghost{color:var(--champ);border:1px solid rgba(212,175,55,.7);box-shadow:inset 0 0 0 3px #16362D,inset 0 0 0 4px rgba(212,175,55,.35);background:transparent}
.s5 .btn-ghost:hover{background:rgba(212,175,55,.12)}
.s5 .btn-line{color:var(--g);border:1px solid var(--gold2);box-shadow:inset 0 0 0 3px var(--cream),inset 0 0 0 4px rgba(170,130,10,.45)}
.s5 .btn-line:hover{background:#EFE5C4}
.s5 .btns{display:flex;flex-wrap:wrap;gap:14px;justify-content:center}

.s5 .hd{background:linear-gradient(180deg,#0E2922,#0A211B);position:relative;z-index:20;border-bottom:1px solid var(--gold);box-shadow:0 3px 0 -1px #0A211B,0 4px 0 -1px rgba(170,130,10,.8)}
.s5 .hd-in{display:flex;align-items:center;gap:16px;min-height:76px}
.s5 .brand{display:flex;align-items:center;gap:12px;text-decoration:none;min-width:0;flex:1}
.s5 .brand img{width:46px;height:46px;border-radius:50%;flex:none;box-shadow:0 0 0 1px var(--gold),0 0 0 4px #0E2922,0 0 0 5px rgba(212,175,55,.45)}
.s5 .brand span{display:block;min-width:0;font-family:'Cinzel',serif;font-weight:600;font-size:16px;letter-spacing:.08em;color:var(--champ);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase}
.s5 .brand small{display:block;font-family:'Lora',serif;font-style:italic;font-size:13px;letter-spacing:0;text-transform:none;color:#E6E1CE}
.s5 .nav{display:none;gap:26px}
.s5 .nav a{font-family:'Cinzel',serif;font-size:13px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:#E6E1CE;text-decoration:none;padding:8px 0;position:relative}
.s5 .nav a::after{content:"";position:absolute;left:50%;right:50%;bottom:2px;height:1px;background:var(--gold);transition:left .25s,right .25s}
.s5 .nav a:hover{color:var(--champ)}
.s5 .nav a:hover::after{left:0;right:0}
.s5 .hd-book{display:none;min-height:44px;padding:0 18px;font-size:13px}
.s5 .menu{position:relative;flex:none}
.s5 .menu summary{list-style:none;cursor:pointer;width:46px;height:46px;display:grid;place-items:center;color:var(--champ);border:1px solid rgba(212,175,55,.6);box-shadow:inset 0 0 0 3px #0E2922,inset 0 0 0 4px rgba(212,175,55,.3)}
.s5 .menu summary::-webkit-details-marker{display:none}
.s5 .menu[open] summary{background:rgba(212,175,55,.14)}
.s5 .menu-panel{position:absolute;right:0;top:calc(100% + 12px);width:min(280px,calc(100vw - 40px));background:linear-gradient(180deg,#16362D,#0E2922);border:1px solid var(--gold);box-shadow:0 0 0 4px #0E2922,0 0 0 5px rgba(212,175,55,.4),0 24px 40px rgba(0,0,0,.4);padding:14px;display:grid;gap:2px}
.s5 .menu-panel a{font-family:'Cinzel',serif;font-size:14px;letter-spacing:.1em;text-transform:uppercase;color:#E6E1CE;text-decoration:none;padding:11px 10px;border-bottom:1px solid rgba(212,175,55,.18)}
.s5 .menu-panel a.btn{margin-top:10px;border-bottom:0;color:#0E2922;justify-content:center}

.s5 .hero{position:relative;padding:28px 0 56px;color:#E6E1CE}
.s5 .frame{position:relative;border:1px solid var(--gold);padding:46px 22px 50px;text-align:center}
.s5 .frame::before{content:"";position:absolute;inset:5px;border:1px solid var(--gold2);pointer-events:none}
.s5 .crn{position:absolute;width:46px;height:46px;color:var(--gold);pointer-events:none}
.s5 .crn.tl{top:-6px;left:-6px}
.s5 .crn.tr{top:-6px;right:-6px;transform:scaleX(-1)}
.s5 .crn.bl{bottom:-6px;left:-6px;transform:scaleY(-1)}
.s5 .crn.br{bottom:-6px;right:-6px;transform:scale(-1,-1)}
.s5 .pil{display:none}
.s5 .arch-wrap{position:relative;width:min(250px,72%);margin:0 auto 34px}
.s5 .arch-wrap .fan{position:absolute;left:50%;top:-34px;width:min(190%,calc(100vw - 64px));max-width:none;height:auto;transform:translateX(-50%);color:rgba(212,175,55,.5)}
.s5 .arch{position:relative;padding:7px;border:1px solid var(--gold);border-radius:999px 999px 0 0;background:linear-gradient(180deg,rgba(212,175,55,.18),rgba(14,41,34,.6))}
.s5 .arch .in{border:1px solid var(--gold2);border-radius:999px 999px 0 0;overflow:hidden;aspect-ratio:5/6}
.s5 .arch img{width:100%;height:100%;object-fit:cover;object-position:50% 30%}
.s5 .plinth{height:10px;margin:0 -14px;background:var(--metal);clip-path:polygon(6px 0,calc(100% - 6px) 0,100% 100%,0 100%)}
.s5 .plinth+.plinth{height:6px;margin:0 -24px;opacity:.75}
.s5 .hero .kick{font-family:'Cinzel',serif;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:var(--gold);margin:0 0 16px}
.s5 .hero h1{font-size:clamp(30px,6vw,58px);line-height:1.12;color:var(--ivory);font-weight:600;letter-spacing:.05em}
.s5 .hero h1 em{display:block;font-style:normal;background:linear-gradient(180deg,#F7E3A0 0%,#D4AF37 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.s5 .hero .tag{font-style:italic;font-size:20px;color:var(--champ);margin:18px 0 10px}
.s5 .hero .lead{max-width:620px;margin:0 auto 30px;color:#E6E1CE}
.s5 .hero .locs{display:flex;justify-content:center;flex-wrap:wrap;gap:6px 14px;margin:30px 0 0;font-family:'Cinzel',serif;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:var(--gold)}
.s5 .hero .locs span{display:inline-flex;align-items:center}
.s5 .hero .locs span+span::before{content:"";width:7px;height:7px;margin-right:14px;background:var(--gold2);transform:rotate(45deg)}

.s5 .plaques{padding:0 0 56px;background:linear-gradient(180deg,#0E2922 0,#0E2922 90px,var(--cream) 90px)}
.s5 .plq-row{display:grid;grid-template-columns:1fr;gap:22px}
.s5 .step{--a:10px;--b:20px;clip-path:polygon(0 var(--b),var(--a) var(--b),var(--a) var(--a),var(--b) var(--a),var(--b) 0,calc(100% - var(--b)) 0,calc(100% - var(--b)) var(--a),calc(100% - var(--a)) var(--a),calc(100% - var(--a)) var(--b),100% var(--b),100% calc(100% - var(--b)),calc(100% - var(--a)) calc(100% - var(--b)),calc(100% - var(--a)) calc(100% - var(--a)),calc(100% - var(--b)) calc(100% - var(--a)),calc(100% - var(--b)) 100%,var(--b) 100%,var(--b) calc(100% - var(--a)),var(--a) calc(100% - var(--a)),var(--a) calc(100% - var(--b)),0 calc(100% - var(--b)))}
.s5 .plq-sh{filter:drop-shadow(0 14px 22px rgba(14,41,34,.22))}
.s5 .plq{background:linear-gradient(160deg,#F3E5AB,#D4AF37 40%,#AA820A);padding:1px;height:100%}
.s5 .plq>div{background:linear-gradient(180deg,#1B4136,#16362D 55%,#0E2922);min-height:210px;padding:34px 26px 30px;text-align:center;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative}
.s5 .plq>div::before{content:"";position:absolute;inset:16px;border:1px solid rgba(212,175,55,.3);pointer-events:none}
.s5 .plq .fan{width:64px;height:34px;color:var(--gold);margin-bottom:12px}
.s5 .plq b{display:block;font-family:'Cinzel',serif;font-weight:700;font-size:clamp(40px,5vw,52px);line-height:1;background:linear-gradient(180deg,#F7E3A0,#D4AF37);-webkit-background-clip:text;background-clip:text;color:transparent;margin-bottom:14px}
.s5 .plq span{display:block;max-width:200px;font-size:16px;color:#E6E1CE;line-height:1.5}
.s5 .plq span::before{content:"";display:block;width:40px;height:1px;margin:0 auto 12px;background:var(--rule)}

.s5 .two{display:grid;gap:40px;align-items:center}
.s5 .sframe{position:relative;padding:10px;background:linear-gradient(160deg,#F3E5AB,#D4AF37 45%,#AA820A)}
.s5 .sframe>.in{background:var(--cream);padding:8px}
.s5 .sframe img{width:100%;height:auto;object-fit:cover;aspect-ratio:3/2}
.s5 .panel{background:#FFFDF6;border:1px solid var(--gold2);box-shadow:0 0 0 5px #FFFDF6,0 0 0 6px rgba(170,130,10,.55),0 22px 40px -18px rgba(22,54,45,.25);padding:30px 26px;margin:6px}
.s5 .dlist{list-style:none;margin:0;padding:0;display:grid;gap:14px}
.s5 .dlist li{position:relative;padding-left:30px}
.s5 .dlist li::before{content:"";position:absolute;left:4px;top:.55em;width:10px;height:10px;background:var(--metal);transform:rotate(45deg);box-shadow:0 0 0 2px #FFFDF6,0 0 0 3px rgba(170,130,10,.6)}
.s5 .chips{display:flex;flex-wrap:wrap;gap:10px;margin:26px 0 18px;padding:0;list-style:none}
.s5 .chips li{font-family:'Cinzel',serif;font-size:13px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--g);background:#EFE5C4;padding:10px 18px;clip-path:polygon(10px 0,calc(100% - 10px) 0,100% 50%,calc(100% - 10px) 100%,10px 100%,0 50%)}
.s5 .note{font-style:italic;color:var(--muted);border-top:1px solid rgba(170,130,10,.35);padding-top:16px;margin:0}

.s5 .tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:22px}
.s5 .tile{--n:16px;background:linear-gradient(160deg,#F3E5AB,#D4AF37 40%,#7A5C0A);padding:1px;clip-path:polygon(var(--n) 0,calc(100% - var(--n)) 0,100% var(--n),100% calc(100% - var(--n)),calc(100% - var(--n)) 100%,var(--n) 100%,0 calc(100% - var(--n)),0 var(--n))}
.s5 .tile>div{height:100%;padding:30px 26px 28px;background:linear-gradient(180deg,#1B4136 0%,#123029 100%);clip-path:inherit;position:relative}
.s5 .tile .no{position:absolute;top:22px;right:26px;font-family:'Cinzel',serif;font-size:14px;color:var(--gold);letter-spacing:.1em}
.s5 .tile .ico{position:relative;width:58px;height:58px;display:grid;place-items:center;color:var(--champ);margin-bottom:22px}
.s5 .tile .ico::before{content:"";position:absolute;inset:8px;transform:rotate(45deg);border:1px solid var(--gold);box-shadow:0 0 0 4px #1B4136,0 0 0 5px rgba(212,175,55,.4);background:rgba(212,175,55,.08)}
.s5 .tile .ico svg{position:relative}
.s5 .tile h3{color:var(--champ);font-size:19px;margin-bottom:10px}
.s5 .tile p{margin:0;color:#E6E1CE;font-size:16px}

.s5 .ivory{background:var(--ivory)}
.s5 .cream{background:var(--cream)}
.s5 .initial::first-letter{font-family:'Cinzel',serif;font-weight:700;float:left;font-size:64px;line-height:.9;padding:6px 12px 0 0;color:var(--dgold)}
.s5 .arch-sm{max-width:340px;margin:0 auto;padding:8px;border:1px solid var(--gold2);border-radius:999px 999px 0 0;box-shadow:0 0 0 5px var(--ivory),0 0 0 6px rgba(170,130,10,.4)}
.s5 .arch-sm img{width:100%;aspect-ratio:2/3;object-fit:cover;border-radius:999px 999px 0 0}
.s5 .pillars{display:grid;grid-template-columns:1fr;gap:24px;margin-top:56px}
.s5 .pillar{position:relative;text-align:center;padding:52px 26px 30px;background:linear-gradient(180deg,#FFFDF6,#F3EEDC);border:1px solid var(--gold2);border-radius:200px 200px 0 0;box-shadow:0 0 0 5px var(--ivory),0 0 0 6px rgba(170,130,10,.4),0 26px 40px -24px rgba(22,54,45,.35)}
.s5 .pillar .med{width:76px;height:76px;margin:0 auto 18px;border-radius:50%;display:grid;place-items:center;color:var(--champ);background:radial-gradient(circle at 50% 35%,#1D4639,#0E2922);box-shadow:0 0 0 1px var(--gold),0 0 0 5px #FFFDF6,0 0 0 6px rgba(170,130,10,.6)}
.s5 .pillar h3{color:var(--g);margin-bottom:10px}
.s5 .pillar p{margin:0;color:var(--ink);font-size:16px}
.s5 .pillar::after{content:"";position:absolute;left:30px;right:30px;bottom:12px;height:3px;background:var(--metal);clip-path:polygon(4px 0,calc(100% - 4px) 0,100% 100%,0 100%)}

.s5 .dur{display:inline-flex;align-items:center;gap:10px;font-family:'Cinzel',serif;font-size:14px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--champ);padding:10px 22px;border:1px solid var(--gold);box-shadow:inset 0 0 0 3px #16362D,inset 0 0 0 4px rgba(212,175,55,.35);margin-top:22px}
.s5 .steps{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr;gap:34px;position:relative}
.s5 .steps li{text-align:center;position:relative}
.s5 .steps .rn{position:relative;width:74px;height:74px;margin:0 auto 22px;display:grid;place-items:center;font-family:'Cinzel',serif;font-size:22px;font-weight:700;color:var(--gold)}
.s5 .steps .rn::before{content:"";position:absolute;inset:10px;transform:rotate(45deg);border:1px solid var(--gold);background:#0E2922;box-shadow:0 0 0 5px #16362D,0 0 0 6px rgba(212,175,55,.45)}
.s5 .steps .rn b{position:relative;font-weight:700}
.s5 .steps h3{color:var(--champ);margin-bottom:8px}
.s5 .steps p{margin:0 auto;max-width:300px;color:#E6E1CE;font-size:16px}
.s5 .chev{display:block;width:min(360px,100%);height:14px;margin:48px auto;color:var(--gold)}
.s5 .expect{display:grid;gap:0;border:1px solid var(--gold);box-shadow:0 0 0 5px #0E2922,0 0 0 6px rgba(212,175,55,.4);background:linear-gradient(135deg,#0E2922,#0A211B)}
.s5 .expect img{width:100%;height:auto;aspect-ratio:3/2;object-fit:cover}
.s5 .expect .tx{padding:34px 28px}
.s5 .expect .tx p{margin:0;color:#E6E1CE}

.s5 .cpanel{position:relative;border:1px solid var(--gold2);padding:40px 24px;background:linear-gradient(180deg,#FFFDF6,#F8F5E9)}
.s5 .cpanel::before{content:"";position:absolute;inset:6px;border:1px solid rgba(170,130,10,.35);pointer-events:none}
.s5 .cpanel .crn{color:var(--gold2)}
.s5 .cgrid{display:grid;gap:34px}
.s5 .cbox{border-top:1px solid rgba(170,130,10,.4);padding-top:18px;margin-bottom:24px}
.s5 .cbox h3{font-size:16px;letter-spacing:.1em;text-transform:uppercase;color:var(--dgold);margin-bottom:14px}
.s5 .flist{list-style:none;margin:0;padding:0;display:grid;gap:12px}
.s5 .flist li{display:flex;gap:12px;align-items:flex-start}
.s5 .flist svg{flex:none;color:var(--dgold);margin-top:3px}
.s5 .sp{margin-top:20px}
.s5 .m0{margin:0}
.s5 .cico{width:60px;height:60px;display:grid;place-items:center;color:var(--champ);background:radial-gradient(circle at 50% 35%,#1D4639,#0E2922);border-radius:50%;box-shadow:0 0 0 1px var(--gold),0 0 0 5px #FFFDF6,0 0 0 6px rgba(170,130,10,.5);margin-bottom:20px}

.s5 .tickets{display:grid;grid-template-columns:minmax(0,420px);justify-content:center;gap:26px;align-items:stretch}
.s5 .tk-wrap{filter:drop-shadow(0 18px 24px rgba(14,41,34,.25))}
.s5 .tk{--h:150px;height:100%;display:flex;flex-direction:column;background:linear-gradient(180deg,#1B4136,#16362D 60%,#0E2922);color:#E6E1CE;position:relative;-webkit-mask:radial-gradient(circle at 0 calc(100% - var(--h)),transparent 13px,#000 13.5px) 0 0/51% 100% no-repeat,radial-gradient(circle at 100% calc(100% - var(--h)),transparent 13px,#000 13.5px) 100% 0/51% 100% no-repeat;mask:radial-gradient(circle at 0 calc(100% - var(--h)),transparent 13px,#000 13.5px) 0 0/51% 100% no-repeat,radial-gradient(circle at 100% calc(100% - var(--h)),transparent 13px,#000 13.5px) 100% 0/51% 100% no-repeat}
.s5 .tk::before{content:"";position:absolute;inset:10px;border:1px solid rgba(212,175,55,.55);pointer-events:none}
.s5 .tk .body{padding:34px 30px 26px;flex:1;text-align:center}
.s5 .tk .no{font-family:'Cinzel',serif;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:var(--gold)}
.s5 .tk h3{color:var(--champ);margin:10px 0 4px;font-size:21px}
.s5 .tk .sub{font-style:italic;color:var(--champ);margin:0 0 8px;font-size:16px}
.s5 .tk .d{margin:12px 0 0;font-size:16px}
.s5 .tk .tag{display:inline-block;margin-top:12px;font-family:'Cinzel',serif;font-size:13px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#0E2922;background:var(--metal);padding:4px 14px}
.s5 .tk .stub{height:var(--h);border-top:2px dashed rgba(212,175,55,.6);margin:0 18px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px}
.s5 .tk .price{font-family:'Cinzel',serif;font-weight:700;font-size:36px;line-height:1;color:var(--champ)}
.s5 .tk .btn{min-height:44px;padding:0 22px;font-size:13px}
.s5 .tk.feat .no{color:var(--champ)}
.s5 .tk.feat{background:linear-gradient(180deg,#245243,#1B4136 50%,#16362D)}
.s5 .home{margin-top:40px;display:grid;gap:22px;align-items:start}
.s5 .home h3{color:var(--g)}
.s5 .home .hico{display:flex;gap:16px;align-items:center;margin-bottom:12px}
.s5 .home .hico span{flex:none;width:52px;height:52px;display:grid;place-items:center;color:var(--champ);background:#16362D;box-shadow:0 0 0 1px var(--gold),0 0 0 4px #FFFDF6,0 0 0 5px rgba(170,130,10,.5)}
.s5 .pnote{text-align:center;color:var(--muted);font-style:italic;margin:30px auto 0;max-width:640px}

.s5 .aframe{position:relative;max-width:420px;margin:0 auto;padding:12px;border:1px solid var(--gold2)}
.s5 .aframe::before{content:"";position:absolute;inset:5px;border:1px solid rgba(170,130,10,.45);pointer-events:none}
.s5 .aframe img{width:100%;aspect-ratio:2/3;object-fit:cover}
.s5 .aframe .crn{color:var(--gold2)}
.s5 .who{font-family:'Cinzel',serif;font-size:15px;letter-spacing:.08em;color:var(--dgold);margin:12px 0 20px}
.s5 .quote{position:relative;margin:28px 0;padding:26px 24px 22px;text-align:center;background:#16362D;color:var(--champ);font-style:italic;font-size:20px;line-height:1.55;border:1px solid var(--gold);box-shadow:0 0 0 4px var(--cream),0 0 0 5px rgba(170,130,10,.5)}
.s5 .quote .fan{display:block;width:60px;height:32px;margin:0 auto 10px;color:var(--gold)}
.s5 .creds{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:12px 26px}
.s5 .creds li{position:relative;padding-left:26px;font-size:16px}
.s5 .creds li::before{content:"";position:absolute;left:2px;top:.6em;width:8px;height:8px;background:var(--gold2);transform:rotate(45deg)}
.s5 .pac{margin:24px 0 0;padding-top:16px;border-top:1px solid rgba(170,130,10,.35);font-style:italic;color:var(--muted);font-size:16px}

.s5 .rq{position:relative;max-width:860px;margin:0 auto 56px;text-align:center;border:1px solid var(--gold);padding:48px 26px 38px}
.s5 .rq::before{content:"";position:absolute;inset:5px;border:1px solid var(--gold2);pointer-events:none}
.s5 .rq .qi{color:var(--gold);display:inline-block;margin-bottom:12px}
.s5 .rq blockquote{margin:0;font-style:italic;font-size:clamp(19px,2.4vw,24px);line-height:1.6;color:var(--ivory)}
.s5 .rq cite{display:block;margin-top:20px;font-style:normal;font-family:'Cinzel',serif;font-size:13px;letter-spacing:.1em;color:var(--gold)}
.s5 .shots{display:flex;gap:22px;overflow-x:auto;scroll-snap-type:x mandatory;padding:8px 6px 22px;scrollbar-color:#AA820A #0E2922}
.s5 .shot{flex:0 0 auto;width:260px;max-width:78vw;scroll-snap-align:start;margin:0;padding:8px;background:linear-gradient(160deg,#F3E5AB,#D4AF37 45%,#AA820A)}
.s5 .shot img{width:100%;aspect-ratio:1/1;object-fit:cover;border:4px solid #0E2922}
.s5 .shot figcaption{background:#0E2922;color:var(--champ);text-align:center;font-family:'Cinzel',serif;font-size:13px;letter-spacing:.08em;padding:10px 8px}
.s5 .hint{text-align:center;font-size:14px;font-style:italic;color:#E6E1CE;margin:6px 0 0}

.s5 .ltiles{display:grid;grid-template-columns:1fr;gap:22px}
.s5 .ltile{--n:14px;background:linear-gradient(160deg,#D4AF37,#AA820A);padding:1px;clip-path:polygon(var(--n) 0,calc(100% - var(--n)) 0,100% var(--n),100% calc(100% - var(--n)),calc(100% - var(--n)) 100%,var(--n) 100%,0 calc(100% - var(--n)),0 var(--n))}
.s5 .ltile>div{height:100%;background:#FFFDF6;padding:30px 26px;clip-path:inherit}
.s5 .ltile .ico{color:var(--dgold);margin-bottom:14px}
.s5 .ltile h3{color:var(--g);margin-bottom:8px}
.s5 .ltile p{margin:0;font-size:16px}
.s5 .more{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:0 40px;margin:48px 0 0;padding:0;list-style:none}
.s5 .more li{padding:18px 0;border-bottom:1px solid rgba(170,130,10,.3)}
.s5 .more b{display:block;font-family:'Cinzel',serif;font-weight:600;font-size:16px;letter-spacing:.06em;color:var(--g);margin-bottom:4px}
.s5 .more span{font-size:16px;color:var(--muted)}
.s5 .csteps{list-style:none;padding:0;margin:52px 0 36px;display:grid;grid-template-columns:1fr;gap:24px;counter-reset:cs}
.s5 .csteps li{counter-increment:cs;text-align:center;padding:0 10px}
.s5 .csteps li::before{content:counter(cs,upper-roman);display:grid;place-items:center;width:52px;height:52px;margin:0 auto 14px;font-family:'Cinzel',serif;font-weight:700;font-size:17px;color:var(--champ);background:#16362D;clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}
.s5 .csteps b{display:block;font-family:'Cinzel',serif;font-size:18px;color:var(--g);margin-bottom:6px}
.s5 .csteps span{font-size:16px;color:var(--muted)}

.s5 .contact{background:linear-gradient(180deg,#16362D,#0E2922);color:#E6E1CE}
.s5 .cframe{position:relative;max-width:900px;margin:0 auto;text-align:center;border:1px solid var(--gold);padding:54px 22px 46px}
.s5 .cframe::before{content:"";position:absolute;inset:5px;border:1px solid var(--gold2);pointer-events:none}
.s5 .cframe .crn{color:var(--gold)}
.s5 .cframe h2{color:var(--champ)}
.s5 .cframe .tag{font-style:italic;color:var(--champ);font-size:19px;margin:14px 0 26px}
.s5 .clinks{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:12px;margin:34px 0 0;text-align:left}
.s5 .clinks a{display:flex;align-items:center;gap:12px;min-height:54px;padding:10px 16px;font-size:16px;text-decoration:none;color:#E6E1CE;border:1px solid rgba(212,175,55,.4);background:rgba(10,33,27,.5);transition:border-color .2s,background .2s;overflow-wrap:anywhere}
.s5 .clinks a:hover{border-color:var(--gold);background:rgba(212,175,55,.08)}
.s5 .clinks svg{flex:none;color:var(--gold)}
.s5 .clinks small{display:block;font-family:'Cinzel',serif;font-size:13px;letter-spacing:.1em;text-transform:uppercase;color:var(--gold)}
.s5 .clocs{display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:8px 14px;margin:30px 0 0;font-family:'Cinzel',serif;font-size:14px;letter-spacing:.14em;text-transform:uppercase;color:var(--gold)}
.s5 .cframe .label{color:var(--gold)}
.s5 .ft{background:#0A211B;color:#E6E1CE;padding:52px 0 30px;border-top:1px solid rgba(212,175,55,.5)}
.s5 .ft-top{display:grid;gap:30px;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));padding-bottom:30px;border-bottom:1px solid rgba(212,175,55,.25)}
.s5 .ft-brand{display:flex;gap:14px;align-items:center}
.s5 .ft-brand img{width:64px;height:64px;border-radius:50%;box-shadow:0 0 0 1px var(--gold),0 0 0 4px #0A211B,0 0 0 5px rgba(212,175,55,.4)}
.s5 .ft-brand b{display:block;font-family:'Cinzel',serif;font-size:17px;letter-spacing:.08em;color:var(--champ)}
.s5 .ft-brand span{font-style:italic;font-size:15px}
.s5 .ft h4{font-family:'Cinzel',serif;font-weight:600;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:var(--gold);margin:0 0 12px}
.s5 .ft ul{list-style:none;margin:0;padding:0;display:grid;gap:8px;font-size:16px}
.s5 .ft ul a{text-decoration:none;overflow-wrap:anywhere}
.s5 .ft ul a:hover{color:var(--champ)}
.s5 .legal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;padding-top:22px;font-size:13px;color:#C9C3AE}
.s5 .legal ul{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:13px}

@media (min-width:480px){
.s5 .hd-book{display:inline-flex}
}
@media (min-width:760px){
.s5 .two{grid-template-columns:1fr 1fr;gap:56px}
.s5 .two.rev>:first-child{order:2}
.s5 .expect .tx{padding:44px 44px;display:flex;align-items:center}
.s5 .cgrid{grid-template-columns:1.1fr 1fr;gap:56px}
.s5 .cpanel{padding:56px 52px}
.s5 .cframe{padding:64px 60px 56px}
.s5 .plq>div{min-height:250px}
.s5 .home{grid-template-columns:1fr 1.4fr;gap:40px}
.s5 .frame{padding:62px 60px 64px}
}
@media (min-width:860px){
.s5 .sec{padding:96px 0}
.s5 .hero{padding:40px 0 96px}
.s5 .tickets,.s5 .pillars,.s5 .ltiles,.s5 .csteps,.s5 .steps,.s5 .plq-row{grid-template-columns:repeat(3,1fr)}
.s5 .steps::before{content:"";position:absolute;top:37px;left:16%;right:16%;height:1px;background:var(--rule)}
}
@media (min-width:1000px){
.s5 .expect{grid-template-columns:5fr 6fr;align-items:stretch}
.s5 .expect img{height:100%}
.s5 .nav{display:flex}
.s5 .menu{display:none}
.s5 .brand{flex:0 1 auto;margin-right:auto}
}
@media (min-width:1020px){
.s5 .pil{display:block;position:absolute;top:70px;bottom:70px;width:30px;color:var(--gold)}
.s5 .pil.l{left:44px}
.s5 .pil.r{right:44px}
.s5 .pil::before,.s5 .pil::after{content:"";position:absolute;top:0;bottom:0;width:1px;background:linear-gradient(180deg,transparent,currentColor 15%,currentColor 85%,transparent)}
.s5 .pil::before{left:9px}
.s5 .pil::after{left:20px}
.s5 .pil i{position:absolute;left:9px;width:12px;height:12px;background:var(--metal);transform:rotate(45deg)}
.s5 .pil i:nth-child(1){top:22%}
.s5 .pil i:nth-child(2){top:50%}
.s5 .pil i:nth-child(3){top:78%}
}
@media (max-width:420px){
.s5 .brand span{font-size:14px;letter-spacing:.05em}
.s5 .brand img{width:40px;height:40px}
.s5 .frame{padding:40px 16px 44px}
.s5 .btns .btn{width:100%}
.s5 .cframe{padding:44px 14px 40px}
.s5 .clinks a{padding:10px 12px}
.s5 .cpanel{padding:36px 18px}
.s5 .btn{white-space:normal;text-align:center;line-height:1.25;padding:12px 20px}
}
`,
  html: function (C, I) {
    var wa = 'href="' + C.whatsapp + '" target="_blank" rel="noopener"';
    var P = C.photos;
    var roman = ['I', 'II', 'III', 'IV', 'V', 'VI'];
    var corner = function (pos) {
      return '<svg class="crn ' + pos + '" viewBox="0 0 44 44" aria-hidden="true"><g fill="none" stroke="currentColor"><path d="M6 30V6h24" stroke-width="1.2"/><path d="M6 18A12 12 0 0 0 18 6" stroke-width="1"/><path d="M6 24A18 18 0 0 0 24 6" stroke-width=".8"/><path d="M6 6l11 11" stroke-width=".8"/><path d="M6 36v4M36 6h4" stroke-width="1.2"/></g><path d="M6 1l5 5-5 5-5-5z" fill="currentColor"/><circle cx="17" cy="17" r="1.6" fill="currentColor"/></svg>';
    };
    var corners = corner('tl') + corner('tr') + corner('bl') + corner('br');
    var dd = '<svg class="dd" viewBox="0 0 140 10" aria-hidden="true"><path d="M0 5h56M84 5h56" stroke="currentColor" stroke-width="1"/><path d="M70 0l5 5-5 5-5-5z" fill="currentColor"/><path d="M61 3l2 2-2 2-2-2zM79 3l2 2-2 2-2-2z" fill="currentColor"/></svg>';
    var fan = function (cls) {
      var r = '';
      for (var i = 0; i <= 12; i++) {
        var a = Math.PI * i / 12;
        r += '<path d="M60 60L' + (60 - 56 * Math.cos(a)).toFixed(1) + ' ' + (60 - 56 * Math.sin(a)).toFixed(1) + '"/>';
      }
      return '<svg class="fan ' + (cls || '') + '" viewBox="0 0 120 62" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width=".9">' + r + '<path d="M4 60a56 56 0 0 1 112 0"/><path d="M22 60a38 38 0 0 1 76 0"/></g><path d="M44 60a16 16 0 0 1 32 0z" fill="currentColor"/></svg>';
    };
    var fanrule = '<div class="fanrule">' + fan() + '</div>';
    var chev = (function () {
      var d = 'M0 7';
      for (var x = 10; x <= 240; x += 10) d += 'L' + x + ' ' + ((x / 10) % 2 ? 1 : 7);
      return '<svg class="chev" viewBox="0 0 240 14" preserveAspectRatio="none" aria-hidden="true"><path d="' + d + '" fill="none" stroke="currentColor" stroke-width="1"/><path d="' + d.replace(/ (\d+)/g, function (m, n) { return ' ' + (+n + 6); }) + '" fill="none" stroke="currentColor" stroke-width=".6" opacity=".6"/></svg>';
    })();
    var head = function (label, title, intro, dark) {
      return '<div class="head"><p class="label">' + label + '</p><h2>' + title + '</h2>' + dd + (intro ? '<p class="intro">' + intro + '</p>' : '') + '</div>';
    };
    var navLinks = [['s5-about', 'About'], ['s5-cst', 'Therapy'], ['s5-session', 'Session'], ['s5-fees', 'Fees'], ['s5-stories', 'Stories'], ['s5-contact', 'Contact']];

    return '<div class="s5" id="s5-top">' +

    /* header */
    '<header class="hd"><div class="wrap hd-in">' +
      '<a class="brand" href="#s5-top"><img src="' + C.logo + '" alt="CST with Narayni logo" loading="lazy" width="600" height="600"><span>' + C.brand + '<small>' + C.role + '</small></span></a>' +
      '<nav class="nav" aria-label="Main">' + navLinks.map(function (l) { return '<a href="#' + l[0] + '">' + l[1] + '</a>'; }).join('') + '</nav>' +
      '<a class="btn btn-gold hd-book" ' + wa + '>Book</a>' +
      '<details class="menu" data-menu><summary aria-label="Open menu">' + I('plus', 22, 1.4) + '</summary><div class="menu-panel">' +
        navLinks.map(function (l) { return '<a href="#' + l[0] + '">' + l[1] + '</a>'; }).join('') +
        '<a class="btn btn-gold" ' + wa + '>Book a session</a></div></details>' +
    '</div></header>' +

    /* hero */
    '<section class="hero dark"><div class="burst"></div><div class="wrap"><div class="frame">' + corners +
      '<span class="pil l" aria-hidden="true"><i></i><i></i><i></i></span><span class="pil r" aria-hidden="true"><i></i><i></i><i></i></span>' +
      '<div class="arch-wrap">' + fan() + '<div class="arch"><div class="in"><img src="' + C.about.photo + '" alt="' + C.about.photoAlt + '" loading="lazy" width="746" height="734"></div></div><div class="plinth"></div><div class="plinth"></div></div>' +
      '<p class="kick">' + C.title + '</p>' +
      '<h1>' + C.hero.t1 + ' <em>' + C.hero.t2 + '</em></h1>' + dd +
      '<p class="tag">' + C.tagline + ' &middot; ' + C.subtitle + '</p>' +
      '<p class="lead">' + C.hero.desc + '</p>' +
      '<div class="btns"><a class="btn btn-gold" ' + wa + '>' + I('whatsapp', 18) + 'Book a session</a><a class="btn btn-ghost" href="#s5-cst">Discover CST</a></div>' +
      '<p class="locs">' + C.locations.map(function (l) { return '<span>' + l + '</span>'; }).join('') + '</p>' +
    '</div></div></section>' +

    /* stats */
    '<section class="plaques" aria-label="At a glance"><div class="wrap"><div class="plq-row">' +
      C.stats.map(function (s) { return '<div class="plq-sh"><div class="plq step"><div class="step">' + fan() + '<b>' + s.v + '</b><span>' + s.l + '</span></div></div></div>'; }).join('') +
    '</div></div></section>' +

    /* how CST helps */
    '<section class="sec cream" id="s5-helps"><div class="wrap">' + head('The Benefits', 'How CST Helps', C.specialties.desc) +
      '<div class="two">' +
        '<div class="sframe step"><div class="in step"><img src="' + P[1].src + '" alt="' + P[1].alt + '" loading="lazy" width="1024" height="683" style="object-position:' + P[1].pos + '"></div></div>' +
        '<div class="panel"><ul class="dlist">' + C.cst.benefits.map(function (b) { return '<li>' + b + '</li>'; }).join('') + '</ul>' +
          '<ul class="chips">' + C.cst.chips.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul>' +
          '<p class="note">' + C.cst.note + '</p></div>' +
      '</div></div></section>' +

    /* specialities */
    '<section class="sec dark" id="s5-specialities"><div class="burst"></div><div class="wrap">' + head('Areas of Care', C.specialties.title, '', true) +
      '<div class="tiles">' + C.specialties.items.map(function (it, i) {
        return '<article class="tile"><div><span class="no">' + roman[i] + '</span><span class="ico">' + I(it.icon, 26, 1.5) + '</span><h3>' + it.t + '</h3><p>' + it.d + '</p></div></article>';
      }).join('') + '</div>' +
    '</div></section>' +

    /* understanding CST */
    '<section class="sec ivory" id="s5-cst"><div class="wrap">' +
      '<div class="two">' +
        '<div><p class="label">The Therapy</p><h2>' + C.cst.title + '</h2>' + fanrule.replace('class="fanrule"', 'class="fanrule left"') +
          '<p class="initial">' + C.cst.p1 + '</p><p>' + C.cst.p2 + '</p></div>' +
        '<div class="arch-sm"><img src="' + P[2].src + '" alt="' + P[2].alt + '" loading="lazy" width="683" height="1024" style="object-position:' + P[2].pos + '"></div>' +
      '</div>' +
      '<div class="pillars">' + C.cst.systems.map(function (s, i) {
        return '<article class="pillar"><span class="med">' + I(['nerve', 'drop', 'web'][i], 30, 1.4) + '</span><h3>' + s.t + '</h3><p>' + s.d + '</p></article>';
      }).join('') + '</div>' +
    '</div></section>' +

    /* session */
    '<section class="sec dark" id="s5-session"><div class="burst"></div><div class="wrap">' +
      '<div class="head"><p class="label">Your Visit</p><h2>What to Expect</h2>' + dd + '<span class="dur">' + I('clock', 18) + C.session.duration + '</span></div>' +
      '<ol class="steps">' + C.session.steps.map(function (s, i) {
        return '<li><span class="rn"><b>' + roman[i] + '</b></span><h3>' + s.t + '</h3><p>' + s.d + '</p></li>';
      }).join('') + '</ol>' + chev +
      '<div class="expect"><img src="' + P[0].src + '" alt="' + P[0].alt + '" loading="lazy" width="1024" height="683" style="object-position:' + P[0].pos + '"><div class="tx"><div><p class="label">The Ambience</p><p>' + C.session.expect + '</p></div></div></div>' +
    '</div></section>' +

    /* counselling */
    '<section class="sec cream" id="s5-counselling"><div class="wrap"><div class="cpanel">' + corners +
      '<div class="cgrid">' +
        '<div><span class="cico">' + I('video', 26, 1.5) + '</span><p class="label">Beyond the Table</p><h2>' + C.counselling.title + '</h2><p class="sp">' + C.counselling.p1 + '</p><p>' + C.counselling.p2 + '</p>' +
          '<a class="btn btn-line" ' + wa + '>Ask about counselling</a></div>' +
        '<div><div class="cbox"><h3>Support with</h3><ul class="dlist">' + C.counselling.helps.map(function (h) { return '<li>' + h + '</li>'; }).join('') + '</ul></div>' +
          '<div class="cbox"><h3>How it works</h3><ul class="flist">' + C.counselling.features.map(function (f) { return '<li>' + I('check', 18, 2) + '<span>' + f + '</span></li>'; }).join('') + '</ul></div></div>' +
      '</div></div></div></section>' +

    /* pricing */
    '<section class="sec ivory" id="s5-fees"><div class="wrap">' + head('Fees', 'Sessions &amp; Pricing', C.pricing.note) +
      '<div class="tickets">' + C.pricing.items.map(function (p, i) {
        return '<div class="tk-wrap"><article class="tk' + (p.tag ? ' feat' : '') + '"><div class="body"><span class="no">No. ' + roman[i] + '</span><h3>' + p.t + '</h3>' + (p.sub ? '<p class="sub">' + p.sub + '</p>' : '') + (p.tag ? '<span class="tag">' + p.tag + '</span>' : '') + '<p class="d">' + p.d + '</p></div>' +
          '<div class="stub"><span class="price">' + p.p + '</span><a class="btn btn-gold" ' + wa + '>' + p.cta + '</a></div></article></div>';
      }).join('') + '</div>' +
      '<div class="home panel"><div><div class="hico"><span>' + I('home', 24, 1.5) + '</span><h3>' + C.pricing.home.t + '</h3></div><p class="m0">' + C.pricing.home.d + '</p></div>' +
        '<ul class="dlist">' + C.pricing.home.pts.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' +
    '</div></section>' +

    /* about */
    '<section class="sec cream" id="s5-about"><div class="wrap"><div class="two">' +
      '<div class="aframe">' + corners + '<img src="' + P[3].src + '" alt="' + P[3].alt + '" loading="lazy" width="683" height="1024" style="object-position:' + P[3].pos + '"></div>' +
      '<div><p class="label">Meet Narayni</p><h2>' + C.about.title + '</h2><p class="who">' + C.name + ' &middot; ' + C.title + '</p>' +
        '<p>' + C.about.bio + '</p>' +
        '<blockquote class="quote">' + fan() + C.about.quote + '</blockquote>' +
        '<ul class="creds">' + C.about.creds.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul>' +
        '<p class="pac">' + C.pacific + '</p></div>' +
    '</div></div></section>' +

    /* stories */
    '<section class="sec dark" id="s5-stories"><div class="burst"></div><div class="wrap">' + head('In Their Words', 'Client Stories', '', true) +
      '<figure class="rq"><span class="qi">' + I('quote', 34, 1.2) + '</span><blockquote>' + C.review.q + '</blockquote><cite>' + C.review.who + '</cite></figure>' +
      '<div class="shots" role="region" aria-label="Client messages" tabindex="0">' + C.reviewImgs.map(function (r) {
        return '<figure class="shot"><img src="' + r.src + '" alt="' + r.alt + '" loading="lazy" width="600" height="600"><figcaption>' + r.t + '</figcaption></figure>';
      }).join('') + '</div><p class="hint">Scroll to read more client messages</p>' +
    '</div></section>' +

    /* collaborate */
    '<section class="sec ivory" id="s5-collab"><div class="wrap">' + head('Partnerships', C.collab.title, C.collab.desc) +
      '<div class="ltiles">' + C.collab.main.map(function (m, i) {
        return '<article class="ltile"><div><span class="ico">' + I(['handshake', 'building', 'users'][i], 30, 1.4) + '</span><h3>' + m.t + '</h3><p>' + m.d + '</p></div></article>';
      }).join('') + '</div>' +
      '<ul class="more">' + C.collab.more.map(function (m) { return '<li><b>' + m.t + '</b><span>' + m.d + '</span></li>'; }).join('') + '</ul>' +
      '<ol class="csteps">' + C.collab.steps.map(function (s) { return '<li><b>' + s.t + '</b><span>' + s.d + '</span></li>'; }).join('') + '</ol>' +
      '<div class="btns"><a class="btn btn-line" href="' + C.mailto + '">' + I('mail', 18) + 'Write to Narayni</a></div>' +
    '</div></section>' +

    /* contact */
    '<section class="sec contact" id="s5-contact"><div class="wrap"><div class="cframe">' + corners +
      '<p class="label">Visit</p><h2>Book Your Session</h2>' + dd +
      '<p class="tag">' + C.tagline + '</p>' +
      '<div class="btns"><a class="btn btn-gold" ' + wa + '>' + I('whatsapp', 18) + 'WhatsApp to book</a><a class="btn btn-ghost" href="' + C.tel + '">' + I('phone', 18) + 'Call now</a></div>' +
      '<div class="clinks">' +
        '<a href="' + C.tel + '">' + I('phone', 22) + '<span><small>Phone</small>' + C.phone + '</span></a>' +
        '<a ' + wa + '>' + I('whatsapp', 22) + '<span><small>WhatsApp</small>' + C.phone + '</span></a>' +
        '<a href="' + C.mailto + '">' + I('mail', 22) + '<span><small>Email</small>' + C.email + '</span></a>' +
        '<a href="' + C.instagramUrl + '" target="_blank" rel="noopener">' + I('instagram', 22) + '<span><small>Instagram</small>' + C.instagram + '</span></a>' +
      '</div>' +
      '<p class="clocs">' + I('pin', 18) + C.locations.join(' &middot; ') + '</p>' +
    '</div></div></section>' +

    /* footer */
    '<footer class="ft"><div class="wrap">' +
      '<div class="ft-top">' +
        '<div><div class="ft-brand"><img src="' + C.logo + '" alt="CST with Narayni logo" loading="lazy" width="600" height="600"><div><b>' + C.brand + '</b><span>' + C.tagline + '</span></div></div></div>' +
        '<div><h4>Contact</h4><ul><li><a href="' + C.tel + '">' + C.phone + '</a></li><li><a ' + wa + '>WhatsApp</a></li><li><a href="' + C.mailto + '">' + C.email + '</a></li><li><a href="' + C.instagramUrl + '" target="_blank" rel="noopener">' + C.instagram + '</a></li></ul></div>' +
        '<div><h4>Locations</h4><ul>' + C.locations.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul></div>' +
      '</div>' +
      '<div class="legal"><span>&copy; 2026 CST with Narayni &middot; ' + C.web + '</span><ul>' + C.policies.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul></div>' +
    '</div></footer>' +
    '</div>';
  }
};
