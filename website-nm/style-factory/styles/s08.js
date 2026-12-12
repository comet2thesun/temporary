window.STYLES = window.STYLES || {};
window.STYLES[8] = {
  name: 'Golden Flow',
  fonts: 'EB+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Noto+Serif+Devanagari:wght@400;500',
  page: '#071A15',
  checks: [
    ['#E8E2CC', '#0E2922', 'body text on deep green'],
    ['#E8E2CC', '#071A15', 'body text on black-green'],
    ['#E8E2CC', '#0B231D', 'body text on mid band'],
    ['#E8E2CC', '#172618', 'body text on glowing system card'],
    ['#E8E2CC', '#0F2B23', 'body text on menu card top'],
    ['#E8E2CC', '#0A211B', 'body text on menu card bottom'],
    ['#BDB7A2', '#0E2922', 'muted text on deep green'],
    ['#BDB7A2', '#071A15', 'muted text on black-green'],
    ['#BDB7A2', '#0F2B23', 'muted text on menu card'],
    ['#BDB7A2', '#0A211B', 'muted text on menu card bottom'],
    ['#BDB7A2', '#172618', 'muted text on system card'],
    ['#F3E5AB', '#0E2922', 'champagne headings on deep green'],
    ['#F3E5AB', '#071A15', 'champagne headings on black-green'],
    ['#F3E5AB', '#0B231D', 'champagne on mid band'],
    ['#F3E5AB', '#172618', 'champagne titles on system card'],
    ['#F3E5AB', '#0F2B23', 'champagne on menu card'],
    ['#F3E5AB', '#0A211B', 'champagne on menu card bottom'],
    ['#D4AF37', '#0E2922', 'gold labels on deep green'],
    ['#D4AF37', '#071A15', 'gold labels on black-green'],
    ['#D4AF37', '#0B231D', 'gold labels on mid band'],
    ['#D4AF37', '#0F2B23', 'gold prices on menu card'],
    ['#D4AF37', '#0A211B', 'gold on menu card bottom'],
    ['#D4AF37', '#172618', 'gold on system card'],
    ['#F7E3A0', '#0E2922', 'gold gradient text stop 1 on deep'],
    ['#F7E3A0', '#071A15', 'gold gradient text stop 1 on black-green'],
    ['#C9982A', '#071A15', 'gold gradient text stop 3 on black-green'],
    ['#C9982A', '#0E2922', 'gold gradient text stop 3 on deep green', 3],
    ['#071A15', '#F7E3A0', 'gold button text stop 1'],
    ['#071A15', '#E3BC4A', 'gold button text stop 2'],
    ['#071A15', '#C9982A', 'gold button text stop 3'],
    ['#F3E5AB', '#0E2922', 'ghost button text'],
    ['#E8E2CC', '#12302A', 'body on review image caption'],
    ['#F3E5AB', '#12302A', 'caption title on review frame'],
    ['#ADA792', '#071A15', 'legal footer text']
  ],
  css: `
.s8{--bg:#0E2922;--bg2:#071A15;--gold:#D4AF37;--gold2:#AA820A;--champ:#F3E5AB;--body:#E8E2CC;--muted:#BDB7A2;--metal:linear-gradient(135deg,#F7E3A0 0%,#E3BC4A 48%,#C9982A 100%);--glow:inset 0 0 0 1px rgba(212,175,55,.45),0 0 30px rgba(212,175,55,.12);
  font-family:'EB Garamond',Georgia,serif;font-size:19px;line-height:1.7;color:var(--body);background:linear-gradient(180deg,#0E2922 0%,#071A15 100%);overflow-x:clip}
.s8 *,.s8 *::before,.s8 *::after{box-sizing:border-box}
.s8 img{max-width:100%;display:block}
.s8 a{color:inherit}
.s8 h1,.s8 h2,.s8 h3{font-family:'EB Garamond',Georgia,serif;font-weight:500;margin:0;overflow-wrap:break-word;text-wrap:balance;color:var(--champ)}
.s8 h1{font-size:clamp(40px,7vw,64px);line-height:1.08;letter-spacing:-.005em}
.s8 h2{font-size:clamp(30px,4.4vw,42px);line-height:1.15}
.s8 h3{font-size:23px;line-height:1.3}
.s8 p{margin:0 0 1em}
.s8 .wrap{width:min(1160px,100% - 40px);margin-inline:auto}
.s8 .sec{position:relative;padding:56px 0}
.s8 .bgA{background:linear-gradient(180deg,#0E2922 0%,#0B231D 100%)}
.s8 .bgB{background:radial-gradient(70% 45% at 50% 0%,rgba(212,175,55,.07),transparent 70%),#071A15}
.s8 .defs{position:absolute;width:0;height:0;overflow:hidden}
.s8 .label{font-size:14px;font-weight:500;letter-spacing:.18em;text-transform:uppercase;color:var(--gold);margin:0 0 14px}
.s8 .head{text-align:center;max-width:720px;margin:0 auto 50px}
.s8 .head .intro{color:var(--body);margin:18px auto 0}
.s8 .orn{display:flex;align-items:center;justify-content:center;gap:12px;margin:20px auto 0;color:var(--gold)}
.s8 .orn::before,.s8 .orn::after{content:"";width:70px;height:1px;background:linear-gradient(90deg,transparent,#D4AF37)}
.s8 .orn::after{background:linear-gradient(270deg,transparent,#D4AF37)}
.s8 .orn.left{justify-content:flex-start}
.s8 .orn.left::before{width:24px}
.s8 .mt{margin-top:22px}
.s8 .sec.pt0{padding-top:0}
.s8 .bgB+.bgA{border-top:1px solid rgba(212,175,55,.18)}
.s8 .orn i{width:7px;height:7px;border-radius:50%;background:var(--gold);box-shadow:0 0 12px rgba(212,175,55,.8)}
.s8 .gtext{background:linear-gradient(180deg,#F7E3A0 0%,#E3BC4A 60%,#C9982A 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.s8 .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 30px;border-radius:999px;font-family:'EB Garamond',serif;font-size:18px;font-weight:600;letter-spacing:.02em;text-decoration:none;white-space:nowrap;transition:transform .25s,box-shadow .25s,background .25s}
.s8 .btn-gold{background:var(--metal);color:#071A15;box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 0 0 1px rgba(212,175,55,.6),0 10px 30px -8px rgba(212,175,55,.45)}
.s8 .btn-gold:hover{transform:translateY(-2px);box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 0 0 1px rgba(243,229,171,.8),0 14px 40px -8px rgba(212,175,55,.6)}
.s8 .btn-ghost{color:var(--champ);box-shadow:var(--glow);background:rgba(14,41,34,.6)}
.s8 .btn-ghost:hover{background:rgba(212,175,55,.1)}
.s8 .btns{display:flex;flex-wrap:wrap;gap:14px}
.s8 .flow{position:absolute;left:0;width:100%;pointer-events:none;overflow:visible}
.s8 .flowdiv{position:relative;height:90px;overflow:hidden;background:linear-gradient(180deg,#0B231D,#071A15)}
.s8 .flowdiv .flow{top:0;height:90px}

.s8 .hd{position:relative;z-index:20;background:#071A15;border-bottom:1px solid rgba(212,175,55,.25)}
.s8 .hd-in{display:flex;align-items:center;gap:18px;min-height:78px}
.s8 .brand{display:flex;align-items:center;gap:12px;text-decoration:none;min-width:0;flex:1}
.s8 .brand img{flex:none;width:46px;height:46px;border-radius:50%;box-shadow:0 0 0 1px var(--gold),0 0 18px rgba(212,175,55,.35)}
.s8 .brand span{min-width:0}
.s8 .brand b{display:block;font-size:22px;font-weight:500;line-height:1.1;color:var(--champ);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s8 .brand small{display:block;font-size:13px;letter-spacing:.1em;text-transform:uppercase;color:var(--gold);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s8 .nav{display:none;gap:26px}
.s8 .nav a{font-size:18px;color:var(--body);text-decoration:none;padding:6px 0;background:linear-gradient(90deg,transparent,#D4AF37,transparent) 50% 100%/0 1px no-repeat;transition:background-size .3s,color .3s}
.s8 .nav a:hover{color:var(--champ);background-size:100% 1px}
.s8 .hd-book{display:none;min-height:44px;padding:0 20px;font-size:17px}
.s8 .menu{position:relative;flex:none}
.s8 .menu summary{list-style:none;cursor:pointer;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;color:var(--champ);box-shadow:var(--glow)}
.s8 .menu summary::-webkit-details-marker{display:none}
.s8 .menu-panel{position:absolute;right:0;top:calc(100% + 14px);width:min(290px,calc(100vw - 40px));background:linear-gradient(180deg,#0F2B23,#071A15);border-radius:18px;box-shadow:var(--glow),0 30px 50px rgba(0,0,0,.5);padding:12px;display:grid}
.s8 .menu-panel a{padding:11px 14px;border-radius:10px;font-size:18px;color:var(--body);text-decoration:none}
.s8 .menu-panel a:hover{background:rgba(212,175,55,.08);color:var(--champ)}
.s8 .menu-panel .btn{margin-top:8px;color:#071A15}

.s8 .hero{position:relative;overflow:hidden;text-align:center;padding:64px 0 150px;background:radial-gradient(55% 45% at 50% 38%,rgba(212,175,55,.13),transparent 70%),radial-gradient(90% 70% at 50% 100%,#0E2922,#071A15 75%)}
.s8 .hero .flow.f1{top:26%;height:220px;opacity:.32}
.s8 .hero .flow.f2{bottom:10px;height:150px}
.s8 .hero .in{position:relative;z-index:1;max-width:820px;margin:0 auto}
.s8 .coin{width:96px;height:96px;margin:0 auto 26px;border-radius:50%;box-shadow:0 0 0 1px var(--gold),0 0 0 7px rgba(7,26,21,.8),0 0 0 8px rgba(212,175,55,.35),0 0 50px rgba(212,175,55,.35)}
.s8 .hero h1 em{display:block;font-style:italic;font-weight:400}
.s8 .tag{font-style:italic;font-size:clamp(22px,2.8vw,28px);color:var(--champ);margin:24px 0 4px}
.s8 .tagmr{font-family:'Noto Serif Devanagari',serif;font-size:20px;color:var(--gold);margin:0 0 24px;line-height:1.8}
.s8 .hero .lead{max-width:640px;margin:0 auto 34px}
.s8 .hero .btns{justify-content:center}
.s8 .hstats{display:grid;grid-template-columns:repeat(3,1fr);gap:0;max-width:720px;margin:52px auto 0;padding-top:28px;border-top:1px solid rgba(212,175,55,.3)}
.s8 .hstats div{padding:0 10px}
.s8 .hstats div+div{border-left:1px solid rgba(212,175,55,.3)}
.s8 .hstats b{display:block;font-size:clamp(28px,4vw,40px);font-weight:500;line-height:1.1}
.s8 .hstats span{display:block;font-size:15px;color:var(--muted);line-height:1.35;margin-top:6px}

.s8 .tl-grid{display:grid;gap:48px;align-items:start}
.s8 .dur{display:inline-flex;align-items:center;gap:10px;padding:8px 20px;border-radius:999px;color:var(--champ);box-shadow:var(--glow);font-size:17px;margin:4px 0 22px}
.s8 .dur svg{color:var(--gold)}
.s8 .tphoto{position:relative;margin-top:30px;border-radius:200px 200px 22px 22px;padding:8px;box-shadow:var(--glow);max-width:400px}
.s8 .tphoto img{width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:192px 192px 16px 16px}
.s8 .tl{list-style:none;margin:0;padding:0;position:relative}
.s8 .tl::before{content:"";position:absolute;left:27px;top:20px;bottom:20px;width:1px;background:linear-gradient(180deg,transparent,#D4AF37 10%,#F3E5AB 50%,#D4AF37 90%,transparent);box-shadow:0 0 8px rgba(212,175,55,.6)}
.s8 .tl li{position:relative;display:grid;grid-template-columns:56px 1fr;gap:22px;padding:0 0 38px}
.s8 .tl li:last-child{padding-bottom:0}
.s8 .tl .nd{position:relative;width:56px;height:56px;border-radius:50%;display:grid;place-items:center;background:#0E2922;font-style:italic;font-size:22px;color:var(--champ);box-shadow:0 0 0 1px var(--gold),0 0 0 6px #0B231D,0 0 0 7px rgba(212,175,55,.3),0 0 24px rgba(212,175,55,.35)}
.s8 .tl .k{display:block;font-size:14px;letter-spacing:.16em;text-transform:uppercase;color:var(--gold);margin:6px 0 4px}
.s8 .tl h3{margin-bottom:8px}
.s8 .tl p{margin:0;color:var(--body)}
.s8 .tl .pr{display:inline-block;margin-top:8px;font-style:italic;color:var(--champ)}

.s8 .slist{list-style:none;margin:0;padding:0;display:grid;gap:0 64px;grid-template-columns:1fr}
.s8 .slist li{display:grid;grid-template-columns:72px 1fr;gap:20px;padding:28px 0;border-top:1px solid transparent;border-image:linear-gradient(90deg,rgba(212,175,55,.55),rgba(212,175,55,.08)) 1}
.s8 .slist .num{font-size:46px;font-style:italic;font-weight:400;line-height:1}
.s8 .slist .tt{display:flex;align-items:center;gap:12px;margin-bottom:8px}
.s8 .slist .tt svg{flex:none;color:var(--gold)}
.s8 .slist p{margin:0;color:var(--body)}

.s8 .sys{display:grid;gap:24px;grid-template-columns:1fr}
.s8 .sy{position:relative;text-align:center;padding:40px 28px 34px;border-radius:24px;background:linear-gradient(180deg,rgba(212,175,55,.08),rgba(212,175,55,.02));box-shadow:var(--glow);overflow:hidden}
.s8 .sy::before{content:"";position:absolute;left:50%;top:-60px;width:220px;height:120px;transform:translateX(-50%);background:radial-gradient(closest-side,rgba(212,175,55,.25),transparent);pointer-events:none}
.s8 .sy .gi{position:relative;width:78px;height:78px;margin:0 auto 22px;border-radius:50%;display:grid;place-items:center;color:var(--champ);background:radial-gradient(circle at 50% 35%,#16362D,#071A15);box-shadow:0 0 0 1px var(--gold),0 0 28px rgba(212,175,55,.45)}
.s8 .sy h3{margin-bottom:10px}
.s8 .sy p{margin:0;font-size:18px;color:var(--body)}
.s8 .origin{max-width:780px;margin:44px auto 0;text-align:center;font-style:italic;color:var(--body)}
.s8 .chips{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;list-style:none;margin:28px 0 0;padding:0}
.s8 .chips li{padding:8px 18px;border-radius:999px;color:var(--champ);box-shadow:var(--glow);font-size:17px}
.s8 .blist{list-style:none;margin:36px auto 0;padding:0;max-width:860px;display:grid;gap:12px 40px;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr))}
.s8 .blist li{display:flex;gap:12px;align-items:flex-start}
.s8 .blist svg{flex:none;color:var(--gold);margin-top:5px}

.s8 .inter{padding:0 0 56px;background:#0B231D}
.s8 .iframe{position:relative;max-width:1044px;margin-inline:auto;border-radius:26px;padding:10px;box-shadow:var(--glow)}
.s8 .iframe img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:18px}
.s8 .inote{text-align:center;font-style:italic;color:var(--champ);max-width:720px;margin:24px auto 0;font-size:20px}

.s8 .menucard{position:relative;max-width:820px;margin:0 auto;padding:46px 24px 40px;border-radius:6px;background:linear-gradient(180deg,#0F2B23,#0A211B);box-shadow:inset 0 0 0 1px rgba(212,175,55,.7),inset 0 0 0 6px #0F2B23,inset 0 0 0 7px rgba(212,175,55,.35),0 0 60px rgba(212,175,55,.12),0 40px 80px -30px rgba(0,0,0,.7)}
.s8 .menucard .flow{top:0;height:46px;opacity:.7}
.s8 .menucard .ttl{text-align:center;margin-bottom:34px}
.s8 .mi{padding:22px 0;border-bottom:1px dashed rgba(212,175,55,.3)}
.s8 .mi .row{display:flex;align-items:baseline;gap:12px}
.s8 .mi h3{font-size:23px}
.s8 .mi .dots{flex:1;min-width:20px;border-bottom:2px dotted rgba(212,175,55,.55);transform:translateY(-6px)}
.s8 .mi .p{font-size:26px;font-weight:500;color:var(--gold);white-space:nowrap}
.s8 .mi .sub{font-style:italic;color:var(--champ);margin:2px 0 0}
.s8 .mi .tg{display:inline-block;margin-left:10px;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:var(--gold);vertical-align:middle;padding:2px 10px;border-radius:999px;box-shadow:inset 0 0 0 1px rgba(212,175,55,.6)}
.s8 .mi .d{margin:8px 0 0;color:var(--muted);font-size:18px;max-width:600px}
.s8 .mi .bk{display:inline-flex;align-items:center;gap:6px;margin-top:10px;font-size:17px;color:var(--gold);text-decoration:none;border-bottom:1px solid rgba(212,175,55,.4);min-height:32px}
.s8 .mi .bk:hover{color:var(--champ)}
.s8 .mhome{padding-top:28px}
.s8 .mhome h3{display:flex;align-items:center;gap:12px;margin-bottom:8px}
.s8 .mhome h3 svg{color:var(--gold)}
.s8 .mhome .d0{margin:0;color:var(--muted);font-size:18px}
.s8 .mhome ul{list-style:none;margin:14px 0 0;padding:0;display:grid;gap:10px}
.s8 .mhome li{position:relative;padding-left:22px;color:var(--muted);font-size:18px}
.s8 .mhome li::before{content:"";position:absolute;left:2px;top:.62em;width:6px;height:6px;border-radius:50%;background:var(--gold);box-shadow:0 0 8px rgba(212,175,55,.8)}
.s8 .mnote{text-align:center;font-style:italic;color:var(--muted);margin:30px 0 0;font-size:17px}
.s8 .line{max-width:820px;margin:28px auto 0;display:flex;flex-wrap:wrap;align-items:center;gap:14px 20px;padding:20px 24px;border-radius:999px;box-shadow:var(--glow);background:rgba(14,41,34,.6)}
.s8 .line .ic{flex:none;color:var(--gold)}
.s8 .line p{flex:1;min-width:220px;margin:0}
.s8 .line b{color:var(--champ);font-weight:500}
.s8 .line a{color:var(--gold);text-decoration:none;border-bottom:1px solid rgba(212,175,55,.4);white-space:nowrap}

.s8 .agrid{display:grid;gap:52px;align-items:center}
.s8 .oval{position:relative;width:min(344px,80vw);margin:0 auto;padding:12px;border-radius:50%;box-shadow:0 0 0 1px var(--gold),0 0 50px rgba(212,175,55,.25)}
.s8 .oval::before{content:"";position:absolute;inset:-16px;border-radius:50%;border:1px solid rgba(212,175,55,.3)}
.s8 .oval img{width:100%;aspect-ratio:4/5;object-fit:cover;object-position:50% 30%;border-radius:50%}
.s8 .who{font-style:italic;color:var(--gold);margin:20px 0}
.s8 .aq{margin:26px 0;padding:6px 0 6px 26px;border-left:1px solid var(--gold);font-style:italic;font-size:24px;line-height:1.45;color:var(--champ)}
.s8 .creds{list-style:none;margin:0;padding:0;display:grid;gap:10px 28px;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr))}
.s8 .creds li{position:relative;padding-left:22px;font-size:18px}
.s8 .creds li::before{content:"";position:absolute;left:2px;top:.62em;width:6px;height:6px;border-radius:50%;background:var(--gold);box-shadow:0 0 8px rgba(212,175,55,.8)}
.s8 .pac{margin:24px 0 0;padding-top:16px;border-top:1px solid rgba(212,175,55,.25);font-style:italic;color:var(--muted);font-size:17px}

.s8 .rv{position:relative;overflow:hidden;text-align:center}
.s8 .rv .flow{top:50%;height:200px;transform:translateY(-50%);opacity:.35}
.s8 .rv .in{position:relative;max-width:900px;margin:0 auto}
.s8 .rv .qm{font-size:110px;line-height:.6;height:52px;display:block;color:var(--gold);font-style:italic}
.s8 .rv blockquote{margin:0;font-style:italic;font-size:clamp(24px,3.4vw,36px);line-height:1.4;color:var(--champ)}
.s8 .rv cite{display:block;margin-top:26px;font-style:normal;font-size:16px;letter-spacing:.06em;color:var(--gold)}
.s8 .shots{display:flex;gap:22px;overflow-x:auto;scroll-snap-type:x mandatory;padding:10px 6px 24px;scrollbar-color:#AA820A #071A15}
.s8 .shot{flex:0 0 auto;width:260px;max-width:78vw;margin:0;scroll-snap-align:start;border-radius:20px;padding:8px;background:#12302A;box-shadow:var(--glow)}
.s8 .shot img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:14px}
.s8 .shot figcaption{padding:12px 8px 6px;text-align:center;font-style:italic;font-size:17px;color:var(--champ)}

.s8 .contact{position:relative;overflow:hidden;text-align:center;padding-bottom:64px}
.s8 .contact .flow{top:0;height:120px;opacity:.6}
.s8 .contact .in{position:relative;max-width:820px;margin:0 auto}
.s8 .contact .btns{justify-content:center;margin-top:30px}
.s8 .ways{display:grid;gap:14px;grid-template-columns:1fr;margin:40px 0 0;text-align:left}
.s8 .ways a{display:flex;align-items:center;gap:14px;min-height:60px;padding:12px 20px;border-radius:16px;text-decoration:none;box-shadow:var(--glow);background:rgba(14,41,34,.5);transition:background .2s;overflow-wrap:anywhere}
.s8 .ways a:hover{background:rgba(212,175,55,.08)}
.s8 .ways svg{flex:none;color:var(--gold)}
.s8 .ways small{display:block;font-size:13px;letter-spacing:.16em;text-transform:uppercase;color:var(--gold)}
.s8 .locs{margin:34px 0 0;font-size:15px;letter-spacing:.18em;text-transform:uppercase;color:var(--gold)}
.s8 .ft{background:#071A15;border-top:1px solid rgba(212,175,55,.25);padding:44px 0 28px;color:var(--body)}
.s8 .ft-grid{display:grid;gap:30px;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));padding-bottom:30px;border-bottom:1px solid rgba(212,175,55,.18)}
.s8 .ft-brand{display:flex;gap:14px;align-items:center}
.s8 .ft-brand img{width:60px;height:60px;border-radius:50%;box-shadow:0 0 0 1px var(--gold),0 0 20px rgba(212,175,55,.3)}
.s8 .ft-brand b{display:block;font-size:21px;font-weight:500;color:var(--champ)}
.s8 .ft-brand i{font-size:16px;color:var(--muted)}
.s8 .ft h4{margin:0 0 12px;font-size:13px;font-weight:500;letter-spacing:.18em;text-transform:uppercase;color:var(--gold)}
.s8 .ft ul{list-style:none;margin:0;padding:0;display:grid;gap:8px;font-size:17px}
.s8 .ft ul a{text-decoration:none;overflow-wrap:anywhere}
.s8 .ft ul a:hover{color:var(--champ)}
.s8 .legal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;padding-top:20px;font-size:14px;color:#ADA792}
.s8 .legal ul{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:14px}

@media (min-width:480px){
.s8 .hd-book{display:inline-flex}
}
@media (min-width:640px){
.s8 .iframe img{aspect-ratio:16/9}
}
@media (min-width:700px){
.s8 .ways{grid-template-columns:1fr 1fr}
}
@media (min-width:760px){
.s8 .menucard{padding:60px 64px 52px}
}
@media (min-width:860px){
.s8 .sec{padding:96px 0}
.s8 .hero{padding:96px 0 190px}
.s8 .tl-grid{grid-template-columns:.85fr 1.15fr;gap:80px}
.s8 .slist{grid-template-columns:1fr 1fr}
.s8 .sys{grid-template-columns:repeat(3,1fr)}
.s8 .agrid{grid-template-columns:.85fr 1.15fr;gap:80px}
.s8 .inter{padding-bottom:96px}
.s8 .contact{padding-bottom:96px}
}
@media (min-width:1000px){
.s8 .nav{display:flex}
.s8 .menu{display:none}
.s8 .brand{flex:0 1 auto;margin-right:auto}
}
@media (max-width:520px){
.s8 .mi .row{flex-wrap:wrap}
.s8 .mi .dots{display:none}
.s8 .mi .p{width:100%;order:3}
.s8 .line{border-radius:22px}
.s8 .hstats span{font-size:14px}
}
@media (max-width:420px){
.s8 .brand b{font-size:19px}
.s8 .brand small{letter-spacing:.06em}
.s8 .brand img{width:42px;height:42px}
.s8 .hd-in{gap:12px}
.s8 .brand{gap:10px}
.s8 .btns .btn{width:100%}
.s8 .slist li{grid-template-columns:52px 1fr;gap:14px}
.s8 .slist .num{font-size:38px}
.s8 .hstats div{padding:0 4px}
}
`,
  html: function (C, I) {
    var wa = 'href="' + C.whatsapp + '" target="_blank" rel="noopener"';
    var P = C.photos;
    var flow = function (cls, n, h, amp, base, gap) {
      var w = 1200, d = '';
      for (var i = 0; i < n; i++) {
        var y = base + i * gap, a = amp + i * 4;
        var op = (1 - i / (n + 1)).toFixed(2);
        d += '<path d="M-20 ' + y + 'C' + (w * .18) + ' ' + (y - a) + ' ' + (w * .32) + ' ' + (y + a) + ' ' + (w * .5) + ' ' + y + 'S' + (w * .82) + ' ' + (y - a) + ' ' + (w + 20) + ' ' + (y + a * .3).toFixed(1) + '" stroke="url(#' + (i % 2 ? 's8-g2' : 's8-g1') + ')" stroke-width="' + (i === 0 ? 1.5 : 1) + '" opacity="' + op + '" vector-effect="non-scaling-stroke"/>';
      }
      return '<svg class="flow ' + cls + '" viewBox="0 0 1200 ' + h + '" preserveAspectRatio="none" aria-hidden="true"><g fill="none">' + d + '</g></svg>';
    };
    var orn = '<div class="orn" aria-hidden="true"><i></i></div>';
    var head = function (label, title, intro) {
      return '<div class="head"><p class="label">' + label + '</p><h2>' + title + '</h2>' + orn + (intro ? '<p class="intro">' + intro + '</p>' : '') + '</div>';
    };
    var menuIc = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M3 8c3-2 6-2 9 0s6 2 9 0M3 13c3-2 6-2 9 0s6 2 9 0M3 18c3-2 6-2 9 0s6 2 9 0"/></svg>';
    var navLinks = [['s8-session', 'The Session'], ['s8-specialities', 'Specialities'], ['s8-fees', 'Fees'], ['s8-about', 'About'], ['s8-stories', 'Stories'], ['s8-contact', 'Contact']];
    var nl = navLinks.map(function (l) { return '<a href="#' + l[0] + '">' + l[1] + '</a>'; }).join('');
    var pre = C.pricing.items[0];
    var tl = [{ k: 'Before', t: pre.t, d: pre.d, pr: pre.p }].concat(C.session.steps.map(function (s, i) { return { k: 'Step ' + (i + 1), t: s.t, d: s.d }; }));
    var roman = ['I', 'II', 'III', 'IV'];

    return '<div class="s8" id="s8-top">' +
    '<svg class="defs" aria-hidden="true" focusable="false"><defs>' +
      '<linearGradient id="s8-g1" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#AA820A" stop-opacity="0"/><stop offset=".25" stop-color="#AA820A"/><stop offset=".5" stop-color="#F3E5AB"/><stop offset=".78" stop-color="#D4AF37"/><stop offset="1" stop-color="#D4AF37" stop-opacity="0"/></linearGradient>' +
      '<linearGradient id="s8-g2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#D4AF37" stop-opacity="0"/><stop offset=".3" stop-color="#D4AF37"/><stop offset=".62" stop-color="#AA820A"/><stop offset=".85" stop-color="#F3E5AB"/><stop offset="1" stop-color="#F3E5AB" stop-opacity="0"/></linearGradient>' +
    '</defs></svg>' +

    '<header class="hd"><div class="wrap hd-in">' +
      '<a class="brand" href="#s8-top"><img src="' + C.logo + '" alt="CST with Narayni logo" loading="lazy" width="600" height="600"><span><b>' + C.shortName + '</b><small>' + C.role + '</small></span></a>' +
      '<nav class="nav" aria-label="Main">' + nl + '</nav>' +
      '<a class="btn btn-gold hd-book" ' + wa + '>Book</a>' +
      '<details class="menu" data-menu><summary aria-label="Open menu">' + menuIc + '</summary><div class="menu-panel">' + nl + '<a class="btn btn-gold" ' + wa + '>Book a session</a></div></details>' +
    '</div></header>' +

    '<section class="hero">' + flow('f1', 4, 220, 60, 90, 16) + flow('f2', 5, 150, 34, 60, 13) +
      '<div class="wrap"><div class="in">' +
        '<img class="coin" src="' + C.logo + '" alt="' + C.brand + ' emblem" loading="lazy" width="600" height="600">' +
        '<p class="label">' + C.brand + ' &middot; ' + C.locations.join(' &middot; ') + '</p>' +
        '<h1>' + C.hero.t1 + ' <em class="gtext">' + C.hero.t2 + '</em></h1>' +
        '<p class="tag">' + C.tagline + '</p>' +
        '<p class="tagmr" lang="mr">' + C.taglineMr + '</p>' +
        '<p class="lead">' + C.hero.desc + '</p>' +
        '<div class="btns"><a class="btn btn-gold" ' + wa + '>' + I('whatsapp', 20) + 'Book a session</a><a class="btn btn-ghost" href="#s8-session">The session</a></div>' +
        '<div class="hstats">' + C.stats.map(function (s) { return '<div><b class="gtext">' + s.v + '</b><span>' + s.l + '</span></div>'; }).join('') + '</div>' +
      '</div></div>' +
    '</section>' +

    '<section class="sec bgA" id="s8-session"><div class="wrap tl-grid">' +
      '<div><p class="label">The Experience</p><h2>A session with Narayni</h2><div class="orn left" aria-hidden="true"><i></i></div>' +
        '<p class="mt"><span class="dur">' + I('clock', 18) + C.session.duration + '</span></p>' +
        '<p>' + C.session.expect + '</p>' +
        '<div class="tphoto"><img src="' + P[4].src + '" alt="' + P[4].alt + '" loading="lazy" width="683" height="1024" style="object-position:' + P[4].pos + '"></div></div>' +
      '<ol class="tl">' + tl.map(function (s, i) {
        return '<li><span class="nd">' + roman[i] + '</span><div><span class="k">' + s.k + '</span><h3>' + s.t + '</h3><p>' + s.d + '</p>' + (s.pr ? '<span class="pr">' + s.pr + '</span>' : '') + '</div></li>';
      }).join('') + '</ol>' +
    '</div></section>' +

    '<div class="flowdiv" aria-hidden="true">' + flow('', 5, 90, 26, 30, 8) + '</div>' +

    '<section class="sec bgB" id="s8-specialities"><div class="wrap">' + head('Areas of Care', C.specialties.title, C.specialties.desc) +
      '<ol class="slist">' + C.specialties.items.map(function (it, i) {
        return '<li><span class="num gtext">0' + (i + 1) + '</span><div><div class="tt">' + I(it.icon, 24, 1.4) + '<h3>' + it.t + '</h3></div><p>' + it.d + '</p></div></li>';
      }).join('') + '</ol>' +
    '</div></section>' +

    '<section class="sec bgA" id="s8-cst"><div class="wrap">' + head('The Science', C.cst.title, C.cst.p1) +
      '<div class="sys">' + C.cst.systems.map(function (s, i) {
        return '<article class="sy"><span class="gi">' + I(['nerve', 'drop', 'web'][i], 32, 1.4) + '</span><h3>' + s.t + '</h3><p>' + s.d + '</p></article>';
      }).join('') + '</div>' +
      '<p class="origin">' + C.cst.p2 + '</p>' +
      '<ul class="blist">' + C.cst.benefits.map(function (b) { return '<li>' + I('check', 18, 1.8) + '<span>' + b + '</span></li>'; }).join('') + '</ul>' +
      '<ul class="chips">' + C.cst.chips.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul>' +
    '</div></section>' +

    '<section class="inter" aria-label="The treatment space"><div class="wrap"><div class="iframe"><img src="' + P[1].src + '" alt="' + P[1].alt + '" loading="lazy" width="1024" height="683" style="object-position:' + P[1].pos + '"></div><p class="inote">' + C.cst.note + '</p></div></section>' +

    '<div class="flowdiv" aria-hidden="true">' + flow('', 5, 90, 30, 34, 8) + '</div>' +

    '<section class="sec bgB" id="s8-fees"><div class="wrap">' +
      '<div class="menucard">' + flow('', 3, 46, 10, 16, 6) +
        '<div class="ttl"><p class="label">Fees</p><h2>Sessions &amp; Fees</h2>' + orn + '</div>' +
        C.pricing.items.map(function (p) {
          return '<div class="mi"><div class="row"><h3>' + p.t + (p.tag ? '<span class="tg">' + p.tag + '</span>' : '') + '</h3><span class="dots"></span><span class="p">' + p.p + '</span></div>' +
            (p.sub ? '<p class="sub">' + p.sub + '</p>' : '') + '<p class="d">' + p.d + '</p><a class="bk" ' + wa + '>' + p.cta + I('arrow', 16, 1.6) + '</a></div>';
        }).join('') +
        '<div class="mhome"><h3>' + I('home', 22, 1.5) + C.pricing.home.t + '</h3><p class="d0">' + C.pricing.home.d + '</p><ul>' + C.pricing.home.pts.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' +
        '<p class="mnote">' + C.pricing.note + '</p>' +
      '</div>' +
      '<div class="line">' + I('video', 26, 1.4) + '<p><b>' + C.counselling.title + '.</b> ' + C.counselling.features[0] + '.</p><a ' + wa + '>Ask on WhatsApp</a></div>' +
    '</div></section>' +

    '<section class="sec bgA" id="s8-about"><div class="wrap agrid">' +
      '<div class="oval"><img src="' + C.about.photo + '" alt="' + C.about.photoAlt + '" loading="lazy" width="746" height="734"></div>' +
      '<div><p class="label">Meet Narayni</p><h2>' + C.about.title + '</h2><div class="orn left" aria-hidden="true"><i></i></div>' +
        '<p class="who">' + C.name + ', ' + C.title + '</p>' +
        '<p>' + C.about.bio + '</p>' +
        '<blockquote class="aq">' + C.about.quote + '</blockquote>' +
        '<ul class="creds">' + C.about.creds.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul>' +
        '<p class="pac">' + C.pacific + '</p></div>' +
    '</div></section>' +

    '<section class="sec bgB rv" id="s8-stories">' + flow('', 4, 200, 40, 80, 14) +
      '<div class="wrap"><div class="in"><p class="label">In a client&rsquo;s words</p><span class="qm" aria-hidden="true">&ldquo;</span><blockquote>' + C.review.q + '</blockquote><cite>' + C.review.who + '</cite></div></div>' +
    '</section>' +

    '<section class="sec bgB pt0" aria-label="Client messages"><div class="wrap">' +
      '<div class="head"><p class="label">Client Stories</p><h2>Words from clients</h2>' + orn + '</div>' +
      '<div class="shots" role="region" aria-label="Client message screenshots" tabindex="0">' + C.reviewImgs.map(function (r) {
        return '<figure class="shot"><img src="' + r.src + '" alt="' + r.alt + '" loading="lazy" width="600" height="600"><figcaption>' + r.t + '</figcaption></figure>';
      }).join('') + '</div>' +
    '</div></section>' +

    '<section class="sec bgA contact" id="s8-contact">' + flow('', 4, 120, 22, 30, 12) +
      '<div class="wrap"><div class="in">' +
        '<p class="label">Begin</p><h2>Book your session</h2>' + orn +
        '<p class="tag">' + C.tagline + '</p><p class="tagmr" lang="mr">' + C.taglineMr + '</p>' +
        '<div class="btns"><a class="btn btn-gold" ' + wa + '>' + I('whatsapp', 20) + 'WhatsApp to book</a><a class="btn btn-ghost" href="' + C.tel + '">' + I('phone', 18) + 'Call now</a></div>' +
        '<div class="ways">' +
          '<a href="' + C.tel + '">' + I('phone', 22, 1.5) + '<span><small>Phone</small>' + C.phone + '</span></a>' +
          '<a ' + wa + '>' + I('whatsapp', 22, 1.5) + '<span><small>WhatsApp</small>' + C.phone + '</span></a>' +
          '<a href="' + C.mailto + '">' + I('mail', 22, 1.5) + '<span><small>Email</small>' + C.email + '</span></a>' +
          '<a href="' + C.instagramUrl + '" target="_blank" rel="noopener">' + I('instagram', 22, 1.5) + '<span><small>Instagram</small>' + C.instagram + '</span></a>' +
        '</div>' +
        '<p class="locs">' + C.locations.join(' &middot; ') + '</p>' +
      '</div></div>' +
    '</section>' +

    '<footer class="ft"><div class="wrap">' +
      '<div class="ft-grid">' +
        '<div class="ft-brand"><img src="' + C.logo + '" alt="CST with Narayni logo" loading="lazy" width="600" height="600"><div><b>' + C.brand + '</b><i>' + C.title + '</i></div></div>' +
        '<div><h4>Contact</h4><ul><li><a href="' + C.tel + '">' + C.phone + '</a></li><li><a ' + wa + '>WhatsApp</a></li><li><a href="' + C.mailto + '">' + C.email + '</a></li><li><a href="' + C.instagramUrl + '" target="_blank" rel="noopener">' + C.instagram + '</a></li></ul></div>' +
        '<div><h4>Locations</h4><ul>' + C.locations.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul></div>' +
      '</div>' +
      '<div class="legal"><span>&copy; 2026 CST with Narayni &middot; ' + C.web + '</span><ul>' + C.policies.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul></div>' +
    '</div></footer>' +
    '</div>';
  }
};
