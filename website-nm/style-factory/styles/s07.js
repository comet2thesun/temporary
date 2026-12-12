window.STYLES = window.STYLES || {};
window.STYLES[7] = {
  name: 'Bold Modern Green',
  fonts: 'DM+Serif+Display:ital@0;1&family=DM+Sans:wght@400;500;700',
  page: '#F6F4EC',
  checks: [
    ['#14231E', '#F6F4EC', 'body text on light'],
    ['#14231E', '#FFFFFF', 'body text on white'],
    ['#14231E', '#ECE8DA', 'body text on sand panel'],
    ['#4F5B55', '#F6F4EC', 'muted text on light'],
    ['#4F5B55', '#FFFFFF', 'muted text on white'],
    ['#4F5B55', '#ECE8DA', 'muted text on sand panel'],
    ['#16362D', '#F6F4EC', 'headings on light'],
    ['#16362D', '#FFFFFF', 'headings on white'],
    ['#16362D', '#ECE8DA', 'headings on sand'],
    ['#7A5C0A', '#F6F4EC', 'deep gold labels/numerals on light'],
    ['#7A5C0A', '#FFFFFF', 'deep gold labels on white'],
    ['#7A5C0A', '#ECE8DA', 'deep gold on sand'],
    ['#16362D', '#F3E5AB', 'chip text on champagne pill'],
    ['#F8F5E9', '#16362D', 'headings on green band'],
    ['#F8F5E9', '#0E2922', 'headings on deep band'],
    ['#F8F5E9', '#0A1F19', 'footer headings'],
    ['#DCE3DD', '#16362D', 'body on green band'],
    ['#DCE3DD', '#0E2922', 'body on deep band'],
    ['#DCE3DD', '#0A1F19', 'footer text'],
    ['#DCE3DD', '#1F3E35', 'body on glass card'],
    ['#F8F5E9', '#1F3E35', 'title on glass card'],
    ['#F3E5AB', '#16362D', 'champagne accent on green'],
    ['#F3E5AB', '#0E2922', 'champagne accent on deep'],
    ['#F3E5AB', '#1F3E35', 'champagne on glass card'],
    ['#D4AF37', '#16362D', 'gold labels on green'],
    ['#D4AF37', '#0E2922', 'gold labels on deep'],
    ['#D4AF37', '#0A1F19', 'gold labels on footer'],
    ['#D4AF37', '#1F3E35', 'gold numerals on glass card'],
    ['#0E2922', '#E2C158', 'gold button text stop 1'],
    ['#0E2922', '#D4AF37', 'gold button text stop 2'],
    ['#0E2922', '#F3E5AB', 'gold button hover'],
    ['#F8F5E9', '#16362D', 'outline button text on green'],
    ['#16362D', '#F6F4EC', 'outline button text on light'],
    ['#F8F5E9', '#16362D', 'dark button text'],
    ['#B9C4BD', '#0A1F19', 'legal footer text']
  ],
  css: `
.s7{--g:#16362D;--gd:#0E2922;--gx:#0A1F19;--light:#F6F4EC;--sand:#ECE8DA;--gold:#D4AF37;--champ:#F3E5AB;--dgold:#7A5C0A;--ink:#14231E;--muted:#4F5B55;--on:#DCE3DD;--cream:#F8F5E9;
  font-family:'DM Sans',system-ui,sans-serif;font-size:17px;line-height:1.68;color:var(--ink);background:var(--light);overflow-x:clip}
.s7 *,.s7 *::before,.s7 *::after{box-sizing:border-box}
.s7 img{max-width:100%;display:block}
.s7 a{color:inherit}
.s7 h1,.s7 h2,.s7 h3{font-family:'DM Serif Display',Georgia,serif;font-weight:400;margin:0;overflow-wrap:break-word;text-wrap:balance;color:var(--g);letter-spacing:-.005em}
.s7 h1{font-size:clamp(36px,7vw,64px);line-height:1.02}
.s7 h2{font-size:clamp(30px,4.4vw,42px);line-height:1.08}
.s7 h3{font-size:23px;line-height:1.2}
.s7 p{margin:0 0 1em}
.s7 .wrap{width:min(1160px,100% - 40px);margin-inline:auto}
.s7 .sec{padding:56px 0;position:relative}
.s7 .white{background:#FFFFFF}
.s7 .band{background:radial-gradient(60% 80% at 100% 0%,rgba(212,175,55,.12),transparent 60%),linear-gradient(135deg,#16362D 0%,#0E2922 100%);color:var(--on)}
.s7 .band h2,.s7 .band h3{color:var(--cream)}
.s7 .kick{display:inline-flex;align-items:center;gap:10px;font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--dgold);margin:0 0 16px}
.s7 .kick::before{content:"";width:28px;height:3px;background:var(--gold)}
.s7 .band .kick,.s7 .hero .kick{color:var(--gold)}
.s7 .goldbar{display:block;width:56px;height:4px;background:var(--gold);margin:22px 0}
.s7 .split{display:grid;gap:18px 60px;align-items:end;margin-bottom:44px}
.s7 .split>p{color:var(--muted);margin:0}
.s7 .band .split>p{color:var(--on)}
.s7 .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 28px;border-radius:999px;font-family:'DM Sans',sans-serif;font-size:16px;font-weight:700;text-decoration:none;white-space:nowrap;transition:transform .2s,background .2s,box-shadow .2s}
.s7 .btn-gold{background:linear-gradient(180deg,#E2C158,#D4AF37);color:#0E2922;box-shadow:0 12px 26px -12px rgba(212,175,55,.7)}
.s7 .btn-gold:hover{background:#F3E5AB;transform:translateY(-2px)}
.s7 .btn-out{color:var(--cream);border:1.5px solid rgba(248,245,233,.55)}
.s7 .btn-out:hover{border-color:var(--gold);color:var(--champ)}
.s7 .btn-outd{color:var(--g);border:1.5px solid var(--g)}
.s7 .btn-outd:hover{background:var(--g);color:var(--cream)}
.s7 .btn-dark{background:var(--g);color:var(--cream)}
.s7 .btn-dark:hover{background:var(--gd)}
.s7 .btns{display:flex;flex-wrap:wrap;gap:12px}

.s7 .hd{background:#0E2922;position:relative;z-index:20;border-bottom:1px solid rgba(212,175,55,.22)}
.s7 .hd-in{display:flex;align-items:center;gap:18px;min-height:76px}
.s7 .brand{display:flex;align-items:center;gap:12px;text-decoration:none;min-width:0;flex:1}
.s7 .brand img{flex:none;width:46px;height:46px;border-radius:50%;border:1px solid var(--gold)}
.s7 .brand span{min-width:0}
.s7 .brand b{display:block;font-family:'DM Serif Display',serif;font-weight:400;font-size:22px;line-height:1.1;color:var(--cream);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s7 .brand small{display:block;font-size:13px;font-weight:500;letter-spacing:.08em;text-transform:uppercase;color:var(--gold);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s7 .nav{display:none;gap:4px}
.s7 .nav a{font-size:15px;font-weight:500;color:var(--on);text-decoration:none;padding:10px 14px;border-radius:999px;transition:background .2s,color .2s}
.s7 .nav a:hover{background:rgba(243,229,171,.1);color:var(--champ)}
.s7 .hd-book{display:none;min-height:44px;padding:0 20px;font-size:15px}
.s7 .menu{position:relative;flex:none}
.s7 .menu summary{list-style:none;cursor:pointer;width:46px;height:46px;border-radius:12px;display:grid;place-items:center;color:var(--cream);background:rgba(248,245,233,.08);border:1px solid rgba(212,175,55,.4)}
.s7 .menu summary::-webkit-details-marker{display:none}
.s7 .menu-panel{position:absolute;right:0;top:calc(100% + 12px);width:min(290px,calc(100vw - 40px));background:#16362D;border-radius:16px;border:1px solid rgba(212,175,55,.35);box-shadow:0 30px 50px -10px rgba(0,0,0,.5);padding:10px;display:grid}
.s7 .menu-panel a{padding:12px 14px;border-radius:10px;font-size:16px;font-weight:500;color:var(--cream);text-decoration:none}
.s7 .menu-panel a:hover{background:rgba(248,245,233,.08)}
.s7 .menu-panel .btn{margin-top:8px;color:#0E2922}

.s7 .hero{position:relative;padding:52px 0 64px;background:radial-gradient(50% 60% at 80% 45%,rgba(212,175,55,.16),transparent 70%),linear-gradient(135deg,#16362D 0%,#0E2922 75%);color:var(--on);overflow:hidden}
.s7 .hero-grid{display:grid;gap:52px;align-items:center}
.s7 .hpill{display:inline-flex;align-items:center;gap:10px;padding:8px 16px;border-radius:999px;border:1px solid rgba(212,175,55,.45);font-size:14px;font-weight:500;color:var(--champ);margin-bottom:22px}
.s7 .hpill i{width:8px;height:8px;border-radius:50%;background:var(--gold);box-shadow:0 0 0 4px rgba(212,175,55,.2)}
.s7 .hero h1{color:var(--cream)}
.s7 .hero h1 em{display:block;color:var(--champ);font-style:italic}
.s7 .hero .lead{font-size:18px;max-width:540px;margin-bottom:30px}
.s7 .locrow{display:flex;flex-wrap:wrap;gap:10px 22px;margin-top:30px;font-size:15px;font-weight:500;color:var(--on)}
.s7 .locrow span{display:inline-flex;align-items:center;gap:8px}
.s7 .locrow svg{color:var(--gold)}
.s7 .collage{position:relative;isolation:isolate;max-width:520px;margin:0 auto;width:100%;padding:18px 0 0 18px}
.s7 .c-tall{position:relative;width:100%}
.s7 .c-tall img,.s7 .c-wide img{border-radius:16px;width:100%;object-fit:cover}
.s7 .c-tall img{aspect-ratio:3/4}
.s7 .c-tall::before{content:"";position:absolute;inset:0;border:1.5px solid var(--gold);border-radius:16px;transform:translate(-18px,-18px);z-index:-1}
.s7 .c-wide{position:relative;width:100%;margin-top:18px;box-shadow:0 30px 50px -20px rgba(0,0,0,.55);border-radius:16px}
.s7 .c-wide img{aspect-ratio:3/2;border:5px solid #0E2922}
.s7 .c-wide::after{content:"";position:absolute;inset:0;border:1.5px solid var(--gold);border-radius:16px;transform:translate(14px,14px);z-index:-1;display:none}
.s7 .c-badge{position:relative;display:flex;align-items:center;justify-content:center;margin-top:18px;padding:12px 22px;border-radius:999px;text-align:left;background:#0E2922;border:1px solid var(--gold);box-shadow:0 0 0 6px rgba(14,41,34,.6)}
.s7 .c-badge>div{display:flex;align-items:center;gap:12px}
.s7 .c-badge b{display:block;font-family:'DM Serif Display',serif;font-weight:400;font-size:28px;line-height:1;color:var(--champ)}
.s7 .c-badge span{display:block;font-size:13px;font-weight:500;line-height:1.25;color:var(--on);max-width:none;margin-top:0}

.s7 .stats{padding:48px 0 0}
.s7 .stats-in{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:0;border-bottom:1px solid rgba(22,54,45,.15);padding-bottom:48px}
.s7 .stat{padding:18px 26px}
.s7 .stat b{display:inline-block;font-family:'DM Serif Display',serif;font-weight:400;font-size:clamp(44px,6vw,64px);line-height:1;color:var(--g);padding-bottom:12px;background:linear-gradient(var(--gold),var(--gold)) 0 100%/60px 4px no-repeat}
.s7 .stat span{display:block;margin-top:14px;font-size:14px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}

.s7 .helps{display:grid;gap:44px;align-items:start}
.s7 .chips{display:flex;flex-wrap:wrap;gap:10px;list-style:none;margin:26px 0;padding:0}
.s7 .chips li{display:inline-flex;align-items:center;gap:8px;padding:10px 18px;border-radius:999px;background:var(--champ);color:var(--g);font-size:15px;font-weight:700}
.s7 .chips li::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--g)}
.s7 .dnote{display:flex;gap:16px;align-items:flex-start;background:var(--g);color:var(--cream);border-radius:18px;padding:22px 24px;box-shadow:0 20px 40px -24px rgba(14,41,34,.7)}
.s7 .dnote svg{flex:none;color:var(--gold)}
.s7 .dnote p{margin:0;font-size:16px}
.s7 .blist{list-style:none;margin:0;padding:0;counter-reset:b}
.s7 .blist li{counter-increment:b;display:grid;grid-template-columns:auto 1fr;gap:20px;align-items:center;padding:22px 0;border-top:1px solid rgba(22,54,45,.15)}
.s7 .blist li:last-child{border-bottom:1px solid rgba(22,54,45,.15)}
.s7 .blist li::before{content:counter(b,decimal-leading-zero);font-family:'DM Serif Display',serif;font-size:40px;line-height:1;color:var(--dgold);min-width:58px}
.s7 .blist span{font-size:19px;font-weight:500;color:var(--g)}

.s7 .bento{display:grid;gap:18px;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr))}
.s7 .bt{border-radius:20px;padding:28px 26px;background:var(--light);border:1px solid rgba(22,54,45,.08);position:relative;transition:transform .25s,box-shadow .25s}
.s7 .bt:hover{transform:translateY(-3px);box-shadow:0 22px 40px -26px rgba(14,41,34,.45)}
.s7 .bt .ico{width:56px;height:56px;border-radius:16px;display:grid;place-items:center;background:var(--g);color:var(--champ);margin-bottom:20px}
.s7 .bt h3{margin-bottom:8px}
.s7 .bt p{margin:0;color:var(--muted);font-size:16px}
.s7 .bt.dk{background:linear-gradient(160deg,#16362D,#0E2922);border-color:transparent}
.s7 .bt.dk h3{color:var(--cream)}
.s7 .bt.dk p{color:var(--on)}
.s7 .bt.dk .ico{background:var(--gold);color:#0E2922}
.s7 .bt.feat{padding:0;overflow:hidden;display:flex;flex-direction:column;background:#0E2922;border-color:transparent}
.s7 .bt.feat .ph{position:relative}
.s7 .bt.feat .ph img{width:100%;aspect-ratio:4/5;object-fit:cover}
.s7 .bt.feat .tx{padding:24px 30px 30px;display:grid;grid-template-columns:auto 1fr;gap:18px;align-items:start}
.s7 .bt.feat .ico{background:var(--gold);color:#0E2922;margin:0}
.s7 .bt.feat h3{color:var(--cream);font-size:28px}
.s7 .bt.feat p{color:var(--on)}
.s7 .bt.feat .tag{display:inline-block;font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--gold);margin-bottom:6px}

.s7 .ugrid{display:grid;gap:44px;align-items:center}
.s7 .ugrid .p1{font-size:19px;color:var(--cream)}
.s7 .uph{position:relative;isolation:isolate;max-width:400px;margin:0 auto;padding:0 18px 18px 0}
.s7 .uph img{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:16px}
.s7 .uph::before{content:"";position:absolute;inset:18px 0 0 18px;border:1.5px solid var(--gold);border-radius:16px;z-index:-1}
.s7 .yr{position:absolute;left:14px;top:14px;background:var(--champ);color:var(--g);border-radius:14px;padding:12px 16px;box-shadow:0 18px 30px -14px rgba(0,0,0,.6)}
.s7 .yr b{display:block;font-family:'DM Serif Display',serif;font-weight:400;font-size:34px;line-height:1}
.s7 .yr span{display:block;font-size:13px;font-weight:700;letter-spacing:.06em;max-width:120px;line-height:1.3}
.s7 .sys{display:grid;gap:18px;grid-template-columns:1fr;margin-top:60px}
.s7 .sy{position:relative;padding:30px 28px;border-radius:20px;background:linear-gradient(160deg,rgba(255,255,255,.06),rgba(255,255,255,.02));border:1px solid rgba(212,175,55,.25);overflow:hidden}
.s7 .sy::before{content:"";position:absolute;left:28px;top:0;width:56px;height:3px;background:var(--gold)}
.s7 .sy .top{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:18px}
.s7 .sy .n{font-family:'DM Serif Display',serif;font-size:52px;line-height:1;color:var(--gold)}
.s7 .sy .top svg{color:var(--champ)}
.s7 .sy h3{margin-bottom:10px}
.s7 .sy p{margin:0;font-size:16px;color:var(--on)}

.s7 .dur{display:inline-flex;align-items:center;gap:10px;padding:10px 20px;border-radius:999px;background:var(--g);color:var(--cream);font-size:15px;font-weight:700;justify-self:start}
.s7 .dur svg{color:var(--gold)}
.s7 .scards{list-style:none;margin:0;padding:0;display:grid;gap:18px;grid-template-columns:1fr}
.s7 .scards li{background:#FFFFFF;border-radius:20px;padding:30px 28px;border-top:4px solid var(--gold);box-shadow:0 20px 40px -30px rgba(14,41,34,.45)}
.s7 .scards .n{display:block;font-family:'DM Serif Display',serif;font-size:60px;line-height:.9;color:var(--dgold);margin-bottom:18px}
.s7 .scards h3{margin-bottom:8px}
.s7 .scards p{margin:0;color:var(--muted);font-size:16px}
.s7 .exp{position:relative;margin-top:44px;max-width:1024px;margin-inline:auto}
.s7 .exp img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:20px}
.s7 .exp .card{position:relative;margin:-60px 16px 0;background:#FFFFFF;border-radius:18px;padding:26px 26px;box-shadow:0 26px 50px -24px rgba(14,41,34,.5)}
.s7 .exp .card p{margin:0}
.s7 .exp .card .kick{margin-bottom:10px}

.s7 .cgrid{display:grid;gap:44px;align-items:center}
.s7 .cbig{width:72px;height:72px;border-radius:20px;display:grid;place-items:center;background:var(--gold);color:#0E2922;margin-bottom:24px}
.s7 .cpanel{background:rgba(255,255,255,.05);border:1px solid rgba(212,175,55,.25);border-radius:20px;padding:28px 26px}
.s7 .cpanel+.cpanel{margin-top:18px}
.s7 .cpanel h3{font-family:'DM Sans',sans-serif;font-size:14px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--gold);margin-bottom:16px}
.s7 .opills{display:flex;flex-wrap:wrap;gap:10px;list-style:none;margin:0;padding:0}
.s7 .opills li{padding:9px 16px;border-radius:999px;border:1px solid rgba(243,229,171,.5);color:var(--champ);font-size:15px;font-weight:500}
.s7 .flist{list-style:none;margin:0;padding:0;display:grid;gap:12px}
.s7 .flist li{display:flex;gap:12px;align-items:flex-start;font-size:16px}
.s7 .flist svg{flex:none;color:var(--gold);margin-top:2px}

.s7 .prices{display:grid;gap:18px;grid-template-columns:1fr;align-items:stretch}
.s7 .pc{display:flex;flex-direction:column;background:#FFFFFF;border-radius:22px;padding:32px 28px;border:1px solid rgba(22,54,45,.1);position:relative}
.s7 .pc .no{font-size:14px;font-weight:700;letter-spacing:.14em;color:var(--dgold)}
.s7 .pc h3{margin:14px 0 4px}
.s7 .pc .sub{font-size:15px;font-weight:700;color:var(--dgold);margin:0}
.s7 .pc .amt{font-family:'DM Serif Display',serif;font-size:clamp(52px,6vw,64px);line-height:1;color:var(--g);margin:26px 0 6px}
.s7 .pc .amt::after{content:"";display:block;width:60px;height:4px;background:var(--gold);margin-top:14px}
.s7 .pc .d{color:var(--muted);font-size:16px;flex:1;margin:16px 0 24px}
.s7 .pc .btn{width:100%}
.s7 .pc .tag{position:absolute;top:26px;right:26px;background:var(--gold);color:#0E2922;font-size:13px;font-weight:700;letter-spacing:.06em;padding:5px 14px;border-radius:999px}
.s7 .pc.feat{background:linear-gradient(160deg,#16362D,#0E2922);border-color:transparent;color:var(--on);box-shadow:0 30px 60px -30px rgba(14,41,34,.8)}
.s7 .pc.feat h3,.s7 .pc.feat .amt{color:var(--cream)}
.s7 .pc.feat .no,.s7 .pc.feat .sub{color:var(--gold)}
.s7 .pc.feat .d{color:var(--on)}
.s7 .homeb{margin-top:22px;background:var(--sand);border-radius:22px;padding:30px 28px;display:grid;gap:24px}
.s7 .homeb .t{display:flex;gap:16px;align-items:center}
.s7 .homeb .t span{flex:none;width:54px;height:54px;border-radius:16px;display:grid;place-items:center;background:var(--g);color:var(--champ)}
.s7 .homeb p{margin:8px 0 0;color:var(--muted)}
.s7 .homeb ul{list-style:none;margin:0;padding:0;display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr))}
.s7 .homeb li{display:flex;gap:10px;font-size:16px}
.s7 .homeb li svg{flex:none;color:var(--dgold);margin-top:3px}
.s7 .pnote{margin:22px 0 0;color:var(--muted);font-size:16px;display:flex;gap:10px;align-items:flex-start}
.s7 .pnote svg{flex:none;color:var(--dgold);margin-top:3px}

.s7 .agrid{display:grid;gap:50px;align-items:center}
.s7 .aph{position:relative;width:min(342px,80vw);max-width:100%;margin:0 auto;padding:0 0 22px 22px}
.s7 .aph::before{content:"";position:absolute;left:0;bottom:0;width:72%;height:72%;background:linear-gradient(160deg,#E2C158,#D4AF37);border-radius:16px}
.s7 .aph img{position:relative;width:100%;aspect-ratio:1/1;object-fit:cover;object-position:50% 30%;border-radius:16px}
.s7 .aname{font-family:'DM Serif Display',serif;font-size:22px;color:var(--dgold);margin:0 0 18px}
.s7 .aquote{margin:26px 0;padding-left:24px;border-left:4px solid var(--gold);font-family:'DM Serif Display',serif;font-style:italic;font-size:clamp(22px,2.6vw,27px);line-height:1.35;color:var(--g)}
.s7 .creds{list-style:none;margin:0;padding:0;display:grid;gap:12px 26px;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr))}
.s7 .creds li{display:flex;gap:10px;align-items:flex-start;font-size:16px}
.s7 .creds svg{flex:none;color:var(--dgold);margin-top:3px}
.s7 .pac{margin:24px 0 0;padding:16px 18px;background:var(--light);border-radius:14px;font-size:15px;color:var(--muted)}

.s7 .bq{max-width:900px;margin:0 auto 54px;text-align:center}
.s7 .bq .qm{display:inline-grid;place-items:center;width:64px;height:64px;border-radius:50%;background:var(--gold);color:#0E2922;margin-bottom:24px}
.s7 .bq blockquote{margin:0;font-family:'DM Serif Display',serif;font-size:clamp(24px,3.2vw,34px);line-height:1.3;color:var(--cream)}
.s7 .bq cite{display:block;margin-top:22px;font-style:normal;font-size:15px;font-weight:500;color:var(--champ)}
.s7 .shots{display:flex;gap:18px;overflow-x:auto;scroll-snap-type:x mandatory;padding:6px 2px 22px;scrollbar-color:#D4AF37 #0E2922}
.s7 .shot{flex:0 0 auto;width:260px;max-width:78vw;margin:0;scroll-snap-align:start;background:#FFFFFF;border-radius:18px;padding:8px}
.s7 .shot img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:12px}
.s7 .shot figcaption{padding:12px 8px 8px;font-size:15px;font-weight:700;color:var(--g)}

.s7 .mcards{display:grid;gap:18px;grid-template-columns:1fr}
.s7 .mc{background:#FFFFFF;border-radius:20px;padding:30px 28px;border:1px solid rgba(22,54,45,.08)}
.s7 .mc .ico{width:54px;height:54px;border-radius:16px;display:grid;place-items:center;background:var(--champ);color:var(--g);margin-bottom:18px}
.s7 .mc h3{margin-bottom:8px}
.s7 .mc p{margin:0;color:var(--muted);font-size:16px}
.s7 .more{list-style:none;margin:40px 0 0;padding:0;display:grid;gap:0 36px;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))}
.s7 .more li{display:flex;gap:14px;padding:18px 0;border-top:1px solid rgba(22,54,45,.14)}
.s7 .more svg{flex:none;color:var(--dgold);margin-top:3px}
.s7 .more b{display:block;color:var(--g);font-weight:700}
.s7 .more span{font-size:16px;color:var(--muted)}
.s7 .csteps{list-style:none;margin:44px 0 34px;padding:0;display:grid;gap:18px;grid-template-columns:1fr;counter-reset:c}
.s7 .csteps li{counter-increment:c;position:relative;background:var(--sand);border-radius:20px;padding:26px 26px 26px 92px;min-height:110px}
.s7 .csteps li::before{content:counter(c);position:absolute;left:24px;top:24px;width:50px;height:50px;border-radius:50%;display:grid;place-items:center;background:var(--g);color:var(--champ);font-family:'DM Serif Display',serif;font-size:24px}
.s7 .csteps b{display:block;font-family:'DM Serif Display',serif;font-weight:400;font-size:22px;color:var(--g)}
.s7 .csteps span{font-size:16px;color:var(--muted)}

.s7 .cta{text-align:center}
.s7 .cta h2{max-width:760px;margin:0 auto;font-size:clamp(32px,5vw,42px)}
.s7 .cta .goldbar{margin:24px auto}
.s7 .cta p{max-width:600px;margin:0 auto 30px}
.s7 .cta .btns{justify-content:center}
.s7 .cta .pre{font-family:'DM Serif Display',serif;font-size:24px;color:var(--champ);margin-top:-14px}
.s7 .lpills{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:30px;list-style:none;padding:0}
.s7 .lpills li{display:inline-flex;align-items:center;gap:8px;padding:9px 18px;border-radius:999px;border:1px solid rgba(212,175,55,.5);color:var(--champ);font-size:15px;font-weight:500}
.s7 .ft{background:#0A1F19;color:var(--on);padding:56px 0 28px}
.s7 .ft-grid{display:grid;gap:34px;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));padding-bottom:34px;border-bottom:1px solid rgba(212,175,55,.2)}
.s7 .mono{font-family:'DM Serif Display',serif;font-size:60px;line-height:1;color:var(--gold);margin-bottom:12px}
.s7 .ft-brand{display:flex;gap:12px;align-items:center}
.s7 .ft-brand img{width:50px;height:50px;border-radius:50%;border:1px solid var(--gold)}
.s7 .ft-brand b{display:block;font-family:'DM Serif Display',serif;font-weight:400;font-size:21px;color:var(--cream)}
.s7 .ft-brand span{font-size:14px}
.s7 .ft h4{margin:0 0 14px;font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--gold)}
.s7 .ft ul{list-style:none;margin:0;padding:0;display:grid;gap:10px;font-size:16px}
.s7 .ft ul a{display:inline-flex;gap:10px;align-items:center;text-decoration:none;overflow-wrap:anywhere}
.s7 .ft ul a:hover{color:var(--champ)}
.s7 .ft ul svg{flex:none;color:var(--gold)}
.s7 .legal{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;padding-top:22px;font-size:13px;color:#B9C4BD}
.s7 .legal ul{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:13px}

@media (min-width:480px){
.s7 .hd-book{display:inline-flex}
}
@media (min-width:640px){
.s7 .stat+.stat{border-left:1px solid rgba(22,54,45,.15)}
.s7 .exp img{aspect-ratio:16/9}
.s7 .bt.feat{display:grid;grid-template-columns:36% 1fr;align-items:center;gap:28px;padding:18px}
.s7 .bt.feat .ph img{aspect-ratio:3/4;border-radius:14px}
.s7 .bt.feat .tx{padding:12px 12px 12px 0}
.s7 .stats-in{grid-template-columns:repeat(3,1fr)}
}
@media (min-width:640px) and (max-width:979px){
.s7 .bento{grid-template-columns:repeat(2,1fr)}
.s7 .bt.feat{grid-column:span 2}
.s7 .bento .bt:last-child{grid-column:span 2}
}
@media (min-width:760px){
.s7 .collage{padding:18px 0 110px 18px}
.s7 .c-tall{width:70%;margin-left:auto}
.s7 .c-wide{position:absolute;left:0;bottom:0;width:54%;margin-top:0}
.s7 .c-wide::after{display:block}
.s7 .c-badge{position:absolute;right:-6px;bottom:22px;width:118px;height:118px;padding:0;margin:0;border-radius:50%;display:grid;place-items:center;text-align:center}
.s7 .c-badge>div{display:block}
.s7 .c-badge b{font-size:32px}
.s7 .c-badge span{max-width:96px;margin-top:4px}
}
@media (min-width:860px){
.s7 .sec{padding:96px 0}
.s7 .hero{padding:80px 0 96px}
.s7 .hero-grid{grid-template-columns:1.1fr .9fr;gap:60px}
.s7 .split{grid-template-columns:1.1fr .9fr}
.s7 .helps{grid-template-columns:1fr 1fr;gap:70px}
.s7 .ugrid{grid-template-columns:1.25fr .75fr;gap:70px}
.s7 .cgrid{grid-template-columns:1fr 1fr;gap:70px}
.s7 .homeb{grid-template-columns:.8fr 1.2fr;align-items:center;padding:34px 38px}
.s7 .agrid{grid-template-columns:.85fr 1.15fr;gap:80px}
.s7 .stats{padding-top:72px}
.s7 .sys,.s7 .scards,.s7 .prices,.s7 .mcards,.s7 .csteps{grid-template-columns:repeat(3,1fr)}
}
@media (min-width:860px) and (max-width:1099px){
.s7 .csteps li{padding:86px 24px 26px}
}
@media (min-width:1000px){
.s7 .nav{display:flex}
.s7 .menu{display:none}
.s7 .brand{flex:0 1 auto;margin-right:auto}
}
@media (min-width:980px){
.s7 .bento{grid-template-columns:repeat(3,1fr)}
.s7 .bt.feat{grid-column:span 2;grid-row:span 2}
.s7 .bt.feat{grid-template-columns:46% 1fr}
.s7 .bt.feat .ph img{aspect-ratio:2/3}
.s7 .exp .card{position:absolute;right:24px;bottom:24px;margin:0;max-width:480px}
}
@media (max-width:639px){
.s7 .stat+.stat{border-top:1px solid rgba(22,54,45,.15)}
.s7 .stat{padding:22px 4px}
}
@media (max-width:420px){
.s7 .brand b{font-size:19px}
.s7 .brand img{width:42px;height:42px}
.s7 .btns .btn{width:100%}
.s7 .hd-in{gap:12px}
.s7 .brand{gap:10px}
.s7 .brand small{letter-spacing:.05em}
.s7 .csteps li{padding:86px 22px 24px}
}
`,
  html: function (C, I) {
    var wa = 'href="' + C.whatsapp + '" target="_blank" rel="noopener"';
    var P = C.photos;
    var sp = C.specialties.items;
    var menuIc = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"/></svg>';
    var navLinks = [['s7-cst', 'CST'], ['s7-specialities', 'Specialities'], ['s7-session', 'Sessions'], ['s7-fees', 'Fees'], ['s7-about', 'About'], ['s7-contact', 'Contact']];
    var nl = navLinks.map(function (l) { return '<a href="#' + l[0] + '">' + l[1] + '</a>'; }).join('');
    var tile = function (it, dk) {
      return '<article class="bt' + (dk ? ' dk' : '') + '"><span class="ico">' + I(it.icon, 26, 1.6) + '</span><h3>' + it.t + '</h3><p>' + it.d + '</p></article>';
    };

    return '<div class="s7" id="s7-top">' +

    '<header class="hd"><div class="wrap hd-in">' +
      '<a class="brand" href="#s7-top"><img src="' + C.logo + '" alt="CST with Narayni logo" loading="lazy" width="600" height="600"><span><b>' + C.brand + '</b><small>' + C.role + '</small></span></a>' +
      '<nav class="nav" aria-label="Main">' + nl + '</nav>' +
      '<a class="btn btn-gold hd-book" ' + wa + '>Book</a>' +
      '<details class="menu" data-menu><summary aria-label="Open menu">' + menuIc + '</summary><div class="menu-panel">' + nl + '<a class="btn btn-gold" ' + wa + '>Book a session</a></div></details>' +
    '</div></header>' +

    '<section class="hero"><div class="wrap hero-grid">' +
      '<div>' +
        '<span class="hpill"><i></i>' + C.tagline + '</span>' +
        '<h1>' + C.hero.t1 + ' <em>' + C.hero.t2 + '</em></h1>' +
        '<span class="goldbar"></span>' +
        '<p class="lead">' + C.hero.desc + '</p>' +
        '<div class="btns"><a class="btn btn-gold" ' + wa + '>' + I('whatsapp', 18) + 'Book a session</a><a class="btn btn-out" href="' + C.tel + '">' + I('phone', 18) + 'Call ' + C.phone + '</a></div>' +
        '<div class="locrow">' + C.locations.map(function (l) { return '<span>' + I('pin', 18) + l + '</span>'; }).join('') + '</div>' +
      '</div>' +
      '<div class="collage">' +
        '<div class="c-tall"><img src="' + P[2].src + '" alt="' + P[2].alt + '" loading="lazy" width="683" height="1024" style="object-position:' + P[2].pos + '"></div>' +
        '<div class="c-wide"><img src="' + P[1].src + '" alt="' + P[1].alt + '" loading="lazy" width="1024" height="683" style="object-position:' + P[1].pos + '"></div>' +
        '<div class="c-badge"><div><b>' + C.stats[2].v + '</b><span>' + C.subtitle + '</span></div></div>' +
      '</div>' +
    '</div></section>' +

    '<section class="stats" aria-label="At a glance"><div class="wrap"><div class="stats-in">' +
      C.stats.map(function (s) { return '<div class="stat"><b>' + s.v + '</b><span>' + s.l + '</span></div>'; }).join('') +
    '</div></div></section>' +

    '<section class="sec" id="s7-helps"><div class="wrap helps">' +
      '<div><p class="kick">Why CST</p><h2>How CST Helps</h2><span class="goldbar"></span>' +
        '<ul class="chips">' + C.cst.chips.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul>' +
        '<div class="dnote">' + I('shield', 26, 1.6) + '<p>' + C.cst.note + '</p></div></div>' +
      '<ol class="blist">' + C.cst.benefits.map(function (b) { return '<li><span>' + b + '</span></li>'; }).join('') + '</ol>' +
    '</div></section>' +

    '<section class="sec white" id="s7-specialities"><div class="wrap">' +
      '<div class="split"><div><p class="kick">What we treat</p><h2>' + C.specialties.title + '</h2></div><p>' + C.specialties.desc + '</p></div>' +
      '<div class="bento">' +
        '<article class="bt feat"><div class="ph"><img src="' + P[3].src + '" alt="' + P[3].alt + '" loading="lazy" width="683" height="1024" style="object-position:' + P[3].pos + '"></div><div class="tx"><span class="ico">' + I(sp[0].icon, 26, 1.6) + '</span><div><span class="tag">Speciality 01</span><h3>' + sp[0].t + '</h3><p>' + sp[0].d + '</p></div></div></article>' +
        tile(sp[1]) + tile(sp[2]) + tile(sp[3], true) + tile(sp[4]) + tile(sp[5]) +
      '</div>' +
    '</div></section>' +

    '<section class="sec band" id="s7-cst"><div class="wrap">' +
      '<div class="ugrid">' +
        '<div><p class="kick">The science, simply</p><h2>' + C.cst.title + '</h2><span class="goldbar"></span><p class="p1">' + C.cst.p1 + '</p><p>' + C.cst.p2 + '</p></div>' +
        '<div class="uph"><img src="' + P[4].src + '" alt="' + P[4].alt + '" loading="lazy" width="683" height="1024" style="object-position:' + P[4].pos + '"><div class="yr"><b>1929</b><span>Dr. William Garner Sutherland</span></div></div>' +
      '</div>' +
      '<div class="sys">' + C.cst.systems.map(function (s, i) {
        return '<article class="sy"><div class="top"><span class="n">0' + (i + 1) + '</span>' + I(['nerve', 'drop', 'web'][i], 34, 1.4) + '</div><h3>' + s.t + '</h3><p>' + s.d + '</p></article>';
      }).join('') + '</div>' +
    '</div></section>' +

    '<section class="sec" id="s7-session"><div class="wrap">' +
      '<div class="split"><div><p class="kick">Your visit</p><h2>What to Expect</h2></div><span class="dur">' + I('clock', 18) + C.session.duration + '</span></div>' +
      '<ol class="scards">' + C.session.steps.map(function (s, i) {
        return '<li><span class="n">0' + (i + 1) + '</span><h3>' + s.t + '</h3><p>' + s.d + '</p></li>';
      }).join('') + '</ol>' +
      '<div class="exp"><img src="' + P[0].src + '" alt="' + P[0].alt + '" loading="lazy" width="1024" height="683" style="object-position:' + P[0].pos + '"><div class="card"><p class="kick">The space</p><p>' + C.session.expect + '</p></div></div>' +
    '</div></section>' +

    '<section class="sec band" id="s7-counselling"><div class="wrap cgrid">' +
      '<div><span class="cbig">' + I('video', 32, 1.6) + '</span><p class="kick">Online sessions</p><h2>' + C.counselling.title + '</h2><span class="goldbar"></span><p>' + C.counselling.p1 + '</p><p>' + C.counselling.p2 + '</p>' +
        '<div class="btns"><a class="btn btn-gold" ' + wa + '>Ask about counselling</a></div></div>' +
      '<div><div class="cpanel"><h3>Support with</h3><ul class="opills">' + C.counselling.helps.map(function (h) { return '<li>' + h + '</li>'; }).join('') + '</ul></div>' +
        '<div class="cpanel"><h3>How it works</h3><ul class="flist">' + C.counselling.features.map(function (f) { return '<li>' + I('checkCircle', 20, 1.7) + '<span>' + f + '</span></li>'; }).join('') + '</ul></div></div>' +
    '</div></section>' +

    '<section class="sec" id="s7-fees"><div class="wrap">' +
      '<div class="split"><div><p class="kick">Fees</p><h2>Sessions &amp; Pricing</h2></div><p>' + C.pricing.note + '</p></div>' +
      '<div class="prices">' + C.pricing.items.map(function (p, i) {
        return '<article class="pc' + (p.tag ? ' feat' : '') + '">' + (p.tag ? '<span class="tag">' + p.tag + '</span>' : '') + '<span class="no">0' + (i + 1) + '</span><h3>' + p.t + '</h3>' + (p.sub ? '<p class="sub">' + p.sub + '</p>' : '') +
          '<div class="amt">' + p.p + '</div><p class="d">' + p.d + '</p><a class="btn ' + (p.tag ? 'btn-gold' : 'btn-dark') + '" ' + wa + '>' + p.cta + '</a></article>';
      }).join('') + '</div>' +
      '<div class="homeb"><div><div class="t"><span>' + I('home', 26, 1.6) + '</span><h3>' + C.pricing.home.t + '</h3></div><p>' + C.pricing.home.d + '</p></div>' +
        '<ul>' + C.pricing.home.pts.map(function (x) { return '<li>' + I('check', 18, 2) + '<span>' + x + '</span></li>'; }).join('') + '</ul></div>' +
    '</div></section>' +

    '<section class="sec white" id="s7-about"><div class="wrap agrid">' +
      '<div class="aph"><img src="' + C.about.photo + '" alt="' + C.about.photoAlt + '" loading="lazy" width="746" height="734"></div>' +
      '<div><p class="kick">Meet Narayni</p><h2>' + C.about.title + '</h2><span class="goldbar"></span><p class="aname">' + C.name + ' &middot; ' + C.title + '</p>' +
        '<p>' + C.about.bio + '</p>' +
        '<blockquote class="aquote">' + C.about.quote + '</blockquote>' +
        '<ul class="creds">' + C.about.creds.map(function (c) { return '<li>' + I('checkCircle', 20, 1.6) + '<span>' + c + '</span></li>'; }).join('') + '</ul>' +
        '<p class="pac">' + C.pacific + '</p></div>' +
    '</div></section>' +

    '<section class="sec band" id="s7-stories"><div class="wrap">' +
      '<div class="bq"><span class="qm">' + I('quote', 30, 1.4) + '</span><blockquote>' + C.review.q + '</blockquote><cite>' + C.review.who + '</cite></div>' +
      '<div class="split"><div><p class="kick">Client stories</p><h2>Messages from clients</h2></div><p>Messages clients have shared with Narayni.</p></div>' +
      '<div class="shots" role="region" aria-label="Client messages" tabindex="0">' + C.reviewImgs.map(function (r) {
        return '<figure class="shot"><img src="' + r.src + '" alt="' + r.alt + '" loading="lazy" width="600" height="600"><figcaption>' + r.t + '</figcaption></figure>';
      }).join('') + '</div>' +
    '</div></section>' +

    '<section class="sec" id="s7-collab"><div class="wrap">' +
      '<div class="split"><div><p class="kick">Partnerships</p><h2>' + C.collab.title + '</h2></div><p>' + C.collab.desc + '</p></div>' +
      '<div class="mcards">' + C.collab.main.map(function (m, i) {
        return '<article class="mc"><span class="ico">' + I(['handshake', 'building', 'users'][i], 26, 1.6) + '</span><h3>' + m.t + '</h3><p>' + m.d + '</p></article>';
      }).join('') + '</div>' +
      '<ul class="more">' + C.collab.more.map(function (m) { return '<li>' + I('plus', 18, 2) + '<div><b>' + m.t + '</b><span>' + m.d + '</span></div></li>'; }).join('') + '</ul>' +
      '<ol class="csteps">' + C.collab.steps.map(function (s) { return '<li><b>' + s.t + '</b><span>' + s.d + '</span></li>'; }).join('') + '</ol>' +
      '<div class="btns"><a class="btn btn-outd" href="' + C.mailto + '">' + I('mail', 18) + 'Write to Narayni</a></div>' +
    '</div></section>' +

    '<section class="sec band cta" id="s7-contact"><div class="wrap">' +
      '<p class="kick">Book a session</p><h2>Start with a gentle first step</h2><span class="goldbar"></span>' +
      '<p>' + C.pricing.items[0].d + '</p><p class="pre">' + C.pricing.items[0].t + ' &middot; ' + C.pricing.items[0].p + '</p>' +
      '<div class="btns"><a class="btn btn-gold" ' + wa + '>' + I('whatsapp', 18) + 'WhatsApp to book</a><a class="btn btn-out" href="' + C.tel + '">' + I('phone', 18) + 'Call now</a><a class="btn btn-out" href="' + C.instagramUrl + '" target="_blank" rel="noopener">' + I('instagram', 18) + C.instagram + '</a></div>' +
      '<ul class="lpills">' + C.locations.map(function (l) { return '<li>' + I('pin', 16) + l + '</li>'; }).join('') + '</ul>' +
    '</div></section>' +

    '<footer class="ft"><div class="wrap">' +
      '<div class="ft-grid">' +
        '<div><div class="mono" aria-hidden="true">NM</div><div class="ft-brand"><img src="' + C.logo + '" alt="CST with Narayni logo" loading="lazy" width="600" height="600"><div><b>' + C.brand + '</b><span>' + C.title + '</span></div></div></div>' +
        '<div><h4>Contact</h4><ul><li><a href="' + C.tel + '">' + I('phone', 18) + C.phone + '</a></li><li><a ' + wa + '>' + I('whatsapp', 18) + 'WhatsApp</a></li><li><a href="' + C.mailto + '">' + I('mail', 18) + C.email + '</a></li><li><a href="' + C.instagramUrl + '" target="_blank" rel="noopener">' + I('instagram', 18) + C.instagram + '</a></li></ul></div>' +
        '<div><h4>Locations</h4><ul>' + C.locations.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul></div>' +
      '</div>' +
      '<div class="legal"><span>&copy; 2026 CST with Narayni &middot; ' + C.web + '</span><ul>' + C.policies.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul></div>' +
    '</div></footer>' +
    '</div>';
  }
};
