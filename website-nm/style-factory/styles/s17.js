window.STYLES = window.STYLES || {};
window.STYLES[17] = {
  name: 'Ocean Ripple',
  fonts: 'Raleway:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400',
  page: '#FFFFFF',
  checks: [
    ['#FFFFFF', '#0F5C6B', 'hero heading / text on teal'],
    ['#FFFFFF', '#123F49', 'white text on deep teal'],
    ['#FFFFFF', '#0B2F37', 'white text on darkest teal stop'],
    ['#D3ECEF', '#0F5C6B', 'aqua label on teal'],
    ['#D3ECEF', '#0B2F37', 'aqua label on darkest teal'],
    ['#E3F1F3', '#0F5C6B', 'hero body text on teal'],
    ['#E3F1F3', '#123F49', 'band body text on deep teal'],
    ['#FFFFFF', '#2C707D', 'chip text on translucent chip over teal'],
    ['#FFFFFF', '#1F6A78', 'glass card text on teal band'],
    ['#E3F1F3', '#1F6A78', 'glass card body on teal band'],
    ['#D3ECEF', '#1F6A78', 'aqua small label in glass contact rows'],
    ['#123F49', '#FFFFFF', 'light button text, white stop'],
    ['#123F49', '#D3ECEF', 'light button text, aqua stop'],
    ['#FFFFFF', '#0F5C6B', 'teal button text, top stop'],
    ['#FFFFFF', '#123F49', 'teal button text, bottom stop'],
    ['#123F49', '#FFFFFF', 'headings on white'],
    ['#123F49', '#EEF7F8', 'headings on aqua mist'],
    ['#123F49', '#E2F1F3', 'headings on deeper mist stop'],
    ['#2E5560', '#FFFFFF', 'body text on white'],
    ['#2E5560', '#EEF7F8', 'body text on aqua mist'],
    ['#2E5560', '#E2F1F3', 'body text on deeper mist stop'],
    ['#0F5C6B', '#FFFFFF', 'teal label on white'],
    ['#0F5C6B', '#EEF7F8', 'teal label on mist'],
    ['#0F5C6B', '#D3ECEF', 'chip text on aqua chip'],
    ['#123F49', '#D3ECEF', 'tag text on aqua'],
    ['#FFFFFF', '#0F5C6B', 'node number on teal'],
    ['#D3ECEF', '#123F49', 'featured price label on deep teal'],
    ['#E3F1F3', '#0B2F37', 'footer text'],
    ['#A9CBD1', '#0B2F37', 'footer muted / policies'],
    ['#FFFFFF', '#0B2F37', 'footer links']
  ],
  css: `
.s17{--teal:#0F5C6B;--deep:#123F49;--abyss:#0B2F37;--aqua:#D3ECEF;--mist:#EEF7F8;--ink:#123F49;--text:#2E5560;--foam:#E3F1F3;
  font-family:'Raleway',system-ui,-apple-system,'Segoe UI',sans-serif;color:var(--text);background:#fff;font-size:17px;line-height:1.7;overflow-x:clip;-webkit-font-smoothing:antialiased}
.s17 *,.s17 *::before,.s17 *::after{box-sizing:border-box}
.s17 img{max-width:100%;height:auto;display:block}
.s17 figure{margin:0}
.s17 a{color:inherit}
.s17 h1,.s17 h2,.s17 h3{margin:0;color:var(--ink);font-weight:300;overflow-wrap:break-word;text-wrap:balance;letter-spacing:.005em}
.s17 h2{font-size:clamp(26px,4.4vw,42px);line-height:1.18}
.s17 h2 em{font-style:italic;font-weight:300;color:var(--teal)}
.s17 h3{font-size:21px;line-height:1.3;font-weight:600}
.s17 p{margin:0}
.s17 .wrap{width:min(1160px,100% - 40px);margin-inline:auto}
.s17 .sec{padding:56px 0;position:relative}
.s17 .kick{display:inline-flex;align-items:center;gap:10px;font-size:13px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--teal)}
.s17 .kick::before{content:"";width:22px;height:22px;flex:none;border-radius:50%;background:radial-gradient(circle,currentColor 0 2.5px,transparent 3px),radial-gradient(circle,transparent 0 6px,currentColor 6.5px 7.3px,transparent 7.8px),radial-gradient(circle,transparent 0 9.6px,currentColor 10px 10.6px,transparent 11px);opacity:.85}
.s17 .head{max-width:700px;margin-bottom:44px}
.s17 .head.c{margin-inline:auto;text-align:center}
.s17 .head h2{margin-top:14px}
.s17 .head p{margin-top:16px;font-size:17px}
.s17 .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:48px;padding:0 26px;border-radius:999px;font:600 15px/1 'Raleway',sans-serif;letter-spacing:.04em;text-decoration:none;white-space:nowrap;transition:transform .25s ease,box-shadow .25s ease}
.s17 .btn:hover{transform:translateY(-2px)}
.s17 .btn:focus-visible,.s17 summary:focus-visible,.s17 .nav a:focus-visible{outline:2px solid #7CC3CD;outline-offset:3px}
.s17 .btn-light{background:linear-gradient(180deg,#FFFFFF,#D3ECEF);color:var(--deep);box-shadow:0 10px 26px -10px rgba(0,0,0,.45),inset 0 1px 0 #fff}
.s17 .btn-teal{background:linear-gradient(180deg,#0F5C6B,#123F49);color:#fff;box-shadow:0 12px 26px -12px rgba(15,92,107,.7),inset 0 1px 0 rgba(255,255,255,.18)}
.s17 .btn-ghost{color:#fff;border:1px solid rgba(211,236,239,.55);background:rgba(255,255,255,.04)}
.s17 .btn-ghost:hover{background:rgba(255,255,255,.1)}
.s17 .btn-line{color:var(--deep);border:1px solid #9FCBD2;background:#fff}

.s17 .hero{position:relative;overflow:hidden;color:var(--foam);
  background:radial-gradient(120% 90% at 78% 40%,#16707F 0%,#0F5C6B 34%,#123F49 68%,#0B2F37 100%)}
.s17 .hero::before{content:"";position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(60% 50% at 12% 0%,rgba(211,236,239,.10),transparent 70%),radial-gradient(40% 40% at 90% 100%,rgba(0,0,0,.25),transparent 70%)}
.s17 .top{position:relative;z-index:5;display:flex;align-items:center;gap:18px;padding:18px 0;border-bottom:1px solid rgba(211,236,239,.16)}
.s17 .brand{display:flex;align-items:center;gap:12px;min-width:0;text-decoration:none;color:#fff;margin-right:auto}
.s17 .brand img{width:46px;height:46px;border-radius:50%;border:2px solid #fff;flex:none;object-fit:cover;box-shadow:0 0 0 5px rgba(211,236,239,.12)}
.s17 .brand b{display:block;font-weight:300;font-size:21px;line-height:1.1;letter-spacing:.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s17 .brand small{display:block;font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--aqua);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s17 .brand span{min-width:0}
.s17 .nav{display:none;gap:24px}
.s17 .nav a{white-space:nowrap;font-size:14px;font-weight:500;letter-spacing:.06em;text-decoration:none;color:var(--foam);padding:8px 0;border-bottom:1px solid transparent}
.s17 .nav a:hover{border-color:var(--aqua);color:#fff}
.s17 .top .btn{min-height:44px;padding:0 20px;font-size:14px}
.s17 details[data-menu]{position:relative;flex:none}
.s17 details[data-menu] summary{list-style:none;cursor:pointer;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;border:1px solid rgba(211,236,239,.45);color:#fff}
.s17 details[data-menu] summary::-webkit-details-marker{display:none}
.s17 .burger{width:18px;height:12px;position:relative;border-top:1.6px solid currentColor;border-bottom:1.6px solid currentColor}
.s17 .burger::after{content:"";position:absolute;left:0;right:0;top:50%;height:1.6px;margin-top:-.8px;background:currentColor}
.s17 details[data-menu][open] summary{background:rgba(255,255,255,.12)}
.s17 .panel{position:absolute;right:0;top:calc(100% + 12px);width:min(270px,calc(100vw - 40px));background:#fff;border-radius:18px;padding:10px;box-shadow:0 24px 50px -16px rgba(5,30,36,.6),0 0 0 1px rgba(15,92,107,.12);z-index:30}
.s17 .panel a:not(.btn){display:flex;align-items:center;justify-content:space-between;padding:12px 14px;border-radius:12px;text-decoration:none;color:var(--deep);font-weight:500;font-size:16px}
.s17 .panel a:not(.btn):hover{background:var(--mist)}
.s17 .panel a .ic{color:var(--teal)}
.s17 .panel .btn{display:flex;margin-top:6px;width:100%;color:#fff}
.s17 .top .book{display:none}

.s17 .hero-in{position:relative;z-index:2;display:grid;gap:44px;padding:52px 0 120px;align-items:center}
.s17 .hero .kick{color:var(--aqua)}
.s17 .hero-in>div:first-child{position:relative;z-index:2}
.s17 .hero h1{color:#fff;font-size:clamp(34px,7vw,64px);line-height:1.08;font-weight:300;margin-top:18px}
.s17 .hero h1 span{display:block;font-style:italic;font-weight:300;color:var(--aqua)}
.s17 .hero .lead{margin-top:22px;max-width:540px;font-size:18px;color:var(--foam)}
.s17 .tags{margin-top:22px;display:flex;flex-wrap:wrap;gap:8px 18px;font-size:16px;color:#fff;font-style:italic}
.s17 .tags span:last-child{font-style:normal;color:var(--aqua)}
.s17 .ctas{margin-top:30px;display:flex;flex-wrap:wrap;gap:12px}
.s17 .stats{margin-top:40px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:1px solid rgba(211,236,239,.22);max-width:560px}
.s17 .stats div{padding:18px 12px 0 0}
.s17 .stats div+div{padding-left:16px;border-left:1px solid rgba(211,236,239,.18)}
.s17 .stats b{display:block;font-size:clamp(26px,4vw,36px);line-height:1.1;font-weight:300;color:#fff}
.s17 .stats span{display:block;margin-top:6px;font-size:13px;line-height:1.4;letter-spacing:.06em;color:var(--aqua)}

.s17 .art{position:relative;width:min(470px,100%);aspect-ratio:1;margin-inline:auto}
.s17 .rings{position:absolute;left:50%;top:50%;width:190%;height:190%;transform:translate(-50%,-50%);pointer-events:none}
.s17 .rings circle{fill:none;stroke:#fff}
.s17 .portrait{position:absolute;inset:16%;border-radius:50%;padding:7px;
  background:conic-gradient(from 200deg,#D3ECEF,#FFFFFF,#7CC3CD,#0F5C6B,#D3ECEF);box-shadow:0 30px 60px -20px rgba(0,0,0,.55),0 0 0 14px rgba(255,255,255,.05)}
.s17 .portrait img{width:100%;height:100%;object-fit:cover;object-position:50% 30%;border-radius:50%;border:3px solid #123F49}
.s17 .drop{position:absolute;width:14px;height:14px;border-radius:50%;background:#fff;box-shadow:0 0 0 6px rgba(255,255,255,.14),0 0 18px rgba(211,236,239,.9)}
.s17 .drop.a{left:10%;top:24%}
.s17 .drop.b{right:6%;bottom:30%;width:9px;height:9px}
.s17 .badge{position:absolute;left:50%;bottom:4%;transform:translateX(-50%);white-space:nowrap;display:flex;align-items:center;gap:8px;padding:10px 18px;border-radius:999px;background:#fff;color:var(--deep);font-size:14px;font-weight:600;letter-spacing:.04em;box-shadow:0 14px 30px -12px rgba(0,0,0,.5)}
.s17 .badge .ic{color:var(--teal)}
.s17 .wave{position:absolute;left:0;bottom:-1px;width:100%;height:90px;display:block;z-index:3}
@media (prefers-reduced-motion:no-preference){
  .s17 .rings .pulse{transform-origin:center;transform-box:fill-box;animation:s17-ripple 7s ease-out infinite}
  .s17 .rings .pulse.d2{animation-delay:2.3s}
  .s17 .rings .pulse.d3{animation-delay:4.6s}
}
@keyframes s17-ripple{from{transform:scale(.55);opacity:.5}to{transform:scale(1.15);opacity:0}}

.s17 .science{background:linear-gradient(180deg,#FFFFFF 0%,#EEF7F8 55%,#E2F1F3 100%)}
.s17 .sci{display:grid;gap:40px;align-items:center}
.s17 .figure{position:relative;border-radius:32px;padding:26px 18px;background:radial-gradient(80% 60% at 50% 18%,#FFFFFF 0%,#EEF7F8 60%,#E2F1F3 100%);box-shadow:0 30px 60px -36px rgba(18,63,73,.45),0 0 0 1px rgba(15,92,107,.10)}
.s17 .figure svg{display:block;width:100%;max-width:360px;height:auto;margin-inline:auto}
.s17 .figure figcaption{text-align:center;font-size:14px;letter-spacing:.06em;color:var(--teal);margin-top:6px;font-weight:500}
.s17 .sci-text>p{font-size:17px}
.s17 .sci-text>p+p{margin-top:14px}
.s17 .sys{margin-top:30px;display:grid;gap:14px}
.s17 .sys article{position:relative;display:grid;grid-template-columns:auto 1fr;gap:16px;align-items:start;padding:20px 22px;background:#fff;border-radius:20px;box-shadow:0 16px 36px -24px rgba(18,63,73,.45),0 0 0 1px rgba(15,92,107,.10)}
.s17 .sys article::after{content:"";position:absolute;left:22px;right:22px;bottom:0;height:2px;border-radius:2px;background:linear-gradient(90deg,#0F5C6B,#7CC3CD,transparent)}
.s17 .sys .n{position:relative;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;color:#fff;background:linear-gradient(150deg,#0F5C6B,#123F49);box-shadow:0 0 0 5px #EEF7F8,0 0 0 6px #C2E1E6}
.s17 .sys .n i{position:absolute;right:-8px;top:-8px;width:22px;height:22px;border-radius:50%;background:#fff;color:var(--teal);font:700 13px/22px 'Raleway',sans-serif;font-style:normal;text-align:center;box-shadow:0 0 0 1px #C2E1E6}
.s17 .sys h3{font-size:20px}
.s17 .sys p{margin-top:4px;font-size:16px;line-height:1.65}

.s17 .band{color:var(--foam);background:linear-gradient(160deg,#0F5C6B 0%,#123F49 70%,#0F4C59 100%);padding:96px 0 100px;overflow:hidden}
.s17 .band .w-top,.s17 .band .w-bot{position:absolute;left:0;width:100%;height:70px;display:block}
.s17 .band .w-top{top:-1px}
.s17 .band .w-bot{bottom:-1px}
.s17 .band::before{content:"";position:absolute;right:-180px;top:50%;width:620px;height:620px;transform:translateY(-50%);border-radius:50%;pointer-events:none;
  background:repeating-radial-gradient(circle,rgba(255,255,255,.07) 0 1px,transparent 1.5px 34px);-webkit-mask:radial-gradient(circle,#000 30%,transparent 70%);mask:radial-gradient(circle,#000 30%,transparent 70%)}
.s17 .band .kick{color:var(--aqua)}
.s17 .band h2{color:#fff}
.s17 .band h2 em{color:var(--aqua)}
.s17 .band .head p{color:var(--foam)}
.s17 .ben{position:relative;display:grid;gap:32px;align-items:center}
.s17 .ben-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:14px}
.s17 .ben-list li{list-style:none;display:flex;gap:14px;align-items:flex-start;padding:18px 18px;border-radius:18px;background:linear-gradient(160deg,rgba(255,255,255,.10),rgba(255,255,255,.04));border:1px solid rgba(211,236,239,.18);color:#fff;font-size:16px;line-height:1.5;font-weight:500}
.s17 .ben-list .ic{flex:none;color:var(--aqua);margin-top:1px}
.s17 .ben-list ul,.s17 ul.ben-list{margin:0;padding:0}
.s17 .chips{margin-top:26px;display:flex;flex-wrap:wrap;gap:10px}
.s17 .chips span{display:inline-flex;align-items:center;gap:8px;padding:9px 16px;border-radius:999px;background:rgba(255,255,255,.12);border:1px solid rgba(211,236,239,.3);color:#fff;font-size:15px;font-weight:500}
.s17 .chips span::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--aqua);box-shadow:0 0 0 3px rgba(211,236,239,.2)}
.s17 .note{margin-top:26px;display:flex;gap:14px;align-items:flex-start;padding:18px 20px;border-left:2px solid var(--aqua);background:rgba(0,0,0,.12);border-radius:0 16px 16px 0;font-size:16px;color:var(--foam)}
.s17 .note .ic{flex:none;color:var(--aqua);margin-top:2px}
.s17 .ben-photo{position:relative;border-radius:200px 200px 28px 28px;overflow:hidden;box-shadow:0 30px 60px -24px rgba(0,0,0,.6),0 0 0 1px rgba(211,236,239,.25);max-width:420px;width:100%;margin-inline:auto}
.s17 .ben-photo img{width:100%;height:auto;aspect-ratio:4/5;object-fit:cover}
.s17 .ben-photo::after{content:"";position:absolute;inset:10px;border-radius:190px 190px 20px 20px;border:1px solid rgba(255,255,255,.45);pointer-events:none}

.s17 .session{background:#fff}
.s17 .dur{display:inline-flex;align-items:center;gap:10px;margin-top:18px;padding:10px 18px;border-radius:999px;background:var(--aqua);color:var(--deep);font-weight:600;font-size:15px}
.s17 .dur .ic{color:var(--teal)}
.s17 .steps{position:relative;display:grid;gap:22px;padding-left:34px;margin:0;list-style:none}
.s17 .steps::before{content:"";position:absolute;left:13px;top:8px;bottom:8px;width:2px;background:linear-gradient(180deg,#0F5C6B,#7CC3CD 60%,rgba(124,195,205,.1))}
.s17 .steps .wline{display:none}
.s17 .step{position:relative}
.s17 .step .node{position:absolute;left:-34px;top:16px;width:28px;height:28px;border-radius:50%;background:linear-gradient(150deg,#0F5C6B,#123F49);color:#fff;display:grid;place-items:center;font-size:14px;font-weight:700;box-shadow:0 0 0 5px #fff,0 0 0 6px #C2E1E6,0 0 0 11px rgba(211,236,239,.35)}
.s17 .step .card{padding:22px 22px 24px;border-radius:22px;background:linear-gradient(180deg,#FFFFFF,#EEF7F8);box-shadow:0 18px 40px -28px rgba(18,63,73,.5),0 0 0 1px rgba(15,92,107,.10)}
.s17 .step .card .ic{color:var(--teal)}
.s17 .step h3{margin-top:10px}
.s17 .step p{margin-top:6px;font-size:16px}
.s17 .expect{margin-top:56px;display:grid;gap:0;border-radius:30px;overflow:hidden;background:var(--mist);box-shadow:0 0 0 1px rgba(15,92,107,.10)}
.s17 .expect img{width:100%;height:auto;aspect-ratio:3/2;object-fit:cover}
.s17 .expect .txt{padding:34px 28px;position:relative}
.s17 .expect .txt .ic{color:#7CC3CD}
.s17 .expect blockquote{margin:12px 0 0;font-size:clamp(19px,2.4vw,23px);line-height:1.55;font-weight:400;color:var(--ink);font-style:italic}

.s17 .care{background:linear-gradient(180deg,#EEF7F8,#FFFFFF 70%)}
.s17 .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:22px}
.s17 .spec{position:relative;padding:34px 26px 28px;border-radius:24px;background:#fff;box-shadow:0 22px 44px -30px rgba(18,63,73,.45),0 0 0 1px rgba(15,92,107,.09);overflow:hidden;transition:transform .3s ease,box-shadow .3s ease}
.s17 .spec:hover{transform:translateY(-4px);box-shadow:0 28px 50px -28px rgba(18,63,73,.55),0 0 0 1px rgba(15,92,107,.18)}
.s17 .spec::before{content:"";position:absolute;right:-70px;top:-70px;width:180px;height:180px;border-radius:50%;background:repeating-radial-gradient(circle,rgba(15,92,107,.10) 0 1px,transparent 1.5px 16px);pointer-events:none}
.s17 .ripico{position:relative;width:56px;height:56px;margin:8px 0 26px 8px;border-radius:50%;display:grid;place-items:center;color:#fff;background:linear-gradient(150deg,#0F5C6B,#123F49);box-shadow:0 0 0 7px #EEF7F8,0 0 0 8px #C2E1E6,0 0 0 15px rgba(238,247,248,.6),0 0 0 16px #DCEEF1}
.s17 .spec h3{position:relative}
.s17 .spec p{position:relative;margin-top:8px;font-size:16px}

.s17 .about{background:#fff}
.s17 .ab{display:grid;gap:40px;align-items:center}
.s17 .ab-photo{position:relative;max-width:440px;width:100%;margin-inline:auto}
.s17 .ab-photo img{width:100%;height:auto;aspect-ratio:2/3;object-fit:cover;border-radius:999px 999px 30px 30px;box-shadow:0 30px 60px -30px rgba(18,63,73,.6)}
.s17 .ab-photo::before{content:"";position:absolute;inset:-14px -14px 22px 22px;border-radius:999px 999px 36px 36px;border:1px solid #9FCBD2;z-index:-1}
.s17 .ab-photo{z-index:0}
.s17 .ab-photo .tag{position:absolute;left:14px;bottom:16px;max-width:calc(100% - 28px);padding:12px 16px;border-radius:16px;background:linear-gradient(150deg,#0F5C6B,#123F49);color:#fff;font-size:14px;line-height:1.45;font-weight:500;box-shadow:0 18px 30px -14px rgba(5,30,36,.6)}
.s17 .ab-photo .tag b{display:block;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:var(--aqua);font-weight:600}
.s17 .ab .bio{margin-top:18px;font-size:17px}
.s17 .quote{margin:24px 0 0;padding:22px 24px;border-radius:20px;background:var(--mist);position:relative;font-size:20px;line-height:1.5;font-style:italic;color:var(--ink)}
.s17 .quote::before{content:"";position:absolute;left:24px;top:-6px;width:40px;height:3px;border-radius:3px;background:linear-gradient(90deg,#0F5C6B,#7CC3CD)}
.s17 .creds{margin:24px 0 0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:10px 24px}
.s17 .creds li{display:flex;gap:10px;align-items:flex-start;font-size:16px;line-height:1.55;padding:8px 0;border-bottom:1px solid #DCEEF1}
.s17 .creds .ic{flex:none;color:var(--teal);margin-top:2px}
.s17 .pac{margin-top:18px;font-size:15px;color:var(--teal);font-weight:500}

.s17 .fees{background:linear-gradient(180deg,#FFFFFF,#EEF7F8)}
.s17 .prices{display:grid;grid-template-columns:minmax(0,1fr);max-width:560px;margin-inline:auto;gap:22px;align-items:stretch}
.s17 .price{position:relative;display:flex;flex-direction:column;padding:34px 28px 28px;border-radius:26px;background:#fff;box-shadow:0 24px 50px -32px rgba(18,63,73,.5),0 0 0 1px rgba(15,92,107,.10);overflow:hidden}
.s17 .price .arc{position:absolute;right:-60px;top:-60px;width:200px;height:200px;pointer-events:none}
.s17 .price .arc circle{fill:none;stroke:#0F5C6B;opacity:.12}
.s17 .price h3{position:relative}
.s17 .price .pill+h3{padding-right:100px}
.s17 .price .sub{display:block;margin-top:4px;font-size:15px;font-weight:500;color:var(--teal)}
.s17 .price .amt{position:relative;margin:18px 0 4px;font-size:46px;line-height:1;font-weight:300;color:var(--ink)}
.s17 .price p{position:relative;font-size:16px;flex:1;margin-top:12px}
.s17 .price .btn{margin-top:24px;width:100%}
.s17 .price .pill{position:absolute;right:20px;top:20px;padding:6px 12px;border-radius:999px;background:var(--aqua);color:var(--deep);font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}
.s17 .price.hi{background:linear-gradient(165deg,#0F5C6B 0%,#123F49 100%);color:var(--foam);box-shadow:0 30px 60px -28px rgba(15,92,107,.85)}
.s17 .price.hi h3,.s17 .price.hi .amt{color:#fff}
.s17 .price.hi .sub{color:var(--aqua)}
.s17 .price.hi .arc circle{stroke:#fff;opacity:.16}
.s17 .home{margin-top:26px;display:grid;gap:22px;padding:28px;border-radius:26px;background:#fff;box-shadow:0 0 0 1px rgba(15,92,107,.12)}
.s17 .home h3{display:flex;align-items:center;gap:12px}
.s17 .home h3 .ic{color:var(--teal);flex:none}
.s17 .home p{margin-top:8px;font-size:16px}
.s17 .home ul{margin:0;padding:0;list-style:none;display:grid;gap:10px}
.s17 .home li{position:relative;padding-left:24px;font-size:16px;line-height:1.6}
.s17 .home li::before{content:"";position:absolute;left:2px;top:.55em;width:9px;height:9px;border-radius:50%;border:2px solid #0F5C6B;box-shadow:0 0 0 3px #D3ECEF}
.s17 .pnote{margin-top:18px;text-align:center;font-size:15px;color:var(--text)}

.s17 .stories{background:#fff}
.s17 .rev{position:relative;max-width:860px;margin:0 auto 44px;text-align:center;padding:44px 26px 36px;border-radius:32px;background:radial-gradient(100% 120% at 50% 0%,#FFFFFF,#EEF7F8);box-shadow:0 0 0 1px rgba(15,92,107,.10),0 30px 60px -40px rgba(18,63,73,.5)}
.s17 .rev .qi{width:60px;height:60px;margin:-74px auto 18px;border-radius:50%;display:grid;place-items:center;color:#fff;background:linear-gradient(150deg,#0F5C6B,#123F49);box-shadow:0 0 0 7px #fff,0 0 0 8px #C2E1E6}
.s17 .rev p{font-size:clamp(19px,2.5vw,24px);line-height:1.55;color:var(--ink);font-style:italic;font-weight:400}
.s17 .rev cite{display:block;margin-top:16px;font-style:normal;font-size:15px;font-weight:600;color:var(--teal);letter-spacing:.03em}
.s17 .shots{display:flex;gap:18px;overflow-x:auto;scroll-snap-type:x mandatory;padding:6px 4px 18px;scrollbar-width:thin;scrollbar-color:#9FCBD2 transparent}
.s17 .shots figure{flex:0 0 min(260px,78%);margin:0;scroll-snap-align:start;padding:10px;border-radius:22px;background:linear-gradient(180deg,#EEF7F8,#FFFFFF);box-shadow:0 0 0 1px rgba(15,92,107,.12),0 16px 30px -24px rgba(18,63,73,.5)}
.s17 .shots img{width:100%;height:auto;aspect-ratio:1/1;object-fit:cover;border-radius:14px}
.s17 .shots figcaption{display:flex;align-items:center;gap:8px;padding:12px 6px 4px;font-size:14px;font-weight:600;color:var(--ink)}
.s17 .shots figcaption::before{content:"";width:8px;height:8px;border-radius:50%;background:#0F5C6B;box-shadow:0 0 0 3px #D3ECEF}
.s17 .hint{margin-top:6px;font-size:14px;color:var(--text);text-align:center}

.s17 .contact{position:relative;overflow:hidden;color:var(--foam);background:radial-gradient(90% 120% at 85% 100%,#16707F 0%,#0F5C6B 30%,#123F49 65%,#0B2F37 100%);padding:110px 0 0}
.s17 .contact .w-top{position:absolute;left:0;top:-1px;width:100%;height:70px;display:block}
.s17 .contact .crings{position:absolute;right:-220px;bottom:-260px;width:760px;height:760px;pointer-events:none}
.s17 .contact .crings circle{fill:none;stroke:#fff;opacity:.13}
.s17 .cbox{position:relative;display:grid;gap:34px;align-items:end}
.s17 .contact .kick{color:var(--aqua)}
.s17 .contact h2{color:#fff;margin-top:14px}
.s17 .contact h2 em{color:var(--aqua)}
.s17 .contact .lead{margin-top:16px;font-size:17px;max-width:520px}
.s17 .locs{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}
.s17 .locs span{display:inline-flex;align-items:center;gap:8px;padding:9px 16px;border-radius:999px;border:1px solid rgba(211,236,239,.35);color:#fff;font-size:15px;font-weight:500}
.s17 .locs .ic{color:var(--aqua)}
.s17 .clinks{display:grid;gap:12px}
.s17 .clinks a{display:flex;align-items:center;gap:14px;padding:16px 18px;border-radius:18px;text-decoration:none;color:#fff;background:linear-gradient(160deg,rgba(255,255,255,.10),rgba(255,255,255,.04));border:1px solid rgba(211,236,239,.2);transition:background .25s ease}
.s17 .clinks a:hover{background:rgba(255,255,255,.14)}
.s17 .clinks .ci{flex:none;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:#fff;color:var(--teal)}
.s17 .clinks a>span:last-child{min-width:0}
.s17 .clinks small{display:block;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:var(--aqua);font-weight:600}
.s17 .clinks b{display:block;font-weight:500;font-size:16px;overflow-wrap:anywhere}
.s17 .foot{position:relative;margin-top:80px;padding:34px 0 30px;border-top:1px solid rgba(211,236,239,.16);display:grid;gap:22px}
.s17 .foot .brand{margin:0}
.s17 .foot ul{margin:0;padding:0;list-style:none;display:flex;flex-wrap:wrap;gap:8px 22px;font-size:14px;color:#A9CBD1}
.s17 .foot .copy{font-size:13px;color:#A9CBD1}
.s17 .foot .web{font-size:15px;color:#fff}

@media (min-width:720px){
  .s17 .sec{padding:96px 0}
  .s17 .top .book{display:inline-flex}
  .s17 .expect img{aspect-ratio:16/9}
  .s17 .home{grid-template-columns:1fr 1.3fr;padding:32px 36px}
  .s17 .foot{grid-template-columns:auto 1fr auto;align-items:center}
  .s17 .foot ul{justify-content:center}
}
@media (min-width:760px){
  .s17 .steps{grid-template-columns:repeat(3,minmax(0,1fr));gap:0;padding-left:0;padding-top:0}
  .s17 .steps::before{display:none}
  .s17 .steps .wline{display:block;position:absolute;left:0;top:0;width:100%;height:120px}
  .s17 .step{padding:0 12px;text-align:center;display:flex;flex-direction:column}
  .s17 .step .card{flex:1}
  .s17 .step .node{position:relative;left:auto;top:auto;margin:76px auto 22px}
  .s17 .step:nth-of-type(2) .node{margin-top:16px}
  .s17 .step:nth-of-type(2) .card{margin-top:0}
  .s17 .step .card{text-align:left}
}
@media (min-width:1000px){
  .s17 .expect{grid-template-columns:1fr 1fr}
  .s17 .expect img{aspect-ratio:4/3;align-self:stretch}
  .s17 .expect .txt{padding:44px 40px;align-self:center}
}
@media (min-width:1040px){
  .s17 .nav{display:flex}
  .s17 details[data-menu]{display:none}
}
@media (min-width:860px){
  .s17 .hero-in{grid-template-columns:1.08fr 1fr;padding:72px 0 150px}
  .s17 .sci{grid-template-columns:.9fr 1.1fr;gap:64px}
  .s17 .ben{grid-template-columns:1.25fr 1fr;gap:64px}
  .s17 .ab{grid-template-columns:.85fr 1.15fr;gap:72px}
  .s17 .cbox{grid-template-columns:1.1fr 1fr;gap:64px}
  .s17 .prices{grid-template-columns:repeat(3,minmax(0,1fr));max-width:none}
}
@media (max-width:420px){
  .s17 .brand small{display:none}
  .s17 .brand b{font-size:19px}
  .s17 .stats span{font-size:13px;letter-spacing:.02em}
  .s17 .badge{font-size:13px;padding:9px 14px;left:0;right:0;margin-inline:auto;width:max-content;max-width:100%;transform:none;white-space:normal;letter-spacing:0;text-align:center;line-height:1.3}
  .s17 .foot .brand small{display:block}
  .s17 .clinks b{font-size:15px}
  .s17 .price .amt{font-size:40px}
}
`,
  html: function (C, I) {
    var wa = 'href="' + C.whatsapp + '" target="_blank" rel="noopener"';
    var ig = 'href="' + C.instagramUrl + '" target="_blank" rel="noopener"';
    var nav = [['s17-science', 'The science'], ['s17-session', 'Session'], ['s17-care', 'Specialities'], ['s17-about', 'About'], ['s17-fees', 'Fees'], ['s17-contact', 'Contact']];
    var ringSet = function (cx, cy, from, step, n, op) {
      var o = '';
      for (var i = 0; i < n; i++) { o += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (from + i * step) + '" stroke-width="1" opacity="' + Math.max(0.04, op - i * (op / n)).toFixed(3) + '"/>'; }
      return o;
    };
    var spine = '';
    for (var k = 0; k < 22; k++) { var yy = 132 + k * 12.4; spine += '<circle cx="160" cy="' + yy.toFixed(1) + '" r="' + (k > 17 ? 2.6 : 3.3) + '" fill="url(#s17-g1)"/>'; }
    var body = '' +
      '<svg viewBox="0 0 320 500" role="img" aria-label="Abstract outline of the body showing the vagus nerve, the cerebrospinal fluid around the brain and spine, and the fascia">' +
      '<defs><linearGradient id="s17-g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0F5C6B"/><stop offset="1" stop-color="#5FA9B4"/></linearGradient>' +
      '<radialGradient id="s17-g2" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#D3ECEF" stop-opacity=".95"/><stop offset="1" stop-color="#D3ECEF" stop-opacity="0"/></radialGradient></defs>' +
      '<g fill="none" stroke="#0F5C6B">' + ringSet(160, 72, 66, 16, 6, 0.22) + '</g>' +
      '<ellipse cx="160" cy="72" rx="44" ry="52" fill="#FFFFFF" stroke="#0F5C6B" stroke-width="1.4"/>' +
      '<ellipse cx="160" cy="68" rx="31" ry="36" fill="url(#s17-g2)" stroke="#7CC3CD" stroke-width="1" stroke-dasharray="2 4"/>' +
      '<rect x="151" y="118" width="18" height="300" rx="9" fill="#D3ECEF" opacity=".75"/>' +
      '<g fill="none" stroke="#0F5C6B" stroke-width="1.3" stroke-linecap="round" stroke-dasharray="1 6">' +
      '<path d="M146 124 C 146 136 142 142 132 146 C 112 152 96 158 86 176"/><path d="M174 124 C 174 136 178 142 188 146 C 208 152 224 158 234 176"/>' +
      '<path d="M90 182 C 98 250 108 320 120 384"/><path d="M230 182 C 222 250 212 320 200 384"/><path d="M120 384 C 136 420 184 420 200 384"/></g>' +
      '<g fill="none" stroke="#7CC3CD" stroke-width=".9" opacity=".7">' +
      '<path d="M100 196 C 140 230 180 240 222 214"/><path d="M104 236 C 150 270 176 278 218 252"/><path d="M108 280 C 148 300 178 306 212 292"/><path d="M114 326 C 150 340 172 342 206 332"/>' +
      '<path d="M104 210 C 150 236 186 270 206 330"/><path d="M216 210 C 172 240 136 280 114 330"/></g>' +
      spine +
      '<path d="M150 408 L170 408 L160 436 Z" fill="#0F5C6B" opacity=".85"/>' +
      '<g fill="none" stroke="url(#s17-g1)" stroke-width="2" stroke-linecap="round"><path d="M154 116 C 146 150 140 168 136 196 C 132 226 126 246 128 272 C 130 296 122 318 124 344"/>' +
      '<path d="M137 190 C 124 196 116 204 112 214" stroke-width="1.3"/><path d="M129 250 C 118 254 110 262 106 272" stroke-width="1.3"/><path d="M126 312 C 116 316 112 324 110 332" stroke-width="1.3"/></g>' +
      '<g fill="none" stroke="#5FA9B4" stroke-width="1.4" stroke-linecap="round" opacity=".7"><path d="M166 116 C 174 150 180 168 184 196 C 188 226 194 246 192 272"/></g>' +
      '<g font-family="Raleway,sans-serif" font-size="13" font-weight="700" text-anchor="middle">' +
      '<line x1="128" y1="260" x2="62" y2="260" stroke="#0F5C6B" stroke-width="1"/><circle cx="128" cy="260" r="4" fill="#0F5C6B"/><circle cx="50" cy="260" r="13" fill="#0F5C6B"/><text x="50" y="264.5" fill="#FFFFFF">1</text>' +
      '<line x1="190" y1="62" x2="258" y2="62" stroke="#0F5C6B" stroke-width="1"/><circle cx="190" cy="62" r="4" fill="#0F5C6B"/><circle cx="270" cy="62" r="13" fill="#0F5C6B"/><text x="270" y="66.5" fill="#FFFFFF">2</text>' +
      '<line x1="204" y1="300" x2="258" y2="300" stroke="#0F5C6B" stroke-width="1"/><circle cx="204" cy="300" r="4" fill="#0F5C6B"/><circle cx="270" cy="300" r="13" fill="#0F5C6B"/><text x="270" y="304.5" fill="#FFFFFF">3</text>' +
      '</g></svg>';
    var sysIcons = ['nerve', 'drop', 'web'];
    var waveDivider = function (fill1, fill2, flip) {
      return '<svg class="' + (flip ? 'w-bot' : 'w-top') + '" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true"' + (flip ? ' style="transform:scaleY(-1)"' : '') + '>' +
        '<path d="M0 0 H1440 V22 C 1200 64 960 6 720 30 S 240 62 0 20 Z" fill="' + fill2 + '" opacity=".6"/>' +
        '<path d="M0 0 H1440 V12 C 1180 48 940 0 700 20 S 220 46 0 8 Z" fill="' + fill1 + '"/></svg>';
    };
    var priceArc = '<svg class="arc" viewBox="0 0 200 200" aria-hidden="true">' + ringSet(200, 0, 20, 22, 9, 1) + '</svg>';

    return '<div class="s17">' +
      /* ---------- HERO ---------- */
      '<section class="hero" aria-label="Welcome">' +
        '<div class="wrap">' +
          '<header class="top">' +
            '<a class="brand" href="#s17-top" id="s17-top"><img src="' + C.logo + '" alt="' + C.brand + ' logo" loading="lazy" width="600" height="600"><span><b>' + C.shortName + '</b><small>' + C.role + '</small></span></a>' +
            '<nav class="nav" aria-label="Main">' + nav.map(function (n) { return '<a href="#' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav>' +
            '<a class="btn btn-light book" ' + wa + '>' + I('whatsapp', 18) + 'Book</a>' +
            '<details data-menu><summary aria-label="Open menu"><span class="burger" aria-hidden="true"></span></summary>' +
              '<div class="panel">' + nav.map(function (n) { return '<a href="#' + n[0] + '">' + n[1] + I('chevron', 16) + '</a>'; }).join('') +
              '<a class="btn btn-teal" ' + wa + '>' + I('whatsapp', 18) + 'Book a session</a></div></details>' +
          '</header>' +
          '<div class="hero-in">' +
            '<div>' +
              '<span class="kick">' + C.subtitle + ' · ' + C.locations.join(' · ') + '</span>' +
              '<h1>' + C.hero.t1 + ' <span>' + C.hero.t2 + '</span></h1>' +
              '<p class="lead">' + C.hero.desc + '</p>' +
              '<p class="tags"><span>' + C.tagline + '</span><span lang="mr">' + C.taglineMr + '</span></p>' +
              '<div class="ctas"><a class="btn btn-light" ' + wa + '>' + I('whatsapp', 18) + 'Book a session</a><a class="btn btn-ghost" href="#s17-science">How CST works' + I('arrowDown', 16) + '</a></div>' +
              '<div class="stats">' + C.stats.map(function (s) { return '<div><b>' + s.v + '</b><span>' + s.l + '</span></div>'; }).join('') + '</div>' +
            '</div>' +
            '<div class="art">' +
              '<svg class="rings" viewBox="-300 -300 600 600" aria-hidden="true">' + ringSet(0, 0, 150, 20, 8, 0.26) +
                '<circle class="pulse" cx="0" cy="0" r="200" stroke-width="1.2" opacity=".4"/><circle class="pulse d2" cx="0" cy="0" r="200" stroke-width="1.2" opacity=".4"/><circle class="pulse d3" cx="0" cy="0" r="200" stroke-width="1.2" opacity=".4"/></svg>' +
              '<div class="portrait"><img src="' + C.about.photo + '" alt="' + C.about.photoAlt + '" loading="lazy" width="746" height="734"></div>' +
              '<span class="drop a" aria-hidden="true"></span><span class="drop b" aria-hidden="true"></span>' +
              '<span class="badge">' + I('shield', 18) + C.title + '</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<svg class="wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 52 C 220 92 460 14 720 40 S 1200 88 1440 34 V90 H0 Z" fill="#FFFFFF" opacity=".28"/><path d="M0 62 C 240 96 480 30 740 52 S 1220 90 1440 50 V90 H0 Z" fill="#FFFFFF"/></svg>' +
      '</section>' +

      /* ---------- SCIENCE ---------- */
      '<section class="sec science" id="s17-science">' +
        '<div class="wrap">' +
          '<div class="head c"><span class="kick">The science, gently explained</span><h2>' + C.cst.title.replace('Craniosacral Therapy', '<em>Craniosacral Therapy</em>') + '</h2></div>' +
          '<div class="sci">' +
            '<figure class="figure">' + body + '<figcaption>Three systems CST works with</figcaption></figure>' +
            '<div class="sci-text">' +
              '<p>' + C.cst.p1 + '</p><p>' + C.cst.p2 + '</p>' +
              '<div class="sys">' + C.cst.systems.map(function (s, i) {
                return '<article><span class="n">' + I(sysIcons[i], 22) + '<i>' + (i + 1) + '</i></span><div><h3>' + s.t + '</h3><p>' + s.d + '</p></div></article>';
              }).join('') + '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* ---------- BENEFITS ---------- */
      '<section class="sec band" id="s17-benefits">' +
        waveDivider('#E2F1F3', '#E2F1F3', false) +
        '<div class="wrap ben">' +
          '<div>' +
            '<div class="head"><span class="kick">How CST can help</span><h2>Calm that <em>ripples outward</em></h2></div>' +
            '<ul class="ben-list">' + C.cst.benefits.map(function (b) { return '<li>' + I('checkCircle', 22) + '<span>' + b + '</span></li>'; }).join('') + '</ul>' +
            '<div class="chips">' + C.cst.chips.map(function (c) { return '<span>' + c + '</span>'; }).join('') + '</div>' +
            '<p class="note">' + I('heart', 20) + '<span>' + C.cst.note + '</span></p>' +
          '</div>' +
          '<figure class="ben-photo" style="margin:0"><img src="' + C.photos[2].src + '" alt="' + C.photos[2].alt + '" loading="lazy" width="' + C.photos[2].w + '" height="' + C.photos[2].h + '" style="object-position:' + C.photos[2].pos + '"></figure>' +
        '</div>' +
        waveDivider('#FFFFFF', '#FFFFFF', true) +
      '</section>' +

      /* ---------- SESSION ---------- */
      '<section class="sec session" id="s17-session">' +
        '<div class="wrap">' +
          '<div class="head c"><span class="kick">What to expect</span><h2>Your session, <em>wave by wave</em></h2><span class="dur">' + I('clock', 18) + C.session.duration + '</span></div>' +
          '<div class="steps" role="list">' +
            '<svg class="wline" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="s17-g3" x1="0" x2="1"><stop offset="0" stop-color="#7CC3CD" stop-opacity=".2"/><stop offset=".5" stop-color="#0F5C6B"/><stop offset="1" stop-color="#7CC3CD" stop-opacity=".2"/></linearGradient></defs>' +
              '<path d="M0 70 C 100 90 150 90 200 90 C 300 90 450 30 600 30 C 750 30 900 90 1000 90 C 1100 90 1150 78 1200 66" fill="none" stroke="url(#s17-g3)" stroke-width="2" vector-effect="non-scaling-stroke"/>' +
              '<path d="M0 82 C 100 102 150 102 200 102 C 300 102 450 42 600 42 C 750 42 900 102 1000 102 C 1100 102 1150 90 1200 78" fill="none" stroke="#C2E1E6" stroke-width="1" vector-effect="non-scaling-stroke"/></svg>' +
            C.session.steps.map(function (s, i) {
              return '<div class="step" role="listitem"><span class="node">' + (i + 1) + '</span><div class="card">' + I(['hand', 'spark', 'leaf'][i], 26) + '<h3>' + s.t + '</h3><p>' + s.d + '</p></div></div>';
            }).join('') +
          '</div>' +
          '<div class="expect"><img src="' + C.photos[1].src + '" alt="' + C.photos[1].alt + '" loading="lazy" width="' + C.photos[1].w + '" height="' + C.photos[1].h + '" style="object-position:' + C.photos[1].pos + '">' +
            '<div class="txt">' + I('quote', 30) + '<blockquote>' + C.session.expect + '</blockquote></div></div>' +
        '</div>' +
      '</section>' +

      /* ---------- SPECIALITIES ---------- */
      '<section class="sec care" id="s17-care">' +
        '<div class="wrap">' +
          '<div class="head c"><span class="kick">Specialities</span><h2>' + C.specialties.title.replace('Specialities', '<em>Specialities</em>') + '</h2><p>' + C.specialties.desc + '</p></div>' +
          '<div class="grid">' + C.specialties.items.map(function (s) {
            return '<article class="spec"><span class="ripico">' + I(s.icon, 26) + '</span><h3>' + s.t + '</h3><p>' + s.d + '</p></article>';
          }).join('') + '</div>' +
        '</div>' +
      '</section>' +

      /* ---------- ABOUT ---------- */
      '<section class="sec about" id="s17-about">' +
        '<div class="wrap ab">' +
          '<figure class="ab-photo" style="margin:0"><img src="' + C.photos[3].src + '" alt="' + C.photos[3].alt + '" loading="lazy" width="' + C.photos[3].w + '" height="' + C.photos[3].h + '" style="object-position:' + C.photos[3].pos + '">' +
            '<figcaption class="tag"><b>' + C.name + '</b>' + C.title + '</figcaption></figure>' +
          '<div>' +
            '<span class="kick">Meet Narayni</span><h2 style="margin-top:14px">' + C.about.title.replace('Relief & Healing', '<em>Relief &amp; Healing</em>') + '</h2>' +
            '<p class="bio">' + C.about.bio + '</p>' +
            '<blockquote class="quote">' + C.about.quote + '</blockquote>' +
            '<ul class="creds">' + C.about.creds.map(function (c) { return '<li>' + I('check', 18, 2) + '<span>' + c + '</span></li>'; }).join('') + '</ul>' +
            '<p class="pac">' + C.pacific + '</p>' +
          '</div>' +
        '</div>' +
      '</section>' +

      /* ---------- FEES ---------- */
      '<section class="sec fees" id="s17-fees">' +
        '<div class="wrap">' +
          '<div class="head c"><span class="kick">Fees</span><h2>Sessions &amp; <em>fees</em></h2></div>' +
          '<div class="prices">' + C.pricing.items.map(function (p, i) {
            var hi = i === 1;
            return '<article class="price' + (hi ? ' hi' : '') + '">' + priceArc + (p.tag ? '<span class="pill">' + p.tag + '</span>' : '') +
              '<h3>' + p.t + (p.sub ? '<span class="sub">' + p.sub + '</span>' : '') + '</h3>' +
              '<div class="amt">' + p.p + '</div><p>' + p.d + '</p>' +
              '<a class="btn ' + (hi ? 'btn-light' : 'btn-teal') + '" ' + wa + '>' + p.cta + I('arrow', 16) + '</a></article>';
          }).join('') + '</div>' +
          '<div class="home"><div><h3>' + I('home', 24) + C.pricing.home.t + '</h3><p>' + C.pricing.home.d + '</p></div>' +
            '<ul>' + C.pricing.home.pts.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul></div>' +
          '<p class="pnote">' + C.pricing.note + '</p>' +
        '</div>' +
      '</section>' +

      /* ---------- STORIES ---------- */
      '<section class="sec stories" id="s17-stories">' +
        '<div class="wrap">' +
          '<div class="head c"><span class="kick">Client stories</span><h2>In their <em>own words</em></h2></div>' +
          '<figure class="rev" style="margin-top:40px"><span class="qi">' + I('quote', 26) + '</span><p>' + C.review.q + '</p><cite>' + C.review.who + '</cite></figure>' +
          '<div class="shots" role="list" aria-label="Messages from clients">' + C.reviewImgs.map(function (r) {
            return '<figure role="listitem"><img src="' + r.src + '" alt="' + r.alt + '" loading="lazy" width="600" height="600"><figcaption>' + r.t + '</figcaption></figure>';
          }).join('') + '</div>' +
          '<p class="hint">Swipe to read more messages from clients</p>' +
        '</div>' +
      '</section>' +

      /* ---------- CONTACT ---------- */
      '<section class="contact" id="s17-contact">' +
        '<svg class="w-top" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0 H1440 V22 C 1200 64 960 6 720 30 S 240 62 0 20 Z" fill="#FFFFFF" opacity=".5"/><path d="M0 0 H1440 V12 C 1180 48 940 0 700 20 S 220 46 0 8 Z" fill="#FFFFFF"/></svg>' +
        '<svg class="crings" viewBox="0 0 760 760" aria-hidden="true">' + ringSet(380, 380, 30, 28, 13, 1.4) + '<circle cx="380" cy="380" r="8" fill="#FFFFFF" opacity=".5"/></svg>' +
        '<div class="wrap">' +
          '<div class="cbox">' +
            '<div><span class="kick">Contact</span><h2>Begin with <em>one gentle step</em></h2>' +
              '<p class="lead">Message Narayni on WhatsApp to book a session or a short pre-consultation call.</p>' +
              '<div class="locs">' + C.locations.map(function (l) { return '<span>' + I('pin', 16) + l + '</span>'; }).join('') + '</div>' +
              '<div class="ctas"><a class="btn btn-light" ' + wa + '>' + I('whatsapp', 18) + 'Book on WhatsApp</a></div>' +
            '</div>' +
            '<div class="clinks">' +
              '<a ' + wa + '><span class="ci">' + I('whatsapp', 20) + '</span><span><small>WhatsApp</small><b>' + C.phone + '</b></span></a>' +
              '<a href="' + C.tel + '"><span class="ci">' + I('phone', 20) + '</span><span><small>Call</small><b>' + C.phone + '</b></span></a>' +
              '<a href="' + C.mailto + '"><span class="ci">' + I('mail', 20) + '</span><span><small>Email</small><b>' + C.email + '</b></span></a>' +
              '<a ' + ig + '><span class="ci">' + I('instagram', 20) + '</span><span><small>Instagram</small><b>' + C.instagram + '</b></span></a>' +
            '</div>' +
          '</div>' +
          '<footer class="foot">' +
            '<a class="brand" href="#s17-top"><img src="' + C.logo + '" alt="' + C.brand + ' logo" loading="lazy" width="600" height="600"><span><b>' + C.brand + '</b><small>' + C.locations.join(' · ') + '</small></span></a>' +
            '<ul>' + C.policies.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul>' +
            '<div><div class="web">' + C.web + '</div><div class="copy">© 2026 CST with Narayni</div></div>' +
          '</footer>' +
        '</div>' +
      '</section>' +
    '</div>';
  }
};
