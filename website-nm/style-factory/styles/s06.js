window.STYLES = window.STYLES || {};
window.STYLES[6] = {
  name: 'Cream Leaf',
  fonts: 'Lora:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500',
  page: '#F8F5E9',
  checks: [
    ['#1F332B', '#F8F5E9', 'body text on cream'],
    ['#1F332B', '#E7EFE9', 'body text on sage mist'],
    ['#1F332B', '#FFFFFF', 'body text on white cards'],
    ['#1F332B', '#F1F5EF', 'body text on pale sage panel'],
    ['#4A5C54', '#F8F5E9', 'muted text on cream'],
    ['#4A5C54', '#E7EFE9', 'muted text on sage mist'],
    ['#4A5C54', '#FFFFFF', 'muted text on white'],
    ['#2C5446', '#F8F5E9', 'forest headings on cream'],
    ['#2C5446', '#E7EFE9', 'forest headings on sage mist'],
    ['#2C5446', '#FFFFFF', 'forest headings on white'],
    ['#2C5446', '#D5E3DA', 'chip text on sage chip'],
    ['#2C5446', '#F1F5EF', 'forest on pale sage panel'],
    ['#7A5C0A', '#F8F5E9', 'deep gold labels on cream'],
    ['#7A5C0A', '#E7EFE9', 'deep gold labels on sage mist'],
    ['#7A5C0A', '#FFFFFF', 'deep gold labels on white'],
    ['#7A5C0A', '#F1F5EF', 'deep gold labels on pale sage'],
    ['#F8F5E9', '#2C5446', 'cream text on forest'],
    ['#F8F5E9', '#16362D', 'cream text on deep forest'],
    ['#F8F5E9', '#375D50', 'cream text on translucent step card'],
    ['#D5E3DA', '#2C5446', 'sage text on forest'],
    ['#D5E3DA', '#16362D', 'sage text on deep forest'],
    ['#D5E3DA', '#375D50', 'sage text on step card'],
    ['#F3E5AB', '#2C5446', 'champagne labels on forest'],
    ['#F3E5AB', '#16362D', 'champagne on deep forest'],
    ['#F3E5AB', '#244A3D', 'champagne on featured card bottom'],
    ['#F8F5E9', '#244A3D', 'cream on featured card bottom'],
    ['#F8F5E9', '#2C5446', 'pill button text on forest'],
    ['#16362D', '#F7E3A0', 'gold tag text stop 1'],
    ['#16362D', '#E3BC4A', 'gold tag text stop 2'],
    ['#16362D', '#C9982A', 'gold tag text stop 3'],
    ['#2C5446', '#F8F5E9', 'outline pill text on cream'],
    ['#2C5446', '#FFFFFF', 'light pill text on white'],
    ['#C9D6CE', '#16362D', 'legal footer text'],
    ['#7A5C0A', '#D5E3DA', 'deep gold label on counselling sage panel'],
    ['#1F332B', '#D5E3DA', 'body text on counselling sage panel'],
    ['#2C5446', '#D5E3DA', 'heading on counselling sage panel'],
    ['#16362D', '#E7EFE9', 'quote text on sage'],
    ['#16362D', '#FFFFFF', 'brand text on white'],
    ['#16362D', '#F8F5E9', 'deep text on cream']
  ],
  css: `
.s6{--forest:#2C5446;--deep:#16362D;--sage:#E7EFE9;--sage2:#D5E3DA;--pale:#F1F5EF;--cream:#F8F5E9;--gold:#D4AF37;--dgold:#7A5C0A;--ink:#1F332B;--muted:#4A5C54;--champ:#F3E5AB;
  font-family:'Lora',Georgia,serif;font-size:17px;line-height:1.72;color:var(--ink);background:var(--cream);overflow-x:clip}
.s6 *,.s6 *::before,.s6 *::after{box-sizing:border-box}
.s6 img{max-width:100%;display:block}
.s6 a{color:inherit}
.s6 h1,.s6 h2,.s6 h3{font-family:'Lora',Georgia,serif;margin:0;overflow-wrap:break-word;text-wrap:balance;color:var(--forest)}
.s6 h1{font-size:clamp(36px,6.4vw,62px);line-height:1.08;font-weight:600;letter-spacing:-.01em}
.s6 h2{font-size:clamp(28px,4.2vw,42px);line-height:1.16;font-weight:600}
.s6 h3{font-size:21px;line-height:1.3;font-weight:600}
.s6 p{margin:0 0 1em}
.s6 .wrap{width:min(1160px,100% - 40px);margin-inline:auto}
.s6 .sec{padding:56px 0;position:relative}
.s6 .label{display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--dgold);margin:0 0 14px}
.s6 .label svg{color:var(--forest)}
.s6 .head{text-align:center;max-width:700px;margin:0 auto 46px}
.s6 .head .intro{color:var(--muted);margin:16px auto 0}
.s6 .sprig{display:block;width:170px;height:34px;margin:18px auto 0;color:var(--forest)}
.s6 .sprig .g{color:var(--gold)}
.s6 .bar{display:block;width:44px;height:2px;background:linear-gradient(90deg,#D4AF37,#E9CF7A);margin:18px 0}
.s6 .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:50px;padding:0 28px;border-radius:999px;font-family:'Lora',serif;font-size:16px;font-weight:600;text-decoration:none;white-space:nowrap;transition:background .25s,transform .25s,box-shadow .25s}
.s6 .btn-forest{background:var(--forest);color:var(--cream);box-shadow:0 10px 24px -10px rgba(44,84,70,.7),inset 0 0 0 1px rgba(212,175,55,.35)}
.s6 .btn-forest:hover{background:var(--deep);transform:translateY(-2px)}
.s6 .btn-line{color:var(--forest);border:1px solid rgba(44,84,70,.45);background:transparent}
.s6 .btn-line:hover{background:#FFFFFF;border-color:var(--forest)}
.s6 .btn-light{background:#FFFFFF;color:var(--forest);box-shadow:0 10px 24px -12px rgba(0,0,0,.4)}
.s6 .btn-light:hover{background:var(--cream)}
.s6 .btn-ghost{color:var(--cream);border:1px solid rgba(248,245,233,.5)}
.s6 .btn-ghost:hover{background:rgba(248,245,233,.1)}
.s6 .btns{display:flex;flex-wrap:wrap;gap:12px}
.s6 .leafli{list-style:none;margin:0;padding:0;display:grid;gap:14px}
.s6 .leafli li{display:flex;gap:14px;align-items:flex-start}
.s6 .leafli .lf{flex:none;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:var(--sage);color:var(--forest);box-shadow:inset 0 0 0 1px rgba(44,84,70,.15)}

.s6 .hd{background:var(--cream);position:relative;z-index:20}
.s6 .hd::after{content:"";position:absolute;left:0;right:0;bottom:0;height:1px;background:linear-gradient(90deg,transparent,rgba(212,175,55,.8) 20%,rgba(212,175,55,.8) 80%,transparent)}
.s6 .hd-in{display:flex;align-items:center;gap:18px;min-height:78px}
.s6 .brand{display:flex;align-items:center;gap:12px;text-decoration:none;min-width:0;flex:1}
.s6 .brand img{flex:none;width:48px;height:48px;border-radius:50%;box-shadow:0 0 0 1px var(--gold),0 0 0 4px var(--cream),0 0 0 5px rgba(44,84,70,.25)}
.s6 .brand b{display:block;font-size:19px;font-weight:600;color:var(--deep);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.2}
.s6 .brand i{display:block;font-size:14px;color:var(--forest);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s6 .brand span{min-width:0}
.s6 .nav{display:none;gap:28px}
.s6 .nav a{font-size:16px;color:var(--ink);text-decoration:none;padding:6px 0;background:linear-gradient(var(--gold),var(--gold)) 50% 100%/0 1px no-repeat;transition:background-size .3s}
.s6 .nav a:hover{color:var(--forest);background-size:100% 1px}
.s6 .hd-book{display:none;min-height:44px;padding:0 20px;font-size:15px}
.s6 .menu{position:relative;flex:none}
.s6 .menu summary{list-style:none;cursor:pointer;width:46px;height:46px;border-radius:50%;display:grid;place-items:center;color:var(--forest);border:1px solid rgba(44,84,70,.35);background:#FFFFFF}
.s6 .menu summary::-webkit-details-marker{display:none}
.s6 .menu-panel{position:absolute;right:0;top:calc(100% + 12px);width:min(290px,calc(100vw - 40px));background:#FFFFFF;border-radius:22px;box-shadow:0 24px 50px -14px rgba(22,54,45,.35),0 0 0 1px rgba(212,175,55,.35);padding:12px;display:grid}
.s6 .menu-panel a{padding:12px 14px;border-radius:12px;text-decoration:none;color:var(--ink);font-size:16px}
.s6 .menu-panel a:hover{background:var(--sage)}
.s6 .menu-panel .btn{margin-top:8px;color:var(--cream)}

.s6 .hero{position:relative;padding:44px 0 120px;background:radial-gradient(60% 70% at 85% 40%,rgba(213,227,218,.9),transparent 70%),linear-gradient(170deg,#F8F5E9 0%,#F8F5E9 45%,#E7EFE9 100%);overflow:hidden}
.s6 .hero-grid{display:grid;gap:48px;align-items:center}
.s6 .hero h1 em{display:block;font-style:italic;font-weight:500;color:var(--forest)}
.s6 .hero h1 span{color:var(--deep)}
.s6 .tagl{font-size:14px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--deep);margin:0 0 18px}
.s6 .hero .lead{font-size:18px;color:var(--muted);max-width:540px;margin-bottom:30px}
.s6 .sig{display:flex;align-items:center;gap:14px;margin-top:34px;padding-top:24px;border-top:1px solid rgba(44,84,70,.15)}
.s6 .sig img{width:52px;height:52px;border-radius:50%;flex:none}
.s6 .sig b{display:block;font-size:17px;color:var(--deep)}
.s6 .sig span{font-style:italic;font-size:15px;color:var(--muted)}
.s6 .archbox{position:relative;width:min(440px,100%);margin:0 auto 86px;padding:0 18px 18px 0}
.s6 .archbox::before{content:"";position:absolute;inset:18px 0 0 18px;border:1px solid var(--gold);border-radius:50% 50% 26px 26px/37.5% 37.5% 26px 26px}
.s6 .arch{position:relative;border-radius:50% 50% 26px 26px/37.5% 37.5% 26px 26px;overflow:hidden;box-shadow:0 30px 60px -24px rgba(22,54,45,.45)}
.s6 .arch img{width:100%;aspect-ratio:3/4;object-fit:cover}
.s6 .archbox .tall{position:absolute;left:-34px;bottom:-30px;width:150px;height:auto;color:var(--forest);pointer-events:none}
.s6 .floatc{position:absolute;left:50%;right:auto;bottom:-80px;transform:translateX(-50%);width:max-content;max-width:calc(100% - 12px);display:flex;align-items:center;gap:12px;background:#FFFFFF;border-radius:18px;padding:12px 18px;box-shadow:0 18px 36px -14px rgba(22,54,45,.35),0 0 0 1px rgba(212,175,55,.3)}
.s6 .floatc .ic{color:var(--forest)}
.s6 .floatc b{display:block;font-size:15px;color:var(--deep);line-height:1.3}
.s6 .floatc span{font-size:14px;font-style:italic;color:var(--muted)}

.s6 .stats{position:relative;z-index:2;margin-top:-76px}
.s6 .stats-in{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));background:#FFFFFF;border-radius:28px;box-shadow:0 30px 60px -30px rgba(22,54,45,.35),0 0 0 1px rgba(212,175,55,.3);padding:12px}
.s6 .stat{text-align:center;padding:26px 18px;position:relative}
.s6 .stat+.stat{border-top:1px solid rgba(44,84,70,.12)}
.s6 .stat b{display:block;font-size:46px;font-weight:600;line-height:1.05;color:var(--forest)}
.s6 .stat span{display:block;color:var(--muted);font-size:16px;margin-top:6px}
.s6 .stat .ic{display:block;color:var(--dgold);margin:0 auto 8px}

.s6 .sagebg{background:linear-gradient(180deg,#E7EFE9,#EEF3EC)}
.s6 .helps{display:grid;gap:40px;align-items:start}
.s6 .callout{display:flex;gap:16px;align-items:flex-start;background:#FFFFFF;border-radius:20px;padding:22px 22px;margin-top:26px;box-shadow:0 0 0 1px rgba(212,175,55,.3)}
.s6 .callout svg{flex:none;color:var(--forest)}
.s6 .callout p{margin:0;font-style:italic;color:var(--ink)}
.s6 .bcard{background:#FFFFFF;border-radius:26px;padding:34px 30px;box-shadow:0 24px 50px -30px rgba(22,54,45,.4)}
.s6 .bcard h3{margin-bottom:20px}
.s6 .chips{display:flex;flex-wrap:wrap;gap:10px;list-style:none;margin:26px 0 0;padding:24px 0 0;border-top:1px dashed rgba(44,84,70,.25)}
.s6 .chips li{display:inline-flex;align-items:center;gap:8px;padding:9px 16px;border-radius:999px;background:var(--sage2);color:var(--forest);font-size:15px;font-weight:600}

.s6 .cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:24px}
.s6 .card{position:relative;background:#FFFFFF;border-radius:24px;padding:32px 28px 30px;box-shadow:0 1px 0 rgba(212,175,55,.35),0 20px 44px -28px rgba(22,54,45,.4);overflow:hidden;transition:transform .3s,box-shadow .3s}
.s6 .card:hover{transform:translateY(-4px);box-shadow:0 1px 0 rgba(212,175,55,.35),0 28px 50px -26px rgba(22,54,45,.45)}
.s6 .card .corner{position:absolute;top:-6px;right:-10px;width:110px;height:auto;color:var(--sage2);pointer-events:none}
.s6 .icirc{position:relative;width:64px;height:64px;border-radius:50%;display:grid;place-items:center;color:var(--forest);background:radial-gradient(circle at 35% 30%,#FFFFFF,#E7EFE9 55%,#D5E3DA);box-shadow:0 0 0 1px rgba(212,175,55,.6),0 0 0 6px #FFFFFF,0 0 0 7px rgba(44,84,70,.12);margin-bottom:22px}
.s6 .card h3{margin-bottom:10px}
.s6 .card p{margin:0;color:var(--muted);font-size:16px}

.s6 .understand{background:linear-gradient(180deg,#FFFFFF 0%,#F1F5EF 60%,#E7EFE9 100%)}
.s6 .ugrid{display:grid;gap:44px;align-items:center}
.s6 .archsm{position:relative;width:min(360px,100%);margin:0 auto;padding:16px 0 0 16px}
.s6 .archsm::before{content:"";position:absolute;inset:0 16px 16px 0;border:1px solid var(--gold);border-radius:50% 50% 22px 22px/33.333% 33.333% 22px 22px}
.s6 .archsm img{position:relative;width:100%;aspect-ratio:2/3;object-fit:cover;border-radius:50% 50% 22px 22px/33.333% 33.333% 22px 22px;box-shadow:0 26px 50px -26px rgba(22,54,45,.5)}
.s6 .lede{font-size:19px;font-style:italic;color:var(--forest)}
.s6 .roots{position:relative;margin-top:64px;display:grid;gap:34px}
.s6 .vine{display:none}
.s6 .root{position:relative;text-align:center;padding:0 10px}
.s6 .node{position:relative;z-index:1;width:84px;height:84px;margin:0 auto 20px;border-radius:50%;display:grid;place-items:center;color:var(--cream);background:radial-gradient(circle at 35% 30%,#3E6B5A,#2C5446 60%,#16362D);box-shadow:0 0 0 6px #F1F5EF,0 0 0 7px rgba(212,175,55,.7),0 18px 30px -14px rgba(22,54,45,.6)}
.s6 .root h3{margin-bottom:10px}
.s6 .root p{margin:0 auto;max-width:330px;color:var(--ink);font-size:16px}

.s6 .forest{background:radial-gradient(70% 60% at 100% 0%,rgba(62,107,90,.6),transparent 70%),linear-gradient(160deg,#2C5446 0%,#1F4337 55%,#16362D 100%);color:#D5E3DA;overflow:hidden}
.s6 .forest h2,.s6 .forest h3{color:var(--cream)}
.s6 .forest .label{color:var(--champ)}
.s6 .forest .label svg{color:var(--champ)}
.s6 .deco{position:absolute;color:rgba(213,227,218,.18);pointer-events:none;width:260px;height:auto}
.s6 .deco.tr{top:-20px;right:-40px}
.s6 .deco.bl{bottom:-30px;left:-50px;transform:scale(-1,-1)}
.s6 .sgrid{position:relative;display:grid;gap:40px;align-items:start}
.s6 .pill{display:inline-flex;align-items:center;gap:10px;padding:10px 18px;border-radius:999px;border:1px solid rgba(243,229,171,.5);color:var(--champ);font-size:15px;font-weight:600;margin:6px 0 24px}
.s6 .sphoto{border-radius:26px;overflow:hidden;margin-top:30px;box-shadow:0 0 0 1px rgba(243,229,171,.35),0 0 0 8px rgba(255,255,255,.05)}
.s6 .sphoto img{width:100%;aspect-ratio:3/2;object-fit:cover}
.s6 .scards{list-style:none;margin:0;padding:0;display:grid;gap:18px}
.s6 .scards li{display:flex;gap:20px;align-items:flex-start;background:rgba(255,255,255,.06);border:1px solid rgba(213,227,218,.2);border-radius:22px;padding:24px 24px}
.s6 .scards .n{flex:none;width:52px;height:52px;border-radius:50%;display:grid;place-items:center;font-size:21px;font-style:italic;font-weight:500;color:var(--champ);border:1px solid rgba(243,229,171,.6);box-shadow:inset 0 0 0 4px rgba(255,255,255,.04)}
.s6 .scards h3{margin-bottom:6px}
.s6 .scards p{margin:0;color:#D5E3DA;font-size:16px}

.s6 .cwrap{display:grid;border-radius:30px;overflow:hidden;box-shadow:0 30px 60px -34px rgba(22,54,45,.45),0 0 0 1px rgba(212,175,55,.3)}
.s6 .cleft{background:linear-gradient(160deg,#E7EFE9,#D5E3DA);padding:40px 30px;position:relative}
.s6 .cleft .badge{width:72px;height:84px;border-radius:36px 36px 14px 14px;display:grid;place-items:center;color:var(--cream);background:linear-gradient(180deg,#2C5446,#16362D);margin-bottom:22px;box-shadow:0 0 0 5px rgba(255,255,255,.7),0 0 0 6px rgba(212,175,55,.6)}
.s6 .cleft p:not(.label){color:var(--ink)}
.s6 .cright{background:#FFFFFF;padding:40px 30px}
.s6 .cright h3{font-size:18px;margin-bottom:16px}
.s6 .cright .leafli{margin-bottom:30px}
.s6 .flist{list-style:none;margin:0;padding:0;display:grid;gap:12px}
.s6 .flist li{display:flex;gap:12px;align-items:flex-start;color:var(--ink)}
.s6 .flist svg{flex:none;color:var(--dgold);margin-top:3px}

.s6 .prices{display:grid;grid-template-columns:1fr;gap:24px;align-items:stretch}
.s6 .price{position:relative;display:flex;flex-direction:column;text-align:center;background:#FFFFFF;border-radius:26px;padding:56px 28px 32px;margin-top:38px;box-shadow:0 24px 50px -30px rgba(22,54,45,.45),0 0 0 1px rgba(212,175,55,.3)}
.s6 .crest{position:absolute;top:-38px;left:50%;transform:translateX(-50%);width:76px;height:76px;border-radius:50%;display:grid;place-items:center;background:#FFFFFF;color:var(--forest);box-shadow:0 0 0 1px rgba(212,175,55,.7),0 0 0 6px #FFFFFF,0 0 0 7px rgba(44,84,70,.15)}
.s6 .crest svg{width:52px;height:auto}
.s6 .price h3{margin-bottom:4px}
.s6 .price .sub{font-style:italic;color:var(--dgold);margin:0 0 6px;font-size:16px}
.s6 .price .d{color:var(--muted);font-size:16px;margin:12px 0 22px;flex:1}
.s6 .price .amt{display:block;font-size:44px;font-weight:600;line-height:1;color:var(--forest);margin-bottom:22px}
.s6 .price .amt::after{content:"";display:block;width:36px;height:2px;margin:16px auto 0;background:linear-gradient(90deg,#D4AF37,#E9CF7A)}
.s6 .price .btn{align-self:center}
.s6 .price .tag{position:absolute;top:18px;right:18px;font-size:13px;font-weight:700;letter-spacing:.06em;color:#16362D;background:linear-gradient(135deg,#F7E3A0,#E3BC4A 50%,#C9982A);padding:4px 12px;border-radius:999px}
.s6 .price.feat{background:linear-gradient(180deg,#2C5446,#244A3D);color:var(--cream)}
.s6 .price.feat h3,.s6 .price.feat .amt{color:var(--cream)}
.s6 .price.feat .sub{color:var(--champ)}
.s6 .price.feat .d{color:#D5E3DA}
.s6 .price.feat .crest{background:#2C5446;color:var(--champ);box-shadow:0 0 0 1px rgba(212,175,55,.8),0 0 0 6px #E7EFE9,0 0 0 7px rgba(44,84,70,.2)}
.s6 .homev{margin-top:34px;display:grid;gap:22px;background:#FFFFFF;border-radius:26px;padding:32px 28px;box-shadow:0 0 0 1px rgba(212,175,55,.3)}
.s6 .homev .t{display:flex;gap:16px;align-items:center;margin-bottom:10px}
.s6 .homev .t span{flex:none;width:52px;height:52px;border-radius:16px;display:grid;place-items:center;background:var(--sage);color:var(--forest)}
.s6 .homev p{margin:0;color:var(--muted)}
.s6 .pnote{text-align:center;font-style:italic;color:var(--muted);margin:28px auto 0;max-width:620px}

.s6 .agrid{display:grid;gap:48px;align-items:center}
.s6 .aphoto{position:relative;width:min(338px,82vw);margin:0 auto;padding:0 18px 18px 0}
.s6 .aphoto::before{content:"";position:absolute;inset:18px 0 0 18px;border:1px solid var(--gold);border-radius:50% 50% 24px 24px/40% 40% 24px 24px}
.s6 .aphoto img{position:relative;width:100%;aspect-ratio:4/5;object-fit:cover;object-position:50% 30%;border-radius:50% 50% 24px 24px/40% 40% 24px 24px;box-shadow:0 30px 60px -28px rgba(22,54,45,.5)}
.s6 .aphoto .tall{position:absolute;right:-30px;top:30px;width:120px;height:auto;color:var(--forest);transform:scaleX(-1);pointer-events:none}
.s6 .meta{font-style:italic;color:var(--forest);margin:-4px 0 20px}
.s6 .quote{position:relative;margin:26px 0;padding:24px 26px 24px 70px;background:var(--sage);border-radius:22px;font-size:20px;font-style:italic;line-height:1.55;color:var(--deep)}
.s6 .quote svg{position:absolute;left:22px;top:24px;color:var(--dgold)}
.s6 .creds{grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:12px 22px}
.s6 .creds li{font-size:16px}
.s6 .creds .lf{width:28px;height:28px}
.s6 .pac{margin:22px 0 0;font-size:15px;font-style:italic;color:var(--muted)}

.s6 .rcard{position:relative;max-width:840px;margin:0 auto 50px;background:#FFFFFF;border-radius:30px;padding:46px 30px 36px;text-align:center;box-shadow:0 30px 60px -34px rgba(22,54,45,.45),0 0 0 1px rgba(212,175,55,.3)}
.s6 .rcard .q{display:inline-grid;place-items:center;width:62px;height:62px;border-radius:50%;background:var(--sage);color:var(--dgold);margin-bottom:16px}
.s6 .rcard blockquote{margin:0;font-size:clamp(19px,2.3vw,23px);font-style:italic;line-height:1.6;color:var(--deep)}
.s6 .rcard cite{display:block;margin-top:18px;font-style:normal;font-size:15px;color:var(--muted)}
.s6 .shots{display:flex;gap:20px;overflow-x:auto;scroll-snap-type:x mandatory;padding:6px 4px 20px;scrollbar-color:#2C5446 #E7EFE9}
.s6 .shot{flex:0 0 auto;width:250px;max-width:76vw;margin:0;scroll-snap-align:start;background:#FFFFFF;border-radius:22px;padding:10px 10px 0;box-shadow:0 18px 36px -24px rgba(22,54,45,.45)}
.s6 .shot img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:14px}
.s6 .shot figcaption{display:flex;align-items:center;gap:8px;padding:12px 6px 14px;font-size:15px;font-weight:600;color:var(--forest)}

.s6 .colgrid{display:grid;gap:40px;align-items:center;margin-bottom:46px}
.s6 .colphoto{border-radius:26px;overflow:hidden;box-shadow:0 26px 50px -30px rgba(22,54,45,.5)}
.s6 .colphoto img{width:100%;aspect-ratio:3/2;object-fit:cover}
.s6 .more{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:18px 34px;margin-top:44px}
.s6 .more li{display:block;padding-left:44px;position:relative}
.s6 .more .lf{position:absolute;left:0;top:0}
.s6 .more b{display:block;color:var(--forest);font-weight:600}
.s6 .more span{font-size:16px;color:var(--muted)}
.s6 .csteps{list-style:none;margin:50px 0 0;padding:34px 26px;display:grid;gap:26px;grid-template-columns:1fr;background:var(--sage);border-radius:26px;counter-reset:c}
.s6 .csteps li{counter-increment:c;display:flex;gap:16px;align-items:flex-start}
.s6 .csteps li::before{content:counter(c);flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:var(--forest);color:var(--cream);font-style:italic;font-size:18px}
.s6 .csteps b{display:block;color:var(--forest)}
.s6 .csteps span{font-size:16px;color:var(--ink)}

.s6 .ft{position:relative;overflow:hidden;background:linear-gradient(170deg,#2C5446 0%,#1F4337 45%,#16362D 100%);color:#D5E3DA;padding:64px 0 30px}
.s6 .ft h2{color:var(--cream)}
.s6 .ft .deco{color:rgba(213,227,218,.14)}
.s6 .cta{position:relative;text-align:center;max-width:720px;margin:0 auto 54px}
.s6 .cta p{margin:14px auto 26px}
.s6 .cta .btns{justify-content:center}
.s6 .cta .bar{margin:16px auto}
.s6 .ft-grid{position:relative;display:grid;gap:30px;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));padding:34px 0;border-top:1px solid rgba(213,227,218,.2);border-bottom:1px solid rgba(213,227,218,.2)}
.s6 .ft-brand{display:flex;gap:14px;align-items:center}
.s6 .ft-brand img{width:62px;height:62px;border-radius:50%;box-shadow:0 0 0 1px var(--gold),0 0 0 4px #24493C}
.s6 .ft-brand b{display:block;font-size:19px;color:var(--cream)}
.s6 .ft-brand i{font-size:15px}
.s6 .ft h4{margin:0 0 12px;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:var(--champ)}
.s6 .ft ul{list-style:none;margin:0;padding:0;display:grid;gap:9px;font-size:16px}
.s6 .ft ul a{display:inline-flex;align-items:center;gap:10px;text-decoration:none;overflow-wrap:anywhere}
.s6 .ft ul a:hover{color:var(--cream)}
.s6 .ft ul svg{flex:none;color:var(--champ)}
.s6 .legal{position:relative;display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;padding-top:22px;font-size:13px;color:#C9D6CE}
.s6 .legal ul{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:13px}

@media (min-width:480px){
.s6 .hd-book{display:inline-flex}
}
@media (min-width:640px){
.s6 .stat+.stat{border-top:0}
.s6 .stats-in{padding:18px}
.s6 .stat:not(:first-child)::before{content:"";position:absolute;left:0;top:24%;bottom:24%;width:1px;background:linear-gradient(180deg,transparent,rgba(212,175,55,.7),transparent)}
}
@media (min-width:860px){
.s6 .sec{padding:96px 0}
.s6 .cards.c3{grid-template-columns:repeat(3,1fr)}
.s6 .hero{padding:70px 0 150px}
.s6 .hero-grid{grid-template-columns:1.08fr .92fr;gap:64px}
.s6 .archbox{margin-bottom:0}
.s6 .floatc{left:auto;right:-6px;bottom:0;transform:none}
.s6 .helps{grid-template-columns:.9fr 1.1fr;gap:56px}
.s6 .ugrid{grid-template-columns:.8fr 1.2fr;gap:70px}
.s6 .roots{grid-template-columns:repeat(3,1fr);gap:0}
.s6 .root{padding:0 22px}
.s6 .vine{display:block;position:absolute;left:0;right:0;top:0;width:100%;height:84px;overflow:visible;color:var(--gold);pointer-events:none}
.s6 .sgrid{grid-template-columns:1fr 1fr;gap:60px}
.s6 .cwrap{grid-template-columns:1fr 1fr}
.s6 .cleft,.s6 .cright{padding:56px 52px}
.s6 .homev{grid-template-columns:.9fr 1.1fr;gap:40px;padding:40px 44px}
.s6 .agrid{grid-template-columns:.9fr 1.1fr;gap:70px}
.s6 .colgrid{grid-template-columns:1.1fr .9fr;gap:56px}
.s6 .csteps{padding:40px 44px}
.s6 .prices,.s6 .csteps{grid-template-columns:repeat(3,1fr)}
}
@media (min-width:1000px){
.s6 .nav{display:flex}
.s6 .menu{display:none}
.s6 .brand{flex:0 1 auto;margin-right:auto}
}
@media (max-width:859px){
.s6 .root+.root::before{content:"";position:absolute;left:50%;top:-30px;height:24px;width:1px;background:linear-gradient(180deg,transparent,#D4AF37)}
}
@media (max-width:420px){
.s6 .brand img{width:42px;height:42px}
.s6 .brand b{font-size:17px}
.s6 .floatc{padding:10px 14px}
.s6 .archbox .tall{width:110px;left:-22px}
.s6 .btns .btn{width:100%}
.s6 .aphoto .tall{right:-10px;width:96px}
}
`,
  html: function (C, I) {
    var wa = 'href="' + C.whatsapp + '" target="_blank" rel="noopener"';
    var P = C.photos;
    var leafG = function (x, y, r, s) {
      return '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ') scale(' + s + ')"><path d="M0 0C10-13 32-13 44 0C32 13 10 13 0 0Z" stroke-width="1.4"/><path d="M2 0H40" stroke-width=".9"/><path d="M14 0l6-6M24 0l6-6M14 0l6 6M24 0l6 6" stroke-width=".7"/></g>';
    };
    var sprig = '<svg class="sprig" viewBox="0 0 170 34" aria-hidden="true"><g fill="none" stroke="currentColor"><path d="M78 17C58 17 40 22 8 18M92 17c20 0 38 5 70 1" stroke-width="1.1"/>' +
      leafG(60, 18, -160, .42) + leafG(42, 20, 165, .42) + leafG(26, 19, -165, .36) + leafG(110, 18, -20, .42) + leafG(128, 20, 15, .42) + leafG(144, 19, -15, .36) +
      '</g><circle class="g" cx="85" cy="17" r="4" fill="none" stroke="currentColor" stroke-width="1.3"/><circle class="g" cx="85" cy="17" r="1.4" fill="currentColor"/></svg>';
    var tall = function (cls) {
      return '<svg class="' + cls + '" viewBox="0 0 150 240" aria-hidden="true"><g fill="none" stroke="currentColor"><path d="M20 236C40 180 62 130 92 86S132 24 146 2" stroke-width="1.5"/><path d="M92 86c20-8 36-4 50 8" stroke-width="1.1"/>' +
        leafG(38, 190, -150, 1) + leafG(48, 170, -24, .95) + leafG(66, 132, -152, .9) + leafG(78, 112, -28, .9) + leafG(110, 58, -158, .8) + leafG(120, 40, -34, .75) + leafG(142, 94, 12, .7) +
        '</g><circle cx="128" cy="160" r="3" fill="none" stroke="#AA820A" stroke-width="1.2"/><circle cx="138" cy="174" r="2" fill="none" stroke="#AA820A" stroke-width="1.2"/></svg>';
    };
    var corner = '<svg class="corner" viewBox="0 0 110 70" aria-hidden="true"><g fill="none" stroke="currentColor"><path d="M108 4C80 10 58 26 40 58" stroke-width="1.2"/>' + leafG(84, 12, 160, .7) + leafG(66, 22, -30, .7) + leafG(52, 40, 150, .6) + '</g></svg>';
    var crest = '<svg viewBox="0 0 60 40" aria-hidden="true"><g fill="none" stroke="currentColor"><path d="M30 38V8" stroke-width="1.2"/>' + leafG(30, 30, -150, .45) + leafG(30, 30, -30, .45) + leafG(30, 20, -140, .4) + leafG(30, 20, -40, .4) + leafG(30, 9, -90, .36) + '</g></svg>';
    var lf = '<span class="lf">' + I('leaf', 16, 1.6) + '</span>';
    var menuIc = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M8 17h12"/></svg>';
    var head = function (label, title, intro) {
      return '<div class="head"><p class="label">' + I('leaf', 16, 1.6) + label + '</p><h2>' + title + '</h2>' + sprig + (intro ? '<p class="intro">' + intro + '</p>' : '') + '</div>';
    };
    var navLinks = [['s6-about', 'About'], ['s6-cst', 'The Therapy'], ['s6-session', 'Your Session'], ['s6-fees', 'Fees'], ['s6-stories', 'Stories'], ['s6-contact', 'Contact']];
    var nl = navLinks.map(function (l) { return '<a href="#' + l[0] + '">' + l[1] + '</a>'; }).join('');

    return '<div class="s6" id="s6-top">' +

    '<header class="hd"><div class="wrap hd-in">' +
      '<a class="brand" href="#s6-top"><img src="' + C.logo + '" alt="CST with Narayni logo" loading="lazy" width="600" height="600"><span><b>' + C.brand + '</b><i>' + C.role + '</i></span></a>' +
      '<nav class="nav" aria-label="Main">' + nl + '</nav>' +
      '<a class="btn btn-forest hd-book" ' + wa + '>Book</a>' +
      '<details class="menu" data-menu><summary aria-label="Open menu">' + menuIc + '</summary><div class="menu-panel">' + nl + '<a class="btn btn-forest" ' + wa + '>Book a session</a></div></details>' +
    '</div></header>' +

    '<section class="hero"><div class="wrap hero-grid">' +
      '<div>' +
        '<p class="label">' + I('pin', 16, 1.6) + C.locations.join(' &middot; ') + '</p>' +
        '<h1><span>' + C.hero.t1 + '</span> <em>' + C.hero.t2 + '</em></h1>' +
        '<span class="bar"></span>' +
        '<p class="tagl">' + C.tagline + '</p>' +
        '<p class="lead">' + C.hero.desc + '</p>' +
        '<div class="btns"><a class="btn btn-forest" ' + wa + '>' + I('whatsapp', 18) + 'Book a session</a><a class="btn btn-line" href="#s6-cst">What is CST?</a></div>' +
        '<div class="sig"><img src="' + C.logo + '" alt="" loading="lazy" width="600" height="600"><div><b>' + C.name + '</b><span>' + C.title + '</span></div></div>' +
      '</div>' +
      '<div class="archbox"><div class="arch"><img src="' + P[3].src + '" alt="' + P[3].alt + '" loading="lazy" width="683" height="1024" style="object-position:' + P[3].pos + '"></div>' + tall('tall') +
        '<div class="floatc">' + I('clock', 26, 1.5) + '<div><b>' + C.session.duration + '</b><span>' + C.subtitle + '</span></div></div></div>' +
    '</div></section>' +

    '<section class="stats" aria-label="At a glance"><div class="wrap"><div class="stats-in">' +
      C.stats.map(function (s, i) { return '<div class="stat">' + I(['calendar', 'hand', 'leaf'][i], 22, 1.5) + '<b>' + s.v + '</b><span>' + s.l + '</span></div>'; }).join('') +
    '</div></div></section>' +

    '<section class="sec sagebg" id="s6-helps"><div class="wrap helps">' +
      '<div><p class="label">' + I('leaf', 16, 1.6) + 'Gentle Benefits</p><h2>How CST Helps</h2><span class="bar"></span><p>' + C.specialties.desc + '</p>' +
        '<div class="callout">' + I('heart', 26, 1.5) + '<p>' + C.cst.note + '</p></div></div>' +
      '<div class="bcard"><h3>How CST can support you</h3><ul class="leafli">' + C.cst.benefits.map(function (b) { return '<li>' + lf + '<span>' + b + '</span></li>'; }).join('') + '</ul>' +
        '<ul class="chips">' + C.cst.chips.map(function (c) { return '<li>' + I('leaf', 14, 1.8) + c + '</li>'; }).join('') + '</ul></div>' +
    '</div></section>' +

    '<section class="sec" id="s6-specialities"><div class="wrap">' + head('Areas of Care', C.specialties.title, '') +
      '<div class="cards">' + C.specialties.items.map(function (it) {
        return '<article class="card">' + corner + '<span class="icirc">' + I(it.icon, 28, 1.5) + '</span><h3>' + it.t + '</h3><p>' + it.d + '</p></article>';
      }).join('') + '</div>' +
    '</div></section>' +

    '<section class="sec understand" id="s6-cst"><div class="wrap">' +
      '<div class="ugrid">' +
        '<div class="archsm"><img src="' + P[4].src + '" alt="' + P[4].alt + '" loading="lazy" width="683" height="1024" style="object-position:' + P[4].pos + '"></div>' +
        '<div><p class="label">' + I('leaf', 16, 1.6) + 'The Therapy</p><h2>' + C.cst.title + '</h2><span class="bar"></span><p class="lede">' + C.cst.p1 + '</p><p>' + C.cst.p2 + '</p></div>' +
      '</div>' +
      '<div class="roots">' +
        '<svg class="vine" viewBox="0 0 1000 84" preserveAspectRatio="none" aria-hidden="true"><path d="M30 64C80 74 120 34 166.7 42C260 58 380-6 500 42S740 26 833.3 42C880 50 920 20 970 26" fill="none" stroke="currentColor" stroke-width="1.4" vector-effect="non-scaling-stroke" stroke-dasharray="2 5" stroke-linecap="round"/><path d="M30 64C80 74 120 34 166.7 42C260 58 380-6 500 42S740 26 833.3 42C880 50 920 20 970 26" fill="none" stroke="#2C5446" stroke-width="1" vector-effect="non-scaling-stroke" opacity=".35"/></svg>' +
        C.cst.systems.map(function (s, i) {
          return '<article class="root"><span class="node">' + I(['nerve', 'drop', 'web'][i], 32, 1.4) + '</span><h3>' + s.t + '</h3><p>' + s.d + '</p></article>';
        }).join('') +
      '</div>' +
    '</div></section>' +

    '<section class="sec forest" id="s6-session">' + tall('deco tr') + tall('deco bl') + '<div class="wrap sgrid">' +
      '<div><p class="label">' + I('leaf', 16, 1.6) + 'Your Session</p><h2>What to Expect</h2><span class="pill">' + I('clock', 18) + C.session.duration + '</span><p>' + C.session.expect + '</p>' +
        '<div class="sphoto"><img src="' + P[0].src + '" alt="' + P[0].alt + '" loading="lazy" width="1024" height="683" style="object-position:' + P[0].pos + '"></div></div>' +
      '<ol class="scards">' + C.session.steps.map(function (s, i) {
        return '<li><span class="n">' + (i + 1) + '</span><div><h3>' + s.t + '</h3><p>' + s.d + '</p></div></li>';
      }).join('') + '</ol>' +
    '</div></section>' +

    '<section class="sec" id="s6-counselling"><div class="wrap"><div class="cwrap">' +
      '<div class="cleft"><span class="badge">' + I('video', 28, 1.5) + '</span><p class="label">Online &middot; One to One</p><h2>' + C.counselling.title + '</h2><span class="bar"></span><p>' + C.counselling.p1 + '</p><p>' + C.counselling.p2 + '</p>' +
        '<div class="btns"><a class="btn btn-forest" ' + wa + '>Ask about counselling</a></div></div>' +
      '<div class="cright"><h3>Sessions can help with</h3><ul class="leafli">' + C.counselling.helps.map(function (h) { return '<li>' + lf + '<span>' + h + '</span></li>'; }).join('') + '</ul>' +
        '<h3>How it works</h3><ul class="flist">' + C.counselling.features.map(function (f) { return '<li>' + I('checkCircle', 20, 1.6) + '<span>' + f + '</span></li>'; }).join('') + '</ul></div>' +
    '</div></div></section>' +

    '<section class="sec sagebg" id="s6-fees"><div class="wrap">' + head('Fees', 'Sessions &amp; Pricing', C.pricing.note) +
      '<div class="prices">' + C.pricing.items.map(function (p) {
        return '<article class="price' + (p.tag ? ' feat' : '') + '"><span class="crest">' + crest + '</span>' + (p.tag ? '<span class="tag">' + p.tag + '</span>' : '') +
          '<h3>' + p.t + '</h3>' + (p.sub ? '<p class="sub">' + p.sub + '</p>' : '') + '<p class="d">' + p.d + '</p><span class="amt">' + p.p + '</span>' +
          '<a class="btn ' + (p.tag ? 'btn-light' : 'btn-forest') + '" ' + wa + '>' + p.cta + '</a></article>';
      }).join('') + '</div>' +
      '<div class="homev"><div><div class="t"><span>' + I('home', 24, 1.5) + '</span><h3>' + C.pricing.home.t + '</h3></div><p>' + C.pricing.home.d + '</p></div>' +
        '<ul class="leafli">' + C.pricing.home.pts.map(function (x) { return '<li>' + lf + '<span>' + x + '</span></li>'; }).join('') + '</ul></div>' +
    '</div></section>' +

    '<section class="sec" id="s6-about"><div class="wrap agrid">' +
      '<div class="aphoto"><img src="' + C.about.photo + '" alt="' + C.about.photoAlt + '" loading="lazy" width="746" height="734">' + tall('tall') + '</div>' +
      '<div><p class="label">' + I('leaf', 16, 1.6) + 'Meet Narayni</p><h2>' + C.about.title + '</h2><span class="bar"></span><p class="meta">' + C.name + ', ' + C.title + '</p>' +
        '<p>' + C.about.bio + '</p>' +
        '<blockquote class="quote">' + I('quote', 30, 1.3) + C.about.quote + '</blockquote>' +
        '<ul class="leafli creds">' + C.about.creds.map(function (c) { return '<li>' + lf + '<span>' + c + '</span></li>'; }).join('') + '</ul>' +
        '<p class="pac">' + C.pacific + '</p></div>' +
    '</div></section>' +

    '<section class="sec sagebg" id="s6-stories"><div class="wrap">' + head('Kind Words', 'Client Stories', '') +
      '<figure class="rcard"><span class="q">' + I('quote', 28, 1.3) + '</span><blockquote>' + C.review.q + '</blockquote><cite>' + C.review.who + '</cite></figure>' +
      '<div class="shots" role="region" aria-label="Client messages" tabindex="0">' + C.reviewImgs.map(function (r) {
        return '<figure class="shot"><img src="' + r.src + '" alt="' + r.alt + '" loading="lazy" width="600" height="600"><figcaption>' + I('leaf', 16, 1.6) + r.t + '</figcaption></figure>';
      }).join('') + '</div>' +
    '</div></section>' +

    '<section class="sec" id="s6-collab"><div class="wrap">' +
      '<div class="colgrid"><div><p class="label">' + I('leaf', 16, 1.6) + 'Grow Together</p><h2>' + C.collab.title + '</h2><span class="bar"></span><p>' + C.collab.desc + '</p>' +
        '<div class="btns"><a class="btn btn-line" href="' + C.mailto + '">' + I('mail', 18) + 'Write to Narayni</a></div></div>' +
        '<div class="colphoto"><img src="' + P[1].src + '" alt="' + P[1].alt + '" loading="lazy" width="1024" height="683" style="object-position:' + P[1].pos + '"></div></div>' +
      '<div class="cards c3">' + C.collab.main.map(function (m, i) {
        return '<article class="card"><span class="icirc">' + I(['handshake', 'building', 'users'][i], 28, 1.5) + '</span><h3>' + m.t + '</h3><p>' + m.d + '</p></article>';
      }).join('') + '</div>' +
      '<ul class="leafli more">' + C.collab.more.map(function (m) { return '<li>' + lf + '<b>' + m.t + '</b><span>' + m.d + '</span></li>'; }).join('') + '</ul>' +
      '<ol class="csteps">' + C.collab.steps.map(function (s) { return '<li><div><b>' + s.t + '</b><span>' + s.d + '</span></div></li>'; }).join('') + '</ol>' +
    '</div></section>' +

    '<footer class="ft" id="s6-contact">' + tall('deco tr') + '<div class="wrap">' +
      '<div class="cta"><h2>Begin with a gentle conversation</h2><span class="bar"></span><p>' + C.tagline + ' Sessions in ' + C.locations.join(', ') + '.</p>' +
        '<div class="btns"><a class="btn btn-light" ' + wa + '>' + I('whatsapp', 18) + 'WhatsApp to book</a><a class="btn btn-ghost" href="' + C.tel + '">' + I('phone', 18) + 'Call ' + C.phone + '</a></div></div>' +
      '<div class="ft-grid">' +
        '<div class="ft-brand"><img src="' + C.logo + '" alt="CST with Narayni logo" loading="lazy" width="600" height="600"><div><b>' + C.brand + '</b><i>' + C.title + '</i></div></div>' +
        '<div><h4>Contact</h4><ul><li><a href="' + C.tel + '">' + I('phone', 18) + C.phone + '</a></li><li><a ' + wa + '>' + I('whatsapp', 18) + 'WhatsApp</a></li><li><a href="' + C.mailto + '">' + I('mail', 18) + C.email + '</a></li><li><a href="' + C.instagramUrl + '" target="_blank" rel="noopener">' + I('instagram', 18) + C.instagram + '</a></li></ul></div>' +
        '<div><h4>Locations</h4><ul>' + C.locations.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul></div>' +
      '</div>' +
      '<div class="legal"><span>&copy; 2026 CST with Narayni &middot; ' + C.web + '</span><ul>' + C.policies.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul></div>' +
    '</div></footer>' +
    '</div>';
  }
};
