window.STYLES = window.STYLES || {};
window.STYLES[11] = {
  name: 'Calm Sky',
  fonts: 'Nunito:wght@400;600;700;800',
  page: '#F2F8FC',
  checks: [
    ['#1F4E79', '#FFFFFF', 'body text on white'],
    ['#1F4E79', '#F2F8FC', 'body text on pale sky'],
    ['#1F4E79', '#E3F0FB', 'body text on sky'],
    ['#1F4E79', '#EAF4FC', 'body text on sky cards'],
    ['#1F4E79', '#DCEBF8', 'text on icon tiles'],
    ['#17406A', '#FFFFFF', 'headings on white'],
    ['#17406A', '#E3F0FB', 'headings on sky'],
    ['#3C6A92', '#FFFFFF', 'secondary text on white'],
    ['#3C6A92', '#F2F8FC', 'secondary text on pale sky'],
    ['#3C6A92', '#EAF4FC', 'secondary text on sky cards'],
    ['#245A84', '#FFFFFF', 'prices and links on white'],
    ['#245A84', '#E3F0FB', 'links and labels on sky'],
    ['#FFFFFF', '#2F6F9F', 'button text, gradient start'],
    ['#FFFFFF', '#245A84', 'button text, gradient end'],
    ['#1F4E79', '#FFFFFF', 'secondary button text'],
    ['#FFFFFF', '#2F6F9F', 'contact band text, gradient start'],
    ['#FFFFFF', '#1E4D73', 'contact band text, gradient end'],
    ['#FFFFFF', '#3E79A6', 'contact band text on the light corner circle (blended)'],
    ['#FFFFFF', '#163A5C', 'footer text'],
    ['#CFE3F5', '#163A5C', 'footer secondary text']
  ],
  css: `
.s11{--navy:#1F4E79;--head:#17406A;--soft:#3C6A92;--pri:#2F6F9F;--pri-d:#245A84;--sky:#E3F0FB;--sky2:#F2F8FC;--skyc:#EAF4FC;--tile:#DCEBF8;--line:#CFE3F5;--deep:#163A5C;
  font-family:Nunito,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;font-size:18px;line-height:1.7;color:var(--navy);background:var(--sky2);overflow-x:clip}
.s11 *,.s11 *::before,.s11 *::after{box-sizing:border-box}
.s11 img{max-width:100%;display:block}
.s11 a{color:inherit}
.s11 p{margin:0}
.s11 ul,.s11 ol{margin:0;padding:0;list-style:none}
.s11 h1,.s11 h2,.s11 h3{margin:0;color:var(--head);font-weight:800;overflow-wrap:break-word;text-wrap:balance;letter-spacing:-.01em}
.s11 h1{font-size:clamp(36px,6.4vw,60px);line-height:1.1}
.s11 h2{font-size:clamp(30px,4.4vw,42px);line-height:1.18}
.s11 h3{font-size:22px;line-height:1.3}
.s11 .wrap{width:min(1160px,100% - 40px);margin-inline:auto}
.s11 .sec{padding:96px 0}
.s11 .white{background:#FFFFFF}
.s11 .skyb{background:linear-gradient(180deg,#E3F0FB,#F2F8FC)}
.s11 .eyebrow{display:inline-flex;align-items:center;gap:10px;font-size:16px;font-weight:700;color:var(--pri-d);margin-bottom:14px}
.s11 .eyebrow svg{flex:none}
.s11 .head{max-width:760px;margin-bottom:48px}
.s11 .head.c{margin-inline:auto;text-align:center}
.s11 .head p.sub{margin-top:16px;font-size:19px;color:var(--soft)}
.s11 a:focus-visible,.s11 summary:focus-visible{outline:3px solid #F0B429;outline-offset:3px;border-radius:12px}

.s11 .btn{display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:60px;padding:0 28px;border-radius:16px;font-size:18px;font-weight:800;text-decoration:none;line-height:1.2;text-align:center;transition:transform .2s ease,box-shadow .2s ease,background-color .2s}
.s11 .btn-p{background:linear-gradient(180deg,#2F6F9F,#245A84);color:#FFFFFF;box-shadow:inset 0 1px 0 rgba(255,255,255,.2),0 12px 24px -12px rgba(36,90,132,.7)}
.s11 .btn-p:hover{transform:translateY(-2px);box-shadow:inset 0 1px 0 rgba(255,255,255,.2),0 16px 30px -12px rgba(36,90,132,.75)}
.s11 .btn-s{background:#FFFFFF;color:var(--navy);border:2px solid var(--line);box-shadow:0 8px 20px -14px rgba(31,78,121,.5)}
.s11 .btn-s:hover{border-color:var(--pri)}
.s11 .btns{display:flex;flex-wrap:wrap;gap:14px}

.s11 .hd{position:relative;z-index:30;background:#FFFFFF;box-shadow:0 1px 0 var(--line),0 10px 30px -24px rgba(31,78,121,.4)}
.s11 .hd .wrap{display:flex;align-items:center;gap:22px;height:84px}
.s11 .brand{display:flex;align-items:center;gap:14px;min-width:0;margin-right:auto;text-decoration:none}
.s11 .brand .lg{flex:none;width:56px;height:56px;border-radius:50%;display:grid;place-items:center;background:#FFFFFF;box-shadow:0 4px 14px rgba(47,111,159,.22)}
.s11 .brand img{width:48px;height:48px;border-radius:50%}
.s11 .brand span{display:flex;flex-direction:column;min-width:0;line-height:1.2}
.s11 .brand b{font-size:20px;font-weight:800;color:var(--head);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s11 .brand small{font-size:15px;font-weight:600;color:var(--soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s11 .nav{display:flex;gap:4px}
.s11 .nav a{display:flex;align-items:center;min-height:48px;padding:0 12px;border-radius:12px;font-size:17px;font-weight:700;text-decoration:none;color:var(--navy)}
.s11 .nav a:hover{background:var(--sky)}
.s11 .hd .btn{min-height:52px;padding:0 20px;font-size:17px}
.s11 .menu{display:none;position:relative}
.s11 .menu summary{list-style:none;display:flex;align-items:center;gap:10px;min-height:52px;padding:0 18px;border-radius:14px;background:var(--sky);color:var(--head);font-weight:800;font-size:17px;cursor:pointer}
.s11 .menu summary::-webkit-details-marker{display:none}
.s11 .menu summary i{display:block;width:20px;height:2px;border-radius:2px;background:currentColor;box-shadow:0 -6px 0 currentColor,0 6px 0 currentColor}
.s11 .menu[open] summary{background:var(--pri-d);color:#FFFFFF}
.s11 .menu-panel{position:absolute;right:0;top:calc(100% + 12px);width:min(320px,calc(100vw - 40px));padding:12px;border-radius:20px;background:#FFFFFF;border:2px solid var(--line);box-shadow:0 30px 60px -24px rgba(23,64,106,.45);display:grid;gap:4px}
.s11 .menu-panel a{display:flex;align-items:center;gap:12px;min-height:56px;padding:0 16px;border-radius:14px;font-size:18px;font-weight:700;text-decoration:none;color:var(--navy)}
.s11 .menu-panel a:hover{background:var(--sky)}
.s11 .menu-panel a svg{color:var(--pri-d)}
.s11 .menu-panel .btn{justify-content:center;margin-top:6px;color:#FFFFFF}
.s11 .menu-panel .btn svg{color:#FFFFFF}
@media (max-width:1179px){.s11 .nav{display:none}.s11 .menu{display:block}}
@media (max-width:599px){.s11 .hd .hd-call{display:none}.s11 .hd .wrap{height:76px;gap:12px}.s11 .brand .lg{width:48px;height:48px}.s11 .brand img{width:42px;height:42px}.s11 .brand b{font-size:18px}.s11 .brand small{font-size:14px}}
@media (max-width:419px){.s11 .hd .wrap{gap:10px}.s11 .brand{gap:10px}.s11 .brand .lg{width:44px;height:44px}.s11 .brand img{width:38px;height:38px}.s11 .brand b{font-size:17px}.s11 .brand small{font-size:13px}.s11 .menu summary{padding:0 14px;gap:8px}}

.s11 .hero{position:relative;overflow:hidden;padding:80px 0 96px;background:radial-gradient(circle at 88% 8%,#D2E6F8 0,#D2E6F8 18%,transparent 18.2%),radial-gradient(circle at 88% 8%,rgba(210,230,248,.5) 0,rgba(210,230,248,.5) 28%,transparent 28.2%),linear-gradient(180deg,#E3F0FB 0%,#F2F8FC 100%)}
.s11 .hero-grid{position:relative;display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:56px;align-items:center}
.s11 .pill{display:inline-flex;align-items:center;gap:10px;padding:10px 18px;border-radius:18px;background:#FFFFFF;font-size:16px;font-weight:700;color:var(--navy);box-shadow:0 6px 18px -12px rgba(31,78,121,.5)}
.s11 .pill svg{flex:none;color:var(--pri-d)}
.s11 .hero h1{margin:24px 0 22px}
.s11 .hero h1 span{display:block;color:var(--pri-d)}
.s11 .hero .desc{font-size:20px;max-width:34em}
.s11 .hero .btns{margin-top:34px}
.s11 .hero .btn{min-height:64px;font-size:19px}
.s11 .assure{display:flex;flex-wrap:wrap;gap:12px;margin-top:34px}
.s11 .assure li{display:flex;align-items:center;gap:10px;padding:10px 16px 10px 12px;border-radius:14px;background:rgba(255,255,255,.85);border:2px solid var(--line);font-size:16px;font-weight:700}
.s11 .assure b{font-size:20px;font-weight:800;color:var(--pri-d)}
.s11 .assure svg{flex:none;color:var(--pri-d)}
.s11 .hero-pic{position:relative;justify-self:center;width:min(360px,100%);padding:20px}
.s11 .hero-pic::before{content:"";position:absolute;inset:0;border-radius:50%;border:2px dashed #B8D6F0}
.s11 .hero-pic img{position:relative;width:100%;aspect-ratio:1/1;object-fit:cover;object-position:50% 30%;border-radius:50%;border:10px solid #FFFFFF;box-shadow:0 30px 60px -30px rgba(23,64,106,.55);background:var(--sky)}
.s11 .hero-pic .tg{position:absolute;left:50%;bottom:6px;transform:translateX(-50%);white-space:nowrap;padding:12px 22px;border-radius:999px;background:#FFFFFF;font-weight:800;font-size:17px;color:var(--head);box-shadow:0 12px 26px -14px rgba(23,64,106,.6)}

.s11 .for-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:20px}
.s11 .for{display:grid;grid-template-columns:72px minmax(0,1fr);gap:20px;align-items:start;padding:28px;border-radius:20px;background:var(--skyc);border:2px solid transparent;transition:border-color .2s,background-color .2s}
.s11 .for:hover{border-color:var(--line);background:#FFFFFF}
.s11 .for .ic-t{position:relative;width:72px;height:72px;border-radius:20px;display:grid;place-items:center;background:var(--tile);color:var(--pri-d)}
.s11 .for .ok{position:absolute;right:-8px;bottom:-8px;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(180deg,#2F6F9F,#245A84);color:#FFFFFF;border:3px solid #FFFFFF}
.s11 .for p{margin-top:8px;color:var(--navy)}
.s11 .gentle{display:grid;grid-template-columns:auto minmax(0,1fr);gap:22px;align-items:center;margin-top:28px;padding:30px 32px;border-radius:20px;background:linear-gradient(120deg,#FFFFFF,#E3F0FB);border:2px solid var(--line);border-left:8px solid var(--pri)}
.s11 .gentle .gi{width:64px;height:64px;border-radius:50%;display:grid;place-items:center;background:var(--tile);color:var(--pri-d)}
.s11 .gentle h3{margin-bottom:6px}

.s11 .steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px;counter-reset:s}
.s11 .step{position:relative;display:flex;flex-direction:column;padding:30px 26px;border-radius:20px;background:#FFFFFF;box-shadow:0 0 0 2px var(--line),0 20px 40px -30px rgba(23,64,106,.5)}
.s11 .step .num{width:60px;height:60px;border-radius:50%;display:grid;place-items:center;font-size:26px;font-weight:800;color:#FFFFFF;background:linear-gradient(180deg,#2F6F9F,#245A84);box-shadow:0 0 0 6px var(--sky);margin-bottom:22px}
.s11 .step:not(:last-child)::after{content:"";position:absolute;top:60px;left:calc(100% + 2px);width:16px;height:4px;border-radius:4px;background:var(--line)}
.s11 .step .when{font-size:16px;font-weight:700;color:var(--pri-d);margin-bottom:6px}
.s11 .step p{margin-top:10px}
.s11 .step .price{display:inline-block;margin-top:14px;font-size:24px;font-weight:800;color:var(--pri-d)}
.s11 .step .btn{margin-top:auto;min-height:56px;font-size:17px}
.s11 .step .sp{flex:1;min-height:18px}
.s11 .dur{display:flex;align-items:center;justify-content:center;gap:12px;margin-top:30px;font-size:19px;font-weight:700;color:var(--head)}
.s11 .dur svg{color:var(--pri-d)}

.s11 .feel{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:64px;align-items:center}
.s11 .feel-ph{margin:0}
.s11 .feel-ph img{width:100%;max-width:1024px;aspect-ratio:3/2;object-fit:cover;border-radius:24px;box-shadow:0 30px 60px -36px rgba(23,64,106,.6)}
.s11 .feel-ph figcaption{margin-top:14px;font-size:16px;color:var(--soft)}
.s11 .feel .lead{font-size:20px;margin:18px 0 28px}
.s11 .facts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.s11 .facts li{display:flex;align-items:center;gap:14px;min-height:72px;padding:14px 18px;border-radius:18px;background:var(--skyc);font-weight:800;font-size:18px}
.s11 .facts span.fi{flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:#FFFFFF;color:var(--pri-d)}
.s11 .helps{margin-top:30px;padding-top:26px;border-top:2px solid var(--line)}
.s11 .helps h3{margin-bottom:12px}
.s11 .helps ul{display:grid;gap:8px}
.s11 .helps li{display:flex;gap:12px;align-items:flex-start}
.s11 .helps li svg{flex:none;color:var(--pri-d);margin-top:4px}
.s11 .chips{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}
.s11 .chips li{padding:10px 18px;border-radius:999px;background:var(--sky);font-weight:700;font-size:17px}

.s11 .faq{display:grid;gap:14px;max-width:900px;margin-inline:auto}
.s11 .faq details{border-radius:20px;background:#FFFFFF;box-shadow:0 0 0 2px var(--line);transition:box-shadow .2s}
.s11 .faq details[open]{box-shadow:0 0 0 2px var(--pri),0 20px 40px -30px rgba(23,64,106,.5)}
.s11 .faq summary{list-style:none;display:flex;align-items:center;justify-content:space-between;gap:18px;min-height:76px;padding:16px 24px;font-size:20px;font-weight:800;color:var(--head);cursor:pointer}
.s11 .faq summary::-webkit-details-marker{display:none}
.s11 .faq summary::after{content:"";flex:none;width:40px;height:40px;border-radius:50%;background:linear-gradient(#FFFFFF,#FFFFFF) center/16px 3px no-repeat,linear-gradient(#FFFFFF,#FFFFFF) center/3px 16px no-repeat,linear-gradient(180deg,#2F6F9F,#245A84)}
.s11 .faq details[open] summary::after{background:linear-gradient(#FFFFFF,#FFFFFF) center/16px 3px no-repeat,linear-gradient(180deg,#2F6F9F,#245A84)}
.s11 .faq details p{padding:0 24px 26px;font-size:19px}
.s11 .faq-more{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:16px;margin-top:36px;font-size:19px;font-weight:700}

.s11 .prices{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px;align-items:stretch}
.s11 .price{display:flex;flex-direction:column;padding:32px 28px;border-radius:24px;background:#FFFFFF;box-shadow:0 0 0 2px var(--line),0 24px 44px -34px rgba(23,64,106,.6)}
.s11 .price.feat{box-shadow:0 0 0 3px var(--pri),0 24px 44px -30px rgba(23,64,106,.6)}
.s11 .price .tag{align-self:flex-start;margin-bottom:14px;padding:6px 14px;border-radius:999px;background:var(--sky);font-size:15px;font-weight:800;color:var(--pri-d)}
.s11 .price .sub{margin-top:4px;font-weight:700;color:var(--soft)}
.s11 .price .amt{margin:18px 0 6px;font-size:46px;font-weight:800;line-height:1;color:var(--pri-d)}
.s11 .price .per{font-size:16px;color:var(--soft)}
.s11 .price .inc{margin:20px 0 26px;padding-top:18px;border-top:2px solid var(--line);flex:1}
.s11 .price .inc b{display:block;font-size:16px;font-weight:800;color:var(--pri-d);margin-bottom:6px}
.s11 .price .btn{width:100%}
.s11 .home{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:24px 48px;margin-top:26px;padding:34px;border-radius:24px;background:var(--skyc)}
.s11 .home .hh{display:flex;gap:18px;align-items:flex-start}
.s11 .home .hh span{flex:none;width:60px;height:60px;border-radius:18px;display:grid;place-items:center;background:var(--tile);color:var(--pri-d)}
.s11 .home .hh p{margin-top:6px}
.s11 .home li{display:flex;gap:12px;padding:10px 0;border-bottom:2px solid var(--line)}
.s11 .home li:last-child{border-bottom:0}
.s11 .home li svg{flex:none;color:var(--pri-d);margin-top:4px}
.s11 .pnote{display:flex;justify-content:center;align-items:flex-start;gap:12px;margin-top:24px;font-weight:700;text-align:center}
.s11 .pnote svg{flex:none;color:var(--pri-d);margin-top:3px}

.s11 .about{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:64px;align-items:start}
.s11 .about-ph{margin:0;position:relative}
.s11 .about-ph img{width:100%;max-width:480px;aspect-ratio:4/5;object-fit:cover;border-radius:28px;border:10px solid #FFFFFF;box-shadow:0 30px 60px -34px rgba(23,64,106,.6)}
.s11 .about-ph figcaption{margin-top:16px;font-size:16px;color:var(--soft)}
.s11 .about .nm{margin:6px 0 4px;font-size:20px;font-weight:800;color:var(--pri-d)}
.s11 .about .ttl{color:var(--soft);font-weight:600}
.s11 .about .bio{margin-top:22px;font-size:19px}
.s11 .qcard{display:flex;gap:16px;margin:28px 0;padding:26px 28px;border-radius:20px;background:#FFFFFF;box-shadow:0 0 0 2px var(--line)}
.s11 .qcard svg{flex:none;color:var(--pri)}
.s11 .qcard p{font-size:21px;font-weight:700;line-height:1.5;color:var(--head)}
.s11 .creds{display:grid;gap:10px}
.s11 .creds li{display:flex;gap:14px;align-items:flex-start;padding:12px 16px;border-radius:14px;background:rgba(255,255,255,.75)}
.s11 .creds li svg{flex:none;color:var(--pri-d);margin-top:3px}

.s11 .rev{display:grid;grid-template-columns:auto minmax(0,1fr);gap:24px;align-items:start;max-width:960px;margin:0 auto 48px;padding:40px;border-radius:24px;background:linear-gradient(135deg,#E3F0FB,#F2F8FC)}
.s11 .rev .qi{width:72px;height:72px;border-radius:50%;display:grid;place-items:center;background:#FFFFFF;color:var(--pri-d)}
.s11 .rev blockquote{margin:0;font-size:clamp(21px,2.4vw,26px);font-weight:700;line-height:1.5;color:var(--head)}
.s11 .rev cite{display:block;margin-top:16px;font-style:normal;color:var(--soft);font-weight:600}
.s11 .shots-t{text-align:center;margin-bottom:22px}
.s11 .shots{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px;max-width:960px;margin-inline:auto}
.s11 .shots figure{margin:0;padding:12px;border-radius:22px;background:#FFFFFF;box-shadow:0 0 0 2px var(--line),0 18px 36px -30px rgba(23,64,106,.6)}
.s11 .shots img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:14px}
.s11 .shots figcaption{padding:12px 6px 4px;font-weight:800;font-size:18px;color:var(--head)}

.s11 .contact{position:relative;overflow:hidden;color:#FFFFFF;background:radial-gradient(circle at 100% 0%,rgba(255,255,255,.07) 0,rgba(255,255,255,.07) 22%,transparent 22.2%),linear-gradient(160deg,#2F6F9F,#1E4D73)}
.s11 .contact h2,.s11 .contact .eyebrow{color:#FFFFFF}
.s11 .contact .head p.sub{color:#FFFFFF}
.s11 .tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:18px}
.s11 .tile{display:flex;align-items:center;gap:16px;min-height:96px;padding:18px 22px;border-radius:20px;background:#FFFFFF;color:var(--navy);text-decoration:none;box-shadow:0 20px 40px -26px rgba(10,30,50,.7);transition:transform .2s}
.s11 .tile:hover{transform:translateY(-3px)}
.s11 .tile .ti{flex:none;width:56px;height:56px;border-radius:50%;display:grid;place-items:center;background:var(--sky);color:var(--pri-d)}
.s11 .tile span{display:flex;flex-direction:column;min-width:0}
.s11 .tile b{font-size:20px;font-weight:800;color:var(--head)}
.s11 .tile small{font-size:16px;color:var(--soft);overflow-wrap:anywhere}
.s11 .locs{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-top:36px}
.s11 .locs ul{display:flex;flex-wrap:wrap;gap:12px}
.s11 .locs span{font-weight:800;font-size:19px}
.s11 .locs li{display:flex;align-items:center;gap:8px;padding:10px 20px;border-radius:999px;background:#FFFFFF;color:var(--navy);font-weight:800;font-size:18px}
.s11 .locs li svg{color:var(--pri-d)}
.s11 .cnote{margin-top:18px;font-size:17px;color:#FFFFFF}

.s11 .ft{background:#163A5C;color:#FFFFFF;padding:60px 0 30px;font-size:17px}
.s11 .ft-top{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,3fr) minmax(0,2fr) minmax(0,2fr);gap:36px}
.s11 .ft-brand{display:flex;gap:16px;align-items:flex-start}
.s11 .ft-brand img{width:64px;height:64px;border-radius:50%;border:3px solid #FFFFFF;flex:none}
.s11 .ft-brand b{display:block;font-size:21px;font-weight:800}
.s11 .ft-brand span{color:#CFE3F5}
.s11 .ft h4{margin:0 0 12px;font-size:17px;font-weight:800;color:#FFFFFF}
.s11 .ft li{padding:5px 0;color:#CFE3F5}
.s11 .ft a{display:inline-flex;align-items:center;min-height:36px;text-decoration:none;color:#CFE3F5;overflow-wrap:anywhere}
.s11 .ft a:hover{color:#FFFFFF;text-decoration:underline}
.s11 .ft-bot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;margin-top:44px;padding-top:22px;border-top:1px solid rgba(207,227,245,.25);font-size:15px;color:#CFE3F5}

@media (max-width:1079px){
  .s11 .steps{grid-template-columns:repeat(2,minmax(0,1fr))}
  .s11 .step:not(:last-child)::after{display:none}
}
@media (max-width:959px){
  .s11 .hero-grid,.s11 .feel,.s11 .about,.s11 .home{grid-template-columns:minmax(0,1fr)}
  .s11 .hero-grid,.s11 .feel,.s11 .about{gap:44px}
  .s11 .hero-pic{width:min(320px,100%)}
  .s11 .about-ph{max-width:440px}
  .s11 .prices{grid-template-columns:minmax(0,1fr);max-width:560px;margin-inline:auto}
  .s11 .ft-top{grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr))}
}
@media (max-width:699px){
  .s11 .sec{padding:60px 0}
  .s11 .hero{padding:44px 0 64px}
  .s11 .hero .desc{font-size:19px}
  .s11 .hero .btn{width:100%}
  .s11 .btns .btn{flex:1 1 100%}
  .s11 .steps{grid-template-columns:minmax(0,1fr)}
  .s11 .step{padding:26px 22px}
  .s11 .for{grid-template-columns:60px minmax(0,1fr);gap:16px;padding:22px 20px}
  .s11 .for .ic-t{width:60px;height:60px;border-radius:16px}
  .s11 .gentle{grid-template-columns:minmax(0,1fr);padding:24px 22px;border-left-width:6px}
  .s11 .facts{grid-template-columns:minmax(0,1fr)}
  .s11 .faq summary{font-size:19px;padding:14px 18px}
  .s11 .faq details p{padding:0 18px 22px;font-size:18px}
  .s11 .home{padding:24px 20px}
  .s11 .rev{grid-template-columns:minmax(0,1fr);padding:28px 22px}
  .s11 .rev .qi{width:56px;height:56px}
  .s11 .shots{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:16px;padding:4px 4px 16px;overscroll-behavior-x:contain}
  .s11 .shots figure{flex:0 0 min(280px,82%);scroll-snap-align:start}
  .s11 .hero-pic .tg{font-size:16px;padding:10px 18px}
}
`,
  html: function (C, I) {
    var wa = 'href="' + C.whatsapp + '" target="_blank" rel="noopener"';
    var nav = [['s11-for-you', 'Is it for me?'], ['s11-visit', 'First visit'], ['s11-faq', 'Questions'], ['s11-prices', 'Prices'], ['s11-about', 'About'], ['s11-contact', 'Contact']];
    var call = C.pricing.items[0];
    var feelPh = C.photos[0], aboutPh = C.photos[3];
    var comfort = [['No medicines', 'leaf'], ['No cracking', 'hand'], ['No pressure', 'heart'], ['You stay fully clothed', 'user']];
    return `<div class="s11">
<header class="hd"><div class="wrap">
  <a class="brand" href="#s11-top"><span class="lg"><img src="${C.logo}" alt="CST with Narayni logo" width="48" height="48"></span><span><b>${C.brand}</b><small>${C.role}</small></span></a>
  <nav class="nav" aria-label="Main">${nav.map(function (n) { return `<a href="#${n[0]}">${n[1]}</a>`; }).join('')}</nav>
  <a class="btn btn-p hd-call" href="${C.tel}">${I('phone', 20, 2)}Call</a>
  <details class="menu" data-menu><summary><i aria-hidden="true"></i>Menu</summary>
    <div class="menu-panel">${nav.map(function (n) { return `<a href="#${n[0]}">${I('chevron', 18, 2)}${n[1]}</a>`; }).join('')}<a class="btn btn-p" ${wa}>${I('whatsapp', 20, 2)}WhatsApp</a><a class="btn btn-p" href="${C.tel}">${I('phone', 20, 2)}Call ${C.phone}</a></div>
  </details>
</div></header>

<section class="hero" id="s11-top"><div class="wrap hero-grid">
  <div>
    <span class="pill">${I('pin', 20, 2)}${C.role} in ${C.locations.join(', ')}</span>
    <h1>${C.hero.t1} <span>${C.hero.t2}</span></h1>
    <p class="desc">${C.hero.desc}</p>
    <div class="btns"><a class="btn btn-p" ${wa}>${I('whatsapp', 24, 2)}Message on WhatsApp</a><a class="btn btn-s" href="${C.tel}">${I('phone', 24, 2)}Call ${C.phone}</a></div>
    <ul class="assure">${C.stats.map(function (s) { return `<li>${I('checkCircle', 22, 2)}<b>${s.v}</b>${s.l}</li>`; }).join('')}</ul>
  </div>
  <div class="hero-pic"><img src="${C.about.photo}" alt="${C.about.photoAlt}" width="746" height="734"><span class="tg">${C.tagline}</span></div>
</div></section>

<section class="sec white" id="s11-for-you"><div class="wrap">
  <div class="head"><p class="eyebrow">${I('checkCircle', 22, 2)}Is CST right for me?</p><h2>CST can help with</h2><p class="sub">${C.specialties.desc}</p></div>
  <ul class="for-grid">${C.specialties.items.map(function (s) { return `<li class="for"><span class="ic-t">${I(s.icon, 36, 1.7)}<span class="ok">${I('check', 16, 2.6)}</span></span><div><h3>${s.t}</h3><p>${s.d}</p></div></li>`; }).join('')}</ul>
  <div class="gentle"><span class="gi">${I('shield', 32, 1.8)}</span><div><h3>Gentle for everyone</h3><p>${C.cst.note}</p></div></div>
</div></section>

<section class="sec skyb" id="s11-visit"><div class="wrap">
  <div class="head c"><p class="eyebrow">${I('calendar', 22, 2)}Simple and clear</p><h2>Your first visit, step by step</h2></div>
  <ol class="steps">
    <li class="step"><span class="num">1</span><p class="when">Before your visit</p><h3>${call.t}</h3><p>${call.d}</p><span class="price">${call.p}</span><span class="sp"></span><a class="btn btn-p" ${wa}>${call.cta}</a></li>
    ${C.session.steps.map(function (s, i) { return `<li class="step"><span class="num">${i + 2}</span><p class="when">During your session</p><h3>${s.t}</h3><p>${s.d}</p></li>`; }).join('')}
  </ol>
  <p class="dur">${I('clock', 26, 2)}${C.session.duration}</p>
</div></section>

<section class="sec white" id="s11-feel"><div class="wrap feel">
  <figure class="feel-ph"><img src="${feelPh.src}" alt="${feelPh.alt}" loading="lazy" width="${feelPh.w}" height="${feelPh.h}" style="object-position:${feelPh.pos}"><figcaption>${feelPh.alt}</figcaption></figure>
  <div>
    <p class="eyebrow">${I('heart', 22, 2)}What it feels like</p>
    <h2>Calm, gentle and comfortable</h2>
    <p class="lead">${C.session.expect}</p>
    <ul class="facts">${comfort.map(function (c) { return `<li><span class="fi">${I(c[1], 22, 2)}</span>${c[0]}</li>`; }).join('')}</ul>
    <div class="helps"><h3>How CST helps</h3><ul>${C.cst.benefits.map(function (b) { return `<li>${I('check', 20, 2.4)}<span>${b}</span></li>`; }).join('')}</ul><ul class="chips">${C.cst.chips.map(function (c) { return `<li>${c}</li>`; }).join('')}</ul></div>
  </div>
</div></section>

<section class="sec skyb" id="s11-faq"><div class="wrap">
  <div class="head c"><p class="eyebrow">${I('book', 22, 2)}Questions</p><h2>Common questions</h2></div>
  <div class="faq">${C.faq.map(function (f, i) { return `<details${i === 0 ? ' open' : ''}><summary>${f.q}</summary><p>${f.a}</p></details>`; }).join('')}</div>
  <p class="faq-more">Have another question?<a class="btn btn-s" ${wa}>${I('whatsapp', 22, 2)}Ask on WhatsApp</a></p>
</div></section>

<section class="sec white" id="s11-prices"><div class="wrap">
  <div class="head c"><p class="eyebrow">${I('star', 22, 2)}Clear prices</p><h2>Prices and what is included</h2></div>
  <div class="prices">${C.pricing.items.map(function (p) { return `<article class="price${p.tag ? ' feat' : ''}">${p.tag ? `<span class="tag">${p.tag}</span>` : ''}<h3>${p.t}</h3>${p.sub ? `<p class="sub">${p.sub}</p>` : ''}<p class="amt">${p.p}</p><div class="inc"><b>What is included</b><p>${p.d}</p></div><a class="btn btn-p" ${wa}>${I('whatsapp', 20, 2)}${p.cta}</a></article>`; }).join('')}</div>
  <div class="home"><div class="hh"><span>${I('home', 30, 1.8)}</span><div><h3>${C.pricing.home.t}</h3><p>${C.pricing.home.d}</p></div></div><ul>${C.pricing.home.pts.map(function (t) { return `<li>${I('checkCircle', 22, 2)}<span>${t}</span></li>`; }).join('')}</ul></div>
  <p class="pnote">${I('pin', 22, 2)}<span>${C.pricing.note}</span></p>
</div></section>

<section class="sec skyb" id="s11-about"><div class="wrap about">
  <figure class="about-ph"><img src="${aboutPh.src}" alt="${aboutPh.alt}" loading="lazy" width="${aboutPh.w}" height="${aboutPh.h}" style="object-position:${aboutPh.pos}"><figcaption>${aboutPh.alt}</figcaption></figure>
  <div>
    <p class="eyebrow">${I('user', 22, 2)}About</p>
    <h2>Meet Narayni</h2>
    <p class="nm">${C.name}</p>
    <p class="ttl">${C.title} · ${C.pacific}</p>
    <p class="bio">${C.about.bio}</p>
    <div class="qcard">${I('quote', 34, 1.6)}<p>${C.about.quote}</p></div>
    <ul class="creds">${C.about.creds.map(function (c) { return `<li>${I('checkCircle', 22, 2)}<span>${c}</span></li>`; }).join('')}</ul>
  </div>
</div></section>

<section class="sec white" id="s11-reviews"><div class="wrap">
  <div class="head c"><p class="eyebrow">${I('heart', 22, 2)}Client stories</p><h2>What clients say</h2></div>
  <div class="rev"><span class="qi">${I('quote', 34, 1.6)}</span><div><blockquote>${C.review.q}</blockquote><cite>${C.review.who}</cite></div></div>
  <h3 class="shots-t">Messages from clients</h3>
  <div class="shots">${C.reviewImgs.map(function (r) { return `<figure><img src="${r.src}" alt="${r.alt}" loading="lazy" width="600" height="600"><figcaption>${r.t}</figcaption></figure>`; }).join('')}</div>
</div></section>

<section class="sec contact" id="s11-contact"><div class="wrap">
  <div class="head"><p class="eyebrow">${I('phone', 22, 2)}Contact</p><h2>Book your session</h2><p class="sub">Choose whatever is easiest for you.</p></div>
  <div class="tiles">
    <a class="tile" ${wa}><span class="ti">${I('whatsapp', 28, 1.8)}</span><span><b>WhatsApp</b><small>Send a message</small></span></a>
    <a class="tile" href="${C.tel}"><span class="ti">${I('phone', 28, 1.8)}</span><span><b>Call</b><small>${C.phone}</small></span></a>
    <a class="tile" href="${C.mailto}"><span class="ti">${I('mail', 28, 1.8)}</span><span><b>Email</b><small>${C.email.replace('@', '@<wbr>')}</small></span></a>
    <a class="tile" href="${C.instagramUrl}" target="_blank" rel="noopener"><span class="ti">${I('instagram', 28, 1.8)}</span><span><b>Instagram</b><small>${C.instagram}</small></span></a>
  </div>
  <div class="locs"><span>Sessions in</span><ul>${C.locations.map(function (l) { return `<li>${I('pin', 20, 2)}${l}</li>`; }).join('')}</ul></div>
  <p class="cnote">The session location will be as per venue availability.</p>
</div></section>

<footer class="ft"><div class="wrap">
  <div class="ft-top">
    <div class="ft-brand"><img src="${C.logo}" alt="CST with Narayni logo" loading="lazy" width="64" height="64"><div><b>${C.brand}</b><span>${C.tagline}</span></div></div>
    <div><h4>Contact</h4><ul><li><a href="${C.tel}">${C.phone}</a></li><li><a ${wa}>WhatsApp</a></li><li><a href="${C.mailto}">${C.email.replace('@', '@<wbr>')}</a></li><li><a href="${C.instagramUrl}" target="_blank" rel="noopener">${C.instagram}</a></li></ul></div>
    <div><h4>Locations</h4><ul>${C.locations.map(function (l) { return `<li>${l}</li>`; }).join('')}</ul></div>
    <div><h4>Policies</h4><ul>${C.policies.map(function (p) { return `<li>${p}</li>`; }).join('')}</ul></div>
  </div>
  <div class="ft-bot"><span>© 2026 CST with Narayni</span><span>${C.web}</span></div>
</div></footer>
</div>`;
  }
};
