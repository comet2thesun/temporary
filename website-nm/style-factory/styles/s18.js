window.STYLES = window.STYLES || {};
window.STYLES[18] = {
  name: 'Charcoal & Mint',
  fonts: 'Space+Grotesk:wght@400;500;600;700',
  page: '#1C1F22',
  checks: [
    ['#E9EDEF', '#1C1F22', 'body text on charcoal'],
    ['#E9EDEF', '#24282C', 'body text on graphite band'],
    ['#E9EDEF', '#16191B', 'text on deepest charcoal (footer)'],
    ['#E9EDEF', '#2B2E30', 'text on glass tile (top stop)'],
    ['#E9EDEF', '#32363A', 'text on glass tile over graphite band'],
    ['#FFFFFF', '#1C1F22', 'headings on charcoal'],
    ['#FFFFFF', '#2B2E30', 'headings in glass tiles'],
    ['#FFFFFF', '#32363A', 'headings in tiles on graphite'],
    ['#A9B1B8', '#1C1F22', 'muted text on charcoal'],
    ['#A9B1B8', '#24282C', 'muted text on graphite'],
    ['#A9B1B8', '#2B2E30', 'muted text in glass tile'],
    ['#A9B1B8', '#32363A', 'muted text in tile on graphite'],
    ['#A9B1B8', '#16191B', 'footer muted'],
    ['#7DDBB8', '#1C1F22', 'mint label on charcoal'],
    ['#7DDBB8', '#24282C', 'mint label on graphite'],
    ['#7DDBB8', '#2B2E30', 'mint label in glass tile'],
    ['#7DDBB8', '#32363A', 'mint label in tile on graphite'],
    ['#7DDBB8', '#16191B', 'mint in footer'],
    ['#7DDBB8', '#20302B', 'mint text on mint-tinted chip'],
    ['#E9EDEF', '#20302B', 'text on mint-tinted tile'],
    ['#1C1F22', '#A4EBD1', 'button text on mint, light stop'],
    ['#1C1F22', '#7DDBB8', 'button text on mint, mid stop'],
    ['#1C1F22', '#5CCBA3', 'button text on mint, dark stop'],
    ['#23302B', '#7DDBB8', 'muted charcoal text on mint tile'],
    ['#23302B', '#5CCBA3', 'muted charcoal text on mint tile dark stop'],
    ['#FFFFFF', '#3A3F44', 'outline button hover bg']
  ],
  css: `
.s18{--bg:#1C1F22;--bg2:#24282C;--bg0:#16191B;--tx:#E9EDEF;--mu:#A9B1B8;--mint:#7DDBB8;--mint2:#5CCBA3;--line:rgba(255,255,255,.09);
  font-family:'Space Grotesk',system-ui,-apple-system,'Segoe UI',sans-serif;background:var(--bg);color:var(--tx);font-size:16.5px;line-height:1.65;overflow-x:clip;-webkit-font-smoothing:antialiased}
.s18 *,.s18 *::before,.s18 *::after{box-sizing:border-box}
.s18 img{max-width:100%;height:auto;display:block}
.s18 figure{margin:0}
.s18 a{color:inherit}
.s18 p{margin:0}
.s18 ul,.s18 ol{margin:0;padding:0;list-style:none}
.s18 h1,.s18 h2,.s18 h3{margin:0;color:#fff;font-weight:500;letter-spacing:-.02em;overflow-wrap:break-word;text-wrap:balance}
.s18 h2{font-size:clamp(26px,4.4vw,42px);line-height:1.12}
.s18 h2 em,.s18 h1 em{font-style:normal;color:var(--mint)}
.s18 h3{font-size:20px;line-height:1.3;letter-spacing:-.01em}
.s18 .wrap{width:min(1160px,100% - 40px);margin-inline:auto}
.s18 .sec{padding:56px 0;position:relative}
.s18 .sec.alt{background:linear-gradient(180deg,#24282C,#1F2326);border-block:1px solid var(--line)}
.s18 .lbl{display:inline-flex;align-items:center;gap:10px;font-size:13px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:var(--mint)}
.s18 .lbl::before{content:"";width:28px;height:4px;border-radius:2px;background:linear-gradient(90deg,#7DDBB8,#5CCBA3)}
.s18 .head{display:grid;gap:16px;margin-bottom:40px}
.s18 .head p{color:var(--mu);max-width:620px;font-size:17px}
.s18 .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:48px;padding:0 22px;border-radius:12px;font:600 15px/1 'Space Grotesk',sans-serif;letter-spacing:.01em;text-decoration:none;white-space:nowrap;transition:transform .2s ease,box-shadow .2s ease,background .2s ease}
.s18 .btn:hover{transform:translateY(-1px)}
.s18 .btn:focus-visible,.s18 summary:focus-visible,.s18 a:focus-visible{outline:2px solid var(--mint);outline-offset:3px}
.s18 .btn-mint{background:linear-gradient(135deg,#A4EBD1 0%,#7DDBB8 45%,#5CCBA3 100%);color:#1C1F22;box-shadow:0 10px 30px -12px rgba(125,219,184,.55),inset 0 1px 0 rgba(255,255,255,.5)}
.s18 .btn-mint:hover{box-shadow:0 14px 34px -12px rgba(125,219,184,.75),inset 0 1px 0 rgba(255,255,255,.5)}
.s18 .btn-out{color:#fff;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.03)}
.s18 .btn-out:hover{background:#3A3F44;border-color:rgba(125,219,184,.6)}
.s18 .tile{position:relative;border-radius:18px;padding:26px;background:linear-gradient(155deg,rgba(255,255,255,.065),rgba(255,255,255,.018));border:1px solid var(--line);box-shadow:0 24px 48px -30px rgba(0,0,0,.7),inset 0 1px 0 rgba(255,255,255,.05);overflow:hidden}
.s18 .tile.glow::before{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(70% 60% at 0% 0%,rgba(125,219,184,.13),transparent 70%)}
.s18 .tile>*{position:relative}
.s18 .num{font-size:13px;font-weight:600;letter-spacing:.12em;color:var(--mint)}
.s18 .ico{display:grid;place-items:center;width:48px;height:48px;border-radius:14px;color:var(--mint);background:linear-gradient(145deg,rgba(125,219,184,.16),rgba(125,219,184,.04));border:1px solid rgba(125,219,184,.32)}
.s18 .tile p{color:var(--mu);font-size:16px}

.s18 .top{display:flex;align-items:center;gap:16px;padding:16px 0;border-bottom:1px solid var(--line)}
.s18 .brand{display:flex;align-items:center;gap:12px;min-width:0;margin-right:auto;text-decoration:none}
.s18 .brand img{width:44px;height:44px;border-radius:50%;flex:none;object-fit:cover;box-shadow:0 0 0 1px rgba(125,219,184,.45),0 0 0 5px rgba(125,219,184,.08)}
.s18 .brand span{min-width:0}
.s18 .brand b{display:block;font-size:18px;font-weight:600;line-height:1.15;color:#fff;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s18 .brand small{display:block;font-size:13px;color:var(--mu);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s18 .nav{display:none;gap:4px}
.s18 .nav a{white-space:nowrap;font-size:14px;font-weight:500;text-decoration:none;color:var(--tx);padding:10px 12px;border-radius:10px}
.s18 .nav a:hover{background:rgba(255,255,255,.06);color:var(--mint)}
.s18 .top .btn{min-height:44px;padding:0 18px;font-size:14px}
.s18 .top .book{display:none}
.s18 details[data-menu]{position:relative;flex:none}
.s18 details[data-menu] summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:8px;height:44px;padding:0 14px;border-radius:12px;border:1px solid rgba(255,255,255,.16);font-size:14px;font-weight:600;color:#fff}
.s18 details[data-menu] summary::-webkit-details-marker{display:none}
.s18 details[data-menu] summary i{display:block;width:16px;height:10px;border-top:2px solid var(--mint);border-bottom:2px solid var(--mint)}
.s18 details[data-menu][open] summary{background:rgba(125,219,184,.1);border-color:rgba(125,219,184,.5)}
.s18 .panel{position:absolute;right:0;top:calc(100% + 10px);width:min(280px,calc(100vw - 40px));padding:8px;border-radius:16px;background:linear-gradient(160deg,#2B2E30,#24282C);border:1px solid rgba(255,255,255,.12);box-shadow:0 30px 60px -20px rgba(0,0,0,.8);z-index:30}
.s18 .panel a:not(.btn){display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border-radius:10px;text-decoration:none;color:var(--tx);font-weight:500}
.s18 .panel a:not(.btn):hover{background:rgba(255,255,255,.06)}
.s18 .panel a .ic{color:var(--mint)}
.s18 .panel .btn{display:flex;margin-top:6px;width:100%;color:#1C1F22}

.s18 .hero{position:relative;padding:28px 0 64px;background:radial-gradient(60% 50% at 85% 10%,rgba(125,219,184,.10),transparent 70%),radial-gradient(50% 40% at 0% 100%,rgba(125,219,184,.06),transparent 70%)}
.s18 .bento{display:grid;gap:14px;margin-top:28px}
.s18 .h-main{padding:30px 26px 32px}
.s18 .h-main::after{content:"";position:absolute;right:-1px;top:28px;width:4px;height:64px;border-radius:2px;background:linear-gradient(180deg,#7DDBB8,transparent)}
.s18 .hero h1{font-size:clamp(34px,7vw,64px);line-height:1.04;letter-spacing:-.03em;margin-top:18px}
.s18 .hero .lead{margin-top:20px;max-width:560px;color:var(--mu);font-size:17.5px}
.s18 .tg{margin-top:22px;display:flex;flex-wrap:wrap;gap:8px 16px;font-size:16px;color:#fff}
.s18 .tg span+span{color:var(--mint)}
.s18 .ctas{margin-top:28px;display:flex;flex-wrap:wrap;gap:12px}
.s18 .h-photo{padding:0;width:min(100%,480px);justify-self:center}
.s18 .h-photo::before{content:"";display:block;padding-top:125%}
.s18 .h-photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.s18 .h-photo::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(22,25,27,0) 45%,rgba(22,25,27,.92) 100%);pointer-events:none}
.s18 .h-photo .loc{position:absolute;left:16px;top:16px;z-index:2;display:inline-flex;align-items:center;gap:8px;padding:8px 12px;border-radius:10px;background:#1C1F22;border:1px solid rgba(125,219,184,.4);font-size:13px;font-weight:600;color:var(--mint)}
.s18 .h-photo .loc::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--mint);box-shadow:0 0 0 4px rgba(125,219,184,.18)}
.s18 .h-photo .cap{position:absolute;left:18px;right:18px;bottom:18px;z-index:2}
.s18 .h-photo .cap b{display:block;font-size:19px;font-weight:600;color:#fff}
.s18 .h-photo .cap span{display:block;font-size:14px;color:#E9EDEF}
.s18 .stat{display:flex;align-items:baseline;gap:16px;padding:20px 22px}
.s18 .stat b{font-size:clamp(30px,4.4vw,46px);line-height:1;font-weight:500;letter-spacing:-.03em;color:#fff;flex:none}
.s18 .stat b::after{content:"";display:block;width:26px;height:3px;margin-top:10px;border-radius:2px;background:var(--mint)}
.s18 .stat span{font-size:14px;line-height:1.4;color:var(--mu)}

.s18 .work-grid{display:grid;gap:14px}
.s18 .w-tile h3{margin-top:22px}
.s18 .w-tile p{margin-top:8px}
.s18 .w-tile .num{position:absolute;right:24px;top:26px}
.s18 .w-big h3{font-size:clamp(21px,2.2vw,23px)}
.s18 .w-big p{font-size:17px;max-width:520px}
.s18 .w-photo{padding:0;width:min(100%,420px);justify-self:center}
.s18 .w-photo::before{content:"";display:block;padding-top:125%}
.s18 .w-photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.s18 .w-cta{display:grid;gap:18px;align-items:center;background:linear-gradient(135deg,#7DDBB8 0%,#5CCBA3 100%);border-color:transparent;color:#1C1F22}
.s18 .w-cta h3{color:#1C1F22;font-size:clamp(21px,2.2vw,23px)}
.s18 .w-cta p{color:#23302B;margin-top:6px}
.s18 .w-cta .btn{background:#1C1F22;color:#fff;box-shadow:0 12px 24px -12px rgba(0,0,0,.6)}
.s18 .w-cta .btn:hover{background:#24282C}

.s18 .collab{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))}
.s18 .c-main{padding:30px 26px;min-height:250px;display:flex;flex-direction:column}
.s18 .c-main h3{margin-top:24px;font-size:22px}
.s18 .c-main p{margin-top:8px}
.s18 .c-main .num{margin-top:auto;padding-top:20px}
.s18 .c-more{padding:22px 24px;background:rgba(255,255,255,.025);box-shadow:none}
.s18 .c-more h3{font-size:19px;display:flex;align-items:center;gap:10px}
.s18 .c-more h3::before{content:"";width:8px;height:8px;flex:none;border-radius:2px;background:var(--mint);transform:rotate(45deg)}
.s18 .c-more p{margin-top:6px;font-size:16px}
.s18 .sub-h{margin:44px 0 18px;display:flex;align-items:center;gap:16px;font-size:14px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--mu)}
.s18 .sub-h::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,rgba(255,255,255,.18),transparent)}
.s18 .flow{display:grid;gap:14px;counter-reset:s18}
.s18 .flow li{position:relative;padding:22px 24px 22px 76px;border-radius:16px;border:1px solid var(--line);background:#1F2326}
.s18 .flow li::before{counter-increment:s18;content:counter(s18);position:absolute;left:22px;top:22px;width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-weight:700;font-size:15px;color:#1C1F22;background:linear-gradient(135deg,#A4EBD1,#5CCBA3)}
.s18 .flow b{display:block;color:#fff;font-weight:600;font-size:18px}
.s18 .flow span{display:block;margin-top:4px;color:var(--mu);font-size:16px}

.s18 .cre{display:grid;gap:32px;align-items:start}
.s18 .cre-l p{margin-top:16px;color:var(--mu);font-size:17px}
.s18 .cre-l .ctas{margin-top:26px}
.s18 .cre-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));column-gap:28px;border-top:1px solid var(--line)}
.s18 .cre-list li{display:grid;grid-template-columns:auto 1fr;gap:16px;padding:22px 6px 22px 0;border-bottom:1px solid var(--line)}
.s18 .cre-list .ic{color:var(--mint);margin-top:2px}
.s18 .cre-list b{display:block;color:#fff;font-size:18px;font-weight:600}
.s18 .cre-list span{display:block;margin-top:4px;color:var(--mu);font-size:16px}

.s18 .m-grid{display:grid;gap:14px}
.s18 .m-intro p{color:var(--tx);font-size:17px}
.s18 .m-intro p+p{margin-top:12px;color:var(--mu);font-size:16px}
.s18 .chips{margin-top:20px;display:flex;flex-wrap:wrap;gap:8px}
.s18 .chips span{padding:8px 14px;border-radius:999px;background:#20302B;border:1px solid rgba(125,219,184,.35);color:var(--mint);font-size:14px;font-weight:500}
.s18 .sys{display:grid;gap:14px;grid-template-columns:minmax(0,1fr)}
.s18 .sys .tile{padding:26px 24px}
.s18 .sys .big{position:absolute;right:20px;top:14px;font-size:54px;font-weight:600;line-height:1;letter-spacing:-.04em;color:transparent;-webkit-text-stroke:1px rgba(125,219,184,.35)}
.s18 .sys h3{margin-top:22px}
.s18 .sys p{margin-top:8px}
.s18 .bens{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));margin-top:14px}
.s18 .bens li{display:flex;gap:12px;align-items:flex-start;padding:16px 18px;border-radius:14px;background:#20302B;border:1px solid rgba(125,219,184,.18);font-size:16px;color:var(--tx)}
.s18 .bens .ic{flex:none;color:var(--mint)}
.s18 .sess{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));margin-top:14px}
.s18 .sess .tile{padding:22px 22px}
.s18 .sess .dur{background:linear-gradient(135deg,#7DDBB8,#5CCBA3);border-color:transparent;color:#1C1F22}
.s18 .sess .dur .ic{color:#1C1F22}
.s18 .sess .dur b{display:block;margin-top:14px;font-size:22px;line-height:1.2;font-weight:600;color:#1C1F22}
.s18 .sess .dur span{display:block;margin-top:6px;font-size:15px;color:#23302B}
.s18 .sess h3{font-size:19px;margin-top:10px}
.s18 .sess p{margin-top:6px;font-size:16px}
.s18 .note{margin-top:14px;display:flex;gap:14px;align-items:center;padding:16px 20px;border-radius:14px;border:1px dashed rgba(125,219,184,.4);color:var(--tx);font-size:16px}
.s18 .note .ic{flex:none;color:var(--mint)}

.s18 .spec-grid{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))}
.s18 .spec{padding:28px 26px;transition:border-color .25s ease,transform .25s ease}
.s18 .spec:hover{border-color:rgba(125,219,184,.45);transform:translateY(-3px)}
.s18 .spec .ico{border-radius:50%}
.s18 .spec h3{margin-top:20px}
.s18 .spec p{margin-top:8px}
.s18 .spec::after{content:"";position:absolute;left:26px;bottom:0;width:40px;height:3px;border-radius:2px 2px 0 0;background:var(--mint);opacity:.75}

.s18 .prices{display:grid;gap:14px;grid-template-columns:minmax(0,1fr)}
.s18 .price{display:flex;flex-direction:column;padding:30px 26px}
.s18 .price .sub{display:block;margin-top:4px;font-size:15px;color:var(--mint);font-weight:500}
.s18 .price .amt{margin:24px 0 2px;font-size:48px;line-height:1;font-weight:500;letter-spacing:-.03em;color:#fff}
.s18 .price .amt small{font-size:14px;color:var(--mu);font-weight:400;letter-spacing:0;margin-left:6px}
.s18 .price p{flex:1;margin-top:14px}
.s18 .price .btn{margin-top:24px;width:100%}
.s18 .price .tag{position:absolute;right:22px;top:24px;padding:6px 10px;border-radius:8px;background:#20302B;border:1px solid rgba(125,219,184,.45);color:var(--mint);font-size:13px;font-weight:600;letter-spacing:.08em;text-transform:uppercase}
.s18 .price .tag~h3,.s18 .price .tag+h3{padding-right:96px}
.s18 .price.hi{border-color:rgba(125,219,184,.5);box-shadow:0 0 0 1px rgba(125,219,184,.25),0 30px 60px -30px rgba(125,219,184,.35)}
.s18 .home{margin-top:14px;display:grid;gap:20px}
.s18 .home h3{display:flex;align-items:center;gap:12px}
.s18 .home h3 .ic{color:var(--mint);flex:none}
.s18 .home>div>p{margin-top:8px}
.s18 .home ul{display:grid;gap:10px}
.s18 .home li{display:flex;gap:10px;color:var(--tx);font-size:16px}
.s18 .home li .ic{flex:none;color:var(--mint);margin-top:3px}
.s18 .pnote{margin-top:16px;color:var(--mu);font-size:15px}

.s18 .ab{display:grid;gap:14px}
.s18 .ab-photo{padding:14px;width:min(100%,300px);justify-self:center;display:flex;flex-direction:column;justify-content:center}
.s18 .ab-photo img{width:100%;height:auto;aspect-ratio:1/1;object-fit:cover;object-position:50% 30%;border-radius:12px}
.s18 .ab-photo .cap{margin-top:12px;padding:14px 16px;border-radius:12px;background:#1C1F22;border:1px solid rgba(255,255,255,.12)}
.s18 .ab-photo .cap b{display:block;color:#fff;font-size:17px}
.s18 .ab-photo .cap span{display:block;color:var(--mint);font-size:14px}
.s18 .ab-bio h2{margin-top:14px}
.s18 .ab-bio p{margin-top:16px;color:var(--tx);font-size:17px}
.s18 .ab-q{display:flex;flex-direction:column;justify-content:space-between;gap:16px;border-color:rgba(125,219,184,.4)}
.s18 .ab-q .ic{color:var(--mint)}
.s18 .ab-q blockquote{margin:0;font-size:clamp(20px,2.4vw,24px);line-height:1.45;color:#fff;font-weight:500;letter-spacing:-.01em}
.s18 .ab-q cite{font-style:normal;color:var(--mint);font-size:14px;font-weight:600}
.s18 .creds{display:grid;gap:0 26px;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))}
.s18 .creds li{display:flex;gap:12px;padding:12px 0;border-bottom:1px solid var(--line);font-size:16px;color:var(--tx)}
.s18 .creds .ic{flex:none;color:var(--mint);margin-top:3px}
.s18 .pac{margin-top:16px;display:flex;gap:10px;align-items:flex-start;color:var(--mu);font-size:15px}
.s18 .pac .ic{flex:none;color:var(--mint);margin-top:2px}

.s18 .rev{display:grid;gap:14px}
.s18 .rev-q{padding:30px 28px}
.s18 .rev-q p{color:#fff;font-size:clamp(19px,2.3vw,23px);line-height:1.5;margin-top:16px}
.s18 .rev-q cite{display:block;margin-top:16px;font-style:normal;color:var(--mint);font-size:14.5px;font-weight:500}
.s18 .rev-q .ic{color:var(--mint)}
.s18 .shots{display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;padding:4px 2px 16px;scrollbar-width:thin;scrollbar-color:#3A3F44 transparent}
.s18 .shots figure{flex:0 0 min(250px,76%);scroll-snap-align:start;padding:8px;border-radius:16px;background:#24282C;border:1px solid var(--line)}
.s18 .shots img{width:100%;height:auto;aspect-ratio:1/1;object-fit:cover;border-radius:10px}
.s18 .shots figcaption{padding:10px 6px 4px;font-size:14px;font-weight:600;color:var(--tx);display:flex;align-items:center;gap:8px}
.s18 .shots figcaption::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--mint)}

.s18 .ct{display:grid;gap:14px;grid-template-columns:minmax(0,1fr)}
.s18 .ct-main{grid-column:1/-1;display:grid;gap:22px;align-items:center;padding:34px 28px;background:linear-gradient(135deg,#7DDBB8 0%,#5CCBA3 100%);border-color:transparent;color:#1C1F22}
.s18 .ct-main h2{color:#1C1F22}
.s18 .ct-main p{margin-top:10px;color:#23302B;font-size:17px;max-width:560px}
.s18 .ct-main .btn{background:#1C1F22;color:#fff}
.s18 .ct-main .btn:hover{background:#24282C}
.s18 .ct a.tile{text-decoration:none;display:flex;gap:16px;align-items:center;transition:border-color .2s ease}
.s18 .ct a.tile:hover{border-color:rgba(125,219,184,.5)}
.s18 .ct small{display:block;font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:var(--mint);font-weight:600}
.s18 .ct b{display:block;color:#fff;font-weight:500;font-size:16px;overflow-wrap:anywhere}
.s18 .ct .em b{font-size:15px}
.s18 .locs{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.s18 .locs span{padding:6px 12px;border-radius:8px;border:1px solid rgba(255,255,255,.14);font-size:14px;color:var(--tx)}
.s18 .foot{margin-top:56px;background:var(--bg0);border-top:1px solid var(--line);padding:36px 0 30px}
.s18 .foot-in{display:grid;gap:24px}
.s18 .foot .brand{margin:0}
.s18 .foot nav{display:flex;flex-wrap:wrap;gap:8px 20px;font-size:15px}
.s18 .foot nav a{text-decoration:none;color:var(--tx)}
.s18 .foot nav a:hover{color:var(--mint)}
.s18 .foot ul{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:14px;color:var(--mu)}
.s18 .foot .copy{font-size:13px;color:var(--mu)}
.s18 .foot .bar{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;padding-top:20px;border-top:1px solid var(--line)}

@media (min-width:560px){
  .s18 .stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
  .s18 .stat{flex-direction:column;align-items:flex-start;gap:12px}
}
@media (max-width:559px){
  .s18 .stats{display:grid;gap:10px}
}
@media (min-width:720px){
  .s18 .sec{padding:96px 0}
  .s18 .top .book{display:inline-flex}
  .s18 .work-grid{grid-template-columns:minmax(0,1fr) min(400px,calc((100% - 14px) / 2))}
  .s18 .w-big{grid-column:1;display:flex;flex-direction:column;justify-content:center}
  .s18 .w-photo{grid-column:2;width:auto;justify-self:stretch;align-self:stretch}
  .s18 .w-cta{grid-column:1/-1;grid-template-columns:1fr auto;padding:30px 32px}
  .s18 .flow{grid-template-columns:repeat(3,minmax(0,1fr))}
  .s18 .home{grid-template-columns:1fr 1.25fr;padding:30px 32px}
  .s18 .ct-main{grid-template-columns:1fr auto;padding:40px 40px}
  .s18 .rev{grid-template-columns:minmax(0,.9fr) minmax(0,1.4fr);align-items:center}
}
@media (min-width:1180px){
  .s18 .work-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
  .s18 .w-big{grid-column:span 2;display:block}
  .s18 .w-photo{grid-column:3;grid-row:span 2}
}
@media (min-width:520px) and (max-width:1099px){
  .s18 .bento{grid-template-columns:min(480px,calc((100% - 14px) / 2)) minmax(0,1fr);grid-template-areas:"m m" "p s"}
  .s18 .h-main{grid-area:m}
  .s18 .h-photo{grid-area:p;width:auto;justify-self:stretch;align-self:stretch}
  .s18 .stats{grid-area:s;display:grid;grid-template-columns:minmax(0,1fr);gap:14px}
  .s18 .stat{flex-direction:row;align-items:center}
}
@media (min-width:1100px){
  .s18 .bento{grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);grid-template-areas:"m p" "s s"}
  .s18 .h-main{grid-area:m}
  .s18 .h-photo{grid-area:p;width:auto;justify-self:stretch;align-self:stretch}
  .s18 .stats{grid-area:s}
}
@media (min-width:600px){
  .s18 .ct,.s18 .bens,.s18 .sess{grid-template-columns:repeat(2,minmax(0,1fr))}
  .s18 .ct .em{grid-column:span 2}
  .s18 .ct .lc{grid-column:1/-1}
}
@media (min-width:820px){
  .s18 .collab.c3,.s18 .prices,.s18 .sys{grid-template-columns:repeat(3,minmax(0,1fr))}
}
@media (min-width:1100px){
  .s18 .ct,.s18 .bens,.s18 .sess{grid-template-columns:repeat(4,minmax(0,1fr))}
}
@media (min-width:1000px){
  .s18 .nav{display:flex}
  .s18 details[data-menu]{display:none}
}
@media (min-width:900px){
  .s18 .h-main{padding:44px 44px 46px}
  .s18 .cre{grid-template-columns:.8fr 1.2fr;gap:64px}
  .s18 .m-grid{grid-template-columns:1fr 1fr}
  .s18 .ab{grid-template-columns:minmax(0,.85fr) minmax(0,1.1fr) minmax(0,.9fr);grid-template-areas:"ph bio bio" "q cr cr"}
  .s18 .ab-photo{grid-area:ph;width:auto;justify-self:stretch}
  .s18 .ab-bio{grid-area:bio}
  .s18 .ab-q{grid-area:q}
  .s18 .ab-cr{grid-area:cr}
  .s18 .foot-in{grid-template-columns:auto 1fr;align-items:center}
  .s18 .foot nav{justify-content:flex-end}
}
@media (max-width:400px){
  .s18 .mt{display:none}
}
@media (max-width:420px){
  .s18 .brand small{display:none}
  .s18 .tile{padding:22px 20px}
  .s18 .h-main{padding:26px 20px 28px}
  .s18 .price .amt{font-size:42px}
}
`,
  html: function (C, I) {
    var wa = 'href="' + C.whatsapp + '" target="_blank" rel="noopener"';
    var ig = 'href="' + C.instagramUrl + '" target="_blank" rel="noopener"';
    var nav = [['s18-work', 'Workplaces'], ['s18-collab', 'Collaborate'], ['s18-method', 'Method'], ['s18-fees', 'Fees'], ['s18-about', 'About'], ['s18-contact', 'Contact']];
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    var work = C.services.groups[1];
    var workIcons = ['users', 'woman', 'back'];
    var mainIcons = ['handshake', 'building', 'home'];
    var creIcons = ['mic', 'user', 'video', 'star', 'spark', 'users'];
    var sysIcons = ['nerve', 'drop', 'web'];
    var w = work.items;

    return '<div class="s18">' +
      '<div class="wrap">' +
        '<header class="top" id="s18-top">' +
          '<a class="brand" href="#s18-top"><img src="' + C.logo + '" alt="' + C.brand + ' logo" loading="lazy" width="600" height="600"><span><b>' + C.shortName + '</b><small>' + C.role + '</small></span></a>' +
          '<nav class="nav" aria-label="Main">' + nav.map(function (n) { return '<a href="#' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav>' +
          '<a class="btn btn-mint book" ' + wa + '>' + I('whatsapp', 18) + 'Book</a>' +
          '<details data-menu><summary aria-label="Open menu"><i aria-hidden="true"></i><span class="mt">Menu</span></summary><div class="panel">' +
            nav.map(function (n) { return '<a href="#' + n[0] + '">' + n[1] + I('arrow', 16) + '</a>'; }).join('') +
            '<a class="btn btn-mint" ' + wa + '>' + I('whatsapp', 18) + 'Book a session</a></div></details>' +
        '</header>' +
      '</div>' +

      '<section class="hero" aria-label="Welcome"><div class="wrap"><div class="bento">' +
        '<div class="tile glow h-main">' +
          '<span class="lbl">' + C.title + '</span>' +
          '<h1>' + C.hero.t1 + ' <em>' + C.hero.t2 + '</em></h1>' +
          '<p class="lead">' + C.hero.desc + '</p>' +
          '<p class="tg"><span>' + C.tagline + '</span><span lang="mr">' + C.taglineMr + '</span></p>' +
          '<div class="ctas"><a class="btn btn-mint" ' + wa + '>' + I('whatsapp', 18) + 'Book a session</a><a class="btn btn-out" href="#s18-work">' + I('building', 18) + 'For workplaces</a></div>' +
        '</div>' +
        '<figure class="tile h-photo"><img src="' + C.photos[4].src + '" alt="' + C.photos[4].alt + '" loading="lazy" width="' + C.photos[4].w + '" height="' + C.photos[4].h + '" style="object-position:' + C.photos[4].pos + '">' +
          '<span class="loc">' + C.locations.join(' · ') + '</span>' +
          '<figcaption class="cap"><b>' + C.name + '</b><span>' + C.subtitle + '</span></figcaption></figure>' +
        '<div class="stats">' + C.stats.map(function (s) { return '<div class="tile stat"><b>' + s.v + '</b><span>' + s.l + '</span></div>'; }).join('') + '</div>' +
      '</div></div></section>' +

      '<section class="sec alt" id="s18-work"><div class="wrap">' +
        '<div class="head"><span class="lbl">For workplaces</span><h2>Wellbeing for <em>your team</em></h2><p>' + C.services.desc + '</p></div>' +
        '<div class="work-grid">' +
          '<article class="tile glow w-tile w-big"><span class="ico">' + I(workIcons[0], 24) + '</span><span class="num">01</span><h3>' + w[0].t + '</h3><p>' + w[0].d + '</p></article>' +
          '<figure class="tile w-photo"><img src="' + C.photos[2].src + '" alt="' + C.photos[2].alt + '" loading="lazy" width="' + C.photos[2].w + '" height="' + C.photos[2].h + '" style="object-position:' + C.photos[2].pos + '"></figure>' +
          '<article class="tile w-tile"><span class="ico">' + I(workIcons[1], 24) + '</span><span class="num">02</span><h3>' + w[1].t + '</h3><p>' + w[1].d + '</p></article>' +
          '<article class="tile w-tile"><span class="ico">' + I(workIcons[2], 24) + '</span><span class="num">03</span><h3>' + w[2].t + '</h3><p>' + w[2].d + '</p></article>' +
          '<div class="tile w-cta"><div><h3>Plan a wellbeing session for your workplace</h3><p>' + C.collab.main[2].d + '</p></div><a class="btn" ' + wa + '>' + I('whatsapp', 18) + 'Enquire on WhatsApp</a></div>' +
        '</div>' +
      '</div></section>' +

      '<section class="sec" id="s18-collab"><div class="wrap">' +
        '<div class="head"><span class="lbl">Partnerships</span><h2>' + C.collab.title.replace('Collaborate', '<em>Collaborate</em>') + '</h2><p>' + C.collab.desc + '</p></div>' +
        '<div class="collab c3">' + C.collab.main.map(function (m, i) {
          return '<article class="tile glow c-main"><span class="ico">' + I(mainIcons[i], 24) + '</span><h3>' + m.t + '</h3><p>' + m.d + '</p><span class="num">' + pad(i + 1) + ' / 03</span></article>';
        }).join('') + '</div>' +
        '<div class="sub-h">More ways to work together</div>' +
        '<div class="collab">' + C.collab.more.map(function (m) {
          return '<article class="tile c-more"><h3>' + m.t + '</h3><p>' + m.d + '</p></article>';
        }).join('') + '</div>' +
        '<div class="sub-h">How it works</div>' +
        '<ol class="flow">' + C.collab.steps.map(function (s) { return '<li><b>' + s.t + '</b><span>' + s.d + '</span></li>'; }).join('') + '</ol>' +
      '</div></section>' +

      '<section class="sec alt" id="s18-creators"><div class="wrap cre">' +
        '<div class="cre-l"><span class="lbl">Media</span><h2 style="margin-top:16px">' + C.connect.title.replace('Creators &amp; Brands', '<em>Creators &amp; Brands</em>').replace('Creators & Brands', '<em>Creators &amp; Brands</em>') + '</h2><p>' + C.connect.desc + '</p>' +
          '<div class="ctas"><a class="btn btn-mint" ' + ig + '>' + I('instagram', 18) + C.instagram + '</a><a class="btn btn-out" href="' + C.mailto + '">' + I('mail', 18) + 'Email</a></div></div>' +
        '<ul class="cre-list">' + C.connect.items.map(function (c, i) {
          return '<li>' + I(creIcons[i], 24) + '<div><b>' + c.t + '</b><span>' + c.d + '</span></div></li>';
        }).join('') + '</ul>' +
      '</div></section>' +

      '<section class="sec" id="s18-method"><div class="wrap">' +
        '<div class="m-grid" style="margin-bottom:40px">' +
          '<div class="head" style="margin:0"><span class="lbl">The method</span><h2>' + C.cst.title.replace('Craniosacral Therapy', '<em>Craniosacral Therapy</em>') + '</h2></div>' +
          '<div class="m-intro"><p>' + C.cst.p1 + '</p><p>' + C.cst.p2 + '</p><div class="chips">' + C.cst.chips.map(function (c) { return '<span>' + c + '</span>'; }).join('') + '</div></div>' +
        '</div>' +
        '<div class="sys">' + C.cst.systems.map(function (s, i) {
          return '<article class="tile glow"><span class="big" aria-hidden="true">' + pad(i + 1) + '</span><span class="ico">' + I(sysIcons[i], 24) + '</span><h3>' + s.t + '</h3><p>' + s.d + '</p></article>';
        }).join('') + '</div>' +
        '<ul class="bens">' + C.cst.benefits.map(function (b) { return '<li>' + I('checkCircle', 20) + '<span>' + b + '</span></li>'; }).join('') + '</ul>' +
        '<div class="sub-h">A session, step by step</div>' +
        '<div class="sess">' +
          '<div class="tile dur">' + I('clock', 26) + '<b>' + C.session.duration + '</b><span>You stay fully clothed throughout.</span></div>' +
          C.session.steps.map(function (s, i) { return '<article class="tile"><span class="num">STEP ' + pad(i + 1) + '</span><h3>' + s.t + '</h3><p>' + s.d + '</p></article>'; }).join('') +
        '</div>' +
        '<p class="note">' + I('shield', 22) + '<span>' + C.cst.note + '</span></p>' +
      '</div></section>' +

      '<section class="sec alt" id="s18-care"><div class="wrap">' +
        '<div class="head"><span class="lbl">Specialities</span><h2>' + C.specialties.title.replace('Specialities', '<em>Specialities</em>') + '</h2><p>' + C.specialties.desc + '</p></div>' +
        '<div class="spec-grid">' + C.specialties.items.map(function (s) {
          return '<article class="tile spec"><span class="ico">' + I(s.icon, 24) + '</span><h3>' + s.t + '</h3><p>' + s.d + '</p></article>';
        }).join('') + '</div>' +
      '</div></section>' +

      '<section class="sec" id="s18-fees"><div class="wrap">' +
        '<div class="head"><span class="lbl">Fees</span><h2>Individual <em>sessions</em></h2><p>' + C.pricing.note + '</p></div>' +
        '<div class="prices">' + C.pricing.items.map(function (p, i) {
          var hi = !!p.tag;
          return '<article class="tile price' + (hi ? ' hi glow' : '') + '">' + (p.tag ? '<span class="tag">' + p.tag + '</span>' : '') +
            '<h3>' + p.t + (p.sub ? '<span class="sub">' + p.sub + '</span>' : '') + '</h3>' +
            '<div class="amt">' + p.p + '</div><p>' + p.d + '</p>' +
            '<a class="btn ' + (hi ? 'btn-mint' : 'btn-out') + '" ' + wa + '>' + p.cta + I('arrow', 16) + '</a></article>';
        }).join('') + '</div>' +
        '<div class="tile home"><div><h3>' + I('home', 24) + C.pricing.home.t + '</h3><p>' + C.pricing.home.d + '</p></div>' +
          '<ul>' + C.pricing.home.pts.map(function (p) { return '<li>' + I('check', 16, 2) + '<span>' + p + '</span></li>'; }).join('') + '</ul></div>' +
      '</div></section>' +

      '<section class="sec alt" id="s18-about"><div class="wrap ab">' +
        '<figure class="tile ab-photo"><img src="' + C.about.photo + '" alt="' + C.about.photoAlt + '" loading="lazy" width="746" height="734"><figcaption class="cap"><b>' + C.name + '</b><span>' + C.title + '</span></figcaption></figure>' +
        '<div class="tile ab-bio"><span class="lbl">About Narayni</span><h2>' + C.about.title + '</h2><p>' + C.about.bio + '</p></div>' +
        '<div class="tile glow ab-q">' + I('quote', 30) + '<blockquote>' + C.about.quote + '</blockquote><cite>' + C.shortName + '</cite></div>' +
        '<div class="tile ab-cr"><ul class="creds">' + C.about.creds.map(function (c) { return '<li>' + I('checkCircle', 18) + '<span>' + c + '</span></li>'; }).join('') + '</ul>' +
          '<p class="pac">' + I('globe', 18) + '<span>' + C.pacific + '</span></p></div>' +
      '</div></section>' +

      '<section class="sec" id="s18-stories"><div class="wrap">' +
        '<div class="head"><span class="lbl">Client notes</span><h2>What clients <em>say</em></h2></div>' +
        '<div class="rev">' +
          '<figure class="tile glow rev-q">' + I('quote', 28) + '<p>' + C.review.q + '</p><cite>' + C.review.who + '</cite></figure>' +
          '<div class="shots" role="list" aria-label="Messages from clients">' + C.reviewImgs.map(function (r) {
            return '<figure role="listitem"><img src="' + r.src + '" alt="' + r.alt + '" loading="lazy" width="600" height="600"><figcaption>' + r.t + '</figcaption></figure>';
          }).join('') + '</div>' +
        '</div>' +
      '</div></section>' +

      '<section class="sec alt" id="s18-contact" style="padding-bottom:0"><div class="wrap">' +
        '<div class="ct">' +
          '<div class="tile ct-main"><div><h2>Book a session or a call</h2><p>Start with a Pre-Consultation Call (' + C.pricing.items[0].p + ') or book a session directly on WhatsApp.</p></div><a class="btn" ' + wa + '>' + I('whatsapp', 18) + 'Message on WhatsApp</a></div>' +
          '<a class="tile" href="' + C.tel + '"><span class="ico">' + I('phone', 22) + '</span><span><small>Call</small><b>' + C.phone + '</b></span></a>' +
          '<a class="tile" ' + ig + '><span class="ico">' + I('instagram', 22) + '</span><span><small>Instagram</small><b>' + C.instagram + '</b></span></a>' +
          '<a class="tile em" href="' + C.mailto + '"><span class="ico">' + I('mail', 22) + '</span><span><small>Email</small><b>' + C.email + '</b></span></a>' +
          '<div class="tile lc" style="display:flex;gap:16px;align-items:flex-start"><span class="ico">' + I('pin', 22) + '</span><span><small>Locations</small><span class="locs">' + C.locations.map(function (l) { return '<span>' + l + '</span>'; }).join('') + '</span></span></div>' +
        '</div>' +
      '</div>' +
      '<footer class="foot"><div class="wrap">' +
        '<div class="foot-in">' +
          '<a class="brand" href="#s18-top"><img src="' + C.logo + '" alt="' + C.brand + ' logo" loading="lazy" width="600" height="600"><span><b>' + C.brand + '</b><small>' + C.web + '</small></span></a>' +
          '<nav aria-label="Footer"><a href="' + C.tel + '">' + C.phone + '</a><a ' + wa + '>WhatsApp</a><a href="' + C.mailto + '">' + C.email + '</a><a ' + ig + '>' + C.instagram + '</a></nav>' +
        '</div>' +
        '<div class="bar" style="margin-top:24px"><ul>' + C.policies.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul><span class="copy">© 2026 CST with Narayni · ' + C.locations.join(' · ') + '</span></div>' +
      '</div></footer></section>' +
    '</div>';
  }
};
