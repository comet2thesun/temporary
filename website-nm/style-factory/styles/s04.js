window.STYLES = window.STYLES || {};
window.STYLES[4] = {
  name: 'Minimal Monogram',
  fonts: 'Marcellus&family=Mulish:ital,wght@0,400;0,600;0,700;1,400',
  page: '#F4F2EA',
  checks: [
    ['#26332E', '#F4F2EA', 'body text on off-white'],
    ['#26332E', '#FAF9F4', 'body text on light panel'],
    ['#535D58', '#F4F2EA', 'muted text on off-white'],
    ['#535D58', '#FAF9F4', 'muted text on light panel'],
    ['#0E2922', '#F4F2EA', 'ink headings / hairline buttons on off-white'],
    ['#0E2922', '#FAF9F4', 'ink headings on light panel'],
    ['#6E5208', '#F4F2EA', 'deep gold labels, monogram and numerals on off-white'],
    ['#6E5208', '#FAF9F4', 'deep gold labels on light panel'],
    ['#F4F2EA', '#0E2922', 'ink button text'],
    ['#F4F2EA', '#16362D', 'ink button hover'],
    ['#F3E5AB', '#0E2922', 'champagne headings and labels on ink band'],
    ['#F3E5AB', '#16362D', 'champagne on ink band gradient end'],
    ['#D9D4C2', '#0E2922', 'body text on ink band'],
    ['#D9D4C2', '#16362D', 'body text on ink band gradient end'],
    ['#B9B4A2', '#0E2922', 'footer legal on ink']
  ],
  css: `
.s4{--bg:#F4F2EA;--bg2:#FAF9F4;--ink:#0E2922;--tx:#26332E;--mu:#535D58;--gi:#6E5208;--hl:#C9AC62;--hls:rgba(201,172,98,.55);--ch:#F3E5AB;--cb:#D9D4C2;
  --fbg:#F4F2EA;overflow-x:clip;background:var(--bg);color:var(--tx);font:400 17px/1.75 Mulish,system-ui,sans-serif}
.s4 *,.s4 *::before,.s4 *::after{box-sizing:border-box}
.s4 img{max-width:100%;display:block}
.s4 a{color:inherit}
.s4 h1,.s4 h2,.s4 h3,.s4 h4{font-family:Marcellus,Georgia,serif;font-weight:400;margin:0;color:var(--ink);overflow-wrap:break-word;text-wrap:balance}
.s4 p{margin:0}
.s4 ul,.s4 ol{list-style:none;margin:0;padding:0}
.s4 .wrap{width:min(1160px,100% - 40px);margin-inline:auto}
.s4 .sec{padding:120px 0}
.s4 .lbl{font:700 13px/1.5 Mulish,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:var(--gi)}
.s4 .mono{display:inline-grid;place-items:center;width:44px;height:44px;border:1px solid var(--hl);font:400 17px/1 Marcellus,serif;letter-spacing:.08em;color:var(--gi);position:relative;flex:none}
.s4 .mono::after{content:'';position:absolute;inset:3px;border:1px solid var(--hls)}
.s4 .orn{display:flex;align-items:center;justify-content:center;gap:16px;margin-bottom:26px}
.s4 .orn::before,.s4 .orn::after{content:'';width:72px;height:1px;background:linear-gradient(90deg,transparent,var(--hl))}
.s4 .orn::after{background:linear-gradient(90deg,var(--hl),transparent)}
.s4 .sqs{display:inline-flex;align-items:center;gap:8px}
.s4 .sqs i{width:5px;height:5px;background:var(--hl)}
.s4 .sqs i:nth-child(2){width:7px;height:7px;background:none;border:1px solid var(--hl)}
.s4 .head{text-align:center;max-width:720px;margin:0 auto 72px}
.s4 .h2{font-size:clamp(28px,4.2vw,42px);line-height:1.2;letter-spacing:.01em;margin-top:14px}
.s4 .head .sqs{margin-top:22px}
.s4 .head p.d{margin-top:20px;color:var(--mu)}
.s4 .btn{display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:52px;padding:0 30px;font:700 13px/1 Mulish,sans-serif;letter-spacing:.18em;text-transform:uppercase;text-decoration:none;white-space:nowrap;transition:background .3s,color .3s,border-color .3s}
.s4 .btn-ink{background:var(--ink);color:var(--bg);border:1px solid var(--ink)}
.s4 .btn-ink:hover{background:#16362D}
.s4 .btn-hl{border:1px solid var(--ink);color:var(--ink)}
.s4 .btn-hl:hover{background:var(--ink);color:var(--bg)}
.s4 .btn-ch{border:1px solid var(--ch);color:var(--ch)}
.s4 .btn-ch:hover{background:rgba(243,229,171,.1)}
.s4 .top{border-bottom:1px solid transparent;border-image:linear-gradient(90deg,transparent,var(--hl) 20%,var(--hl) 80%,transparent) 1}
.s4 .hd{position:relative;display:flex;align-items:center;gap:28px;height:92px}
.s4 .brand{display:flex;align-items:center;gap:14px;flex:1;min-width:0;text-decoration:none}
.s4 .brand img{flex:none;width:44px;height:44px;border-radius:50%;object-fit:cover}
.s4 .brand b{display:block;font:400 21px/1.1 Marcellus,serif;letter-spacing:.04em;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.s4 .brand .vl{width:1px;height:28px;background:var(--hls);flex:none}
.s4 .nav{display:flex;gap:30px}
.s4 .nav a{font:700 13px/1 Mulish,sans-serif;letter-spacing:.16em;text-transform:uppercase;text-decoration:none;color:var(--ink);padding:12px 0;border-bottom:1px solid transparent}
.s4 .nav a:hover{border-bottom-color:var(--hl)}
.s4 .hd>.btn{min-height:44px;padding:0 20px}
.s4 .menu{display:none}
.s4 .menu summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:12px;min-height:44px;padding:0 16px;border:1px solid var(--ink);font:700 13px/1 Mulish,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:var(--ink)}
.s4 .menu summary::-webkit-details-marker{display:none}
.s4 .menu summary i{width:7px;height:7px;border:1px solid var(--gi)}
.s4 .menu[open] summary i{background:var(--gi)}
.s4 .menu .panel{position:absolute;right:0;top:calc(100% - 8px);width:min(300px,100%);background:var(--bg2);border:1px solid var(--hl);padding:14px 24px 24px;z-index:30;box-shadow:0 30px 50px -24px rgba(14,41,34,.35)}
.s4 .menu .panel a{display:block;padding:13px 0;border-bottom:1px solid var(--hls);text-decoration:none;font:400 20px/1.2 Marcellus,serif;color:var(--ink)}
.s4 .menu .panel .btn{display:flex;border-bottom:1px solid var(--ink);margin-top:18px;font:700 13px/1 Mulish,sans-serif;color:var(--bg)}
.s4 .hero{padding:110px 0 0;text-align:center}
.s4 .hero .lbl{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 14px}
.s4 .hero .lbl i{align-self:center;width:4px;height:4px;background:var(--hl)}
.s4 .hero h1{font-size:clamp(38px,6.6vw,64px);line-height:1.12;letter-spacing:.005em;margin:26px auto 0;max-width:900px}
.s4 .hero h1 span{display:block;color:var(--gi)}
.s4 .hero p.d{max-width:620px;margin:30px auto 0;font-size:18px;color:var(--tx)}
.s4 .acts{display:flex;flex-wrap:wrap;justify-content:center;gap:14px;margin-top:42px}
.s4 .tag{margin-top:30px;font:italic 400 17px/1.5 Mulish,sans-serif;color:var(--mu)}
.s4 .frame{position:relative;padding:14px;border:1px solid var(--hl);background:var(--bg2);box-shadow:18px 18px 0 -1px var(--fbg),18px 18px 0 0 var(--hl)}
.s4 .frame img{width:100%;object-fit:cover}
.s4 .heroimg{max-width:1000px;margin:88px auto 0}
.s4 .heroimg img{aspect-ratio:16/9}
.s4 .facts{display:grid;grid-template-columns:repeat(3,1fr);margin-top:96px;border-top:1px solid var(--hls);border-bottom:1px solid var(--hls)}
.s4 .fact{padding:44px 20px;text-align:center}
.s4 .fact+.fact{border-left:1px solid var(--hls)}
.s4 .fact strong{display:block;font:400 clamp(40px,4.6vw,52px)/1 Marcellus,serif;color:var(--ink)}
.s4 .fact span{display:block;margin-top:14px;font:700 13px/1.5 Mulish,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--mu)}
.s4 .bgrid{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid var(--hls);border-left:1px solid var(--hls);max-width:960px;margin:0 auto}
.s4 .bgrid li{display:flex;gap:22px;align-items:baseline;padding:34px 36px;border-right:1px solid var(--hls);border-bottom:1px solid var(--hls)}
.s4 .bgrid em{flex:none;font:normal 400 15px/1 Marcellus,serif;letter-spacing:.1em;color:var(--gi)}
.s4 .bgrid span{font:400 22px/1.4 Marcellus,serif;color:var(--ink)}
.s4 .chips{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:10px 22px;margin-top:64px;font:400 22px/1.4 Marcellus,serif;color:var(--ink)}
.s4 .chips i{width:5px;height:5px;background:var(--hl)}
.s4 .note{max-width:640px;margin:34px auto 0;padding-top:30px;border-top:1px solid var(--hls);text-align:center;font-style:italic;color:var(--mu)}
.s4 .spec{background:var(--bg2)}
.s4 .table{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid var(--hls);border-left:1px solid var(--hls)}
.s4 .cell{padding:44px 38px 40px;border-right:1px solid var(--hls);border-bottom:1px solid var(--hls);transition:background .3s}
.s4 .cell:hover{background:var(--bg)}
.s4 .cell .tp{display:flex;justify-content:space-between;align-items:flex-start;color:var(--gi)}
.s4 .cell .tp em{font:normal 400 15px/1 Marcellus,serif;letter-spacing:.1em}
.s4 .cell h3{font-size:22px;line-height:1.3;margin-top:34px}
.s4 .cell p{margin-top:12px;font-size:16px;color:var(--mu)}
.s4 .cg{display:grid;grid-template-columns:.8fr 1.2fr;gap:96px;align-items:center}
.s4 .cg .frame{margin:0 18px 18px 0}
.s4 .cg .frame img{aspect-ratio:3/4}
.s4 .lh{display:flex;align-items:center;gap:18px}
.s4 .cg .h2{margin-top:24px}
.s4 .cg .lead{margin-top:28px;font:400 22px/1.6 Marcellus,serif;color:var(--ink)}
.s4 .cg p+p{margin-top:20px}
.s4 .rule{width:64px;height:1px;background:var(--hl);margin:32px 0}
.s4 .sys{display:grid;grid-template-columns:repeat(3,1fr);margin-top:100px;border-top:1px solid var(--hls)}
.s4 .sy{padding:40px 40px 6px}
.s4 .sy:first-child{padding-left:0}
.s4 .sy:last-child{padding-right:0}
.s4 .sy+.sy{border-left:1px solid var(--hls)}
.s4 .sy .ic{color:var(--gi)}
.s4 .sy h3{font-size:22px;margin:22px 0 10px}
.s4 .sy p{font-size:16px;color:var(--mu)}
.s4 .ses{background:var(--bg2);--fbg:#FAF9F4}
.s4 .dur{display:inline-flex;align-items:center;gap:14px;margin-top:22px;font:700 13px/1.5 Mulish,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--ink)}
.s4 .dur i{width:24px;height:1px;background:var(--hl)}
.s4 .steps{display:grid;grid-template-columns:repeat(3,1fr)}
.s4 .stp{padding:6px 44px;text-align:center}
.s4 .stp+.stp{border-left:1px solid var(--hls)}
.s4 .stp .mono{width:56px;height:56px;font-size:21px}
.s4 .stp h3{font-size:22px;margin-top:28px}
.s4 .stp p{margin-top:10px;font-size:16px;color:var(--mu)}
.s4 .exp{display:grid;grid-template-columns:1.25fr .75fr;gap:80px;align-items:center;margin-top:110px}
.s4 .exp .frame{margin:0 18px 18px 0}
.s4 .exp .frame img{aspect-ratio:3/2}
.s4 .exp h3{font-size:23px;line-height:1.3}
.s4 .exp p{margin:20px 0 34px}
.s4 .band{background:linear-gradient(180deg,#0E2922,#16362D);color:var(--cb)}
.s4 .band .mono{border-color:rgba(243,229,171,.6);color:var(--ch)}
.s4 .band .mono::after{border-color:rgba(243,229,171,.3)}
.s4 .band .orn::before{background:linear-gradient(90deg,transparent,rgba(243,229,171,.6))}
.s4 .band .orn::after{background:linear-gradient(90deg,rgba(243,229,171,.6),transparent)}
.s4 .band .lbl{color:var(--ch)}
.s4 .band h2{color:var(--ch)}
.s4 .bg2{display:grid;grid-template-columns:1fr 1fr;gap:96px;margin-top:72px}
.s4 .bg2 .lead{font:400 22px/1.6 Marcellus,serif;color:var(--ch)}
.s4 .bg2 p+p{margin-top:20px}
.s4 .bg2 .btn{margin-top:40px}
.s4 .bg2 h4{margin:0;font:700 13px/1.5 Mulish,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:var(--ch);padding-bottom:16px;border-bottom:1px solid rgba(243,229,171,.35)}
.s4 .bg2 ul+h4{margin-top:40px}
.s4 .bg2 li{display:flex;gap:16px;align-items:baseline;padding:14px 0;border-bottom:1px solid rgba(243,229,171,.14)}
.s4 .bg2 li::before{content:'';flex:none;width:5px;height:5px;background:var(--ch);transform:translateY(-3px)}
.s4 .cols3{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid var(--hls);border-bottom:1px solid var(--hls)}
.s4 .pc{display:flex;flex-direction:column;padding:56px 44px 50px;text-align:center}
.s4 .pc+.pc{border-left:1px solid var(--hls)}
.s4 .pc .lbl{min-height:20px}
.s4 .pc h3{font-size:23px;line-height:1.3;margin-top:14px}
.s4 .pc .sb{margin-top:6px;font-style:italic;color:var(--mu)}
.s4 .pc strong{display:block;margin:28px 0 24px;font:400 48px/1 Marcellus,serif;color:var(--ink)}
.s4 .pc strong::after{content:'';display:block;width:40px;height:1px;margin:26px auto 0;background:var(--hl)}
.s4 .pc p{flex:1;font-size:16px;color:var(--mu)}
.s4 .pc .btn{margin-top:34px;align-self:center}
.s4 .home{display:grid;grid-template-columns:.9fr 1.6fr;gap:56px;margin-top:64px;padding:44px;border:1px solid var(--hls);background:var(--bg2)}
.s4 .home h3{font-size:23px}
.s4 .home .hp{margin-top:10px;color:var(--mu)}
.s4 .home ul{display:grid;grid-template-columns:repeat(3,1fr);gap:28px}
.s4 .home li{padding-top:18px;border-top:1px solid var(--hl);font-size:15px;color:var(--tx)}
.s4 .pnote{text-align:center;margin-top:36px;font-style:italic;color:var(--mu)}
.s4 .about{background:var(--bg2);--fbg:#FAF9F4}
.s4 .ag{display:grid;grid-template-columns:1fr 1fr;gap:96px;align-items:center}
.s4 .ag .frame{margin:0 18px 18px 0;width:min(350px,100% - 18px,78vw + 22px)}
.s4 .ag .frame img{aspect-ratio:1;object-position:50% 30%}
.s4 .ag .h2{margin-top:24px}
.s4 .ag .bio{margin-top:28px}
.s4 .qt{position:relative;margin:40px 0;padding:34px 0;border-top:1px solid var(--hls);border-bottom:1px solid var(--hls);font:400 clamp(22px,2.4vw,27px)/1.5 Marcellus,serif;color:var(--ink)}
.s4 .qt::before,.s4 .qt::after{content:'';position:absolute;left:0;width:7px;height:7px;background:var(--hl)}
.s4 .qt::before{top:-4px}
.s4 .qt::after{bottom:-4px;left:auto;right:0}
.s4 .creds li{display:flex;gap:16px;align-items:baseline;padding:11px 0;border-bottom:1px solid var(--hls);font-size:16px}
.s4 .creds li::before{content:'';flex:none;width:5px;height:5px;background:var(--hl);transform:translateY(-3px)}
.s4 .pac{margin-top:26px;font-style:italic;font-size:16px;color:var(--mu)}
.s4 .rv{max-width:900px;margin:0 auto;text-align:center}
.s4 .rv blockquote{margin:0;font:400 clamp(23px,3vw,32px)/1.5 Marcellus,serif;color:var(--ink)}
.s4 .rv cite{display:block;margin-top:28px;font:700 13px/1.6 Mulish,sans-serif;font-style:normal;letter-spacing:.14em;text-transform:uppercase;color:var(--mu)}
.s4 .shots{display:flex;gap:28px;overflow-x:auto;scroll-snap-type:x mandatory;margin-top:80px;padding:4px 2px 26px;scrollbar-width:thin;scrollbar-color:var(--hl) transparent}
.s4 .shot{flex:0 0 min(250px,76%);scroll-snap-align:start;margin:0}
.s4 .shot .fr{padding:10px;border:1px solid var(--hl);background:var(--bg2)}
.s4 .shot img{width:100%;aspect-ratio:1;object-fit:cover}
.s4 .shot figcaption{display:flex;align-items:baseline;gap:12px;margin-top:16px;font:700 13px/1.5 Mulish,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--ink)}
.s4 .shot figcaption em{font:normal 400 15px/1 Marcellus,serif;letter-spacing:.06em;color:var(--gi)}
.s4 .collab{background:var(--bg2)}
.s4 .ledger{border-top:1px solid var(--ink)}
.s4 .lr{display:grid;grid-template-columns:90px 1fr 1.4fr;gap:40px;align-items:baseline;padding:36px 0;border-bottom:1px solid var(--hls)}
.s4 .lr em{font:normal 400 17px/1 Marcellus,serif;letter-spacing:.1em;color:var(--gi)}
.s4 .lr h3{font-size:23px;line-height:1.3}
.s4 .lr p{color:var(--mu)}
.s4 .path{display:grid;grid-template-columns:repeat(3,1fr);gap:40px;margin-top:88px;position:relative}
.s4 .path::before{content:'';position:absolute;top:28px;left:28px;right:28px;height:1px;background:var(--hls)}
.s4 .pt{position:relative}
.s4 .pt .mono{width:56px;height:56px;font-size:19px;background:var(--bg2)}
.s4 .pt h3{font-size:22px;margin-top:24px}
.s4 .pt p{margin-top:8px;font-size:16px;color:var(--mu)}
.s4 .collab .acts{margin-top:64px}
.s4 .contact{text-align:center}
.s4 .contact .mono{width:96px;height:96px;font-size:34px}
.s4 .contact .mono::after{inset:6px}
.s4 .contact .gt{margin-top:30px}
.s4 .contact .h2{margin-top:14px}
.s4 .ctab{max-width:760px;margin:64px auto 0;text-align:left;border-top:1px solid var(--ink)}
.s4 .ctab div{display:grid;grid-template-columns:180px 1fr;gap:20px;align-items:center;padding:18px 0;border-bottom:1px solid var(--hls);min-height:44px}
.s4 .ctab dt{font:700 13px/1.5 Mulish,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--gi)}
.s4 .ctab dd{margin:0;font:400 21px/1.4 Marcellus,serif;color:var(--ink);overflow-wrap:anywhere}
.s4 .ctab a{text-decoration:none;border-bottom:1px solid transparent}
.s4 .ctab a:hover{border-bottom-color:var(--hl)}
.s4 .foot{background:var(--ink);color:var(--cb);padding:80px 0 34px}
.s4 .fg{display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:56px;align-items:start}
.s4 .fb{display:flex;align-items:center;gap:16px}
.s4 .fb img{flex:none;width:56px;height:56px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 1px rgba(243,229,171,.5)}
.s4 .foot .mono{border-color:rgba(243,229,171,.6);color:var(--ch)}
.s4 .foot .mono::after{border-color:rgba(243,229,171,.3)}
.s4 .fb b{display:block;font:400 22px/1.2 Marcellus,serif;color:var(--ch)}
.s4 .fb span{display:block;margin-top:4px;font-size:14px}
.s4 .fg h4{margin:0 0 14px;font:700 13px/1.5 Mulish,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:var(--ch)}
.s4 .fg a{display:flex;align-items:center;min-height:44px;text-decoration:none;font-size:15px;border-bottom:1px solid rgba(243,229,171,.12)}
.s4 .fg a:hover{color:var(--ch)}
.s4 .fg li{padding:10px 0;font-size:15px;border-bottom:1px solid rgba(243,229,171,.12)}
.s4 .fg p.t{margin-top:20px;font-size:15px}
.s4 .legal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px 24px;margin-top:64px;padding-top:24px;border-top:1px solid rgba(243,229,171,.2);font-size:13px;letter-spacing:.06em;color:#B9B4A2}
.s4 .legal ul{display:flex;flex-wrap:wrap;gap:6px 24px}
@media (max-width:1120px){
  .s4 .nav{display:none}
  .s4 .menu{display:block}
}
@media (max-width:960px){
  .s4 .sec{padding:96px 0}
  .s4 .cg,.s4 .ag,.s4 .bg2,.s4 .exp{grid-template-columns:1fr;gap:56px}
  .s4 .cg .frame{max-width:440px}
  .s4 .table{grid-template-columns:1fr 1fr}
  .s4 .sys{grid-template-columns:1fr}
  .s4 .sy,.s4 .sy:first-child,.s4 .sy:last-child{padding:32px 0}
  .s4 .sy+.sy{border-left:0;border-top:1px solid var(--hls)}
  .s4 .cols3{grid-template-columns:1fr}
  .s4 .pc+.pc{border-left:0;border-top:1px solid var(--hls)}
  .s4 .home{grid-template-columns:1fr;gap:28px}
  .s4 .lr{grid-template-columns:60px 1fr;gap:10px 24px}
  .s4 .lr p{grid-column:2}
  .s4 .fg{grid-template-columns:1fr 1fr}
  .s4 .fg>div:first-child{grid-column:1/-1}
}
@media (max-width:760px){
  .s4{font-size:16px}
  .s4 .sec{padding:64px 0}
  .s4 .hero{padding-top:64px}
  .s4 .head{margin-bottom:44px}
  .s4 .heroimg{margin:56px 12px 0 0}
  .s4 .frame{padding:10px}
  .s4 .frame{box-shadow:12px 12px 0 -1px var(--fbg),12px 12px 0 0 var(--hl)}
  .s4 .cg .frame,.s4 .ag .frame,.s4 .exp .frame{margin:0 12px 12px 0}
  .s4 .heroimg img{aspect-ratio:3/2}
  .s4 .facts{grid-template-columns:1fr;margin-top:64px}
  .s4 .fact{padding:28px 10px}
  .s4 .fact+.fact{border-left:0;border-top:1px solid var(--hls)}
  .s4 .bgrid{grid-template-columns:1fr}
  .s4 .bgrid li{padding:24px 22px}
  .s4 .bgrid span{font-size:20px}
  .s4 .chips{font-size:19px;margin-top:44px}
  .s4 .table{grid-template-columns:1fr}
  .s4 .cell{padding:32px 24px}
  .s4 .cell h3{margin-top:22px}
  .s4 .steps{grid-template-columns:1fr}
  .s4 .stp{padding:32px 0}
  .s4 .stp+.stp{border-left:0;border-top:1px solid var(--hls)}
  .s4 .exp{margin-top:64px}
  .s4 .pc{padding:40px 10px}
  .s4 .home{padding:28px 22px}
  .s4 .home ul{grid-template-columns:1fr;gap:16px}
  .s4 .lr{grid-template-columns:1fr;gap:8px;padding:28px 0}
  .s4 .lr p{grid-column:auto}
  .s4 .path{grid-template-columns:1fr;gap:32px;margin-top:56px}
  .s4 .path::before{top:28px;bottom:28px;left:28px;right:auto;width:1px;height:auto}
  .s4 .pt{display:grid;grid-template-columns:56px 1fr;gap:0 22px}
  .s4 .pt h3{margin-top:4px}
  .s4 .pt p{grid-column:2}
  .s4 .ctab div{grid-template-columns:1fr;gap:2px}
  .s4 .hd{gap:16px}
  .s4 .fg{grid-template-columns:1fr}
  .s4 .legal{flex-direction:column}
  .s4 .shots{margin-top:56px}
  .s4 .bg2{margin-top:48px}
}
@media (max-width:640px){
  .s4 .hd>.btn{display:none}
}
@media (max-width:560px){
  .s4 .hd{height:76px;gap:12px}
  .s4 .brand{gap:10px}
  .s4 .brand img{width:40px;height:40px}
  .s4 .brand .mono{width:40px;height:40px;font-size:15px}
  .s4 .brand .vl{display:none}
  .s4 .brand b{font-size:18px}
  .s4 .menu summary{padding:0 12px;gap:8px}
  .s4 .acts .btn{flex:1 1 100%}
}
@media (max-width:400px){
  .s4 .brand img{display:none}
}
`,
  html: function (C, I) {
    var wa = 'href="' + C.whatsapp + '" target="_blank" rel="noopener"';
    var ig = 'href="' + C.instagramUrl + '" target="_blank" rel="noopener"';
    var P = C.photos;
    var mono = function (txt) { return '<span class="mono" aria-hidden="true">' + (txt || 'CN') + '</span>'; };
    var sqs = '<span class="sqs" aria-hidden="true"><i></i><i></i><i></i></span>';
    var two = function (n) { return (n < 10 ? '0' : '') + n; };
    var head = function (lbl, t, d) { return '<div class="head"><div class="orn">' + mono() + '</div><p class="lbl">' + lbl + '</p><h2 class="h2">' + t + '</h2>' + sqs + (d ? '<p class="d">' + d + '</p>' : '') + '</div>'; };
    var nav = [['s4-cst', 'The Therapy'], ['s4-specialities', 'Specialities'], ['s4-session', 'Sessions'], ['s4-pricing', 'Fees'], ['s4-about', 'About']];
    var logo = '<img src="' + C.logo + '" alt="CST with Narayni logo" width="600" height="600" loading="lazy">';
    var roman = ['I', 'II', 'III'];
    return '<div class="s4">' +
    '<header class="top"><div class="wrap hd">' +
      '<a class="brand" href="#s4-top">' + logo + mono() + '<span class="vl" aria-hidden="true"></span><b>' + C.brand + '</b></a>' +
      '<nav class="nav" aria-label="Main">' + nav.map(function (n) { return '<a href="#' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<a class="btn btn-hl" ' + wa + '>Book</a>' +
      '<details class="menu" data-menu><summary><i aria-hidden="true"></i>Menu</summary><div class="panel">' +
        nav.map(function (n) { return '<a href="#' + n[0] + '">' + n[1] + '</a>'; }).join('') + '<a href="#s4-stories">Stories</a><a href="#s4-contact">Contact</a><a class="btn btn-ink" ' + wa + '>Book a session</a></div></details>' +
    '</div></header>' +

    '<section class="hero" id="s4-top"><div class="wrap">' +
      '<div class="orn">' + mono() + '</div>' +
      '<p class="lbl"><span>' + C.role + '</span>' + C.locations.map(function (l) { return '<i aria-hidden="true"></i><span>' + l + '</span>'; }).join('') + '</p>' +
      '<h1>' + C.hero.t1 + ' <span>' + C.hero.t2 + '</span></h1>' +
      '<p class="d">' + C.hero.desc + '</p>' +
      '<div class="acts"><a class="btn btn-ink" ' + wa + '>Book a session</a><a class="btn btn-hl" href="#s4-about">Meet Narayni</a></div>' +
      '<p class="tag">' + C.tagline + ' ' + C.subtitle + '.</p>' +
      '<div class="frame heroimg"><img src="' + P[1].src + '" alt="' + P[1].alt + '" width="1024" height="683" style="object-position:' + P[1].pos + '" loading="lazy"></div>' +
      '<div class="facts">' + C.stats.map(function (s) { return '<div class="fact"><strong>' + s.v + '</strong><span>' + s.l + '</span></div>'; }).join('') + '</div>' +
    '</div></section>' +

    '<section class="sec" id="s4-helps"><div class="wrap">' +
      head('How CST Helps', 'What gentle touch can help with') +
      '<ul class="bgrid">' + C.cst.benefits.map(function (b, i) { return '<li><em>' + two(i + 1) + '</em><span>' + b + '</span></li>'; }).join('') + '</ul>' +
      '<div class="chips">' + C.cst.chips.map(function (c, i) { return (i ? '<i aria-hidden="true"></i>' : '') + '<span>' + c + '</span>'; }).join('') + '</div>' +
      '<p class="note">' + C.cst.note + '</p>' +
    '</div></section>' +

    '<section class="sec spec" id="s4-specialities"><div class="wrap">' +
      head('How We Can Help You', C.specialties.title, C.specialties.desc) +
      '<div class="table">' + C.specialties.items.map(function (s, i) {
        return '<article class="cell"><div class="tp">' + I(s.icon, 30, 1.2) + '<em>' + two(i + 1) + '</em></div><h3>' + s.t + '</h3><p>' + s.d + '</p></article>';
      }).join('') + '</div>' +
    '</div></section>' +

    '<section class="sec" id="s4-cst"><div class="wrap">' +
      '<div class="cg"><div class="frame"><img src="' + P[4].src + '" alt="' + P[4].alt + '" width="683" height="1024" style="object-position:' + P[4].pos + '" loading="lazy"></div>' +
        '<div><div class="lh">' + mono() + '<p class="lbl">The Therapy</p></div><h2 class="h2">' + C.cst.title + '</h2>' +
          '<p class="lead">' + C.cst.p1 + '</p><div class="rule"></div><p>' + C.cst.p2 + '</p></div></div>' +
      '<div class="sys">' + C.cst.systems.map(function (s, i) { return '<article class="sy">' + I(['nerve', 'drop', 'web'][i], 32, 1.2) + '<h3>' + s.t + '</h3><p>' + s.d + '</p></article>'; }).join('') + '</div>' +
    '</div></section>' +

    '<section class="sec ses" id="s4-session"><div class="wrap">' +
      '<div class="head"><div class="orn">' + mono() + '</div><p class="lbl">What to Expect</p><h2 class="h2">The shape of a session</h2><p class="dur"><i aria-hidden="true"></i>' + C.session.duration + '<i aria-hidden="true"></i></p></div>' +
      '<ol class="steps">' + C.session.steps.map(function (s, i) { return '<li class="stp">' + mono(roman[i]) + '<h3>' + s.t + '</h3><p>' + s.d + '</p></li>'; }).join('') + '</ol>' +
      '<div class="exp"><div class="frame"><img src="' + P[0].src + '" alt="' + P[0].alt + '" width="1024" height="683" style="object-position:' + P[0].pos + '" loading="lazy"></div>' +
        '<div><p class="lbl">The Room</p><div class="rule"></div><h3>Peaceful, softly lit and clean</h3><p>' + C.session.expect + '</p><a class="btn btn-ink" ' + wa + '>Reserve a time</a></div></div>' +
    '</div></section>' +

    '<section class="sec band" id="s4-counselling"><div class="wrap">' +
      '<div class="head"><div class="orn">' + mono() + '</div><p class="lbl">Online · One to One</p><h2 class="h2">' + C.counselling.title + '</h2></div>' +
      '<div class="bg2"><div><p class="lead">' + C.counselling.p1 + '</p><p>' + C.counselling.p2 + '</p><a class="btn btn-ch" ' + wa + '>Ask about counselling</a></div>' +
        '<div><h4>Sessions can help with</h4><ul>' + C.counselling.helps.map(function (h) { return '<li>' + h + '</li>'; }).join('') + '</ul>' +
        '<h4>How it works</h4><ul>' + C.counselling.features.map(function (f) { return '<li>' + f + '</li>'; }).join('') + '</ul></div></div>' +
    '</div></section>' +

    '<section class="sec" id="s4-pricing"><div class="wrap">' +
      head('Sessions & Fees', 'Three ways to begin') +
      '<div class="cols3">' + C.pricing.items.map(function (p) {
        return '<article class="pc"><p class="lbl">' + (p.tag || '&nbsp;') + '</p><h3>' + p.t + '</h3>' + (p.sub ? '<p class="sb">' + p.sub + '</p>' : '') +
          '<strong>' + p.p + '</strong><p>' + p.d + '</p><a class="btn btn-hl" ' + wa + '>' + p.cta + '</a></article>';
      }).join('') + '</div>' +
      '<div class="home"><div><p class="lbl">On request</p><h3>' + C.pricing.home.t + '</h3><p class="hp">' + C.pricing.home.d + '</p></div><ul>' + C.pricing.home.pts.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' +
      '<p class="pnote">' + C.pricing.note + '</p>' +
    '</div></section>' +

    '<section class="sec about" id="s4-about"><div class="wrap ag">' +
      '<div class="frame"><img src="' + C.about.photo + '" alt="' + C.about.photoAlt + '" width="746" height="734" loading="lazy"></div>' +
      '<div><div class="lh">' + mono() + '<p class="lbl">Meet Narayni</p></div><h2 class="h2">' + C.about.title + '</h2><p class="bio">' + C.about.bio + '</p>' +
        '<blockquote class="qt">' + C.about.quote + '</blockquote>' +
        '<ul class="creds">' + C.about.creds.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul>' +
        '<p class="pac">' + C.pacific + '</p></div>' +
    '</div></section>' +

    '<section class="sec" id="s4-stories"><div class="wrap">' +
      head('Client Stories', 'In their words') +
      '<figure class="rv"><blockquote>' + C.review.q + '</blockquote><cite>' + C.review.who + '</cite></figure>' +
      '<div class="shots" role="list" aria-label="Client messages">' + C.reviewImgs.map(function (r, i) {
        return '<figure class="shot" role="listitem"><div class="fr"><img src="' + r.src + '" alt="' + r.alt + '" width="600" height="600" loading="lazy"></div><figcaption><em>' + two(i + 1) + '</em>' + r.t + '</figcaption></figure>';
      }).join('') + '</div>' +
    '</div></section>' +

    '<section class="sec collab" id="s4-collab"><div class="wrap">' +
      head('Partnerships', C.collab.title, C.collab.desc) +
      '<div class="ledger">' + C.collab.main.map(function (m, i) { return '<article class="lr"><em>' + two(i + 1) + '</em><h3>' + m.t + '</h3><p>' + m.d + '</p></article>'; }).join('') + '</div>' +
      '<ol class="path">' + C.collab.steps.map(function (s, i) { return '<li class="pt">' + mono(roman[i]) + '<h3>' + s.t + '</h3><p>' + s.d + '</p></li>'; }).join('') + '</ol>' +
      '<div class="acts"><a class="btn btn-ink" ' + wa + '>Start a conversation</a></div>' +
    '</div></section>' +

    '<section class="sec contact" id="s4-contact"><div class="wrap">' +
      mono() + '<p class="lbl gt">Get in Touch</p><h2 class="h2">Book a session with Narayni</h2>' +
      '<div class="acts"><a class="btn btn-ink" ' + wa + '>WhatsApp</a><a class="btn btn-hl" href="' + C.tel + '">Call</a></div>' +
      '<dl class="ctab">' +
        '<div><dt>Telephone</dt><dd><a href="' + C.tel + '">' + C.phone + '</a></dd></div>' +
        '<div><dt>WhatsApp</dt><dd><a ' + wa + '>' + C.phone + '</a></dd></div>' +
        '<div><dt>Email</dt><dd><a href="' + C.mailto + '">' + C.email + '</a></dd></div>' +
        '<div><dt>Instagram</dt><dd><a ' + ig + '>' + C.instagram + '</a></dd></div>' +
        '<div><dt>Locations</dt><dd>' + C.locations.join(' · ') + '</dd></div>' +
      '</dl>' +
    '</div></section>' +

    '<footer class="foot"><div class="wrap"><div class="fg">' +
      '<div><div class="fb">' + logo + mono() + '<div><b>' + C.brand + '</b><span>' + C.title + '</span></div></div><p class="t">' + C.tagline + '</p></div>' +
      '<div><h4>Contact</h4><a href="' + C.tel + '">' + C.phone + '</a><a ' + wa + '>WhatsApp</a><a href="' + C.mailto + '">' + C.email + '</a><a ' + ig + '>' + C.instagram + '</a></div>' +
      '<div><h4>Locations</h4><ul>' + C.locations.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '<li>' + C.web + '</li></ul></div>' +
    '</div><div class="legal"><ul>' + C.policies.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul><span>© 2026 CST with Narayni</span></div></div></footer>' +
    '</div>';
  }
};
