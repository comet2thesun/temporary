window.STYLES = window.STYLES || {};
window.STYLES[10] = {
  name: 'Terracotta Earth',
  fonts: 'Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..500&family=Work+Sans:wght@400;500;600',
  page: '#F3E7D8',
  checks: [
    ['#4A2A1C', '#F3E7D8', 'body text on sand'],
    ['#4A2A1C', '#FAF3EA', 'body text on cream'],
    ['#4A2A1C', '#FFFBF5', 'body text on card'],
    ['#4A2A1C', '#EBDAC4', 'text on deeper sand panel'],
    ['#6B4532', '#F3E7D8', 'muted text on sand'],
    ['#6B4532', '#FAF3EA', 'muted text on cream'],
    ['#6B4532', '#FFFBF5', 'muted text on card'],
    ['#6B4532', '#EBDAC4', 'muted text on deeper sand'],
    ['#9A4325', '#F3E7D8', 'terracotta labels and italic headings on sand'],
    ['#9A4325', '#FAF3EA', 'terracotta labels on cream'],
    ['#9A4325', '#FFFBF5', 'terracotta text on card'],
    ['#F8EBDD', '#9A4325', 'light text on terracotta, gradient start'],
    ['#F8EBDD', '#7A3219', 'light text on terracotta, gradient end'],
    ['#F8EBDD', '#6E2D16', 'light text on darkest band stop'],
    ['#F8EBDD', '#A7522C', 'light text under the clay glow on the band (blended)'],
    ['#F3E6D3', '#9A4325', 'sand text on terracotta button start'],
    ['#F3E6D3', '#7A3219', 'sand text on terracotta button end'],
    ['#7A3219', '#F3E6D3', 'terracotta text on sand button'],
    ['#7A3219', '#FFFBF5', 'terracotta text on card button'],
    ['#7A3219', '#F8EBDD', 'tag text on featured price card'],
    ['#4A2A1C', '#F3E6D3', 'ink on sand list card in counselling'],
    ['#F3E6D3', '#3A2116', 'footer text'],
    ['#D9C3A8', '#3A2116', 'footer muted text']
  ],
  css: `
.s10{--tc:#9A4325;--tc-d:#7A3219;--tc-x:#6E2D16;--clay:#C9773F;--sand:#F3E7D8;--sand2:#EBDAC4;--cream:#FAF3EA;--card:#FFFBF5;--ink:#4A2A1C;--ink2:#6B4532;--line:#DCC3A6;--line-d:#C9A88A;--lt:#F8EBDD;
  font-family:"Work Sans",system-ui,sans-serif;font-size:17px;line-height:1.7;color:var(--ink);background:var(--sand);overflow-x:clip}
.s10 *,.s10 *::before,.s10 *::after{box-sizing:border-box}
.s10 img{max-width:100%;display:block}
.s10 a{color:inherit}
.s10 p{margin:0}
.s10 ul,.s10 ol{margin:0;padding:0;list-style:none}
.s10 h1,.s10 h2,.s10 h3{font-family:Fraunces,Georgia,serif;font-optical-sizing:auto;font-weight:400;color:var(--ink);margin:0;overflow-wrap:break-word;text-wrap:balance;letter-spacing:-.01em}
.s10 h1{font-size:clamp(38px,6.6vw,64px);line-height:1.04;font-weight:350}
.s10 h2{font-size:clamp(30px,4.4vw,42px);line-height:1.12;font-weight:350}
.s10 h3{font-size:22px;line-height:1.25}
.s10 em{font-style:italic;color:var(--tc)}
.s10 .wrap{width:min(1160px,100% - 40px);margin-inline:auto}
.s10 .sec{padding:96px 0;position:relative}
.s10 .paper{background:radial-gradient(ellipse 60% 50% at 12% 8%,rgba(201,119,63,.13),transparent 70%),radial-gradient(ellipse 50% 60% at 92% 70%,rgba(154,67,37,.08),transparent 70%),radial-gradient(rgba(74,42,28,.045) .8px,transparent 1.3px) 0 0/7px 7px,radial-gradient(rgba(255,251,245,.5) .8px,transparent 1.4px) 3px 4px/11px 11px,var(--sand)}
.s10 .cream{background:radial-gradient(ellipse 70% 60% at 85% 0%,rgba(201,119,63,.09),transparent 70%),var(--cream)}
.s10 .kick{display:inline-flex;align-items:center;gap:10px;font-size:13px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--tc);margin-bottom:20px}
.s10 .kick svg{flex:none}
.s10 .sec-head{display:grid;gap:18px;margin-bottom:56px}
.s10 .sec-head.center{justify-items:center;text-align:center;max-width:760px;margin-inline:auto}
.s10 .sec-head p:not(.kick){color:var(--ink2);max-width:60ch}
.s10 .orn{display:flex;align-items:center;gap:14px;color:var(--clay)}
.s10 .orn::before,.s10 .orn::after{content:"";width:64px;height:1px;background:linear-gradient(90deg,transparent,var(--line-d))}
.s10 .orn::after{transform:scaleX(-1)}

.s10 .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 26px;border-radius:999px;font-size:16px;font-weight:600;text-decoration:none;white-space:nowrap;transition:transform .25s ease,box-shadow .25s ease}
.s10 .btn-tc{background:linear-gradient(135deg,#9A4325,#7A3219);color:#F3E6D3;box-shadow:inset 0 1px 0 rgba(255,220,190,.25),0 12px 24px -14px rgba(122,50,25,.8)}
.s10 .btn-tc:hover{transform:translateY(-2px);box-shadow:inset 0 1px 0 rgba(255,220,190,.25),0 18px 30px -16px rgba(122,50,25,.85)}
.s10 .btn-out{border:1.5px solid var(--tc);color:var(--tc-d);background:transparent}
.s10 .btn-out:hover{background:var(--card)}
.s10 .btn-sand{background:linear-gradient(180deg,#FFFBF5,#F3E6D3);color:var(--tc-d);box-shadow:0 12px 24px -14px rgba(40,15,5,.6)}
.s10 .btn-sand:hover{transform:translateY(-2px)}
.s10 .btn-ghost{border:1.5px solid rgba(248,235,221,.7);color:var(--lt)}
.s10 .btn-ghost:hover{background:rgba(248,235,221,.1)}
.s10 .btns{display:flex;flex-wrap:wrap;gap:12px}
.s10 a:focus-visible,.s10 summary:focus-visible{outline:2px solid var(--tc);outline-offset:3px}

.s10 .hd{position:relative;z-index:30;background:rgba(243,231,216,.97);border-bottom:1px solid var(--line-d)}
.s10 .hd .wrap{display:flex;align-items:center;gap:24px;height:80px}
.s10 .brand{display:flex;align-items:center;gap:12px;min-width:0;margin-right:auto;text-decoration:none}
.s10 .brand img{width:46px;height:46px;border-radius:50%;flex:none;border:2px solid var(--sand);box-shadow:0 0 0 1px var(--tc)}
.s10 .brand span{display:flex;flex-direction:column;min-width:0;line-height:1.2}
.s10 .brand b{font-family:Fraunces,Georgia,serif;font-style:italic;font-weight:400;font-size:22px;color:var(--tc-d);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s10 .brand small{font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:var(--ink2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s10 .nav{display:flex;gap:26px}
.s10 .nav a{font-size:15px;font-weight:500;text-decoration:none;color:var(--ink);padding:6px 0;position:relative}
.s10 .nav a::after{content:"";position:absolute;left:50%;bottom:0;width:0;height:1.5px;background:var(--tc);transition:width .3s,left .3s}
.s10 .nav a:hover::after{width:100%;left:0}
.s10 .hd .btn{min-height:46px;padding:0 20px;font-size:15px}
.s10 .menu{display:none;position:relative}
.s10 .menu summary{list-style:none;display:grid;place-items:center;width:48px;height:48px;border-radius:50%;border:1.5px solid var(--tc);color:var(--tc-d);cursor:pointer}
.s10 .menu summary::-webkit-details-marker{display:none}
.s10 .menu summary i{display:block;width:18px;height:1.5px;background:currentColor;box-shadow:0 -6px 0 currentColor,0 6px 0 currentColor}
.s10 .menu[open] summary{background:var(--tc);color:#F3E6D3}
.s10 .menu-panel{position:absolute;right:0;top:calc(100% + 12px);width:min(290px,calc(100vw - 40px));padding:10px;border-radius:22px;background:var(--card);border:1px solid var(--line);box-shadow:0 28px 50px -24px rgba(74,42,28,.45)}
.s10 .menu-panel a{display:flex;align-items:center;min-height:48px;padding:0 16px;border-radius:14px;text-decoration:none;font-family:Fraunces,Georgia,serif;font-size:19px;color:var(--ink)}
.s10 .menu-panel a:hover{background:var(--sand)}
.s10 .menu-panel .btn{justify-content:center;margin-top:8px;font-family:"Work Sans",sans-serif;font-size:16px;color:#F3E6D3}
@media (max-width:999px){.s10 .nav{display:none}.s10 .menu{display:block}}
@media (max-width:559px){.s10 .hd .hd-book{display:none}.s10 .hd .wrap{height:70px;gap:12px}.s10 .brand img{width:40px;height:40px}.s10 .brand b{font-size:19px}}

.s10 .hero{padding:80px 0 104px;overflow:hidden}
.s10 .hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:64px;align-items:center}
.s10 .hero-txt{display:grid;gap:26px}
.s10 .hero-txt>.lead{font-size:18px;color:var(--ink2);max-width:52ch}
.s10 .hero h1 em{display:block;font-weight:300}
.s10 .stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin-top:10px;padding-top:26px;border-top:1px solid var(--line-d)}
.s10 .stats li{padding:0 22px;border-left:1px solid var(--line-d)}
.s10 .stats li:first-child{padding-left:0;border-left:0}
.s10 .stats b{display:block;font-family:Fraunces,Georgia,serif;font-weight:400;font-size:clamp(30px,3.4vw,40px);line-height:1;color:var(--tc)}
.s10 .stats span{display:block;margin-top:8px;font-size:14px;color:var(--ink2);line-height:1.45}
.s10 .arch-wrap{position:relative;width:min(440px,100% - 48px);justify-self:center;padding:28px 28px 0 0}
.s10 .sun{position:absolute;z-index:0;width:66%;aspect-ratio:1;border-radius:50%;left:-22%;bottom:16%;background:radial-gradient(circle at 34% 30%,#E7A06B,#C9773F 48%,#9A4325 100%);box-shadow:0 0 0 14px rgba(201,119,63,.14),0 0 0 30px rgba(201,119,63,.07)}
.s10 .arch-line{position:absolute;z-index:1;top:0;right:0;left:28px;bottom:18px;border:1.5px solid var(--tc);border-bottom:0;border-radius:999px 999px 0 0}
.s10 .arch{position:relative;z-index:2;margin:0;border-radius:999px 999px 0 0;overflow:hidden;background:var(--sand2);box-shadow:0 30px 60px -30px rgba(74,42,28,.55)}
.s10 .arch img{width:100%;aspect-ratio:2/2.9;object-fit:cover}
.s10 .arch::after{content:"";position:absolute;inset:10px 10px 0;border:1px solid rgba(255,251,245,.55);border-bottom:0;border-radius:999px 999px 0 0;pointer-events:none}
.s10 .sill{position:relative;z-index:3;height:16px;margin:0 -28px 0 -20px;border-radius:4px;background:linear-gradient(90deg,#7A3219,#9A4325 40%,#C9773F)}
.s10 .coin{position:absolute;z-index:4;right:-6px;bottom:64px;width:104px;height:104px;border-radius:50%;border:4px solid var(--sand);box-shadow:0 14px 30px -12px rgba(74,42,28,.6)}
.s10 .tagline{display:flex;align-items:center;gap:12px;font-family:Fraunces,Georgia,serif;font-style:italic;font-size:21px;color:var(--tc)}
.s10 .tagline::before{content:"";width:40px;height:1px;background:var(--tc)}

.s10 .story{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:80px;align-items:start}
.s10 .portrait{position:relative;width:min(350px,82vw);margin:0;padding:0 0 26px 26px}
.s10 .portrait::before{content:"";position:absolute;left:0;bottom:0;width:calc(100% - 26px);height:calc(100% - 60px);border-radius:50% 50% 24px 24px/42% 42% 24px 24px;background:linear-gradient(160deg,#C9773F,#9A4325 60%,#7A3219)}
.s10 .portrait img{position:relative;width:100%;aspect-ratio:4/5;object-fit:cover;object-position:50% 30%;border-radius:50% 50% 24px 24px/40% 40% 24px 24px;border:6px solid var(--card);box-shadow:0 24px 50px -28px rgba(74,42,28,.6);background:var(--sand2)}
.s10 .story-body{display:grid;gap:24px}
.s10 .story-body .bio{font-size:18px;color:var(--ink)}
.s10 .story-body .bio::first-line{font-family:Fraunces,Georgia,serif;font-size:21px;color:var(--tc-d)}
.s10 .quote{position:relative;margin:8px 0;padding:4px 0 4px 28px;border-left:2px solid var(--clay)}
.s10 .quote svg{display:block;margin-bottom:10px;color:var(--clay)}
.s10 .quote p{font-family:Fraunces,Georgia,serif;font-style:italic;font-weight:300;font-size:clamp(24px,2.8vw,31px);line-height:1.35;color:var(--tc)}
.s10 .sign{display:grid;gap:2px}
.s10 .sign b{font-family:Fraunces,Georgia,serif;font-weight:500;font-size:20px}
.s10 .sign span{font-size:15px;color:var(--ink2)}
.s10 .creds{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));column-gap:32px;margin-top:6px}
.s10 .creds li{display:grid;grid-template-columns:18px minmax(0,1fr);gap:12px;padding:12px 0;border-top:1px solid var(--line);font-size:15.5px;line-height:1.55}
.s10 .creds li::before{content:"";width:12px;height:16px;margin-top:4px;border-radius:6px 6px 2px 2px;background:linear-gradient(180deg,#C9773F,#9A4325)}

.s10 .cst-cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:24px 64px;margin-bottom:64px}
.s10 .cst-cols p{color:var(--ink2)}
.s10 .cst-cols p:first-child{font-family:Fraunces,Georgia,serif;font-size:21px;line-height:1.55;color:var(--ink)}
.s10 .systems{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:28px}
.s10 .sys{position:relative;padding:92px 38px 40px;text-align:center;border-radius:50% 50% 22px 22px/150px 150px 22px 22px;background:linear-gradient(180deg,#FFFBF5 30%,#F6EADB);border:1px solid var(--line-d);box-shadow:0 24px 44px -32px rgba(74,42,28,.55)}
.s10 .sys::before{content:"";position:absolute;inset:9px;border:1px solid var(--line);border-radius:50% 50% 16px 16px/141px 141px 16px 16px;pointer-events:none}
.s10 .sys .ico{position:absolute;top:30px;left:50%;transform:translateX(-50%);width:58px;height:58px;border-radius:50%;display:grid;place-items:center;color:#F3E6D3;background:linear-gradient(145deg,#C9773F,#9A4325);box-shadow:0 0 0 6px var(--card),0 0 0 7px var(--line)}
.s10 .sys h3{margin-top:22px}
.s10 .sys p{margin-top:12px;font-size:16px;color:var(--ink2)}
.s10 .helps{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:40px;margin-top:56px;padding:40px;border-radius:24px;background:var(--sand2);border:1px solid var(--line)}
.s10 .helps h3{margin-bottom:14px}
.s10 .ben{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:0 28px}
.s10 .ben li{display:flex;gap:10px;align-items:flex-start;padding:10px 0;border-bottom:1px solid var(--line-d);font-size:16px}
.s10 .ben svg{flex:none;color:var(--tc);margin-top:3px}
.s10 .pills{display:flex;flex-wrap:wrap;gap:10px}
.s10 .pills li{padding:9px 18px;border-radius:999px;background:var(--card);border:1px solid var(--line-d);font-size:15px;font-weight:500;color:var(--tc-d)}
.s10 .helps .nt{margin-top:18px;font-size:15.5px;color:var(--ink2)}

.s10 .spec-head{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px 64px;align-items:end;margin-bottom:56px}
.s10 .spec-head p:not(.kick){color:var(--ink2)}
.s10 .spec{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:22px}
.s10 .card{position:relative;padding:34px 30px 32px;border-radius:22px;background:var(--card);border:1px solid var(--line);box-shadow:0 1px 0 rgba(255,255,255,.7) inset,0 20px 40px -32px rgba(74,42,28,.5);transition:transform .3s ease,box-shadow .3s ease;overflow:hidden}
.s10 .card::after{content:"";position:absolute;left:30px;right:30px;bottom:0;height:3px;border-radius:3px 3px 0 0;background:linear-gradient(90deg,#9A4325,#C9773F);transform:scaleX(.2);transform-origin:left;transition:transform .4s ease}
.s10 .card:hover{transform:translateY(-4px);box-shadow:0 30px 50px -30px rgba(74,42,28,.55)}
.s10 .card:hover::after{transform:scaleX(1)}
.s10 .atile{width:52px;height:64px;border-radius:26px 26px 8px 8px;display:grid;place-items:center;padding-top:6px;color:#F3E6D3;background:linear-gradient(170deg,#C9773F,#9A4325 65%,#7A3219);margin-bottom:22px}
.s10 .card p{margin-top:10px;font-size:16px;color:var(--ink2)}

.s10 .sess{display:grid;grid-template-columns:minmax(0,6fr) minmax(0,6fr);gap:64px;align-items:center}
.s10 .sess-ph{position:relative;margin:0}
.s10 .sess-ph img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:50% 50% 22px 22px/36% 36% 22px 22px;box-shadow:0 30px 60px -34px rgba(74,42,28,.6)}
.s10 .badge{position:absolute;left:24px;bottom:24px;display:inline-flex;align-items:center;gap:10px;padding:12px 20px;border-radius:999px;background:var(--card);color:var(--tc-d);font-weight:600;font-size:15px;box-shadow:0 12px 24px -14px rgba(74,42,28,.6)}
.s10 .flow{counter-reset:f;margin-top:34px}
.s10 .flow li{position:relative;display:grid;grid-template-columns:56px minmax(0,1fr);gap:22px;padding-bottom:30px}
.s10 .flow li::before{counter-increment:f;content:counter(f);width:56px;height:56px;border-radius:50%;display:grid;place-items:center;font-family:Fraunces,Georgia,serif;font-size:24px;color:#F3E6D3;background:linear-gradient(145deg,#C9773F,#9A4325);box-shadow:0 0 0 5px var(--sand)}
.s10 .flow li:not(:last-child)::after{content:"";position:absolute;left:27px;top:62px;bottom:6px;border-left:1.5px dashed var(--line-d)}
.s10 .flow h3{padding-top:12px}
.s10 .flow p{margin-top:6px;color:var(--ink2);font-size:16px}
.s10 .expect{display:flex;gap:16px;padding:24px 26px;border-radius:20px;background:var(--card);border:1px solid var(--line)}
.s10 .expect svg{flex:none;color:var(--tc);margin-top:3px}
.s10 .expect p{font-size:16px;color:var(--ink2)}

.s10 .band{position:relative;overflow:hidden;color:var(--lt);background:radial-gradient(ellipse 50% 70% at 90% 10%,rgba(201,119,63,.28),transparent 70%),radial-gradient(ellipse 60% 60% at 0% 100%,rgba(60,20,8,.35),transparent 70%),linear-gradient(140deg,#9A4325,#7A3219 60%,#6E2D16)}
.s10 .band::before{content:"";position:absolute;right:-60px;top:50%;width:420px;height:560px;transform:translateY(-50%);border:1.5px solid rgba(248,235,221,.18);border-radius:999px 999px 0 0;pointer-events:none}
.s10 .band::after{content:"";position:absolute;right:-20px;top:50%;width:340px;height:480px;transform:translateY(-44%);border:1px solid rgba(248,235,221,.12);border-radius:999px 999px 0 0;pointer-events:none}
.s10 .band h2,.s10 .band h3{color:var(--lt)}
.s10 .band .sec-head{position:relative;z-index:1}
.s10 .band .kick{color:var(--lt)}
.s10 .coun{position:relative;z-index:1;display:grid;grid-template-columns:minmax(0,6fr) minmax(0,5fr);gap:64px;align-items:center}
.s10 .coun-txt{display:grid;gap:20px}
.s10 .coun-txt p{color:var(--lt)}
.s10 .coun-card{padding:36px 34px;border-radius:26px;background:linear-gradient(180deg,#FFFBF5,#F3E6D3);color:var(--ink);box-shadow:0 30px 60px -30px rgba(30,10,4,.7)}
.s10 .coun-card h3{color:var(--ink);font-size:20px;margin-bottom:14px}
.s10 .coun-card .pills{margin-bottom:28px}
.s10 .coun-card .pills li{background:var(--sand);color:var(--ink)}
.s10 .feat li{display:flex;gap:12px;padding:12px 0;border-top:1px solid var(--line);font-size:16px}
.s10 .feat svg{flex:none;color:var(--tc);margin-top:3px}

.s10 .prices{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px;align-items:stretch}
.s10 .price{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center;padding:96px 34px 36px;border-radius:50% 50% 26px 26px/150px 150px 26px 26px;background:linear-gradient(180deg,#FFFBF5 40%,#F7ECDF);border:1px solid var(--line-d);box-shadow:0 26px 48px -34px rgba(74,42,28,.6)}
.s10 .price::before{content:"";position:absolute;inset:10px;border:1px solid var(--line);border-radius:50% 50% 18px 18px/140px 140px 18px 18px;pointer-events:none}
.s10 .price .ptag{position:absolute;top:44px;left:50%;transform:translateX(-50%);font-size:13px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;padding:5px 14px;border-radius:999px;background:var(--sand);color:var(--tc-d);white-space:nowrap}
.s10 .price .amt{font-family:Fraunces,Georgia,serif;font-weight:350;font-size:clamp(40px,4.4vw,50px);line-height:1;color:var(--tc)}
.s10 .price h3{margin-top:18px}
.s10 .price .sub{margin-top:4px;font-family:Fraunces,Georgia,serif;font-style:italic;font-size:17px;color:var(--tc)}
.s10 .price p.d{margin:14px 0 26px;font-size:16px;color:var(--ink2);flex:1}
.s10 .price .btn{position:relative;width:100%}
.s10 .price.hot{background:linear-gradient(165deg,#9A4325,#7A3219 70%,#6E2D16);border-color:#7A3219;color:var(--lt)}
.s10 .price.hot::before{border-color:rgba(248,235,221,.3)}
.s10 .price.hot .amt,.s10 .price.hot h3,.s10 .price.hot .sub,.s10 .price.hot p.d{color:var(--lt)}
.s10 .price.hot .ptag{background:var(--lt);color:var(--tc-d)}
.s10 .home{display:grid;grid-template-columns:auto minmax(0,4fr) minmax(0,6fr);gap:24px 36px;align-items:start;margin-top:36px;padding:34px;border-radius:24px;background:var(--sand2);border:1px solid var(--line)}
.s10 .home .hico{width:58px;height:58px;border-radius:50%;display:grid;place-items:center;color:#F3E6D3;background:linear-gradient(145deg,#C9773F,#9A4325)}
.s10 .home p{margin-top:8px;font-size:16px;color:var(--ink2)}
.s10 .home li{display:flex;gap:10px;padding:8px 0;font-size:16px;border-bottom:1px solid var(--line-d)}
.s10 .home li:last-child{border-bottom:0}
.s10 .home li svg{flex:none;color:var(--tc);margin-top:3px}
.s10 .pnote{display:flex;justify-content:center;gap:10px;margin-top:24px;font-size:15px;color:var(--ink2);text-align:center}
.s10 .pnote svg{flex:none;color:var(--tc);margin-top:3px}

.s10 .rq{max-width:820px;margin:0 auto 60px;text-align:center}
.s10 .rq blockquote{margin:22px 0 0;font-family:Fraunces,Georgia,serif;font-style:italic;font-weight:300;font-size:clamp(24px,3vw,33px);line-height:1.4;color:var(--ink)}
.s10 .rq cite{display:block;margin-top:20px;font-style:normal;font-size:15px;color:var(--ink2)}
.s10 .shots{display:flex;gap:22px;overflow-x:auto;scroll-snap-type:x mandatory;padding:8px 4px 22px;scrollbar-width:thin;scrollbar-color:var(--line-d) transparent;overscroll-behavior-x:contain}
.s10 .shot{flex:0 0 clamp(230px,24vw,270px);margin:0;scroll-snap-align:start;display:flex;flex-direction:column;align-items:center;padding:30px 12px 16px;border-radius:50% 50% 18px 18px/120px 120px 18px 18px;background:linear-gradient(180deg,#FFFBF5,#F6EADB);border:1px solid var(--line-d);box-shadow:0 20px 36px -28px rgba(74,42,28,.6)}
.s10 .shot>svg{color:var(--clay);margin-bottom:28px}
.s10 .shot img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:12px;border:1px solid var(--line)}
.s10 .shot figcaption{margin-top:12px;text-align:center;font-family:Fraunces,Georgia,serif;font-style:italic;font-size:18px;color:var(--tc-d)}

.s10 .visit .sec-head h2{color:var(--lt)}
.s10 .cities{position:relative;z-index:1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin-bottom:48px}
.s10 .city{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:10px;min-height:250px;padding:30px 20px 34px;border:1.5px solid rgba(248,235,221,.75);border-bottom:0;border-radius:999px 999px 0 0;background:linear-gradient(180deg,rgba(248,235,221,.10),rgba(248,235,221,0));text-align:center}
.s10 .city svg{color:var(--lt)}
.s10 .city b{font-family:Fraunces,Georgia,serif;font-style:italic;font-weight:300;font-size:clamp(34px,4.6vw,48px);line-height:1;color:var(--lt)}
.s10 .city small{font-size:13px;letter-spacing:.16em;text-transform:uppercase;color:var(--lt)}
.s10 .visit-row{position:relative;z-index:1;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:28px;padding-top:34px;border-top:1px solid rgba(248,235,221,.3)}
.s10 .visit-row p{max-width:46ch;color:var(--lt)}
.s10 .clinks{position:relative;z-index:1;display:flex;flex-wrap:wrap;gap:10px 28px;margin-top:28px}
.s10 .clinks a{display:inline-flex;align-items:center;gap:10px;min-height:44px;text-decoration:none;color:var(--lt);overflow-wrap:anywhere}
.s10 .clinks a:hover{text-decoration:underline;text-underline-offset:4px}

.s10 .ft{background:#3A2116;color:#F3E6D3;padding:64px 0 30px;font-size:15px}
.s10 .ft-top{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,3fr) minmax(0,2fr) minmax(0,2fr);gap:36px}
.s10 .ft-brand{display:grid;gap:14px;align-content:start}
.s10 .ft-brand img{width:72px;height:72px;border-radius:50%;border:2px solid #9A4325}
.s10 .ft-brand b{font-family:Fraunces,Georgia,serif;font-style:italic;font-weight:400;font-size:24px}
.s10 .ft-brand span{color:#D9C3A8}
.s10 .ft h4{margin:0 0 14px;font-size:13px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:#F3E6D3}
.s10 .ft li{padding:4px 0;color:#D9C3A8}
.s10 .ft a{text-decoration:none;color:#D9C3A8;overflow-wrap:anywhere}
.s10 .ft a:hover{color:#F3E6D3}
.s10 .ft-bot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;margin-top:48px;padding-top:24px;border-top:1px solid rgba(243,230,211,.18);font-size:13px;color:#D9C3A8}

@media (max-width:959px){
  .s10 .hero-grid,.s10 .story,.s10 .sess,.s10 .coun,.s10 .helps,.s10 .spec-head{grid-template-columns:minmax(0,1fr)}
  .s10 .hero-grid,.s10 .story,.s10 .sess,.s10 .coun{gap:52px}
  .s10 .home{grid-template-columns:auto minmax(0,1fr)}
  .s10 .home ul{grid-column:1/-1}
  .s10 .ft-top{grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr))}
  .s10 .systems,.s10 .prices{grid-template-columns:minmax(0,1fr);justify-items:center}
  .s10 .sys,.s10 .price{width:100%;max-width:420px}
}
@media (max-width:599px){
  .s10 .cities{grid-template-columns:minmax(0,1fr)}
}
@media (max-width:699px){
  .s10{font-size:16px}
  .s10 .sec{padding:60px 0}
  .s10 .hero{padding:44px 0 64px}
  .s10 .arch-wrap{width:min(330px,100% - 24px);padding:20px 20px 0 0}
  .s10 .arch-line{left:20px}
  .s10 .coin{width:80px;height:80px;bottom:44px;right:26px}
  .s10 .badge{left:12px;bottom:12px;padding:10px 16px;font-size:14px}
  .s10 .sill{margin:0 -20px 0 -12px}
  .s10 .stats li{padding:0 10px}
  .s10 .stats b{font-size:26px}
  .s10 .stats span{font-size:13px}
  .s10 .sec-head{margin-bottom:40px}
  .s10 .helps,.s10 .home{padding:26px 22px}
  .s10 .sys{padding:88px 28px 34px}
  .s10 .coun-card{padding:28px 22px}
  .s10 .city{min-height:170px}
  .s10 .btns .btn{flex:1 1 auto}
  .s10 .band::before,.s10 .band::after{opacity:.5}
}
`,
  html: function (C, I) {
    var wa = 'href="' + C.whatsapp + '" target="_blank" rel="noopener"';
    var nav = [['s10-story', 'Story'], ['s10-cst', 'CST'], ['s10-spec', 'Specialities'], ['s10-session', 'Session'], ['s10-prices', 'Prices'], ['s10-visit', 'Visit']];
    var archSvg = '<svg width="14" height="18" viewBox="0 0 14 18" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M1 17V7a6 6 0 0 1 12 0v10"/><path d="M4 17V8a3 3 0 0 1 6 0v9"/></svg>';
    var ornSvg = '<svg width="34" height="22" viewBox="0 0 34 22" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M5 21V12a12 12 0 0 1 24 0v9"/><path d="M11 21v-8a6 6 0 0 1 12 0v8"/><circle cx="17" cy="13" r="1.6" fill="currentColor" stroke="none"/></svg>';
    var hero = C.photos[3], sess = C.photos[1];
    var hot = function (p) { return p.tag ? ' hot' : ''; };
    return `<div class="s10">
<header class="hd"><div class="wrap">
  <a class="brand" href="#s10-top"><img src="${C.logo}" alt="CST with Narayni logo" width="600" height="600"><span><b>${C.shortName}</b><small>Craniosacral Therapy</small></span></a>
  <nav class="nav" aria-label="Main">${nav.map(function (n) { return `<a href="#${n[0]}">${n[1]}</a>`; }).join('')}</nav>
  <a class="btn btn-tc hd-book" ${wa}>Book a session</a>
  <details class="menu" data-menu><summary aria-label="Menu"><i></i></summary>
    <div class="menu-panel">${nav.map(function (n) { return `<a href="#${n[0]}">${n[1]}</a>`; }).join('')}<a class="btn btn-tc" ${wa}>${I('whatsapp', 18)}Book on WhatsApp</a></div>
  </details>
</div></header>

<section class="hero paper" id="s10-top"><div class="wrap hero-grid">
  <div class="hero-txt">
    <p class="kick">${archSvg}${C.role} · ${C.locations.join(' · ')}</p>
    <h1>${C.hero.t1} <em>${C.hero.t2}</em></h1>
    <p class="lead">${C.hero.desc}</p>
    <div class="btns"><a class="btn btn-tc" ${wa}>${I('whatsapp', 18)}Book a session</a><a class="btn btn-out" href="#s10-story">Meet Narayni</a></div>
    <p class="tagline">${C.tagline}</p>
    <ul class="stats">${C.stats.map(function (s) { return `<li><b>${s.v}</b><span>${s.l}</span></li>`; }).join('')}</ul>
  </div>
  <div class="arch-wrap">
    <span class="sun" aria-hidden="true"></span>
    <span class="arch-line" aria-hidden="true"></span>
    <figure class="arch"><img src="${hero.src}" alt="${hero.alt}" loading="lazy" width="683" height="1024" style="object-position:${hero.pos}"></figure>
    <div class="sill" aria-hidden="true"></div>
    <img class="coin" src="${C.logo}" alt="" width="600" height="600" loading="lazy">
  </div>
</div></section>

<section class="sec cream" id="s10-story"><div class="wrap story">
  <figure class="portrait"><img src="${C.about.photo}" alt="${C.about.photoAlt}" loading="lazy" width="746" height="734"></figure>
  <div class="story-body">
    <p class="kick">${archSvg}Narayni's story</p>
    <h2>${C.about.title}</h2>
    <p class="bio">${C.about.bio}</p>
    <div class="quote">${I('quote', 34, 1.3)}<p>${C.about.quote}</p></div>
    <div class="sign"><b>${C.name}</b><span>${C.title}</span><span>${C.pacific}</span></div>
    <ul class="creds">${C.about.creds.map(function (c) { return `<li>${c}</li>`; }).join('')}</ul>
  </div>
</div></section>

<section class="sec paper" id="s10-cst"><div class="wrap">
  <div class="sec-head center"><p class="kick">What is CST</p><h2>${C.cst.title}</h2><div class="orn">${ornSvg}</div></div>
  <div class="cst-cols"><p>${C.cst.p1}</p><p>${C.cst.p2}</p></div>
  <div class="systems">${C.cst.systems.map(function (s, i) { return `<article class="sys"><span class="ico">${I(['nerve', 'drop', 'web'][i], 28)}</span><h3>${s.t}</h3><p>${s.d}</p></article>`; }).join('')}</div>
  <div class="helps">
    <div><h3>How CST helps</h3><ul class="ben">${C.cst.benefits.map(function (b) { return `<li>${I('checkCircle', 18)}<span>${b}</span></li>`; }).join('')}</ul></div>
    <div><h3>You may notice</h3><ul class="pills">${C.cst.chips.map(function (c) { return `<li>${c}</li>`; }).join('')}</ul><p class="nt">${C.cst.note}</p></div>
  </div>
</div></section>

<section class="sec cream" id="s10-spec"><div class="wrap">
  <div class="spec-head"><div><p class="kick">${archSvg}Specialities</p><h2>${C.specialties.title}</h2></div><p>${C.specialties.desc}</p></div>
  <div class="spec">${C.specialties.items.map(function (s) { return `<article class="card"><span class="atile">${I(s.icon, 24)}</span><h3>${s.t}</h3><p>${s.d}</p></article>`; }).join('')}</div>
</div></section>

<section class="sec paper" id="s10-session"><div class="wrap sess">
  <figure class="sess-ph"><img src="${sess.src}" alt="${sess.alt}" loading="lazy" width="1024" height="683" style="object-position:${sess.pos}"><span class="badge">${I('clock', 18)}${C.session.duration}</span></figure>
  <div>
    <p class="kick">${archSvg}The session</p>
    <h2>How a session <em>unfolds</em></h2>
    <ol class="flow">${C.session.steps.map(function (s) { return `<li><div><h3>${s.t}</h3><p>${s.d}</p></div></li>`; }).join('')}</ol>
    <div class="expect">${I('leaf', 22)}<p>${C.session.expect}</p></div>
  </div>
</div></section>

<section class="sec band" id="s10-counsel"><div class="wrap coun">
  <div class="coun-txt">
    <p class="kick">${I('video', 18)}Online</p>
    <h2>${C.counselling.title}</h2>
    <p>${C.counselling.p1}</p>
    <p>${C.counselling.p2}</p>
    <div class="btns"><a class="btn btn-sand" ${wa}>${I('whatsapp', 18)}Ask about counselling</a></div>
  </div>
  <div class="coun-card">
    <h3>A space to talk about</h3>
    <ul class="pills">${C.counselling.helps.map(function (h) { return `<li>${h}</li>`; }).join('')}</ul>
    <h3>How it works</h3>
    <ul class="feat">${C.counselling.features.map(function (f) { return `<li>${I('check', 18)}<span>${f}</span></li>`; }).join('')}</ul>
  </div>
</div></section>

<section class="sec cream" id="s10-prices"><div class="wrap">
  <div class="sec-head center"><p class="kick">Prices</p><h2>Sessions &amp; fees</h2><div class="orn">${ornSvg}</div></div>
  <div class="prices">${C.pricing.items.map(function (p) { return `<article class="price${hot(p)}">${p.tag ? `<span class="ptag">${p.tag}</span>` : ''}<span class="amt">${p.p}</span><h3>${p.t}</h3>${p.sub ? `<span class="sub">${p.sub}</span>` : ''}<p class="d">${p.d}</p><a class="btn ${p.tag ? 'btn-sand' : 'btn-tc'}" ${wa}>${p.cta}</a></article>`; }).join('')}</div>
  <div class="home"><span class="hico">${I('home', 26)}</span><div><h3>${C.pricing.home.t}</h3><p>${C.pricing.home.d}</p></div><ul>${C.pricing.home.pts.map(function (t) { return `<li>${I('check', 18)}<span>${t}</span></li>`; }).join('')}</ul></div>
  <p class="pnote">${I('pin', 18)}<span>${C.pricing.note}</span></p>
</div></section>

<section class="sec paper" id="s10-reviews"><div class="wrap">
  <div class="rq"><p class="kick">Kind words</p><div class="orn">${ornSvg}</div><blockquote>${C.review.q}</blockquote><cite>${C.review.who}</cite></div>
  <div class="shots">${C.reviewImgs.map(function (r) { return `<figure class="shot">${ornSvg}<img src="${r.src}" alt="${r.alt}" loading="lazy" width="600" height="600"><figcaption>${r.t}</figcaption></figure>`; }).join('')}</div>
</div></section>

<section class="sec band visit" id="s10-visit"><div class="wrap">
  <div class="sec-head center"><p class="kick">Visit</p><h2>Sessions across three cities</h2></div>
  <ul class="cities">${C.locations.map(function (l) { return `<li class="city">${I('pin', 26, 1.4)}<b>${l}</b><small>In-person CST</small></li>`; }).join('')}</ul>
  <div class="visit-row"><p>The session location will be as per venue availability. Message on WhatsApp or call to book.</p><div class="btns"><a class="btn btn-sand" ${wa}>${I('whatsapp', 18)}WhatsApp</a><a class="btn btn-ghost" href="${C.tel}">${I('phone', 18)}Call</a></div></div>
  <div class="clinks"><a href="${C.tel}">${I('phone', 18)}${C.phone}</a><a href="${C.mailto}">${I('mail', 18)}${C.email}</a><a href="${C.instagramUrl}" target="_blank" rel="noopener">${I('instagram', 18)}${C.instagram}</a></div>
</div></section>

<footer class="ft"><div class="wrap">
  <div class="ft-top">
    <div class="ft-brand"><img src="${C.logo}" alt="CST with Narayni logo" loading="lazy" width="600" height="600"><b>${C.brand}</b><span>${C.tagline}</span></div>
    <div><h4>Contact</h4><ul><li><a href="${C.tel}">${C.phone}</a></li><li><a ${wa}>WhatsApp</a></li><li><a href="${C.mailto}">${C.email}</a></li><li><a href="${C.instagramUrl}" target="_blank" rel="noopener">${C.instagram}</a></li></ul></div>
    <div><h4>Locations</h4><ul>${C.locations.map(function (l) { return `<li>${l}</li>`; }).join('')}</ul></div>
    <div><h4>Policies</h4><ul>${C.policies.map(function (p) { return `<li>${p}</li>`; }).join('')}</ul></div>
  </div>
  <div class="ft-bot"><span>© 2026 CST with Narayni</span><span>${C.web}</span></div>
</div></footer>
</div>`;
  }
};
