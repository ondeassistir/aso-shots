// Glass Pills alternative: loaded by set.html / ipad.html when ?style=glass.
// Restyles the Glow Night layout (purple gradient panels, faded headline, white-outlined tilted phones)
// and adds glass pills. Positions are fractions of the panel: [side, y, label].
(function(){
const L=new URLSearchParams(location.search).get('lang')||'pt';
document.head.insertAdjacentHTML('beforeend',`<style>
.panel{background:radial-gradient(95% 42% at 50% 16%,#8d5cf5 0%,#5b24c9 55%,#3d118a 100%)!important}
.glow{display:none}
.panel .abs[style*="rgba(7,4,13"]{background:linear-gradient(180deg,rgba(61,17,138,0) 0%,rgba(61,17,138,.9) 55%,#3d118a 100%)!important}
.small{font-weight:600!important;color:#fff!important;letter-spacing:-1.2px!important}
.big{font-weight:600!important;filter:drop-shadow(0 6px 14px rgba(30,0,80,.35))!important;letter-spacing:-1.6px!important;
  background:linear-gradient(180deg,#fff 30%,#d4bfff 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.sub{color:#e3d6ff!important}
.phone{background:#0d0a14!important;box-shadow:0 0 0 1.5px #fff,0 40px 70px rgba(20,0,60,.55)!important;transform:perspective(1400px) rotateY(-7deg) rotateX(5deg)}
.phone.back{filter:brightness(.8)!important}
.card{box-shadow:0 0 0 1.5px rgba(255,255,255,.9),0 18px 40px rgba(25,0,80,.5)!important}
.card.lime{box-shadow:0 0 0 2.5px #fff,0 0 30px rgba(255,255,255,.4),0 18px 40px rgba(25,0,80,.5)!important}
.gpill{position:absolute;display:flex;align-items:center;gap:.45em;padding:.6em 1.05em;border-radius:999px;font-weight:600;white-space:nowrap;color:#fff;z-index:5;
  background:linear-gradient(180deg,rgba(190,160,255,.6),rgba(120,70,230,.5));border:1.5px solid rgba(225,205,255,.75);
  box-shadow:inset 0 2px 6px rgba(255,255,255,.45),0 10px 22px rgba(30,0,90,.35);backdrop-filter:blur(8px)}
.gpill i{width:.6em;height:.6em;border-radius:50%;display:inline-block}
</style>`);
const G='#21c45d',Y='#f5c542',LI='#c8ff00',V='#e0d0ff',R='#ff5a5a';
const P={pt:[[['l',.40,'Grátis',G],['r',.48,'Streaming',LI],['l',.56,'TV paga',Y]],
             [['r',.47,'Ao vivo',R],['l',.56,'Grátis',G]],
             [['r',.50,'xG',LI],['l',.86,'Escalações',V]],
             [['r',.42,'NBA',Y],['r',.64,'Fórmula 1',R],['l',.92,'NFL',LI]],
             [['l',.45,'Brasileirão',G],['r',.74,'Champions',V]],
             [['l',.56,'Times',LI],['r',.66,'Partidas',V]]],
         en:[[['l',.40,'Free',G],['r',.48,'Streaming',LI],['l',.56,'Pay TV',Y]],
             [['r',.47,'Live',R],['l',.56,'Free',G]],
             [['r',.50,'xG',LI],['l',.86,'Line-ups',V]],
             [['r',.42,'NBA',Y],['r',.64,'Formula 1',R],['l',.92,'NFL',LI]],
             [['l',.45,'Brasileirão',G],['r',.74,'Champions',V]],
             [['l',.56,'Teams',LI],['r',.66,'Matches',V]]]}[L];
window.addGlassPills=()=>document.querySelectorAll('.panel').forEach((pan,i)=>{
  const w=pan.offsetWidth,h=pan.offsetHeight,fs=Math.round(19*w/440);
  (P[i]||[]).forEach(([side,y,t,c],j)=>pan.insertAdjacentHTML('beforeend',
    `<div class="gpill" style="font-size:${fs}px;${side=='l'?'left':'right'}:${Math.round(w*.03)}px;top:${Math.round(h*y)}px;transform:rotate(${side=='l'?-3:3}deg)"><i style="background:${c}"></i>${t}</div>`))});
})();
