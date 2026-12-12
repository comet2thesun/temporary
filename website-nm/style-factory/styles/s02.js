window.STYLES = window.STYLES || {};
window.STYLES[2] = {
  name: 'Cream Playfair',
  fonts: 'Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Source+Sans+3:wght@400;600;700',
  page: '#F8F5E9',
  checks: [
    ['#27322D', '#F8F5E9', 'body text on cream paper'],
    ['#27322D', '#FCFAF2', 'body text on light paper'],
    ['#27322D', '#EFE8D4', 'body text on sand band'],
    ['#525B54', '#F8F5E9', 'muted text / captions on cream'],
    ['#525B54', '#FCFAF2', 'muted text on light paper'],
    ['#525B54', '#EFE8D4', 'muted text on sand'],
    ['#16362D', '#F8F5E9', 'headings on cream'],
    ['#16362D', '#FCFAF2', 'headings on light paper'],
    ['#16362D', '#EFE8D4', 'headings on sand'],
    ['#7A5C0A', '#F8F5E9', 'deep gold numerals and labels on cream'],
    ['#7A5C0A', '#FCFAF2', 'deep gold on light paper'],
    ['#7A5C0A', '#EFE8D4', 'deep gold on sand'],
    ['#F8F5E9', '#16362D', 'green button text'],
    ['#F8F5E9', '#203B32', 'green button hover / tag text'],
    ['#EEE9D8', '#203B32', 'counselling band text'],
    ['#EEE9D8', '#16362D', 'counselling band text, gradient end'],
    ['#F2D27A', '#203B32', 'gold labels on counselling band'],
    ['#F2D27A', '#16362D', 'gold on deep green'],
    ['#F3E5AB', '#203B32', 'champagne outline button on band'],
    ['#FBF8EE', '#203B32', 'headings on band'],
    ['#E2DCC8', '#16362D', 'footer text'],
    ['#C8C2AD', '#16362D', 'footer legal'],
    ['#FBF8EE', '#16362D', 'footer brand'],
    ['#EEE9D8', '#354A39', 'band text over gold glow'],
    ['#F2D27A', '#354A39', 'band gold over glow'],
    ['#FBF8EE', '#354A39', 'band heading over glow']
  ],
  css: `
.s2{--p:#F8F5E9;--p2:#FCFAF2;--sand:#EFE8D4;--g:#16362D;--g2:#203B32;--g3:#2C5446;--ink:#27322D;--mu:#525B54;--gi:#7A5C0A;--gold:#C9A54A;--gb:#F2D27A;
  overflow-x:clip;background:var(--p);color:var(--ink);font:400 18px/1.72 'Source Sans 3',system-ui,sans-serif}
.s2 *,.s2 *::before,.s2 *::after{box-sizing:border-box}
.s2 img{max-width:100%;display:block}
.s2 a{color:inherit}
.s2 h1,.s2 h2,.s2 h3{font-family:'Playfair Display',Georgia,serif;margin:0;overflow-wrap:break-word;text-wrap:balance;color:var(--g)}
.s2 p{margin:0}
.s2 ul,.s2 ol{list-style:none;margin:0;padding:0}
.s2 figure{margin:0}
.s2 .wrap{width:min(1160px,100% - 40px);margin-inline:auto}
.s2 .sec{padding:100px 0}
.s2 .rule2{height:5px;border-top:1px solid var(--gold);border-bottom:1px solid var(--g)}
.s2 .sc{font:700 13px/1.4 'Source Sans 3',sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--gi)}
.s2 .sh{display:grid;grid-template-columns:auto 1fr;gap:22px;align-items:start;margin-bottom:48px}
.s2 .rn{min-width:58px;padding-top:6px;font:italic 500 22px/1 'Playfair Display',serif;color:var(--gi);text-align:center}
.s2 .rn::after{content:'';display:block;height:1px;margin-top:12px;background:linear-gradient(90deg,var(--gold),transparent)}
.s2 .h2{font-size:clamp(30px,4.4vw,42px);font-weight:500;line-height:1.15;margin-top:8px}
.s2 .h2 em{font-style:italic;font-weight:400}
.s2 .sh .std{margin-top:14px;max-width:640px;color:var(--mu)}
.s2 .sh.c{grid-template-columns:1fr;text-align:center;justify-items:center}
.s2 .sh.c .rn::after{background:linear-gradient(90deg,transparent,var(--gold),transparent)}
.s2 .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 28px;border-radius:2px;font:600 15px/1 'Source Sans 3',sans-serif;letter-spacing:.12em;text-transform:uppercase;text-decoration:none;white-space:nowrap;transition:background .3s,color .3s,box-shadow .3s}
.s2 .btn-g{background:var(--g);color:var(--p);box-shadow:inset 0 0 0 1px var(--g),inset 0 0 0 4px var(--g),inset 0 0 0 5px rgba(201,165,74,.55)}
.s2 .btn-g:hover{background:var(--g2)}
.s2 .btn-o{border:1px solid var(--g);color:var(--g)}
.s2 .btn-o:hover{background:var(--g);color:var(--p)}
.s2 .tl{display:inline-flex;align-items:center;gap:10px;min-height:44px;font:italic 500 19px/1.2 'Playfair Display',serif;color:var(--g);text-decoration:none;border-bottom:1px solid var(--gold)}
.s2 .tl:hover{color:var(--gi)}
.s2 .hd{position:relative;display:flex;align-items:center;gap:24px;height:88px}
.s2 .brand{display:flex;align-items:center;gap:14px;min-width:0;flex:1;text-decoration:none}
.s2 .brand img{flex:none;width:48px;height:48px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 1px var(--gold),0 0 0 4px var(--p),0 0 0 5px rgba(22,54,45,.35)}
.s2 .brand span{min-width:0}
.s2 .brand b{display:block;font:italic 500 25px/1.1 'Playfair Display',serif;color:var(--g);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s2 .brand small{display:block;margin-top:2px;font-size:13px;letter-spacing:.14em;text-transform:uppercase;color:var(--mu);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s2 .nav{display:flex;gap:28px}
.s2 .nav a{font-size:15px;font-weight:600;letter-spacing:.04em;text-decoration:none;color:var(--g);padding:8px 0;border-bottom:1px solid transparent}
.s2 .nav a:hover{border-bottom-color:var(--gold)}
.s2 .hd>.btn{min-height:46px;padding:0 20px}
.s2 .menu{display:none}
.s2 .menu summary{list-style:none;cursor:pointer;min-height:46px;padding:0 16px;display:flex;align-items:center;gap:10px;border:1px solid var(--g);font:italic 500 18px/1 'Playfair Display',serif;color:var(--g)}
.s2 .menu summary::-webkit-details-marker{display:none}
.s2 .menu summary i{width:16px;height:7px;border-top:1px solid currentColor;border-bottom:1px solid currentColor}
.s2 .menu .panel{position:absolute;right:0;top:calc(100% - 6px);width:min(300px,100%);background:var(--p2);padding:16px 22px 22px;z-index:30;box-shadow:0 0 0 1px var(--gold),0 0 0 5px var(--p2),0 0 0 6px var(--g),0 30px 50px -20px rgba(22,54,45,.4)}
.s2 .menu .panel a{display:block;padding:11px 0;border-bottom:1px solid rgba(201,165,74,.4);text-decoration:none;font:500 21px/1.2 'Playfair Display',serif;color:var(--g)}
.s2 .menu .panel .btn{display:flex;margin-top:16px;border:0;font:600 15px/1 'Source Sans 3',sans-serif;color:var(--p)}
.s2 .hero{padding:80px 0 110px;position:relative}
.s2 .hero-g{display:grid;grid-template-columns:1.12fr .88fr;gap:80px;align-items:center}
.s2 .hero .sc{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.s2 .hero .sc i{width:44px;height:1px;background:var(--gold)}
.s2 .hero h1{font-size:clamp(38px,6.2vw,64px);font-weight:500;line-height:1.06;margin-top:26px}
.s2 .hero h1 span{display:block;font-style:italic;font-weight:400;color:var(--g3);margin-top:6px}
.s2 .hero .lede{margin-top:30px;max-width:540px;font-size:19px;padding-left:22px;border-left:1px solid var(--gold)}
.s2 .acts{display:flex;flex-wrap:wrap;align-items:center;gap:18px 28px;margin-top:38px}
.s2 .meta{display:flex;flex-wrap:wrap;gap:8px 26px;margin-top:44px;padding-top:20px;border-top:1px solid rgba(201,165,74,.55);font-size:15px;color:var(--mu)}
.s2 .meta b{font-weight:600;color:var(--g)}
.s2 .plate{position:relative;margin:0 28px 0 0;isolation:isolate}
.s2 .plate .ph::before{content:'';position:absolute;z-index:-1;left:34px;top:34px;right:-28px;bottom:-28px;background:linear-gradient(160deg,#2C5446,#16362D 70%);box-shadow:inset 0 0 0 1px rgba(242,210,122,.25)}
.s2 .ph{position:relative}
.s2 .ph img{width:100%;object-fit:cover;box-shadow:0 30px 50px -28px rgba(22,54,45,.55)}
.s2 .ph::after{content:'';position:absolute;inset:12px;border:1px solid rgba(252,250,242,.85);pointer-events:none}
.s2 .plate .ph img{aspect-ratio:2/3}
.s2 .hero-g>.plate{width:min(420px,100% - 28px);justify-self:end}
.s2 .plate figcaption{margin-top:44px}
.s2 figcaption{display:flex;gap:10px;margin-top:14px;font:italic 400 16px/1.5 'Playfair Display',serif;color:var(--mu)}
.s2 figcaption b{flex:none;font-style:normal;font:600 13px/1.9 'Source Sans 3',sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--gi)}
.s2 .figs{border-block:1px solid var(--g);padding:5px 0;position:relative}
.s2 .figs::before,.s2 .figs::after{content:'';position:absolute;left:0;right:0;height:1px;background:var(--gold)}
.s2 .figs::before{top:3px}
.s2 .figs::after{bottom:3px}
.s2 .figs .in{display:grid;grid-template-columns:repeat(3,1fr)}
.s2 .fig{padding:36px 24px;text-align:center}
.s2 .fig+.fig{border-left:1px solid rgba(201,165,74,.6)}
.s2 .fig strong{display:block;font:italic 500 clamp(44px,5vw,60px)/1 'Playfair Display',serif;color:var(--g)}
.s2 .fig span{display:block;margin-top:12px;font-size:14px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--mu)}
.s2 .helps-g{display:grid;grid-template-columns:1.1fr .75fr .95fr;gap:52px;align-items:start}
.s2 .num li{display:grid;grid-template-columns:44px 1fr;gap:10px;padding:16px 0;border-bottom:1px solid rgba(201,165,74,.5);font-size:19px}
.s2 .num li:first-child{border-top:1px solid var(--g)}
.s2 .num li em{font:italic 500 22px/1.3 'Playfair Display',serif;color:var(--gi)}
.s2 .num li span{font-weight:600;color:var(--g)}
.s2 .aside{padding:34px 30px;background:var(--p2);box-shadow:0 0 0 1px var(--gold),0 0 0 6px var(--p2),0 0 0 7px rgba(22,54,45,.5)}
.s2 .aside h3{font-size:23px;font-weight:500;font-style:italic}
.s2 .chips{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin:16px 0 22px;font:italic 500 21px/1.5 'Playfair Display',serif;color:var(--g)}
.s2 .chips i{width:6px;height:6px;background:var(--gold);transform:rotate(45deg)}
.s2 .aside p{font-size:17px;color:var(--ink);padding-top:20px;border-top:1px solid rgba(201,165,74,.55)}
.s2 .spec{background:linear-gradient(180deg,var(--p2),var(--p))}
.s2 .sl{display:grid;grid-template-columns:1fr 1fr;gap:0 80px}
.s2 .si{display:grid;grid-template-columns:56px 1fr;gap:20px;padding:30px 0;border-top:1px solid rgba(201,165,74,.55)}
.s2 .si:nth-last-child(-n+2){border-bottom:1px solid rgba(201,165,74,.55)}
.s2 .si .ci{width:56px;height:56px;border-radius:50%;display:grid;place-items:center;color:var(--gi);box-shadow:inset 0 0 0 1px var(--gold),inset 0 0 0 5px var(--p2),inset 0 0 0 6px rgba(22,54,45,.25)}
.s2 .si .tt{display:flex;align-items:baseline;gap:14px}
.s2 .si h3{font-size:23px;font-weight:500;line-height:1.25}
.s2 .si .tt::after{content:'';flex:1;min-width:24px;height:1px;background:linear-gradient(90deg,var(--gold),transparent);transform:translateY(-6px)}
.s2 .si .tt em{order:2;font:italic 400 17px/1 'Playfair Display',serif;color:var(--gi)}
.s2 .si p{margin-top:8px;color:var(--mu);font-size:17px}
.s2 .cols{columns:2 320px;column-gap:64px;column-rule:1px solid rgba(201,165,74,.5)}
.s2 .cols p{margin-bottom:20px;break-inside:avoid-column}
.s2 .cols p:first-child::first-letter{float:left;font:600 92px/.8 'Playfair Display',serif;color:var(--g);padding:10px 14px 0 0;margin-top:2px}
.s2 .cols p:first-child{font-size:20px}
.s2 .wide{max-width:1024px;margin:56px auto 0}
.s2 .wide .ph img{aspect-ratio:16/9;width:100%}
.s2 .sysh{display:flex;align-items:center;gap:18px;margin:80px 0 34px}
.s2 .sysh::before,.s2 .sysh::after{content:'';flex:1;height:1px;background:var(--gold)}
.s2 .sysh h3{font-size:23px;font-style:italic;font-weight:400;text-align:center}
.s2 .sys{display:grid;grid-template-columns:repeat(3,1fr)}
.s2 .sy{padding:6px 36px}
.s2 .sy:first-child{padding-left:0}
.s2 .sy:last-child{padding-right:0}
.s2 .sy+.sy{border-left:1px solid rgba(201,165,74,.6)}
.s2 .sy .ic{color:var(--gi)}
.s2 .sy h4{margin:14px 0 8px;font:italic 500 25px/1.2 'Playfair Display',serif;color:var(--g)}
.s2 .sy p{font-size:17px;color:var(--mu)}
.s2 .tallf .ph img{aspect-ratio:2/3}
.s2 .tallf{width:100%;max-width:440px;margin-inline:auto}
.s2 .ses{background:var(--sand)}
.s2 .ses-g{display:grid;grid-template-columns:1fr 1fr;gap:72px;align-items:start}
.s2 .ses .ph img{aspect-ratio:4/3}
.s2 .dur{display:flex;align-items:center;gap:12px;margin-top:26px;font:italic 500 22px/1.3 'Playfair Display',serif;color:var(--g)}
.s2 .dur .ic{color:var(--gi);flex:none}
.s2 .stp li{display:grid;grid-template-columns:64px 1fr;gap:12px;padding:22px 0;border-bottom:1px solid rgba(122,92,10,.35)}
.s2 .stp li:first-child{border-top:1px solid var(--g)}
.s2 .stp em{font:italic 400 48px/1 'Playfair Display',serif;color:var(--gi)}
.s2 .stp h3{font-size:23px;font-weight:500}
.s2 .stp p{margin-top:4px;color:var(--ink);font-size:17px}
.s2 .exp{margin-top:32px;padding:4px 0 4px 26px;border-left:2px solid var(--g);font:italic 400 20px/1.6 'Playfair Display',serif;color:var(--g)}
.s2 .ses .acts{margin-top:30px}
.s2 .band{background:radial-gradient(700px 420px at 15% 0%,rgba(242,210,122,.1),transparent 70%),linear-gradient(170deg,#203B32,#16362D);color:#EEE9D8;position:relative}
.s2 .band::before,.s2 .band::after{content:'';position:absolute;left:0;right:0;height:5px;border-top:1px solid rgba(242,210,122,.6);border-bottom:1px solid rgba(242,210,122,.25)}
.s2 .band::before{top:14px}
.s2 .band::after{bottom:14px}
.s2 .band .rn{color:var(--gb)}
.s2 .band .rn::after{background:linear-gradient(90deg,var(--gb),transparent)}
.s2 .band .sc{color:var(--gb)}
.s2 .band .h2{color:#FBF8EE}
.s2 .band-g{display:grid;grid-template-columns:1.1fr .9fr;gap:72px}
.s2 .band p+p{margin-top:18px}
.s2 .band .big{font:italic 400 24px/1.5 'Playfair Display',serif;color:#FBF8EE}
.s2 .band h4{margin:0;font:600 14px/1.4 'Source Sans 3',sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--gb);padding-bottom:12px;border-bottom:1px solid rgba(242,210,122,.45)}
.s2 .band ul+h4{margin-top:30px}
.s2 .band li{display:flex;gap:14px;align-items:flex-start;padding:10px 0;border-bottom:1px solid rgba(238,233,216,.12)}
.s2 .band li .ic{flex:none;color:var(--gb);margin-top:4px}
.s2 .btn-c{border:1px solid #F3E5AB;color:#F3E5AB;margin-top:34px}
.s2 .btn-c:hover{background:rgba(243,229,171,.1)}
.s2 .menuc{max-width:880px;margin:0 auto;padding:56px 60px 48px;background:var(--p2);box-shadow:0 0 0 1px var(--gold),0 0 0 7px var(--p2),0 0 0 8px var(--g),0 40px 70px -40px rgba(22,54,45,.45)}
.s2 .menuc .top{text-align:center;margin-bottom:34px}
.s2 .menuc .top svg{color:var(--gold);margin:0 auto 10px}
.s2 .menuc .top h3{font-size:23px;font-weight:400;font-style:italic}
.s2 .row{padding:26px 0;border-top:1px solid rgba(201,165,74,.5)}
.s2 .row .ln{display:flex;align-items:baseline;gap:14px}
.s2 .row h3{font-size:23px;font-weight:500}
.s2 .row .ld{flex:1;min-width:30px;border-bottom:2px dotted rgba(22,54,45,.35);transform:translateY(-6px)}
.s2 .row .pr{font:italic 500 30px/1 'Playfair Display',serif;color:var(--g);white-space:nowrap}
.s2 .row .sub{font:italic 400 18px/1.4 'Playfair Display',serif;color:var(--gi);margin-top:4px}
.s2 .row .tg{display:inline-block;margin-left:10px;padding:3px 10px;background:var(--g);color:var(--p);font:700 13px/1.4 'Source Sans 3',sans-serif;letter-spacing:.12em;text-transform:uppercase;vertical-align:middle}
.s2 .row p{margin-top:8px;color:var(--mu);font-size:17px;max-width:600px}
.s2 .row .tl{margin-top:10px;font-size:17px}
.s2 .home{margin-top:10px;padding:28px 30px;background:var(--p);border:1px solid rgba(201,165,74,.55)}
.s2 .home h3{display:flex;align-items:center;gap:12px;font-size:22px;font-weight:500;font-style:italic}
.s2 .home h3 .ic{color:var(--gi);flex:none}
.s2 .home>p{margin-top:8px;color:var(--ink);font-size:17px}
.s2 .home li{position:relative;padding:6px 0 6px 26px;font-size:16px;color:var(--mu)}
.s2 .home li::before{content:'';position:absolute;left:4px;top:17px;width:10px;height:1px;background:var(--gi)}
.s2 .home ul{margin-top:10px}
.s2 .pnote{text-align:center;margin-top:30px;font:italic 400 18px/1.5 'Playfair Display',serif;color:var(--mu)}
.s2 .ab{background:var(--p2)}
.s2 .ab-g{display:grid;grid-template-columns:.85fr 1.15fr;gap:80px;align-items:center}
.s2 .ab .ph img{aspect-ratio:1/1;object-position:50% 30%}
.s2 .ab-g>.abf{width:min(320px,100%,78vw);justify-self:center}
.s2 .ab .bio{font-size:19px}
.s2 .ab .bio::first-line{font-weight:600;color:var(--g)}
.s2 .sigl{margin-top:26px;font:italic 500 26px/1.2 'Playfair Display',serif;color:var(--g)}
.s2 .sigl small{display:block;margin-top:6px;font:400 16px/1.5 'Source Sans 3',sans-serif;color:var(--mu)}
.s2 .pull{margin:84px 0 64px;padding:44px 0;text-align:center;position:relative;border-block:1px solid var(--g)}
.s2 .pull::before,.s2 .pull::after{content:'';position:absolute;left:0;right:0;height:1px;background:var(--gold)}
.s2 .pull::before{top:4px}
.s2 .pull::after{bottom:4px}
.s2 .pull blockquote{margin:0 auto;max-width:900px;font:italic 400 clamp(26px,3.6vw,40px)/1.35 'Playfair Display',serif;color:var(--g);text-wrap:balance}
.s2 .pull cite{display:block;margin-top:18px;font:700 13px/1.4 'Source Sans 3',sans-serif;font-style:normal;letter-spacing:.16em;text-transform:uppercase;color:var(--gi)}
.s2 .creds{columns:2 300px;column-gap:64px}
.s2 .creds li{break-inside:avoid;display:grid;grid-template-columns:28px 1fr;padding:12px 0;border-bottom:1px solid rgba(201,165,74,.45);font-size:17px}
.s2 .creds li::before{content:'';width:14px;height:1px;background:var(--gi);margin-top:14px}
.s2 .pac{display:flex;gap:14px;align-items:center;justify-content:center;margin-top:34px;font:italic 400 18px/1.5 'Playfair Display',serif;color:var(--mu);text-align:center}
.s2 .pac .ic{color:var(--gi);flex:none}
.s2 .rv{max-width:900px;margin:0 auto;text-align:center}
.s2 .rv .qm{display:block;font:italic 400 110px/.6 'Playfair Display',serif;color:var(--gold);height:56px}
.s2 .rv blockquote{margin:0;font:italic 400 clamp(23px,3vw,32px)/1.5 'Playfair Display',serif;color:var(--g)}
.s2 .rv cite{display:block;margin-top:22px;font:600 15px/1.4 'Source Sans 3',sans-serif;font-style:normal;letter-spacing:.08em;color:var(--mu)}
.s2 .gal{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:40px 32px;max-width:960px;margin:72px auto 0}
.s2 .gal figure{margin:0}
.s2 .gal .ph{padding:10px;background:#FFFFFF;box-shadow:0 0 0 1px rgba(201,165,74,.6),0 20px 40px -26px rgba(22,54,45,.45)}
.s2 .gal .ph::after{display:none}
.s2 .gal img{width:100%;aspect-ratio:1;object-fit:cover}
.s2 .gal figcaption{justify-content:center}
.s2 .clb{background:var(--sand)}
.s2 .three{display:grid;grid-template-columns:repeat(3,1fr);gap:44px}
.s2 .three article{padding-top:22px;border-top:2px solid var(--g);position:relative}
.s2 .three article::before{content:'';position:absolute;left:0;right:0;top:3px;height:1px;background:var(--gold)}
.s2 .three em{font:italic 400 19px/1 'Playfair Display',serif;color:var(--gi)}
.s2 .three h3{font-size:23px;font-weight:500;margin:12px 0 10px}
.s2 .three p{font-size:17px;color:var(--ink)}
.s2 .more{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:0 56px;margin-top:64px}
.s2 .more h3{grid-column:1/-1;font-size:23px;font-style:italic;font-weight:400;margin-bottom:12px}
.s2 .more div{padding:16px 0;border-bottom:1px solid rgba(122,92,10,.3)}
.s2 .more b{font:500 19px/1.3 'Playfair Display',serif;color:var(--g)}
.s2 .more p{font-size:16px;color:var(--mu);margin-top:4px}
.s2 .flow{display:flex;flex-wrap:wrap;align-items:stretch;gap:0;margin-top:64px;background:var(--p2);box-shadow:0 0 0 1px var(--gold)}
.s2 .flow div{flex:1 1 260px;padding:28px 30px}
.s2 .flow div+div{border-left:1px solid rgba(201,165,74,.55)}
.s2 .flow em{font:italic 400 30px/1 'Playfair Display',serif;color:var(--gi)}
.s2 .flow h3{font-size:22px;font-weight:500;margin:8px 0 6px}
.s2 .flow p{font-size:16px;color:var(--mu)}
.s2 .clb .acts{justify-content:center}
.s2 .con-g{display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:start}
.s2 .con-g .h2{font-size:clamp(30px,4.4vw,42px);font-style:italic;font-weight:400}
.s2 .con-g .tag{margin-top:18px;font-size:19px;color:var(--mu)}
.s2 .dl div{display:grid;grid-template-columns:120px minmax(0,1fr);gap:16px;align-items:center;padding:16px 0;border-bottom:1px solid rgba(201,165,74,.55);min-height:44px}
.s2 .dl div:first-child{border-top:1px solid var(--g)}
.s2 .dl dt{font:700 13px/1.4 'Source Sans 3',sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--gi)}
.s2 .dl dd{margin:0;font:500 20px/1.4 'Playfair Display',serif;color:var(--g);overflow-wrap:anywhere}
.s2 .dl a{text-decoration:none;border-bottom:1px solid transparent}
.s2 .dl a:hover{border-bottom-color:var(--gold)}
.s2 .foot{background:var(--g);color:#E2DCC8;padding:0 0 30px}
.s2 .foot .rule2{border-top-color:var(--gb);border-bottom-color:rgba(242,210,122,.35)}
.s2 .fg{display:grid;grid-template-columns:auto 1fr auto;gap:40px;align-items:center;padding:52px 0 36px;border-bottom:1px solid rgba(242,210,122,.25)}
.s2 .fg img{width:76px;height:76px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 1px var(--gb),0 0 0 5px var(--g),0 0 0 6px rgba(242,210,122,.4)}
.s2 .fg b{display:block;font:italic 500 30px/1.1 'Playfair Display',serif;color:#FBF8EE}
.s2 .fg span{display:block;margin-top:6px;font-size:16px}
.s2 .fl{display:flex;flex-wrap:wrap;gap:6px 22px}
.s2 .fl a{display:inline-flex;align-items:center;gap:8px;min-height:44px;text-decoration:none;font-size:16px}
.s2 .fl a .ic{color:var(--gb)}
.s2 .fl a:hover{color:var(--gb)}
.s2 .fm{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px 24px;padding-top:24px;font-size:14px;color:#C8C2AD}
.s2 .fm ul{display:flex;flex-wrap:wrap;gap:6px 22px}
.s2 .fm .lc{color:var(--gb);letter-spacing:.14em;text-transform:uppercase;font-weight:600}
@media (max-width:1160px){
  .s2 .nav{display:none}
  .s2 .menu{display:block}
}
@media (max-width:980px){
  .s2 .hero-g,.s2 .ab-g,.s2 .ses-g,.s2 .band-g,.s2 .con-g{grid-template-columns:1fr;gap:56px}
  .s2 .helps-g{grid-template-columns:1fr 1fr}
  .s2 .helps-g>div:first-child{grid-column:1/-1}
  .s2 .hero-g>.plate{max-width:440px;margin-inline:auto;width:calc(100% - 28px);justify-self:center}
  .s2 .sl{grid-template-columns:1fr}
  .s2 .si:nth-last-child(2){border-bottom:0}
  .s2 .sys{grid-template-columns:1fr}
  .s2 .sy,.s2 .sy:first-child,.s2 .sy:last-child{padding:24px 0}
  .s2 .sy+.sy{border-left:0;border-top:1px solid rgba(201,165,74,.6)}
  .s2 .three{grid-template-columns:1fr}
  .s2 .flow div{flex:1 1 100%}
  .s2 .flow div+div{border-left:0;border-top:1px solid rgba(201,165,74,.55)}
  .s2 .fg{grid-template-columns:auto 1fr}
  .s2 .fl{grid-column:1/-1}
}
@media (max-width:760px){
  .s2{font-size:17px}
  .s2 .sec{padding:60px 0}
  .s2 .hero{padding:48px 0 64px}
  .s2 .sh{grid-template-columns:1fr;gap:6px;margin-bottom:34px}
  .s2 .rn{text-align:left;min-width:0;width:48px}
  .s2 .sh.c .rn{text-align:center}
  .s2 .helps-g{grid-template-columns:1fr;gap:40px}
  .s2 .figs .in{grid-template-columns:1fr}
  .s2 .fig{padding:24px 10px}
  .s2 .fig+.fig{border-left:0;border-top:1px solid rgba(201,165,74,.6)}
  .s2 .wide .ph img{aspect-ratio:3/2}
  .s2 .menuc{padding:36px 20px 30px}
  .s2 .row .ln{flex-wrap:wrap}
  .s2 .row h3{font-size:22px;flex:1 1 100%}
  .s2 .row .ld{display:none}
  .s2 .row .pr{font-size:28px}
  .s2 .home{padding:22px 18px}
  .s2 .pull{margin:56px 0 44px;padding:32px 0}
  .s2 .gal{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:20px;margin-top:48px;padding:4px 4px 18px}
  .s2 .gal figure{flex:0 0 min(260px,78%);scroll-snap-align:start}
  .s2 .dl div{grid-template-columns:1fr;gap:2px}
  .s2 .fg{grid-template-columns:1fr;text-align:left}
  .s2 .stp li{grid-template-columns:48px 1fr}
  .s2 .stp em{font-size:40px}
  .s2 .cols p:first-child::first-letter{font-size:76px}
}
@media (max-width:560px){
  .s2 .hd{height:76px;gap:12px}
  .s2 .hd>.btn{display:none}
  .s2 .brand{gap:10px}
  .s2 .brand img{width:38px;height:38px}
  .s2 .brand b{font-size:20px}
  .s2 .brand small{display:none}
  .s2 .menu summary{padding:0 12px;font-size:17px}
  .s2 .acts .btn{flex:1 1 100%}
  .s2 .plate .ph::before{left:22px;top:22px;right:-22px;bottom:-22px}
  .s2 .plate figcaption{margin-top:36px}
  .s2 .hero-g>.plate{width:calc(100% - 22px);margin-right:22px}
  .s2 .btn{white-space:normal;text-align:center;line-height:1.25;padding:12px 22px}
}
`,
  html: function (C, I) {
    var wa = 'href="' + C.whatsapp + '" target="_blank" rel="noopener"';
    var ig = 'href="' + C.instagramUrl + '" target="_blank" rel="noopener"';
    var P = C.photos;
    var R = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    var sh = function (n, kick, title, std, center) {
      return '<div class="sh' + (center ? ' c' : '') + '"><span class="rn" aria-hidden="true">' + R[n - 1] + '</span><div><p class="sc">' + kick + '</p><h2 class="h2">' + title + '</h2>' + (std ? '<p class="std">' + std + '</p>' : '') + '</div></div>';
    };
    var fig = function (ph, w, h, n, cls) {
      return '<figure class="' + (cls || '') + '"><div class="ph"><img src="' + ph.src + '" alt="' + ph.alt + '" width="' + w + '" height="' + h + '" style="object-position:' + ph.pos + '" loading="lazy"></div><figcaption><b>Fig. ' + n + '</b>' + ph.alt + '</figcaption></figure>';
    };
    var nav = [['s2-helps', 'How it helps'], ['s2-specialities', 'Specialities'], ['s2-cst', 'The therapy'], ['s2-pricing', 'Fees'], ['s2-about', 'About'], ['s2-stories', 'Stories']];
    var orn = '<svg width="120" height="16" viewBox="0 0 120 16" aria-hidden="true"><path d="M0 8h46M74 8h46" stroke="currentColor" stroke-width="1"/><path d="M60 2l6 6-6 6-6-6z" fill="none" stroke="currentColor"/><path d="M50 8l2-2 2 2-2 2zM66 8l2-2 2 2-2 2z" fill="currentColor"/></svg>';
    var pr = C.pricing.items;
    return '<div class="s2">' +
    '<header><div class="wrap hd">' +
      '<a class="brand" href="#s2-top"><img src="' + C.logo + '" alt="CST with Narayni logo" width="600" height="600" loading="lazy"><span><b>' + C.brand + '</b><small>' + C.role + '</small></span></a>' +
      '<nav class="nav" aria-label="Main">' + nav.map(function (n) { return '<a href="#' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<a class="btn btn-g" ' + wa + '>Book a session</a>' +
      '<details class="menu" data-menu><summary><i aria-hidden="true"></i>Menu</summary><div class="panel">' +
        nav.map(function (n) { return '<a href="#' + n[0] + '">' + n[1] + '</a>'; }).join('') + '<a href="#s2-contact">Contact</a><a class="btn btn-g" ' + wa + '>Book a session</a></div></details>' +
    '</div><div class="rule2"></div></header>' +

    '<section class="hero" id="s2-top"><div class="wrap hero-g">' +
      '<div><p class="sc"><span>' + C.role + '</span><i aria-hidden="true"></i><span>' + C.locations.join(' · ') + '</span></p>' +
        '<h1>' + C.hero.t1 + '<span>' + C.hero.t2 + '</span></h1>' +
        '<p class="lede">' + C.hero.desc + '</p>' +
        '<div class="acts"><a class="btn btn-g" ' + wa + '>' + I('whatsapp', 18) + 'Book a session</a><a class="tl" href="#s2-cst">Read about the therapy ' + I('arrow', 18) + '</a></div>' +
        '<div class="meta"><span><b>' + C.tagline + '</b></span><span>' + C.subtitle + '</span></div>' +
      '</div>' +
      fig(P[3], 683, 1024, 'I', 'plate') +
    '</div></section>' +

    '<div class="wrap"><div class="figs"><div class="in">' + C.stats.map(function (s) { return '<div class="fig"><strong>' + s.v + '</strong><span>' + s.l + '</span></div>'; }).join('') + '</div></div></div>' +

    '<section class="sec" id="s2-helps"><div class="wrap helps-g">' +
      '<div>' + sh(2, 'How CST Helps', 'What a gentle touch <em>can change</em>') +
        '<ol class="num">' + C.cst.benefits.map(function (b, i) { return '<li><em>' + ['i.', 'ii.', 'iii.', 'iv.'][i] + '</em><span>' + b + '</span></li>'; }).join('') + '</ol></div>' +
      fig(P[4], 683, 1024, 'II', 'tallf') +
      '<aside class="aside"><h3>Everyday benefits</h3><div class="chips">' + C.cst.chips.map(function (c, i) { return (i ? '<i aria-hidden="true"></i>' : '') + '<span>' + c + '</span>'; }).join('') + '</div><p>' + C.cst.note + '</p></aside>' +
    '</div></section>' +

    '<section class="sec spec" id="s2-specialities"><div class="wrap">' +
      sh(3, 'How We Can Help You', C.specialties.title, C.specialties.desc) +
      '<div class="sl">' + C.specialties.items.map(function (s, i) {
        return '<article class="si"><span class="ci">' + I(s.icon, 26, 1.4) + '</span><div><div class="tt"><h3>' + s.t + '</h3><em>No. ' + (i + 1) + '</em></div><p>' + s.d + '</p></div></article>';
      }).join('') + '</div>' +
    '</div></section>' +

    '<section class="sec" id="s2-cst"><div class="wrap">' +
      sh(4, 'The Therapy', 'Understanding <em>Craniosacral Therapy</em>') +
      '<div class="cols"><p>' + C.cst.p1 + '</p><p>' + C.cst.p2 + '</p></div>' +
      fig(P[0], 1024, 683, 'III', 'wide') +
      '<div class="sysh"><h3>Three systems the therapy works with</h3></div>' +
      '<div class="sys">' + C.cst.systems.map(function (s, i) { return '<article class="sy">' + I(['nerve', 'drop', 'web'][i], 30, 1.4) + '<h4>' + s.t + '</h4><p>' + s.d + '</p></article>'; }).join('') + '</div>' +
    '</div></section>' +

    '<section class="sec ses" id="s2-session"><div class="wrap ses-g">' +
      '<div>' + fig(P[1], 1024, 683, 'IV', '') + '<p class="dur">' + I('clock', 22, 1.4) + C.session.duration + '</p></div>' +
      '<div>' + sh(5, 'What to Expect', 'Three gentle <em>stages</em>') +
        '<ol class="stp">' + C.session.steps.map(function (s, i) { return '<li><em>' + (i + 1) + '</em><div><h3>' + s.t + '</h3><p>' + s.d + '</p></div></li>'; }).join('') + '</ol>' +
        '<p class="exp">' + C.session.expect + '</p>' +
        '<div class="acts"><a class="btn btn-g" ' + wa + '>Reserve a session</a></div></div>' +
    '</div></section>' +

    '<section class="sec band" id="s2-counselling"><div class="wrap">' +
      sh(6, 'Online · One to One', C.counselling.title) +
      '<div class="band-g"><div><p class="big">' + C.counselling.p1 + '</p><p>' + C.counselling.p2 + '</p><a class="btn btn-c" ' + wa + '>' + I('video', 18) + 'Ask about counselling</a></div>' +
        '<div><h4>Sessions can help with</h4><ul>' + C.counselling.helps.map(function (h) { return '<li>' + I('leaf', 18) + h + '</li>'; }).join('') + '</ul>' +
        '<h4>How it works</h4><ul>' + C.counselling.features.map(function (f, i) { return '<li>' + I(['video', 'shield', 'heart'][i], 18) + f + '</li>'; }).join('') + '</ul></div></div>' +
    '</div></section>' +

    '<section class="sec" id="s2-pricing"><div class="wrap">' +
      sh(7, 'Sessions & Fees', 'A simple <em>fee card</em>', '', true) +
      '<div class="menuc"><div class="top">' + orn + '<h3>Individual sessions</h3></div>' +
        pr.map(function (p) {
          return '<div class="row"><div class="ln"><h3>' + p.t + (p.tag ? '<span class="tg">' + p.tag + '</span>' : '') + '</h3><span class="ld" aria-hidden="true"></span><span class="pr">' + p.p + '</span></div>' +
            (p.sub ? '<p class="sub">' + p.sub + '</p>' : '') + '<p>' + p.d + '</p><a class="tl" ' + wa + '>' + p.cta + ' ' + I('arrow', 16) + '</a></div>';
        }).join('') +
        '<div class="home"><h3>' + I('home', 22, 1.4) + C.pricing.home.t + '</h3><p>' + C.pricing.home.d + '</p><ul>' + C.pricing.home.pts.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' +
      '</div><p class="pnote">' + C.pricing.note + '</p>' +
    '</div></section>' +

    '<section class="sec ab" id="s2-about"><div class="wrap">' +
      '<div class="ab-g">' + fig({ src: C.about.photo, alt: C.about.photoAlt, pos: '50% 30%' }, 746, 734, 'V', 'abf') +
        '<div>' + sh(8, 'Meet Narayni', C.about.title) + '<p class="bio">' + C.about.bio + '</p><p class="sigl">' + C.name + '<small>' + C.title + '</small></p></div></div>' +
      '<div class="pull"><blockquote>' + C.about.quote + '</blockquote><cite>' + C.shortName + '</cite></div>' +
      '<ul class="creds">' + C.about.creds.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul>' +
      '<p class="pac">' + I('shield', 20, 1.4) + C.pacific + '</p>' +
    '</div></section>' +

    '<section class="sec" id="s2-stories"><div class="wrap">' +
      sh(9, 'Client Stories', 'In their own words', '', true) +
      '<figure class="rv"><span class="qm" aria-hidden="true">&ldquo;</span><blockquote>' + C.review.q + '</blockquote><cite>' + C.review.who + '</cite></figure>' +
      '<div class="gal">' + C.reviewImgs.map(function (r, i) {
        return '<figure><div class="ph"><img src="' + r.src + '" alt="' + r.alt + '" width="600" height="600" loading="lazy"></div><figcaption><b>No. ' + (i + 1) + '</b>' + r.t + '</figcaption></figure>';
      }).join('') + '</div>' +
    '</div></section>' +

    '<section class="sec clb" id="s2-collab"><div class="wrap">' +
      sh(10, 'Partnerships', C.collab.title, C.collab.desc) +
      '<div class="three">' + C.collab.main.map(function (m, i) { return '<article><em>' + ['i.', 'ii.', 'iii.'][i] + '</em><h3>' + m.t + '</h3><p>' + m.d + '</p></article>'; }).join('') + '</div>' +
      '<div class="more"><h3>Also open to</h3>' + C.collab.more.map(function (m) { return '<div><b>' + m.t + '</b><p>' + m.d + '</p></div>'; }).join('') + '</div>' +
      '<div class="flow">' + C.collab.steps.map(function (s, i) { return '<div><em>' + (i + 1) + '.</em><h3>' + s.t + '</h3><p>' + s.d + '</p></div>'; }).join('') + '</div>' +
      '<div class="acts"><a class="btn btn-o" ' + wa + '>' + I('handshake', 18) + 'Start a conversation</a></div>' +
    '</div></section>' +

    '<section class="sec" id="s2-contact"><div class="wrap con-g">' +
      '<div><p class="sc">' + R[10] + ' · Get in Touch</p><h2 class="h2">Book a session with Narayni</h2><p class="tag">' + C.tagline + ' ' + C.subtitle + ', in ' + C.locations.join(', ') + '.</p>' +
        '<div class="acts"><a class="btn btn-g" ' + wa + '>' + I('whatsapp', 18) + 'WhatsApp</a><a class="btn btn-o" href="' + C.tel + '">' + I('phone', 18) + 'Call</a></div></div>' +
      '<dl class="dl">' +
        '<div><dt>Telephone</dt><dd><a href="' + C.tel + '">' + C.phone + '</a></dd></div>' +
        '<div><dt>WhatsApp</dt><dd><a ' + wa + '>' + C.phone + '</a></dd></div>' +
        '<div><dt>Email</dt><dd><a href="' + C.mailto + '">' + C.email + '</a></dd></div>' +
        '<div><dt>Instagram</dt><dd><a ' + ig + '>' + C.instagram + '</a></dd></div>' +
        '<div><dt>Locations</dt><dd>' + C.locations.join(' · ') + '</dd></div>' +
      '</dl>' +
    '</div></section>' +

    '<footer class="foot"><div class="rule2"></div><div class="wrap">' +
      '<div class="fg"><img src="' + C.logo + '" alt="CST with Narayni logo" width="600" height="600" loading="lazy"><div><b>' + C.brand + '</b><span>' + C.title + '</span></div>' +
        '<div class="fl"><a href="' + C.tel + '">' + I('phone', 18) + C.phone + '</a><a ' + wa + '>' + I('whatsapp', 18) + 'WhatsApp</a><a href="' + C.mailto + '">' + I('mail', 18) + C.email + '</a><a ' + ig + '>' + I('instagram', 18) + C.instagram + '</a></div></div>' +
      '<div class="fm"><span class="lc">' + C.locations.join(' · ') + '</span><ul>' + C.policies.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul><span>© 2026 CST with Narayni</span></div>' +
    '</div></footer>' +
    '</div>';
  }
};
