window.STYLES = window.STYLES || {};
window.STYLES[14] = {
  name: 'Sage & Blush',
  fonts: 'Quicksand:wght@500;600;700',
  page: '#FBF1EE',
  checks: [
    ['#2F3D33', '#FBF1EE', 'body text on blush light'],
    ['#2F3D33', '#F6E3DF', 'body text on blush'],
    ['#2F3D33', '#FFFFFF', 'body text on white'],
    ['#2F3D33', '#DCE6DC', 'body text on hero sage-mist stop'],
    ['#55665A', '#FBF1EE', 'muted text on blush light'],
    ['#55665A', '#F6E3DF', 'muted text on blush'],
    ['#55665A', '#FFFFFF', 'muted text on white'],
    ['#3E5644', '#FBF1EE', 'headings on blush light'],
    ['#3E5644', '#F6E3DF', 'headings on blush'],
    ['#3E5644', '#FFFFFF', 'headings, outline buttons, chips on white'],
    ['#3E5644', '#DCE6DC', 'headings on sage-mist stop'],
    ['#4A6350', '#FBF1EE', 'sage labels on blush light'],
    ['#4A6350', '#F6E3DF', 'sage labels on blush'],
    ['#4A6350', '#FFFFFF', 'sage labels / numbers on white'],
    ['#4A6350', '#EEF2EC', 'icon/label on sage tint'],
    ['#FFFFFF', '#56715C', 'button text on sage gradient light stop'],
    ['#FFFFFF', '#3E5644', 'button text on sage gradient dark stop'],
    ['#FFFFFF', '#4A6350', 'white text on sage'],
    ['#F6E3DF', '#3E5644', 'blush text on deep sage band'],
    ['#F6E3DF', '#4A6350', 'blush text on sage band light stop'],
    ['#F6E3DF', '#4F6A55', 'blush text on sage price card / contact panel light stop'],
    ['#FFFFFF', '#4F6A55', 'white headings on sage price card light stop'],
    ['#3E5644', '#F6E3DF', 'step numbers / tag on blush'],
    ['#F6E3DF', '#33483A', 'footer text'],
    ['#FFFFFF', '#33483A', 'footer links'],
    ['#DCCFCB', '#33483A', 'footer muted text'],
    ['#2F3D33', '#F2D9D3', 'review caption on blush deep stop']
  ],
  css: `
.s14{overflow-x:clip;background:#FBF1EE;color:#2F3D33;font-family:'Quicksand','Nunito',system-ui,sans-serif;font-size:17px;font-weight:500;line-height:1.7}
.s14 *,.s14 *::before,.s14 *::after{box-sizing:border-box}
.s14 img{max-width:100%;display:block}
.s14 a{color:inherit}
.s14 h1,.s14 h2,.s14 h3{margin:0;color:#3E5644;font-weight:700;line-height:1.18;overflow-wrap:break-word;text-wrap:balance}
.s14 p{margin:0}
.s14 .wrap{width:min(1160px,100% - 40px);margin-inline:auto}
.s14 .ic{flex:none}
.s14 .lbl{display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#4A6350}
.s14 .pill{display:inline-flex;align-items:center;gap:8px;background:#fff;color:#3E5644;border-radius:999px;padding:8px 16px;font-size:14px;font-weight:600;box-shadow:0 6px 18px -8px rgba(62,86,68,.25)}
.s14 .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 26px;border-radius:999px;font-family:inherit;font-size:16px;font-weight:700;text-decoration:none;white-space:nowrap;transition:transform .25s,box-shadow .25s,background .25s}
.s14 .btn.sage{background:linear-gradient(135deg,#56715C 0%,#4A6350 50%,#3E5644 100%);color:#fff;box-shadow:0 12px 26px -12px rgba(62,86,68,.7),inset 0 1px 0 rgba(255,255,255,.18)}
.s14 .btn.sage:hover{transform:translateY(-2px);box-shadow:0 16px 30px -12px rgba(62,86,68,.8)}
.s14 .btn.soft{background:#fff;color:#3E5644;box-shadow:inset 0 0 0 1.5px #4A6350}
.s14 .btn.soft:hover{background:#F6E3DF}
.s14 .btn.blush{background:#F6E3DF;color:#3E5644}
.s14 .btn.blush:hover{background:#fff}
.s14 .sec{padding:96px 0}
.s14 .head{text-align:center;max-width:720px;margin:0 auto 52px}
.s14 .head h2,.s14 h2{font-size:clamp(28px,4.4vw,42px)}
.s14 .head p{margin-top:16px;color:#55665A}
.s14 .head .lbl{margin-bottom:14px}
.s14 .sprig{display:block;margin:0 auto 14px;color:#4A6350}
.s14 .bar{position:relative;z-index:40;padding:14px 0 0}
.s14 .bar-in{position:relative;display:flex;align-items:center;justify-content:space-between;gap:16px;background:rgba(255,255,255,.92);border-radius:999px;padding:8px 8px 8px 10px;box-shadow:0 14px 34px -18px rgba(62,86,68,.35),0 0 0 1px rgba(74,99,80,.08)}
.s14 .brand{display:flex;align-items:center;gap:12px;text-decoration:none;min-width:0}
.s14 .brand img{width:48px;height:48px;border-radius:50%;border:2px solid #F6E3DF;box-shadow:0 0 0 1.5px #4A6350}
.s14 .brand span{min-width:0;display:flex;flex-direction:column;line-height:1.2}
.s14 .brand b{font-size:19px;font-weight:700;color:#3E5644;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s14 .brand small{font-size:13px;color:#55665A;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s14 .nav{display:flex;align-items:center;gap:4px}
.s14 .nav a:not(.btn){padding:10px 14px;border-radius:999px;text-decoration:none;font-weight:600;font-size:15px;color:#3E5644;transition:background .2s}
.s14 .nav a:not(.btn):hover{background:#F6E3DF}
.s14 .nav .btn{min-height:46px;padding:0 22px;margin-left:8px;font-size:15px}
.s14 .menu{display:none;position:relative}
.s14 .menu summary{list-style:none;cursor:pointer;width:48px;height:48px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#56715C,#3E5644);color:#fff}
.s14 .menu summary::-webkit-details-marker{display:none}
.s14 .menu summary i{display:block;width:18px;height:2px;border-radius:2px;background:#fff;box-shadow:0 -6px 0 #fff,0 6px 0 #fff}
.s14 .menu[open] summary i{box-shadow:none;transform:rotate(45deg)}
.s14 .menu[open] summary i::after{content:"";display:block;width:18px;height:2px;border-radius:2px;background:#fff;transform:rotate(90deg)}
.s14 .menu-panel{position:absolute;right:0;top:calc(100% + 12px);z-index:30;width:min(300px,calc(100vw - 40px));background:#fff;border-radius:24px;padding:12px;box-shadow:0 24px 48px -20px rgba(62,86,68,.45),0 0 0 1px rgba(74,99,80,.08)}
.s14 .menu-panel a:not(.btn){display:block;padding:12px 16px;border-radius:16px;text-decoration:none;font-weight:600;color:#3E5644}
.s14 .menu-panel a:not(.btn):hover{background:#FBF1EE}
.s14 .menu-panel .btn{display:flex;margin-top:8px;width:100%}

.s14 .hero{position:relative;padding:64px 0 120px;background:radial-gradient(60% 70% at 0% 0%,#F6E3DF 0%,rgba(246,227,223,0) 70%),radial-gradient(55% 65% at 100% 100%,#DCE6DC 0%,rgba(220,230,220,0) 72%),#FBF1EE}
.s14 .hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:56px;align-items:center}
.s14 .hero h1{font-size:clamp(34px,6vw,60px);line-height:1.1;margin:22px 0 0;letter-spacing:-.01em}
.s14 .hero h1 span{display:block;color:#4A6350}
.s14 .hero .desc{margin-top:22px;font-size:18px;max-width:33em}
.s14 .acts{display:flex;flex-wrap:wrap;gap:14px;margin-top:32px}
.s14 .stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:40px;max-width:560px}
.s14 .stat{background:rgba(255,255,255,.85);border-radius:24px;padding:18px 16px;text-align:center;box-shadow:0 10px 26px -16px rgba(62,86,68,.35)}
.s14 .stat b{display:block;font-size:clamp(24px,3vw,30px);line-height:1.1;color:#4A6350}
.s14 .stat span{display:block;margin-top:6px;font-size:13px;line-height:1.4;font-weight:600;color:#55665A}
.s14 .orb{position:relative;width:min(470px,100%);aspect-ratio:4/5;margin-inline:auto}
.s14 .orb::before{content:"";position:absolute;inset:0;border-radius:50%;background:linear-gradient(150deg,#F6E3DF 0%,#FBF1EE 45%,#DCE6DC 100%);box-shadow:0 40px 80px -40px rgba(62,86,68,.45)}
.s14 .orb::after{content:"";position:absolute;inset:-18px;border-radius:50%;border:1.5px dashed rgba(74,99,80,.45)}
.s14 .orb img{position:absolute;inset:7%;width:86%;height:86%;border-radius:50%;object-fit:cover;border:8px solid #fff;box-shadow:0 20px 40px -22px rgba(62,86,68,.6)}
.s14 .badge{position:absolute;z-index:2;display:flex;align-items:center;gap:10px;background:#fff;color:#3E5644;border-radius:999px;padding:10px 18px 10px 10px;font-size:14px;font-weight:700;line-height:1.3;box-shadow:0 16px 30px -16px rgba(62,86,68,.5)}
.s14 .badge i{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:#F6E3DF;color:#3E5644;font-style:normal}
.s14 .badge.b1{left:-6%;top:12%}
.s14 .badge.b2{right:-4%;bottom:10%}
.s14 .hand{position:absolute;z-index:2;right:2%;top:2%;width:92px;height:92px;border-radius:50%;background:#FBF1EE;display:grid;place-items:center;color:#4A6350;box-shadow:0 0 0 6px #fff,0 16px 30px -16px rgba(62,86,68,.5)}
.s14 .wave{position:absolute;left:0;right:0;bottom:-1px;width:100%;height:70px;display:block}

.s14 .ages{background:#fff;padding-top:72px}
.s14 .age-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:24px}
.s14 .age{position:relative;text-align:center;border-radius:32px;padding:44px 30px 36px;background:linear-gradient(180deg,#FBF1EE 0%,#fff 70%);box-shadow:0 18px 40px -26px rgba(62,86,68,.35),0 0 0 1px rgba(246,227,223,1)}
.s14 .age .halo{width:96px;height:96px;margin:0 auto 22px;border-radius:50%;display:grid;place-items:center;color:#3E5644;background:radial-gradient(circle at 35% 30%,#fff 0%,#F6E3DF 70%);box-shadow:0 0 0 8px #fff,0 0 0 9px rgba(74,99,80,.25)}
.s14 .age h3{font-size:22px;margin-bottom:10px}
.s14 .age p{color:#55665A}
.s14 .clothed{display:flex;justify-content:center;margin-top:36px}
.s14 .clothed .pill{background:#EEF2EC;color:#4A6350;box-shadow:none;padding:12px 22px;font-size:15px;text-align:center}

.s14 .feels{background:linear-gradient(180deg,#F6E3DF 0%,#FBF1EE 100%)}
.s14 .feel-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:64px;align-items:center}
.s14 .soft-photo{margin:0;position:relative;padding:16px;border-radius:44px;background:linear-gradient(140deg,#fff,#FBF1EE);box-shadow:0 30px 60px -30px rgba(62,86,68,.45)}
.s14 .soft-photo img{width:100%;max-width:1024px;aspect-ratio:4/3;object-fit:cover;border-radius:32px}
.s14 .soft-photo .pill{position:absolute;left:36px;bottom:36px}
.s14 .feel-grid h2{margin:12px 0 18px}
.s14 .chips{display:flex;flex-wrap:wrap;gap:10px;margin:26px 0}
.s14 .chips .pill{padding:9px 16px 9px 9px}
.s14 .chips .pill i{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:#F6E3DF;font-style:normal}
.s14 .ticks{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 22px}
.s14 .ticks li{display:flex;gap:10px;align-items:flex-start;line-height:1.5}
.s14 .ticks .ic{color:#4A6350;margin-top:1px}
.s14 .note{display:flex;gap:16px;align-items:flex-start;margin-top:28px;background:#fff;border-radius:24px;padding:20px 22px;box-shadow:0 14px 30px -20px rgba(62,86,68,.4)}
.s14 .note i{display:grid;place-items:center;width:46px;height:46px;border-radius:50%;flex:none;background:#EEF2EC;color:#4A6350;font-style:normal}

.s14 .care{background:#fff}
.s14 .care-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}
.s14 .card{position:relative;border-radius:28px;padding:32px 28px;background:#fff;box-shadow:0 16px 36px -24px rgba(62,86,68,.4),0 0 0 1px #F6E3DF;overflow:hidden;transition:transform .3s,box-shadow .3s}
.s14 .card::after{content:"";position:absolute;right:-60px;bottom:-60px;width:160px;height:160px;border-radius:50%;background:radial-gradient(circle,#FBF1EE 0%,rgba(251,241,238,0) 70%)}
.s14 .card:hover{transform:translateY(-4px);box-shadow:0 24px 44px -24px rgba(62,86,68,.5),0 0 0 1px #F6E3DF}
.s14 .card .ico{width:60px;height:60px;border-radius:50%;display:grid;place-items:center;color:#fff;background:linear-gradient(135deg,#56715C,#3E5644);margin-bottom:20px;box-shadow:0 0 0 6px #EEF2EC}
.s14 .card h3{font-size:21px;margin-bottom:8px}
.s14 .card p{position:relative;z-index:1;color:#55665A}

.s14 .session{background:linear-gradient(160deg,#4A6350 0%,#3E5644 100%);color:#F6E3DF;position:relative}
.s14 .session h2,.s14 .session h3{color:#fff}
.s14 .session .lbl{color:#F6E3DF}
.s14 .ses-grid{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:64px;align-items:center}
.s14 .ring-photo{position:relative;width:min(380px,100%);aspect-ratio:4/5;margin-inline:auto;border-radius:50%;padding:14px;background:conic-gradient(from 200deg,#F6E3DF,#FBF1EE,#DCE6DC,#F6E3DF)}
.s14 .ring-photo img{width:100%;height:100%;border-radius:50%;object-fit:cover;border:6px solid #3E5644}
.s14 .ring-photo .pill{position:absolute;left:50%;bottom:-8px;transform:translateX(-50%);white-space:nowrap}
.s14 .steps{list-style:none;margin:30px 0 0;padding:0;position:relative}
.s14 .steps::before{content:"";position:absolute;left:27px;top:28px;bottom:28px;border-left:2px dotted rgba(246,227,223,.6)}
.s14 .steps li{position:relative;display:grid;grid-template-columns:56px minmax(0,1fr);gap:20px;align-items:start;padding:14px 0}
.s14 .steps .n{width:56px;height:56px;border-radius:50%;display:grid;place-items:center;background:#F6E3DF;color:#3E5644;font-size:22px;font-weight:700;box-shadow:0 0 0 6px #4A6350}
.s14 .steps h3{font-size:21px;margin:12px 0 4px}

.s14 .about{background:radial-gradient(50% 60% at 100% 0%,#F6E3DF 0%,rgba(246,227,223,0) 70%),#FBF1EE}
.s14 .about-grid{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:64px;align-items:center}
.s14 .portrait{position:relative;width:min(320px,100%,78vw);aspect-ratio:1;margin-inline:auto}
.s14 .portrait::before{content:"";position:absolute;inset:-16px;border-radius:50%;border:1.5px solid rgba(74,99,80,.5)}
.s14 .portrait img{width:100%;height:100%;border-radius:50%;object-fit:cover;object-position:50% 30%;border:12px solid #F6E3DF;box-shadow:0 30px 60px -30px rgba(62,86,68,.55)}
.s14 .portrait .leafy{position:absolute;left:-6px;bottom:8%;width:68px;height:68px;border-radius:50%;background:#fff;color:#4A6350;display:grid;place-items:center;box-shadow:0 14px 28px -16px rgba(62,86,68,.5)}
.s14 .about h2{margin:12px 0 18px}
.s14 .quote{margin:24px 0;padding:22px 26px;border-radius:24px;background:#fff;font-size:20px;font-weight:600;line-height:1.5;color:#3E5644;box-shadow:0 14px 30px -20px rgba(62,86,68,.35);position:relative}
.s14 .quote .ic{color:#D9A79C;margin-bottom:6px}
.s14 .creds{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 22px}
.s14 .creds li{display:flex;gap:10px;align-items:flex-start;font-size:15.5px;line-height:1.5}
.s14 .creds .ic{color:#4A6350;margin-top:2px}
.s14 .pac{margin-top:18px;font-size:15px;color:#55665A}

.s14 .fees{background:#fff}
.s14 .price-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;align-items:stretch}
.s14 .price{position:relative;display:flex;flex-direction:column;border-radius:32px;padding:36px 30px 30px;background:linear-gradient(180deg,#FBF1EE 0%,#fff 60%);box-shadow:0 18px 40px -26px rgba(62,86,68,.4),0 0 0 1px #F6E3DF}
.s14 .price h3{font-size:22px}
.s14 .price .sub{margin-top:4px;font-size:15px;font-weight:600;color:#4A6350}
.s14 .price .amt{font-size:44px;font-weight:700;line-height:1;color:#3E5644;margin:22px 0 16px}
.s14 .price p{color:#55665A;flex:1}
.s14 .price .btn{margin-top:26px}
.s14 .price.deep{background:linear-gradient(160deg,#4F6A55 0%,#4A6350 45%,#3E5644 100%);color:#F6E3DF;box-shadow:0 26px 50px -26px rgba(62,86,68,.8)}
.s14 .price.deep h3,.s14 .price.deep .amt{color:#fff}
.s14 .price.deep .sub,.s14 .price.deep p{color:#F6E3DF}
.s14 .price.deep h3{padding-right:96px}
.s14 .price .tag{position:absolute;top:22px;right:22px;background:#F6E3DF;color:#3E5644;border-radius:999px;padding:5px 14px;font-size:13px;font-weight:700;letter-spacing:.06em}
.s14 .pnote{text-align:center;margin-top:26px;color:#55665A}
.s14 .home{display:grid;grid-template-columns:auto minmax(0,1fr);gap:26px;align-items:start;margin-top:44px;padding:34px;border-radius:32px;background:linear-gradient(135deg,#F6E3DF 0%,#FBF1EE 100%)}
.s14 .home .hi{width:72px;height:72px;border-radius:50%;display:grid;place-items:center;background:#fff;color:#3E5644;box-shadow:0 12px 24px -14px rgba(62,86,68,.5)}
.s14 .home h3{font-size:22px;margin-bottom:6px}
.s14 .home ul{list-style:none;margin:16px 0 0;padding:0;display:grid;gap:10px}
.s14 .home li{display:flex;gap:10px;align-items:flex-start;line-height:1.55}
.s14 .home li .ic{color:#4A6350;margin-top:3px}
.s14 .counsel{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:36px;margin-top:24px;padding:34px;border-radius:32px;background:#fff;box-shadow:0 18px 40px -26px rgba(62,86,68,.4),0 0 0 1px #F6E3DF}
.s14 .counsel h3{font-size:22px;margin:10px 0 10px}
.s14 .counsel ul{list-style:none;margin:0 0 20px;padding:0;display:grid;gap:10px}
.s14 .counsel li{display:flex;gap:10px;align-items:flex-start;line-height:1.5}
.s14 .counsel li .ic{color:#4A6350;margin-top:2px}

.s14 .stories{background:linear-gradient(180deg,#FBF1EE 0%,#F2D9D3 100%)}
.s14 .review{position:relative;max-width:860px;margin:0 auto 56px;text-align:center;background:#fff;border-radius:36px;padding:48px 44px 40px;box-shadow:0 24px 50px -30px rgba(62,86,68,.45)}
.s14 .review .qm{position:absolute;left:50%;top:-30px;transform:translateX(-50%);width:60px;height:60px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#56715C,#3E5644);color:#fff;box-shadow:0 0 0 8px #FBF1EE}
.s14 .review blockquote{margin:0;font-size:clamp(19px,2.4vw,24px);font-weight:600;line-height:1.55;color:#3E5644}
.s14 .review cite{display:block;margin-top:18px;font-style:normal;font-size:15px;color:#55665A}
.s14 .row-head{display:flex;justify-content:space-between;align-items:center;gap:16px;margin-bottom:20px}
.s14 .row-head h3{font-size:22px}
.s14 .row-head span{display:inline-flex;align-items:center;gap:8px;font-size:14px;font-weight:600;color:#3E5644}
.s14 .carousel{display:flex;gap:20px;overflow-x:auto;scroll-snap-type:x mandatory;padding:6px 4px 26px;scrollbar-width:thin;scrollbar-color:#4A6350 #F6E3DF}
.s14 .shot{flex:0 0 min(260px,78vw);scroll-snap-align:start;margin:0;background:#fff;border-radius:28px;padding:12px 12px 16px;box-shadow:0 16px 34px -22px rgba(62,86,68,.45)}
.s14 .shot img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:20px}
.s14 .shot figcaption{display:flex;align-items:center;gap:8px;margin-top:12px;padding:0 4px;font-size:15px;font-weight:700;color:#3E5644}
.s14 .shot figcaption i{width:10px;height:10px;border-radius:50%;background:#D9A79C;flex:none}

.s14 .faq{background:#fff}
.s14 .faq-grid{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:64px;align-items:start}
.s14 .faq-side h2{margin:12px 0 16px}
.s14 .faq-side p{color:#55665A;margin-bottom:26px}
.s14 .faq-photo{width:min(260px,100%);aspect-ratio:4/5;border-radius:50%;overflow:hidden;margin:0 0 28px;border:10px solid #FBF1EE;box-shadow:0 0 0 1.5px rgba(74,99,80,.4)}
.s14 .faq-photo img{width:100%;height:100%;object-fit:cover}
.s14 .acc{display:grid;gap:14px}
.s14 .acc details{border-radius:24px;background:#FBF1EE;box-shadow:inset 0 0 0 1px #F6E3DF;transition:background .25s}
.s14 .acc details[open]{background:#fff;box-shadow:0 18px 36px -24px rgba(62,86,68,.45),inset 0 0 0 1px #F6E3DF}
.s14 .acc summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:16px;padding:20px 22px;font-size:18px;font-weight:700;color:#3E5644;min-height:56px}
.s14 .acc summary::-webkit-details-marker{display:none}
.s14 .acc summary i{flex:none;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:#fff;color:#4A6350;font-style:normal;transition:transform .3s,background .3s;box-shadow:0 0 0 1px #F6E3DF}
.s14 .acc details[open] summary i{transform:rotate(45deg);background:#F6E3DF}
.s14 .acc details p{padding:0 22px 22px;color:#2F3D33}

.s14 .contact{background:#fff;padding-top:0}
.s14 .panel{position:relative;overflow:hidden;display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);gap:48px;align-items:center;border-radius:40px;padding:56px;background:radial-gradient(70% 90% at 100% 0%,#4F6A55 0%,rgba(79,106,85,0) 70%),linear-gradient(150deg,#4A6350 0%,#3E5644 100%);color:#F6E3DF;box-shadow:0 40px 80px -40px rgba(62,86,68,.8)}
.s14 .panel::after{content:"";position:absolute;right:-90px;bottom:-90px;width:300px;height:300px;border-radius:50%;border:1.5px dashed rgba(246,227,223,.35)}
.s14 .panel h2{color:#fff;margin:12px 0 14px}
.s14 .panel .lbl{color:#F6E3DF}
.s14 .cbtns{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:30px}
.s14 .cbtns .btn{justify-content:flex-start;padding:0 20px;min-height:56px;font-size:15px}
.s14 .cbtns .btn span{overflow:hidden;text-overflow:ellipsis}
.s14 .locs{position:relative;z-index:1;display:grid;gap:14px}
.s14 .loc{display:flex;align-items:center;gap:16px;background:#F6E3DF;color:#3E5644;border-radius:999px;padding:10px 24px 10px 10px;font-size:19px;font-weight:700}
.s14 .loc i{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;background:#fff;font-style:normal}

.s14 .foot{background:#33483A;color:#F6E3DF;padding:64px 0 30px}
.s14 .foot-grid{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) minmax(0,1fr);gap:40px}
.s14 .foot .brand b{color:#fff}
.s14 .foot .brand small{color:#DCCFCB}
.s14 .foot h3{color:#fff;font-size:17px;margin-bottom:14px}
.s14 .foot p{color:#DCCFCB;margin-top:16px;font-size:15px}
.s14 .foot ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.s14 .foot li{font-size:15px;color:#F6E3DF}
.s14 .foot a{display:inline-flex;align-items:center;gap:10px;text-decoration:none;color:#fff;min-height:32px;max-width:100%}
.s14 .foot a span{min-width:0;overflow-wrap:anywhere}
.s14 .foot a:hover{text-decoration:underline;text-underline-offset:4px}
.s14 .foot-bot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;margin-top:44px;padding-top:22px;border-top:1px solid rgba(246,227,223,.25);font-size:14px;color:#DCCFCB}
.s14 .foot-bot ul{display:flex;flex-wrap:wrap;gap:6px 18px}
.s14 .foot-bot li{color:#DCCFCB;font-size:14px}

@media (max-width:1140px){
  .s14 .nav{display:none}
  .s14 .menu{display:block}
}
@media (max-width:980px){
  .s14 .care-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .s14 .price-grid{grid-template-columns:1fr;max-width:520px;margin-inline:auto}
  .s14 .panel{grid-template-columns:1fr;padding:40px 28px}
}
@media (max-width:860px){
  .s14 .sec{padding:56px 0}
  .s14 .hero{padding:36px 0 96px}
  .s14 .hero-grid,.s14 .feel-grid,.s14 .ses-grid,.s14 .about-grid,.s14 .faq-grid,.s14 .counsel{grid-template-columns:1fr;gap:40px}
  .s14 .orb{width:min(380px,82vw);margin-top:16px}
  .s14 .badge.b1{left:-4%}
  .s14 .badge.b2{right:-2%}
  .s14 .hand{width:70px;height:70px}
  .s14 .hand svg{width:46px;height:46px}
  .s14 .ages{padding-top:40px}
  .s14 .foot-grid{grid-template-columns:1fr 1fr}
  .s14 .foot-grid>div:first-child{grid-column:1/-1}
  .s14 .faq-photo{width:200px}
  .s14 .head{margin-bottom:36px}
}
@media (max-width:600px){
  .s14{font-size:16.5px}
  .s14 .brand small{display:none}
  .s14 .brand img{width:42px;height:42px}
  .s14 .brand b{font-size:17px}
  .s14 .care-grid{grid-template-columns:1fr}
  .s14 .stats{gap:8px}
  .s14 .stat{padding:14px 8px;border-radius:20px}
  .s14 .acts .btn{flex:1 1 100%}
  .s14 .ticks,.s14 .creds,.s14 .cbtns{grid-template-columns:1fr}
  .s14 .soft-photo{padding:10px;border-radius:32px}
  .s14 .soft-photo img{border-radius:24px}
  .s14 .soft-photo .pill{left:22px;bottom:22px}
  .s14 .home{grid-template-columns:1fr;padding:26px 22px}
  .s14 .counsel{padding:26px 22px}
  .s14 .review{padding:44px 22px 30px;border-radius:28px}
  .s14 .badge{font-size:13px;padding:8px 14px 8px 8px}
  .s14 .badge i{width:32px;height:32px}
  .s14 .foot-grid{grid-template-columns:1fr}
  .s14 .acc summary{font-size:17px;padding:18px}
  .s14 .acc details p{padding:0 18px 18px}
  .s14 .loc{font-size:17px}
}
`,
  html: function (C, I) {
    var wa = 'href="' + C.whatsapp + '" target="_blank" rel="noopener"';
    var p = C.photos;
    var unq = function (s) { return s.replace(/^["“]+|["”]+$/g, ''); };
    var nav = [['s14-ages', 'Every age'], ['s14-feels', 'How it feels'], ['s14-care', 'Specialities'], ['s14-session', 'Session'], ['s14-fees', 'Prices'], ['s14-faq', 'FAQ'], ['s14-contact', 'Contact']];
    var link = function (n) { return '<a href="#' + n[0] + '">' + n[1] + '</a>'; };
    var sprig = '<svg class="sprig" width="64" height="22" viewBox="0 0 64 22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M4 11h56"/><path d="M32 11c-4-6-10-8-14-7 2 4 8 7 14 7zM32 11c4-6 10-8 14-7-2 4-8 7-14 7z"/><circle cx="32" cy="11" r="2.2" fill="currentColor"/></svg>';
    var handSvg = '<svg width="58" height="66" viewBox="0 0 120 140" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M44 132C44 116 34 104 26 92 20 82 18 74 24 70c6-4 12 2 16 10l4 8V34c0-7 10-7 10 0v40V24c0-7 10-7 10 0v50V28c0-7 10-7 10 0v48V40c0-7 10-7 10 0v58c0 16-6 26-8 34"/><path d="M30 18c4-6 10-8 14-6" opacity=".7"/><path d="M92 20c4 4 6 10 4 16" opacity=".7"/></svg>';
    var wave = function (fill) { return '<svg class="wave" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 34C200 70 420 6 720 28s520 38 720 6V70H0z" fill="' + fill + '"/></svg>'; };
    var ages = [
      { ic: 'baby', t: 'Babies', d: 'Gentle enough for babies. CST is safe and effective for everyone.' },
      { ic: 'woman', t: 'Expecting mothers', d: C.specialties.items[4].d },
      { ic: 'senior', t: 'Senior citizens', d: 'Gentle enough for senior citizens. No medicines, no cracking, no pressure.' }
    ];
    var chipIc = ['sleep', 'mind', 'leaf', 'sun'];

    return `<div class="s14">
<header class="bar"><div class="wrap bar-in">
  <a class="brand" href="#s14-top"><img src="${C.logo}" alt="${C.brand} logo" width="48" height="48"><span><b>${C.brand}</b><small>${C.role}</small></span></a>
  <nav class="nav" aria-label="Main">${nav.slice(0, 6).map(link).join('')}<a class="btn sage" ${wa}>Book a session</a></nav>
  <details class="menu" data-menu><summary aria-label="Open menu"><i></i></summary>
    <nav class="menu-panel" aria-label="Menu">${nav.map(link).join('')}<a class="btn sage" ${wa}>${I('whatsapp', 18)}Book a session</a></nav>
  </details>
</div></header>

<section class="hero" id="s14-top">
  <div class="wrap hero-grid">
    <div>
      <span class="pill">${I('leaf', 18)}${C.tagline}</span>
      <h1>${C.hero.t1} <span>${C.hero.t2}</span></h1>
      <p class="desc">${C.hero.desc}</p>
      <div class="acts"><a class="btn sage" ${wa}>${I('whatsapp', 20)}Book on WhatsApp</a><a class="btn soft" href="${C.tel}">${I('phone', 19)}Call ${C.phone}</a></div>
      <div class="stats">${C.stats.map(function (s) { return '<div class="stat"><b>' + s.v + '</b><span>' + s.l + '</span></div>'; }).join('')}</div>
    </div>
    <div class="orb">
      <img src="${p[5].src}" alt="${p[5].alt}" width="${p[5].w}" height="${p[5].h}" style="object-position:${p[5].pos}">
      <span class="hand">${handSvg}</span>
      <span class="badge b1"><i>${I('leaf', 20)}</i>${C.subtitle}</span>
      <span class="badge b2"><i>${I('clock', 20)}</i>${C.session.duration}</span>
    </div>
  </div>
  ${wave('#FFFFFF')}
</section>

<section class="sec ages" id="s14-ages">
  <div class="wrap">
    <div class="head">${sprig}<span class="lbl">Gentle for every age</span><h2>Gentle enough for every stage of life</h2><p>${C.specialties.desc}</p></div>
    <div class="age-grid">${ages.map(function (a) { return '<article class="age"><div class="halo">' + I(a.ic, 40, 1.4) + '</div><h3>' + a.t + '</h3><p>' + a.d + '</p></article>'; }).join('')}</div>
    <div class="clothed"><span class="pill">${I('heart', 18)}You stay fully clothed throughout.</span></div>
  </div>
</section>

<section class="sec feels" id="s14-feels">
  <div class="wrap feel-grid">
    <figure class="soft-photo"><img src="${p[0].src}" alt="${p[0].alt}" width="${p[0].w}" height="${p[0].h}" style="object-position:${p[0].pos}" loading="lazy"><span class="pill">${I('sun', 18)}Peaceful, softly lit and clean</span></figure>
    <div>
      <span class="lbl">How it feels</span>
      <h2>Calm, quiet and wonderfully gentle</h2>
      <p>${C.session.expect}</p>
      <div class="chips">${C.cst.chips.map(function (c, i) { return '<span class="pill"><i>' + I(chipIc[i], 17) + '</i>' + c + '</span>'; }).join('')}</div>
      <ul class="ticks">${C.cst.benefits.map(function (b) { return '<li>' + I('checkCircle', 20) + '<span>' + b + '</span></li>'; }).join('')}</ul>
      <div class="note"><i>${I('hand', 22)}</i><p>${C.cst.note}</p></div>
    </div>
  </div>
</section>

<section class="sec care" id="s14-care">
  <div class="wrap">
    <div class="head">${sprig}<span class="lbl">What we help with</span><h2>${C.specialties.title}</h2></div>
    <div class="care-grid">${C.specialties.items.map(function (s) { return '<article class="card"><div class="ico">' + I(s.icon, 28, 1.5) + '</div><h3>' + s.t + '</h3><p>' + s.d + '</p></article>'; }).join('')}</div>
  </div>
</section>

<section class="sec session" id="s14-session">
  <div class="wrap ses-grid">
    <div class="ring-photo"><span style="display:block;width:100%;height:100%;border-radius:50%;overflow:hidden;isolation:isolate;border:6px solid #3E5644"><img src="${p[4].src}" alt="${p[4].alt}" width="${p[4].w}" height="${p[4].h}" style="object-position:50% 100%;border:0;border-radius:0;transform:translate(30%,-21%) scale(1.6)" loading="lazy"></span><span class="pill">${I('clock', 18)}${C.session.duration}</span></div>
    <div>
      <span class="lbl">Your session</span>
      <h2>Three gentle steps</h2>
      <ol class="steps">${C.session.steps.map(function (s, i) { return '<li><span class="n">' + (i + 1) + '</span><div><h3>' + s.t + '</h3><p>' + s.d + '</p></div></li>'; }).join('')}</ol>
    </div>
  </div>
</section>

<section class="sec about" id="s14-about">
  <div class="wrap about-grid">
    <div class="portrait"><img src="${C.about.photo}" alt="${C.about.photoAlt}" width="746" height="734" loading="lazy"><span class="leafy">${I('flower', 30, 1.4)}</span></div>
    <div>
      <span class="lbl">Meet Narayni</span>
      <h2>${C.about.title}</h2>
      <p>${C.about.bio}</p>
      <blockquote class="quote">${I('quote', 26)}<br>${unq(C.about.quote)}</blockquote>
      <ul class="creds">${C.about.creds.map(function (c) { return '<li>' + I('check', 18, 2) + '<span>' + c + '</span></li>'; }).join('')}</ul>
      <p class="pac">${C.pacific}</p>
    </div>
  </div>
</section>

<section class="sec fees" id="s14-fees">
  <div class="wrap">
    <div class="head">${sprig}<span class="lbl">Prices</span><h2>Simple, clear session prices</h2></div>
    <div class="price-grid">${C.pricing.items.map(function (it, i) {
      return '<article class="price' + (it.tag ? ' deep' : '') + '">' + (it.tag ? '<span class="tag">' + it.tag + '</span>' : '') + '<h3>' + it.t + '</h3>' + (it.sub ? '<span class="sub">' + it.sub + '</span>' : '') + '<div class="amt">' + it.p + '</div><p>' + it.d + '</p><a class="btn ' + (it.tag ? 'blush' : 'sage') + '" ' + wa + '>' + it.cta + '</a></article>';
    }).join('')}</div>
    <p class="pnote">${C.pricing.note}</p>
    <div class="home"><div class="hi">${I('home', 32, 1.5)}</div><div><h3>${C.pricing.home.t}</h3><p>${C.pricing.home.d}</p><ul>${C.pricing.home.pts.map(function (x) { return '<li>' + I('check', 18, 2) + '<span>' + x + '</span></li>'; }).join('')}</ul></div></div>
    <div class="counsel">
      <div><span class="lbl">${I('video', 18)}Also available</span><h3>${C.counselling.title}</h3><p>${C.counselling.p1}</p></div>
      <div><ul>${C.counselling.features.map(function (f) { return '<li>' + I('checkCircle', 19) + '<span>' + f + '</span></li>'; }).join('')}</ul><a class="btn soft" ${wa}>Ask about counselling</a></div>
    </div>
  </div>
</section>

<section class="sec stories" id="s14-stories">
  <div class="wrap">
    <div class="head">${sprig}<span class="lbl">Kind words</span><h2>What clients have shared</h2></div>
    <div class="review"><span class="qm">${I('quote', 26)}</span><blockquote>${C.review.q}</blockquote><cite>${C.review.who}</cite></div>
    <div class="row-head"><h3>Messages from clients</h3><span>Swipe ${I('arrow', 18)}</span></div>
    <div class="carousel" role="list">${C.reviewImgs.map(function (r) { return '<figure class="shot" role="listitem"><img src="' + r.src + '" alt="' + r.alt + '" width="600" height="600" loading="lazy"><figcaption><i></i>' + r.t + '</figcaption></figure>'; }).join('')}</div>
  </div>
</section>

<section class="sec faq" id="s14-faq">
  <div class="wrap faq-grid">
    <div class="faq-side">
      <figure class="faq-photo" style="isolation:isolate"><img src="${p[2].src}" alt="${p[2].alt}" width="${p[2].w}" height="${p[2].h}" style="object-position:62% 0%;transform:translate(-22.5%,17.5%) scale(1.5)" loading="lazy"></figure>
      <span class="lbl">Questions</span>
      <h2>Gentle answers to common questions</h2>
      <p>Still unsure? A short Pre-Consultation Call is a calm way to begin.</p>
      <a class="btn sage" ${wa}>${I('whatsapp', 19)}Ask on WhatsApp</a>
    </div>
    <div class="acc">${C.faq.map(function (f, i) { return '<details' + (i === 0 ? ' open' : '') + '><summary>' + f.q + '<i>' + I('plus', 18, 2) + '</i></summary><p>' + f.a + '</p></details>'; }).join('')}</div>
  </div>
</section>

<section class="sec contact" id="s14-contact">
  <div class="wrap">
    <div class="panel">
      <div>
        <span class="lbl">Book a session</span>
        <h2>Take the first gentle step</h2>
        <p>${C.tagline} Message, call or email to book your session.</p>
        <div class="cbtns">
          <a class="btn blush" ${wa}>${I('whatsapp', 20)}<span>WhatsApp</span></a>
          <a class="btn blush" href="${C.tel}">${I('phone', 19)}<span>${C.phone}</span></a>
          <a class="btn blush" href="${C.mailto}">${I('mail', 19)}<span>Email</span></a>
          <a class="btn blush" href="${C.instagramUrl}" target="_blank" rel="noopener">${I('instagram', 19)}<span>${C.instagram}</span></a>
        </div>
      </div>
      <div class="locs">${C.locations.map(function (l) { return '<div class="loc"><i>' + I('pin', 22) + '</i>' + l + '</div>'; }).join('')}</div>
    </div>
  </div>
</section>

<footer class="foot">
  <div class="wrap">
    <div class="foot-grid">
      <div><a class="brand" href="#s14-top"><img src="${C.logo}" alt="${C.brand} logo" width="48" height="48" loading="lazy"><span><b>${C.brand}</b><small>${C.title}</small></span></a><p>${C.tagline} ${C.subtitle}.</p></div>
      <div><h3>Contact</h3><ul>
        <li><a href="${C.tel}">${I('phone', 17)}${C.phone}</a></li>
        <li><a ${wa}>${I('whatsapp', 17)}WhatsApp</a></li>
        <li><a href="${C.mailto}">${I('mail', 17)}<span>${C.email.replace('@', '@<wbr>')}</span></a></li>
        <li><a href="${C.instagramUrl}" target="_blank" rel="noopener">${I('instagram', 17)}${C.instagram}</a></li>
      </ul></div>
      <div><h3>Locations</h3><ul>${C.locations.map(function (l) { return '<li>' + l + '</li>'; }).join('')}</ul><p>${C.web}</p></div>
    </div>
    <div class="foot-bot"><span>&copy; 2026 CST with Narayni</span><ul>${C.policies.map(function (x) { return '<li>' + x + '</li>'; }).join('')}</ul></div>
  </div>
</footer>
</div>`;
  }
};
