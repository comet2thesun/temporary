window.STYLES = window.STYLES || {};
window.STYLES[3] = {
  name: 'Split Montserrat',
  fonts: 'Montserrat:ital,wght@0,400;0,500;0,600;0,700;0,800;1,500',
  page: '#FFFFFF',
  checks: [
    ['#1F2B27', '#FFFFFF', 'body text on white'],
    ['#1F2B27', '#F8F5E9', 'body text on cream'],
    ['#1F2B27', '#F1EEE4', 'body text on stone'],
    ['#4C5752', '#FFFFFF', 'muted text on white'],
    ['#4C5752', '#F8F5E9', 'muted text on cream'],
    ['#4C5752', '#F1EEE4', 'muted text on stone'],
    ['#16362D', '#FFFFFF', 'headings on white'],
    ['#16362D', '#F8F5E9', 'headings on cream'],
    ['#16362D', '#F1EEE4', 'headings on stone'],
    ['#7A5C0A', '#FFFFFF', 'deep gold labels / numbers on white'],
    ['#7A5C0A', '#F8F5E9', 'deep gold labels on cream'],
    ['#7A5C0A', '#F1EEE4', 'deep gold labels on stone'],
    ['#F8F5E9', '#16362D', 'cream text on green'],
    ['#E4DFCC', '#16362D', 'soft cream body on green'],
    ['#E4DFCC', '#203B32', 'soft cream body on green panel'],
    ['#F2D27A', '#16362D', 'bright gold on green'],
    ['#F2D27A', '#203B32', 'bright gold on green panel'],
    ['#F2D27A', '#0E2922', 'bright gold on deep green'],
    ['#F3E5AB', '#16362D', 'champagne outline button'],
    ['#0E2922', '#F7E3A0', 'gold button text stop 1'],
    ['#0E2922', '#E3BC4A', 'gold button text stop 2'],
    ['#0E2922', '#C9982A', 'gold button text stop 3'],
    ['#FFFFFF', '#16362D', 'green button text'],
    ['#FFFFFF', '#2C5446', 'green button hover'],
    ['#D6D1BF', '#0E2922', 'footer text'],
    ['#BAB5A3', '#0E2922', 'footer legal'],
    ['#E4DFCC', '#1B4135', 'hero body on gradient start'],
    ['#E4DFCC', '#0E2922', 'hero body on gradient end'],
    ['#F2D27A', '#1B4135', 'hero gold on gradient start'],
    ['#FFFFFF', '#1B4135', 'hero heading on gradient start'],
    ['#F8F5E9', '#1B4135', 'hero locations on gradient start'],
    ['#E4DFCC', '#2B4A3A', 'hero body over gold glow'],
    ['#FFFFFF', '#203B32', 'white headings on green panels'],
    ['#FFFFFF', '#2D4740', 'counselling chips on translucent tile'],
    ['#F8F5E9', '#2A443C', 'contact card values on translucent tile'],
    ['#F2D27A', '#2A443C', 'contact card labels on translucent tile'],
    ['#FFFFFF', '#0E2922', 'footer brand']
  ],
  css: `
.s3{--g:#16362D;--g2:#203B32;--g3:#2C5446;--gd:#0E2922;--cr:#F8F5E9;--st:#F1EEE4;--w:#FFFFFF;--ink:#1F2B27;--mu:#4C5752;--gi:#7A5C0A;--gb:#F2D27A;--gold:#D4AF37;--soft:#E4DFCC;
  --gg:linear-gradient(135deg,#F7E3A0 0%,#E3BC4A 45%,#C9982A 100%);--r:6px;
  overflow-x:clip;background:var(--w);color:var(--ink);font:400 17px/1.7 Montserrat,system-ui,sans-serif}
.s3 *,.s3 *::before,.s3 *::after{box-sizing:border-box}
.s3 img{max-width:100%;display:block}
.s3 a{color:inherit}
.s3 h1,.s3 h2,.s3 h3{margin:0;overflow-wrap:break-word;text-wrap:balance;color:var(--g);font-family:Montserrat,sans-serif}
.s3 p{margin:0}
.s3 ul,.s3 ol{list-style:none;margin:0;padding:0}
.s3 figure{margin:0}
.s3 .wrap{width:min(1160px,100% - 40px);margin-inline:auto}
.s3 .sec{padding:96px 0}
.s3 .bar{display:block;width:52px;height:5px;background:var(--gold);margin-bottom:20px}
.s3 .k{font:700 13px/1.4 Montserrat,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--gi)}
.s3 .h2{font-size:clamp(28px,4.2vw,42px);font-weight:700;line-height:1.12;letter-spacing:-.015em;margin-top:10px}
.s3 .h2 span{color:var(--gi)}
.s3 .hdr{margin-bottom:52px;max-width:720px}
.s3 .hdr p.d{margin-top:16px;color:var(--mu)}
.s3 .hsplit{display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:end;margin-bottom:52px}
.s3 .hsplit p{color:var(--mu)}
.s3 .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 26px;border-radius:var(--r);font:700 14px/1 Montserrat,sans-serif;letter-spacing:.1em;text-transform:uppercase;text-decoration:none;white-space:nowrap;transition:transform .25s,box-shadow .25s,background .25s}
.s3 .btn-gold{background:var(--gg);color:var(--gd);box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 8px 22px -8px rgba(170,130,10,.6)}
.s3 .btn-gold:hover{transform:translateY(-2px);box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 14px 28px -10px rgba(170,130,10,.7)}
.s3 .btn-line{border:2px solid rgba(243,229,171,.6);color:#F3E5AB}
.s3 .btn-line:hover{border-color:#F3E5AB;background:rgba(243,229,171,.08)}
.s3 .btn-g{background:var(--g);color:var(--w)}
.s3 .btn-g:hover{background:var(--g3)}
.s3 .top{background:var(--cr);border-bottom:1px solid #E6E0CC}
.s3 .hd{position:relative;display:flex;align-items:center;gap:22px;height:80px}
.s3 .brand{position:relative;align-self:stretch;display:flex;align-items:center;gap:14px;padding-right:30px;background:var(--g);text-decoration:none;min-width:0;flex:0 1 auto}
.s3 .brand::before{content:'';position:absolute;top:0;bottom:0;right:100%;width:100vw;background:var(--g)}
.s3 .brand::after{content:'';position:absolute;top:0;bottom:0;right:0;width:5px;background:var(--gold)}
.s3 .brand img{flex:none;width:50px;height:50px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 2px var(--gold)}
.s3 .brand span{min-width:0;padding-right:6px}
.s3 .brand b{display:block;font:800 17px/1.1 Montserrat,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--w);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s3 .brand small{display:block;margin-top:4px;font:500 13px/1.2 Montserrat,sans-serif;letter-spacing:.04em;color:var(--gb);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.s3 .nav{display:flex;gap:26px;margin-left:auto}
.s3 .nav a{font:600 13px/1 Montserrat,sans-serif;letter-spacing:.1em;text-transform:uppercase;text-decoration:none;color:var(--g);padding:10px 0;position:relative}
.s3 .nav a::after{content:'';position:absolute;left:0;bottom:2px;width:0;height:3px;background:var(--gold);transition:width .25s}
.s3 .nav a:hover::after{width:100%}
.s3 .hd>.btn{min-height:46px;padding:0 20px}
.s3 .menu{display:none;margin-left:auto}
.s3 .menu summary{list-style:none;cursor:pointer;width:48px;height:48px;border-radius:var(--r);background:var(--g);display:grid;place-items:center}
.s3 .menu summary::-webkit-details-marker{display:none}
.s3 .menu summary i{display:block;width:22px;height:14px;border-top:3px solid var(--gold);border-bottom:3px solid var(--gold);position:relative}
.s3 .menu summary i::after{content:'';position:absolute;left:0;right:6px;top:2.5px;height:3px;background:var(--cr)}
.s3 .menu .panel{position:absolute;right:0;top:100%;width:min(300px,100%);background:var(--w);border-top:5px solid var(--gold);border-radius:0 0 var(--r) var(--r);padding:10px;z-index:30;box-shadow:0 28px 50px -16px rgba(14,41,34,.45)}
.s3 .menu .panel a{display:block;padding:13px 14px;border-radius:var(--r);text-decoration:none;font:700 14px/1.2 Montserrat,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--g)}
.s3 .menu .panel a:hover{background:var(--st)}
.s3 .menu .panel .btn{display:flex;margin-top:8px;color:var(--w)}
.s3 .hero{display:grid;grid-template-columns:1fr 1fr;min-height:640px;background:var(--g)}
.s3 .hl{position:relative;background:radial-gradient(600px 420px at 0% 100%,rgba(212,175,55,.12),transparent 70%),linear-gradient(160deg,#1B4135,#16362D 50%,#0E2922);color:var(--soft);padding:92px 64px 150px 0;display:flex}
.s3 .hl .in{margin-left:auto;width:min(516px,100% - 20px)}
.s3 .hl .k{color:var(--gb);display:flex;align-items:center;gap:14px}
.s3 .hl .k::before{content:'';width:40px;height:3px;background:var(--gold)}
.s3 .hero h1{font-size:clamp(36px,5.4vw,62px);font-weight:800;line-height:1.02;letter-spacing:-.025em;color:var(--w);margin-top:26px}
.s3 .hero h1 span{display:block;color:var(--gb);font-weight:700}
.s3 .hl p.d{margin-top:26px;font-size:18px;max-width:500px}
.s3 .acts{display:flex;flex-wrap:wrap;gap:14px;margin-top:36px}
.s3 .locs{display:flex;flex-wrap:wrap;align-items:center;gap:10px 22px;margin-top:40px;font:600 13px/1.4 Montserrat,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--cr)}
.s3 .locs .ic{color:var(--gb)}
.s3 .locs span+span::before{content:'';display:inline-block;width:6px;height:6px;background:var(--gold);margin-right:22px;vertical-align:middle}
.s3 .hr{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:64px 48px 124px;background:radial-gradient(520px 420px at 60% 40%,rgba(212,175,55,.14),transparent 70%)}
.s3 .hr img{position:relative;width:min(400px,100%);aspect-ratio:4/5;object-fit:cover;border-radius:var(--r) var(--r) 0 0;box-shadow:0 34px 60px -26px rgba(0,0,0,.65),0 0 0 1px rgba(242,210,122,.3)}
.s3 .hr::before{content:'';position:absolute;z-index:2;left:0;top:0;bottom:0;width:8px;background:linear-gradient(180deg,#F7E3A0,#D4AF37 50%,#AA820A)}
.s3 .stamp{position:relative;z-index:2;width:min(400px,100%);padding:18px 22px;background:var(--w);border-top:4px solid var(--gold);border-radius:0 0 var(--r) var(--r);box-shadow:0 18px 40px -16px rgba(0,0,0,.45)}
.s3 .stamp b{display:block;font:800 15px/1.3 Montserrat,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:var(--g)}
.s3 .stamp span{display:block;margin-top:2px;font-size:15px;color:var(--mu)}
.s3 .stats{position:relative;z-index:3;margin-top:-72px;background:linear-gradient(180deg,transparent 72px,#F8F5E9 72px)}
.s3 .stats .in{display:grid;grid-template-columns:repeat(3,1fr);background:var(--w);border-top:5px solid var(--gold);border-radius:0 0 var(--r) var(--r);box-shadow:0 30px 60px -28px rgba(14,41,34,.4),0 0 0 1px #ECE7D6}
.s3 .st{display:flex;align-items:center;gap:18px;padding:30px 34px}
.s3 .st+.st{border-left:1px solid #E6E0CC}
.s3 .st .sq{flex:none;width:52px;height:52px;border-radius:var(--r);background:var(--g);color:var(--gb);display:grid;place-items:center}
.s3 .st strong{display:block;font:800 38px/1 Montserrat,sans-serif;letter-spacing:-.02em;color:var(--g)}
.s3 .st span{display:block;margin-top:6px;font:600 13px/1.4 Montserrat,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--mu)}
.s3 .helps{background:var(--cr);padding-top:96px}
.s3 .hg{display:grid;grid-template-columns:1.15fr .85fr;gap:72px;align-items:center}
.s3 .bens{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.s3 .ben{position:relative;padding:22px 22px 22px 24px;background:var(--w);border-radius:var(--r);box-shadow:0 1px 0 #E6E0CC,0 14px 30px -22px rgba(14,41,34,.35)}
.s3 .ben::before{content:'';position:absolute;left:0;top:18px;bottom:18px;width:4px;background:var(--gold)}
.s3 .ben em{font:800 15px/1 Montserrat,sans-serif;font-style:normal;color:var(--gi);letter-spacing:.06em}
.s3 .ben p{margin-top:10px;font-weight:600;color:var(--g);line-height:1.45}
.s3 .chips{display:flex;flex-wrap:wrap;gap:10px;margin-top:28px}
.s3 .chip{display:inline-flex;align-items:center;gap:8px;padding:10px 16px;border:2px solid var(--g);border-radius:var(--r);font:700 14px/1 Montserrat,sans-serif;color:var(--g)}
.s3 .chip .ic{color:var(--gi)}
.s3 .ph{position:relative;margin:0 0 28px 28px}
.s3 .ph::before{content:'';position:absolute;left:-28px;top:28px;right:28px;bottom:-28px;background:var(--g);border-radius:var(--r)}
.s3 .ph img{position:relative;width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:var(--r)}
.s3 .ph .note{position:relative;margin:0 28px -28px -28px;padding:22px 24px 24px;color:var(--soft);font-size:16px;background:var(--g);border-radius:0 0 var(--r) var(--r);border-top:4px solid var(--gold)}
.s3 .ph .note b{display:block;font:700 13px/1.4 Montserrat,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--gb);margin-bottom:6px}
.s3 .grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.s3 .card{position:relative;padding:34px 30px 30px;background:var(--w);border-radius:var(--r);box-shadow:0 0 0 1px #E8E3D3,0 18px 34px -24px rgba(14,41,34,.35);transition:transform .25s,box-shadow .25s;overflow:hidden}
.s3 .card::before{content:'';position:absolute;left:0;right:0;top:0;height:3px;background:var(--gold);transition:height .25s}
.s3 .card:hover{transform:translateY(-4px);box-shadow:0 0 0 1px #E0D8BE,0 26px 40px -24px rgba(14,41,34,.45)}
.s3 .card:hover::before{height:7px}
.s3 .card .tp{display:flex;align-items:flex-start;justify-content:space-between}
.s3 .sqi{width:58px;height:58px;border-radius:var(--r);background:linear-gradient(150deg,#203B32,#16362D);color:var(--gb);display:grid;place-items:center;box-shadow:inset 0 -3px 0 var(--gold)}
.s3 .card .n{font:800 15px/1 Montserrat,sans-serif;letter-spacing:.08em;color:var(--gi)}
.s3 .card h3{font-size:20px;font-weight:700;line-height:1.3;margin-top:24px}
.s3 .card p{margin-top:10px;font-size:16px;color:var(--mu)}
.s3 .cst{background:var(--st)}
.s3 .cg{display:grid;grid-template-columns:1fr 1fr;gap:72px;align-items:center}
.s3 .cg p+p{margin-top:18px}
.s3 .cg .lead{font-size:19px;font-weight:500;color:var(--g)}
.s3 .wimg{position:relative}
.s3 .wimg img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:var(--r)}
.s3 .wimg::after{content:'';position:absolute;right:-14px;top:-14px;width:120px;height:120px;border-top:5px solid var(--gold);border-right:5px solid var(--gold);border-radius:0 var(--r) 0 0}
.s3 .sys{display:grid;grid-template-columns:repeat(3,1fr);margin-top:72px;background:radial-gradient(500px 300px at 100% 0%,rgba(212,175,55,.12),transparent 70%),linear-gradient(160deg,#203B32,#16362D);border-radius:var(--r);border-top:5px solid var(--gold);box-shadow:0 30px 60px -30px rgba(14,41,34,.6)}
.s3 .sy{padding:40px 36px 42px;color:var(--soft)}
.s3 .sy+.sy{border-left:1px solid rgba(242,210,122,.25)}
.s3 .sy .row{display:flex;align-items:center;justify-content:space-between}
.s3 .sy em{font:800 44px/1 Montserrat,sans-serif;font-style:normal;color:var(--gb);letter-spacing:-.02em}
.s3 .sy .ic{color:var(--gb)}
.s3 .sy h3{margin:20px 0 10px;font-size:20px;font-weight:700;color:var(--w)}
.s3 .sy p{font-size:16px}
.s3 .durb{display:inline-flex;align-items:center;gap:12px;padding:14px 20px;border-radius:var(--r);background:var(--g);color:var(--w);font:700 15px/1.2 Montserrat,sans-serif;letter-spacing:.04em;justify-self:end}
.s3 .durb .ic{color:var(--gb)}
.s3 .stepper{display:grid;grid-template-columns:repeat(3,1fr);gap:32px;position:relative}
.s3 .stepper::before{content:'';position:absolute;top:30px;left:30px;right:calc(33.33% - 30px);height:3px;background:linear-gradient(90deg,var(--gold),#E8D48C)}
.s3 .sp{position:relative}
.s3 .sp .num{position:relative;width:62px;height:62px;border-radius:var(--r);background:var(--g);color:var(--gb);display:grid;place-items:center;font:800 22px/1 Montserrat,sans-serif;box-shadow:0 0 0 6px var(--w)}
.s3 .sp h3{font-size:20px;font-weight:700;margin-top:24px}
.s3 .sp p{margin-top:8px;font-size:16px;color:var(--mu);max-width:320px}
.s3 .exp{display:grid;grid-template-columns:1fr 1fr;margin-top:64px;border-radius:var(--r);overflow:hidden;box-shadow:0 0 0 1px #E8E3D3,0 30px 60px -36px rgba(14,41,34,.45)}
.s3 .exp .tx{padding:48px;background:var(--cr);border-left:5px solid var(--gold);display:flex;flex-direction:column;justify-content:center}
.s3 .exp h3{font-size:23px;font-weight:700}
.s3 .exp p{margin:14px 0 28px}
.s3 .exp .btn{align-self:flex-start}
.s3 .exp img{width:100%;height:100%;aspect-ratio:16/9;object-fit:cover}
.s3 .couns{background:var(--cr)}
.s3 .split{display:grid;grid-template-columns:1fr 6px 1fr;border-radius:var(--r);overflow:hidden;box-shadow:0 30px 60px -34px rgba(14,41,34,.5)}
.s3 .split .gbar{background:linear-gradient(180deg,#F7E3A0,#D4AF37 50%,#AA820A)}
.s3 .split .l{background:var(--w);padding:56px 52px}
.s3 .split .l p{margin-top:16px}
.s3 .split .l .btn{margin-top:30px}
.s3 .split .r{background:linear-gradient(160deg,#203B32,#16362D);color:var(--soft);padding:56px 52px}
.s3 .split .r h4{margin:0 0 16px;font:700 13px/1.4 Montserrat,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--gb);margin-bottom:16px}
.s3 .hl4{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:34px}
.s3 .hl4 li{padding:14px 16px;border-radius:var(--r);background:rgba(255,255,255,.06);box-shadow:inset 0 0 0 1px rgba(242,210,122,.28);font-weight:600;color:var(--w);font-size:15px;line-height:1.4}
.s3 .feat li{display:flex;gap:14px;align-items:flex-start;padding:12px 0;border-top:1px solid rgba(242,210,122,.2);font-size:16px}
.s3 .feat li .ic{flex:none;color:var(--gb);margin-top:2px}
.s3 .pg{display:grid;grid-template-columns:.85fr 1.15fr;gap:72px;align-items:start}
.s3 .pnote{margin-top:16px;color:var(--mu)}
.s3 .home{margin-top:34px;padding:28px;border-radius:var(--r);background:var(--st);border-left:5px solid var(--g)}
.s3 .home h3{display:flex;align-items:center;gap:12px;font-size:19px;font-weight:700}
.s3 .home h3 .ic{color:var(--gi);flex:none}
.s3 .home>p{margin-top:8px;font-size:16px}
.s3 .home li{display:flex;gap:12px;padding:6px 0;font-size:15px;color:var(--mu)}
.s3 .home li::before{content:'';flex:none;width:7px;height:7px;margin-top:9px;background:var(--gold)}
.s3 .home ul{margin-top:10px}
.s3 .prow{position:relative;display:grid;grid-template-columns:1fr auto;gap:24px;align-items:center;padding:30px 30px 30px 36px;background:var(--w);border-radius:var(--r);box-shadow:0 0 0 1px #E6E0CC,0 16px 30px -24px rgba(14,41,34,.35)}
.s3 .prow+.prow{margin-top:16px}
.s3 .prow::before{content:'';position:absolute;left:0;top:0;bottom:0;width:6px;background:var(--gold);border-radius:var(--r) 0 0 var(--r)}
.s3 .prow h3{font-size:20px;font-weight:700}
.s3 .prow .sb{display:block;margin-top:2px;font:italic 500 15px/1.4 Montserrat,sans-serif;color:var(--gi)}
.s3 .prow p{margin-top:8px;font-size:15px;color:var(--mu)}
.s3 .prow .pr{text-align:right}
.s3 .prow .pr strong{display:block;font:800 36px/1 Montserrat,sans-serif;letter-spacing:-.02em;color:var(--g)}
.s3 .prow .pr .btn{margin-top:14px;min-height:46px;padding:0 18px}
.s3 .prow .tg{position:absolute;top:-12px;right:24px;padding:6px 12px;border-radius:var(--r);background:var(--g);color:var(--gb);font:700 13px/1 Montserrat,sans-serif;letter-spacing:.12em;text-transform:uppercase}
.s3 .prow.dk{background:linear-gradient(150deg,#203B32,#16362D);box-shadow:0 22px 40px -22px rgba(14,41,34,.7)}
.s3 .prow.dk h3,.s3 .prow.dk .pr strong{color:var(--w)}
.s3 .prow.dk p{color:var(--soft)}
.s3 .about{background:var(--cr)}
.s3 .ag{display:grid;grid-template-columns:.9fr 1.1fr;gap:80px;align-items:center}
.s3 .pf{position:relative;margin:0 30px 30px 0;width:min(320px,100% - 30px,78vw)}
.s3 .pf::before{content:'';position:absolute;right:-30px;bottom:-30px;width:70%;height:70%;background:var(--g);border-radius:var(--r)}
.s3 .pf::after{content:'';position:absolute;left:-14px;top:30px;bottom:30px;width:6px;background:var(--gold)}
.s3 .pf img{position:relative;width:100%;aspect-ratio:1;object-fit:cover;object-position:50% 30%;border-radius:var(--r)}
.s3 .qt{margin:30px 0;padding:6px 0 6px 26px;border-left:6px solid var(--gold);font:italic 500 21px/1.55 Montserrat,sans-serif;color:var(--g)}
.s3 .creds{display:grid;grid-template-columns:1fr 1fr;gap:10px 28px}
.s3 .creds li{display:flex;gap:12px;font-size:15px;line-height:1.55}
.s3 .creds li::before{content:'';flex:none;width:8px;height:8px;margin-top:8px;background:var(--gold)}
.s3 .pac{display:flex;gap:12px;align-items:center;margin-top:28px;padding-top:22px;border-top:1px solid #E1DAC4;font-size:15px;font-weight:600;color:var(--g)}
.s3 .pac .ic{flex:none;color:var(--gi)}
.s3 .rv{display:grid;grid-template-columns:300px 1fr;border-radius:var(--r);overflow:hidden;box-shadow:0 0 0 1px #E6E0CC,0 30px 60px -36px rgba(14,41,34,.45)}
.s3 .rv .qa{background:linear-gradient(160deg,#203B32,#0E2922);color:var(--gb);padding:44px 36px;display:flex;flex-direction:column;justify-content:space-between;gap:24px;border-right:6px solid var(--gold)}
.s3 .rv .qa b{font:700 13px/1.4 Montserrat,sans-serif;letter-spacing:.16em;text-transform:uppercase}
.s3 .rv blockquote{margin:0;padding:48px 52px;background:var(--w);font:500 clamp(19px,2.2vw,23px)/1.6 Montserrat,sans-serif;color:var(--g)}
.s3 .rv cite{display:block;margin-top:20px;font:600 14px/1.4 Montserrat,sans-serif;font-style:normal;letter-spacing:.06em;color:var(--mu)}
.s3 .shots{display:flex;gap:20px;overflow-x:auto;scroll-snap-type:x mandatory;margin-top:56px;padding:6px 2px 22px;scrollbar-color:var(--gold) transparent;scrollbar-width:thin}
.s3 .shot{flex:0 0 min(264px,78%);scroll-snap-align:start;margin:0;background:var(--w);border-top:4px solid var(--gold);border-radius:0 0 var(--r) var(--r);box-shadow:0 0 0 1px #E6E0CC;padding:10px 10px 0}
.s3 .shot img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:4px}
.s3 .shot figcaption{padding:14px 4px 16px;font:700 13px/1.4 Montserrat,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:var(--g)}
.s3 .collab{background:var(--st)}
.s3 .flow{display:grid;grid-template-columns:repeat(3,1fr);gap:0;margin-top:48px;background:var(--w);border-radius:var(--r);box-shadow:0 0 0 1px #E6E0CC}
.s3 .fl{position:relative;padding:32px 34px}
.s3 .fl+.fl{border-left:1px solid #E6E0CC}
.s3 .fl+.fl::before{content:'';position:absolute;left:-12px;top:36px;width:22px;height:22px;background:var(--w);border-top:1px solid #E6E0CC;border-right:1px solid #E6E0CC;transform:rotate(45deg)}
.s3 .fl em{font:800 34px/1 Montserrat,sans-serif;font-style:normal;color:var(--gi);letter-spacing:-.02em}
.s3 .fl h3{font-size:19px;font-weight:700;margin:14px 0 6px}
.s3 .fl p{font-size:15px;color:var(--mu)}
.s3 .cta{margin-top:40px}
.s3 .contact{padding:96px 0}
.s3 .cs{display:grid;grid-template-columns:1.2fr 6px .8fr;border-radius:var(--r);overflow:hidden;box-shadow:0 40px 70px -40px rgba(14,41,34,.6)}
.s3 .cs .gbar{background:linear-gradient(180deg,#F7E3A0,#D4AF37 50%,#AA820A)}
.s3 .cs .l{padding:60px 56px;background:radial-gradient(500px 300px at 0% 0%,rgba(212,175,55,.12),transparent 70%),linear-gradient(160deg,#203B32,#16362D 60%,#0E2922);color:var(--soft)}
.s3 .cs .l .k{color:var(--gb)}
.s3 .cs .l .h2{color:var(--w)}
.s3 .cs .l p.tg{margin-top:12px}
.s3 .clist{margin-top:34px;display:grid;grid-template-columns:1fr 1fr;gap:12px}
.s3 .clist a{display:flex;align-items:center;gap:14px;padding:14px;border-radius:var(--r);text-decoration:none;background:rgba(255,255,255,.05);box-shadow:inset 0 0 0 1px rgba(242,210,122,.22);transition:box-shadow .25s,background .25s;min-width:0;min-height:44px}
.s3 .clist a:hover{background:rgba(255,255,255,.09);box-shadow:inset 0 0 0 1px rgba(242,210,122,.6)}
.s3 .clist .ic{flex:none;color:var(--gb)}
.s3 .clist small{display:block;font:700 13px/1.3 Montserrat,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--gb)}
.s3 .clist b{display:block;font-size:15px;font-weight:600;color:var(--cr);overflow-wrap:anywhere}
.s3 .clist span{min-width:0}
.s3 .cs .r{padding:60px 48px;background:var(--cr);display:flex;flex-direction:column;justify-content:center}
.s3 .cs .r img{width:96px;height:96px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 3px var(--gold)}
.s3 .cs .r .k{margin-top:30px;display:flex;align-items:center;gap:10px}
.s3 .cs .r .k .ic{color:var(--gi)}
.s3 .cs .r ul{margin-top:12px}
.s3 .cs .r li{font:800 30px/1.35 Montserrat,sans-serif;letter-spacing:-.01em;color:var(--g)}
.s3 .cs .r .web{margin-top:24px;font-weight:600;color:var(--mu)}
.s3 .foot{background:var(--gd);color:#D6D1BF;border-top:5px solid var(--gold);padding:56px 0 28px}
.s3 .fg{display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:48px}
.s3 .fb{display:flex;align-items:center;gap:14px}
.s3 .fb img{flex:none;width:60px;height:60px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 2px var(--gold)}
.s3 .fb b{display:block;font:800 16px/1.2 Montserrat,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--w)}
.s3 .fb span{display:block;font-size:14px;color:var(--gb);margin-top:4px}
.s3 .fg p.t{margin-top:18px;font-size:15px}
.s3 .fg h4{margin:0 0 12px;font:700 13px/1.4 Montserrat,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--gb)}
.s3 .fg a{display:flex;align-items:center;gap:10px;min-height:44px;text-decoration:none;font-size:15px}
.s3 .fg a .ic,.s3 .fg li .ic{flex:none;color:var(--gb)}
.s3 .fg a:hover{color:var(--gb)}
.s3 .fg li{display:flex;align-items:center;gap:10px;padding:8px 0;font-size:15px}
.s3 .legal{margin-top:40px;padding-top:22px;border-top:1px solid rgba(242,210,122,.2);display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;font-size:13px;letter-spacing:.04em;color:#BAB5A3}
.s3 .legal ul{display:flex;flex-wrap:wrap;gap:6px 22px}
@media (max-width:1180px){
  .s3 .nav{display:none}
  .s3 .menu{display:block}
  .s3 .exp{grid-template-columns:1fr;max-width:820px;margin-inline:auto}
  .s3 .exp img{height:auto;aspect-ratio:3/2}
  .s3 .exp .tx{border-left:0;border-top:5px solid var(--gold)}
}
@media (max-width:960px){
  .s3 .hero{grid-template-columns:1fr;min-height:0}
  .s3 .hl{padding:64px 20px 72px}
  .s3 .hl .in{margin:0 auto;width:min(640px,100%)}
  .s3 .hr{padding:48px 20px 84px}
  .s3 .hr img,.s3 .stamp{width:min(420px,100%)}
  .s3 .pf{margin:0 auto 30px}
  .s3 .hr::before{left:0;right:0;top:0;bottom:auto;width:auto;height:8px;background:linear-gradient(90deg,#F7E3A0,#D4AF37 50%,#AA820A)}
  .s3 .stats{margin-top:-40px;background:linear-gradient(180deg,transparent 40px,#F8F5E9 40px)}
  .s3 .hg,.s3 .cg,.s3 .pg,.s3 .ag,.s3 .hsplit{grid-template-columns:1fr;gap:48px}
  .s3 .hsplit{gap:16px}
  .s3 .durb{justify-self:start}
  .s3 .grid3{grid-template-columns:1fr 1fr}
  .s3 .collab .grid3{grid-template-columns:repeat(3,1fr);gap:16px}
  .s3 .collab .card{padding:28px 22px 24px}
  .s3 .sys{grid-template-columns:1fr}
  .s3 .sy+.sy{border-left:0;border-top:1px solid rgba(242,210,122,.25)}
  .s3 .split,.s3 .cs{grid-template-columns:1fr}
  .s3 .split .gbar,.s3 .cs .gbar{height:6px;background:linear-gradient(90deg,#F7E3A0,#D4AF37 50%,#AA820A)}
  .s3 .rv{grid-template-columns:1fr}
  .s3 .rv .qa{border-right:0;border-bottom:6px solid var(--gold);flex-direction:row;align-items:center;padding:24px 28px}
  .s3 .fg{grid-template-columns:1fr 1fr}
  .s3 .fg>div:first-child{grid-column:1/-1}
  .s3 .ph{max-width:480px}
}
@media (max-width:760px){
  .s3{font-size:16px}
  .s3 .sec,.s3 .contact{padding:60px 0}
  .s3 .helps{padding-top:64px}
  .s3 .hdr,.s3 .hsplit{margin-bottom:36px}
  .s3 .stats .in{grid-template-columns:1fr}
  .s3 .st{padding:20px 22px}
  .s3 .st+.st{border-left:0;border-top:1px solid #E6E0CC}
  .s3 .st strong{font-size:32px}
  .s3 .bens{grid-template-columns:1fr}
  .s3 .grid3,.s3 .collab .grid3{grid-template-columns:1fr}
  .s3 .stepper{grid-template-columns:1fr;gap:28px}
  .s3 .stepper::before{top:30px;bottom:30px;left:30px;right:auto;width:3px;height:auto;background:linear-gradient(180deg,var(--gold),#E8D48C)}
  .s3 .sp{display:grid;grid-template-columns:62px 1fr;gap:0 20px}
  .s3 .sp h3{margin-top:4px}
  .s3 .sp p{grid-column:2}
  .s3 .exp .tx,.s3 .split .l,.s3 .split .r,.s3 .cs .l,.s3 .cs .r{padding:36px 24px}
  .s3 .hl4{grid-template-columns:1fr}
  .s3 .prow{grid-template-columns:1fr;padding:28px 22px 24px 28px}
  .s3 .prow .pr{text-align:left;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px}
  .s3 .prow .pr .btn{margin-top:0}
  .s3 .creds{grid-template-columns:1fr}
  .s3 .rv blockquote{padding:32px 24px}
  .s3 .flow{grid-template-columns:1fr}
  .s3 .fl+.fl{border-left:0;border-top:1px solid #E6E0CC}
  .s3 .fl+.fl::before{left:34px;top:-12px;transform:rotate(135deg)}
  .s3 .clist{grid-template-columns:1fr}
  .s3 .clist a{padding:12px;gap:12px}
  .s3 .fg{grid-template-columns:1fr}
  .s3 .legal{flex-direction:column}
  .s3 .pf{margin:0 auto 20px;width:min(320px,100% - 20px,78vw)}
  .s3 .pf::before{right:-20px;bottom:-20px}
  .s3 .pf::after{left:-10px}
  .s3 .ph{margin:0 0 20px 20px}
  .s3 .ph::before{left:-20px;top:20px;right:20px;bottom:-20px}
  .s3 .ph .note{margin:0 20px -20px -20px}
  .s3 .wimg::after{right:-8px;top:-8px;width:80px;height:80px}
}
@media (max-width:560px){
  .s3 .hd{height:72px;gap:12px}
  .s3 .hd>.btn{display:none}
  .s3 .brand{padding-right:20px;gap:10px}
  .s3 .brand img{width:42px;height:42px}
  .s3 .brand b{font-size:14px;letter-spacing:.05em}
  .s3 .brand small{font-size:13px}
  .s3 .acts .btn{flex:1 1 100%}
  .s3 .stamp{padding:14px 18px}
  .s3 .cs .r li{font-size:26px}
  .s3 .brand small{letter-spacing:0}
  .s3 .cs .l{padding:32px 20px}
  .s3 .btn{white-space:normal;text-align:center;line-height:1.25;padding:12px 22px}
}
`,
  html: function (C, I) {
    var wa = 'href="' + C.whatsapp + '" target="_blank" rel="noopener"';
    var ig = 'href="' + C.instagramUrl + '" target="_blank" rel="noopener"';
    var P = C.photos;
    var two = function (n) { return (n < 10 ? '0' : '') + n; };
    var hdr = function (k, t, d) { return '<div class="hdr"><span class="bar" aria-hidden="true"></span><p class="k">' + k + '</p><h2 class="h2">' + t + '</h2>' + (d ? '<p class="d">' + d + '</p>' : '') + '</div>'; };
    var nav = [['s3-helps', 'Benefits'], ['s3-specialities', 'Specialities'], ['s3-cst', 'CST'], ['s3-session', 'Session'], ['s3-pricing', 'Pricing'], ['s3-about', 'About']];
    var logo = '<img src="' + C.logo + '" alt="CST with Narayni logo" width="600" height="600" loading="lazy">';
    var pr = C.pricing.items;
    return '<div class="s3">' +
    '<header class="top"><div class="wrap hd">' +
      '<a class="brand" href="#s3-top">' + logo + '<span><b>' + C.brand + '</b><small>' + C.role + '</small></span></a>' +
      '<nav class="nav" aria-label="Main">' + nav.map(function (n) { return '<a href="#' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<a class="btn btn-g" ' + wa + '>Book now</a>' +
      '<details class="menu" data-menu><summary aria-label="Open menu"><i></i></summary><div class="panel">' +
        nav.map(function (n) { return '<a href="#' + n[0] + '">' + n[1] + '</a>'; }).join('') + '<a href="#s3-stories">Stories</a><a href="#s3-contact">Contact</a><a class="btn btn-g" ' + wa + '>Book now</a></div></details>' +
    '</div></header>' +

    '<section class="hero" id="s3-top">' +
      '<div class="hl"><div class="in"><p class="k">' + C.role + '</p>' +
        '<h1>' + C.hero.t1 + ' <span>' + C.hero.t2 + '</span></h1>' +
        '<p class="d">' + C.hero.desc + '</p>' +
        '<div class="acts"><a class="btn btn-gold" ' + wa + '>' + I('whatsapp', 18) + 'Book a session</a><a class="btn btn-line" href="#s3-cst">How CST works</a></div>' +
        '<div class="locs">' + I('pin', 18) + C.locations.map(function (l) { return '<span>' + l + '</span>'; }).join('') + '</div>' +
      '</div></div>' +
      '<div class="hr"><img src="' + P[3].src + '" alt="' + P[3].alt + '" width="683" height="1024" style="object-position:' + P[3].pos + '" loading="lazy">' +
        '<div class="stamp"><b>' + C.subtitle + '</b><span>' + C.tagline + '</span></div></div>' +
    '</section>' +

    '<div class="stats"><div class="wrap"><div class="in">' + C.stats.map(function (s, i) {
      return '<div class="st"><span class="sq">' + I(['calendar', 'checkCircle', 'leaf'][i], 26) + '</span><div><strong>' + s.v + '</strong><span>' + s.l + '</span></div></div>';
    }).join('') + '</div></div></div>' +

    '<section class="sec helps" id="s3-helps"><div class="wrap hg">' +
      '<div>' + hdr('How CST Helps', 'Gentle work, <span>real relief</span>') +
        '<div class="bens">' + C.cst.benefits.map(function (b, i) { return '<div class="ben"><em>' + two(i + 1) + '</em><p>' + b + '</p></div>'; }).join('') + '</div>' +
        '<div class="chips">' + C.cst.chips.map(function (c) { return '<span class="chip">' + I('check', 16, 2.2) + c + '</span>'; }).join('') + '</div></div>' +
      '<div class="ph"><img src="' + P[4].src + '" alt="' + P[4].alt + '" width="683" height="1024" style="object-position:' + P[4].pos + '" loading="lazy"><div class="note"><b>Safe for every age</b>' + C.cst.note + '</div></div>' +
    '</div></section>' +

    '<section class="sec" id="s3-specialities"><div class="wrap">' +
      '<div class="hsplit"><div><span class="bar" aria-hidden="true"></span><p class="k">How We Can Help You</p><h2 class="h2">' + C.specialties.title + '</h2></div><p>' + C.specialties.desc + '</p></div>' +
      '<div class="grid3">' + C.specialties.items.map(function (s, i) {
        return '<article class="card"><div class="tp"><span class="sqi">' + I(s.icon, 28, 1.6) + '</span><span class="n">' + two(i + 1) + '</span></div><h3>' + s.t + '</h3><p>' + s.d + '</p></article>';
      }).join('') + '</div>' +
    '</div></section>' +

    '<section class="sec cst" id="s3-cst"><div class="wrap">' +
      '<div class="cg"><div>' + hdr('The Therapy', C.cst.title) + '<p class="lead">' + C.cst.p1 + '</p><p>' + C.cst.p2 + '</p></div>' +
        '<div class="wimg"><img src="' + P[1].src + '" alt="' + P[1].alt + '" width="1024" height="683" style="object-position:' + P[1].pos + '" loading="lazy"></div></div>' +
      '<div class="sys">' + C.cst.systems.map(function (s, i) {
        return '<article class="sy"><div class="row"><em>' + two(i + 1) + '</em>' + I(['nerve', 'drop', 'web'][i], 32, 1.4) + '</div><h3>' + s.t + '</h3><p>' + s.d + '</p></article>';
      }).join('') + '</div>' +
    '</div></section>' +

    '<section class="sec" id="s3-session"><div class="wrap">' +
      '<div class="hsplit"><div><span class="bar" aria-hidden="true"></span><p class="k">What to Expect</p><h2 class="h2">Three steps to <span>release</span></h2></div><span class="durb">' + I('clock', 20) + C.session.duration + '</span></div>' +
      '<ol class="stepper">' + C.session.steps.map(function (s, i) { return '<li class="sp"><span class="num">' + two(i + 1) + '</span><h3>' + s.t + '</h3><p>' + s.d + '</p></li>'; }).join('') + '</ol>' +
      '<div class="exp"><div class="tx"><p class="k">In the room</p><h3>Calm, clean and softly lit</h3><p>' + C.session.expect + '</p><a class="btn btn-g" ' + wa + '>' + I('calendar', 18) + 'Book your session</a></div>' +
        '<img src="' + P[0].src + '" alt="' + P[0].alt + '" width="1024" height="683" style="object-position:' + P[0].pos + '" loading="lazy"></div>' +
    '</div></section>' +

    '<section class="sec couns" id="s3-counselling"><div class="wrap"><div class="split">' +
      '<div class="l"><span class="bar" aria-hidden="true"></span><p class="k">Online · One to One</p><h2 class="h2">' + C.counselling.title + '</h2><p>' + C.counselling.p1 + '</p><p>' + C.counselling.p2 + '</p>' +
        '<a class="btn btn-g" ' + wa + '>' + I('video', 18) + 'Ask about counselling</a></div>' +
      '<div class="gbar" aria-hidden="true"></div>' +
      '<div class="r"><h4>Sessions can help with</h4><ul class="hl4">' + C.counselling.helps.map(function (h) { return '<li>' + h + '</li>'; }).join('') + '</ul>' +
        '<h4>How it works</h4><ul class="feat">' + C.counselling.features.map(function (f, i) { return '<li>' + I(['video', 'shield', 'heart'][i], 20) + f + '</li>'; }).join('') + '</ul></div>' +
    '</div></div></section>' +

    '<section class="sec" id="s3-pricing"><div class="wrap pg">' +
      '<div>' + hdr('Sessions & Fees', 'Clear, <span>simple</span> pricing') + '<p class="pnote">' + C.pricing.note + '</p>' +
        '<div class="home"><h3>' + I('home', 22) + C.pricing.home.t + '</h3><p>' + C.pricing.home.d + '</p><ul>' + C.pricing.home.pts.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div></div>' +
      '<div>' + pr.map(function (p, i) {
        return '<article class="prow' + (i === 1 ? ' dk' : '') + '">' + (p.tag ? '<span class="tg">' + p.tag + '</span>' : '') +
          '<div><h3>' + p.t + '</h3>' + (p.sub ? '<span class="sb">' + p.sub + '</span>' : '') + '<p>' + p.d + '</p></div>' +
          '<div class="pr"><strong>' + p.p + '</strong><a class="btn ' + (i === 1 ? 'btn-gold' : 'btn-g') + '" ' + wa + '>' + p.cta + '</a></div></article>';
      }).join('') + '</div>' +
    '</div></section>' +

    '<section class="sec about" id="s3-about"><div class="wrap ag">' +
      '<div class="pf"><img src="' + C.about.photo + '" alt="' + C.about.photoAlt + '" width="746" height="734" loading="lazy"></div>' +
      '<div>' + hdr('Meet Narayni', C.about.title) + '<p>' + C.about.bio + '</p><blockquote class="qt">' + C.about.quote + '</blockquote>' +
        '<ul class="creds">' + C.about.creds.map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul>' +
        '<p class="pac">' + I('shield', 22) + C.pacific + '</p></div>' +
    '</div></section>' +

    '<section class="sec" id="s3-stories"><div class="wrap">' +
      hdr('Client Stories', 'What clients <span>tell us</span>') +
      '<figure class="rv"><div class="qa">' + I('quote', 44, 1.3) + '<b>Written review</b></div><blockquote>' + C.review.q + '<cite>' + C.review.who + '</cite></blockquote></figure>' +
      '<div class="shots" role="list" aria-label="Client messages">' + C.reviewImgs.map(function (r) {
        return '<figure class="shot" role="listitem"><img src="' + r.src + '" alt="' + r.alt + '" width="600" height="600" loading="lazy"><figcaption>' + r.t + '</figcaption></figure>';
      }).join('') + '</div>' +
    '</div></section>' +

    '<section class="sec collab" id="s3-collab"><div class="wrap">' +
      '<div class="hsplit"><div><span class="bar" aria-hidden="true"></span><p class="k">Partnerships</p><h2 class="h2">' + C.collab.title + '</h2></div><p>' + C.collab.desc + '</p></div>' +
      '<div class="grid3">' + C.collab.main.map(function (m, i) {
        return '<article class="card"><div class="tp"><span class="sqi">' + I(['users', 'building', 'handshake'][i], 28) + '</span><span class="n">' + two(i + 1) + '</span></div><h3>' + m.t + '</h3><p>' + m.d + '</p></article>';
      }).join('') + '</div>' +
      '<div class="flow">' + C.collab.steps.map(function (s, i) { return '<div class="fl"><em>' + two(i + 1) + '</em><h3>' + s.t + '</h3><p>' + s.d + '</p></div>'; }).join('') + '</div>' +
      '<div class="cta"><a class="btn btn-g" ' + wa + '>' + I('handshake', 18) + 'Start a conversation</a></div>' +
    '</div></section>' +

    '<section class="contact" id="s3-contact"><div class="wrap"><div class="cs">' +
      '<div class="l"><span class="bar" aria-hidden="true"></span><p class="k">Get in Touch</p><h2 class="h2">Book a session with Narayni</h2><p class="tg">' + C.tagline + ' ' + C.subtitle + '.</p>' +
        '<div class="acts"><a class="btn btn-gold" ' + wa + '>' + I('whatsapp', 18) + 'WhatsApp</a><a class="btn btn-line" href="' + C.tel + '">' + I('phone', 18) + 'Call</a></div>' +
        '<div class="clist">' +
          '<a href="' + C.tel + '">' + I('phone', 20) + '<span><small>Phone</small><b>' + C.phone + '</b></span></a>' +
          '<a ' + wa + '>' + I('whatsapp', 20) + '<span><small>WhatsApp</small><b>' + C.phone + '</b></span></a>' +
          '<a href="' + C.mailto + '">' + I('mail', 20) + '<span><small>Email</small><b>' + C.email + '</b></span></a>' +
          '<a ' + ig + '>' + I('instagram', 20) + '<span><small>Instagram</small><b>' + C.instagram + '</b></span></a>' +
        '</div></div>' +
      '<div class="gbar" aria-hidden="true"></div>' +
      '<div class="r">' + logo + '<p class="k">' + I('pin', 18) + 'Locations</p><ul>' + C.locations.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul><p class="web">' + C.web + '</p></div>' +
    '</div></div></section>' +

    '<footer class="foot"><div class="wrap"><div class="fg">' +
      '<div><div class="fb">' + logo + '<div><b>' + C.brand + '</b><span>' + C.title + '</span></div></div><p class="t">' + C.pacific + '</p></div>' +
      '<div><h4>Contact</h4><a href="' + C.tel + '">' + I('phone', 18) + C.phone + '</a><a ' + wa + '>' + I('whatsapp', 18) + 'WhatsApp</a><a href="' + C.mailto + '">' + I('mail', 18) + C.email + '</a><a ' + ig + '>' + I('instagram', 18) + C.instagram + '</a></div>' +
      '<div><h4>Locations</h4><ul>' + C.locations.map(function (l) { return '<li>' + I('pin', 18) + l + '</li>'; }).join('') + '</ul></div>' +
    '</div><div class="legal"><ul>' + C.policies.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul><span>© 2026 CST with Narayni</span></div></div></footer>' +
    '</div>';
  }
};
