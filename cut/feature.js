/* The composited feature cut. All drawings are original schematics, not source imagery. */
(() => {
 const H = window.HEDirector;
 const G = (cls, html) => `<g class="${cls}">${html}</g>`;
 const L = (d, cls="f-ink") => `<path class="f-line ${cls}" d="${d}" pathLength="1"/>`;
 const R = (x,y,w,h,cls="f-paper") => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
 const C = (x,y,r,cls="f-node") => `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}"/>`;
 const P = (pts,cls) => `<polygon class="${cls}" points="${pts}"/>`;
 const label = (x,y,s) => `<text class="f-label" x="${x}" y="${y}">${s}</text>`;
 const end = (x,y,s) => `<text class="f-end" x="${x}" y="${y}">${s}</text>`;
 const grid = (x,y,n,m,g=15) => Array.from({length:n*m},(_,i)=>R(x+(i%n)*g,y+Math.floor(i/n)*g,4,4,'f-dot')).join('');
 const corners = L("M22 68V48H43M798 48H818V68M22 312V332H43M798 332H818V312","f-reg");
 const frames=[];
 const scene=(key,short,event,type,name,note,draw)=>frames.push({key,short,event,type,name,note,draw:corners+draw,film:true});
 scene("lab","实验","Google 湿实验闭环智能体","01 / WET LAB","实验台回信",
  "Google 报告：受控实验中，机器人测到的结果回到系统，左右下一轮选择。画面只表现反馈，不是实验步骤。",
  label(42,31,"01 / PLAN") + label(331,31,"02 / BENCH") + label(642,31,"03 / RETURN")
  + G("beat-a f-sheet",R(55,91,164,184)+grid(72,114,8,6,15)+L("M72 223H193M72 246H162","f-reg"))
  + G("beat-a",L("M221 183H320","f-draw f-accent"))
  + G("beat-b f-labhead",R(343,76,169,18,"f-heavy")+L("M425 92V159L418 181H432L425 159","f-ink")+L("M354 223V257H496V223","f-ink")+grid(369,216,9,3,14)+C(425,204,7,"f-fill"))
  + G("beat-c f-stamp",R(584,87,201,172)+L("M600 241H765M600 241V106","f-reg")+L("M606 220L626 211L648 216L670 184L691 196L715 152L737 158L761 121","f-accent f-draw")+C(761,121,6,"f-fill"))
  + G("beat-c",L("M767 273V302H111V281","f-accent f-draw")+P("111,268 101,282 121,282","f-fill")+end(309,366,"结果回来，下一轮才开始")));
 const city = [
  "46,247 46,142 119,110 119,230","119,230 119,110 175,131 175,218","200,213 200,112 252,84 252,207","252,207 252,84 319,116 319,200",
  "527,204 527,120 604,95 604,217","604,217 604,95 624,112 624,224","651,237 651,142 723,105 723,252","723,252 723,105 783,136 783,264"
 ];
 scene("world","世界","Genie 4 实时交互世界模型","02 / GENERATED WORLD","这一帧之后，是你走进去的",
  "Genie 4 是可实时操纵的生成环境，不是预先剪好的视频；研究预览仍有长时一致性的限制。",
  label(41,31,"SCENE 01 / THE FRAME") + label(635,31,"LIVE INPUT")
  + G("beat-a f-sheet",R(45,55,748,243)+C(415,137,54,"f-ghost")+L("M45 194H793","f-reg"))
  + G("beat-b f-world",city.map((p,i)=>P(p,i%2?'f-ghost':'f-mass')).join('')+L("M45 272L415 180L794 271M110 306L415 180L724 306M288 306L415 180L547 306M45 274H793M67 251H775M121 229H723M240 207H587","f-accent f-draw"))
  + G("beat-c f-player",L("M415 280V217L404 233M415 217L426 233","f-accent")+L("M376 249V277H404M456 249V277H428","f-ink")+end(53,365,"画面不再只是被播放")));
 const binary = ["1011 0100","1100 1001","0100 1010","1001 1000","0011 0010","0110 1110"];
 scene("signal","证明","AlphaProof Code 在机器码层验证 Signal 协议","03 / MACHINE-CHECKED","证明压到机器码那一层",
  "DeepMind 公布的结果针对指定实现和声明的安全性质，不等于整个 Signal 应用都经过验证。",
  label(41,31,"IMPLEMENTATION") + label(616,31,"CHECKED PROPERTIES")
  + G("beat-a f-sheet",binary.map((v,i)=>label(73,105+i*33,v)+L(`M70 ${114+i*33}H219`,"f-reg")).join(""))
  + G("beat-b f-signal",L("M222 100C330 100 341 177 419 177S517 102 601 102M222 166C310 166 324 204 419 204S518 156 601 156M222 226C327 226 309 231 419 231S524 210 601 210M222 260C325 260 344 253 419 253S516 264 601 264","f-accent f-draw")+R(376,133,89,145,"f-outline"))
  + G("beat-c f-stamp",[102,156,210,264].map(y=>R(607,y-19,171,39)+L(`M621 ${y}l12 11l22 -23`,"f-accent")+L(`M669 ${y}h92`,"f-ink")).join("")+end(41,367,"证明够得到二进制；不是给整款应用盖章")));
 const blocks = [[90,87,99,56],[204,87,98,56],[90,157,51,79],[153,157,81,79],[247,157,55,79],[90,250,212,29]];
 const chip=(dx)=>blocks.map(([x,y,w,h],i)=>R(x+dx,y,w,h,i===3?"f-active":"f-outline")).join("");
 scene("chip","硅片","OpenAI 模型改进 AMD 旗舰 GPU 设计","04 / INTO THE CHIP","一块已经优化过的芯片",
  "据 OpenAI，模型提出的部分改动进入 AMD 送制造的设计；这不是零售 GPU 的实测提速。",
  label(41,31,"EXISTING IP") + label(518,31,"DESIGN SENT FOR FAB")
  + G("beat-a f-sheet",R(65,68,261,231)+chip(0)+grid(111,106,6,2))
  + G("beat-b f-chipwire",L("M326 197H356L386 156H457L486 197H517M235 185H371L403 206H517M235 206H373L402 237H517","f-accent f-draw")+P("485,188 500,197 485,206","f-fill"))
  + G("beat-c f-stamp",R(506,68,261,231)+chip(441)+R(594,157,56,63,"f-heavy")+L("M621 220V246H684V218","f-accent f-draw")+grid(552,106,6,2)+end(41,368,"有些建议没有停留在纸上")));
 const hex=(x,y,r)=>Array.from({length:6},(_,i)=>[x+r*Math.cos(i*Math.PI/3),y+r*Math.sin(i*Math.PI/3)].map(v=>Math.round(v)).join(",")).join(" ");
 const lattice=(x,y,cls)=>[[0,0],[64,0],[-64,0],[32,55],[-32,55],[32,-55],[-32,-55]].map(([u,v])=>P(hex(x+u,y+v,36),cls)+C(x+u,y+v,3,"f-fill")).join("");
 scene("mof","造物","MOFGen 做出并合成四种「AI 构想」的金属有机框架","05 / THE MATERIAL","图纸变成晶体",
  "人类实验团队合成并表征了四种模型提出的金属有机框架。图案不是实验晶体的结构或衍射数据。",
  label(41,31,"SEARCH SPACE")+label(319,31,"CANDIDATES")+label(628,31,"LAB EVIDENCE")
  + G("beat-a f-particles",Array.from({length:36},(_,i)=>C(65+(i*79)%193,83+(i*53)%199,2+i%3,i%5===0?"f-fill":"f-node")).join(""))
  + G("beat-b f-lattice",lattice(413,185,"f-outline")+L("M262 184H295M531 184H575","f-accent f-draw"))
  + G("beat-c f-stamp",[0,1,2,3].map(i=>{const x=601+(i%2)*94,y=95+Math.floor(i/2)*106;return R(x,y,78,88)+P(hex(x+39,y+38,23),"f-ghost")+C(x+39,y+38,8,"f-fill")+L(`M${x+18} ${y+70}h42`,"f-ink")}).join("")+end(41,367,"最后一关不在屏幕里")));
 scene("riemann","黎曼","黎曼猜想与 GRH 的 Lean 证明获社区核验","06 / EPOCH · 1859–2026","终于核过的那条半线",
  "独立检查器复核了经典黎曼猜想与 Dirichlet L 函数版 GRH 的形式化。点阵仅是临界线的隐喻，未绘制真实零点。",
  label(41,31,"1859 / A CONJECTURE")+label(572,31,"2026 / INDEPENDENT REPLAY")
  + G("beat-a f-sheet",L("M82 176H758M273 68V303M421 68V303M570 68V303","f-reg")
    +Array.from({length:18},(_,i)=>C(171+(i*103)%492,78+(i*61)%204,2+i%4,"f-node")).join(""))
  + G("beat-b f-fold",R(390,63,62,238,"f-paper")+L("M421 67V303","f-accent f-draw")
    +[98,127,155,191,221,260,283].map(y=>C(421,y,5,"f-fill")).join("")
    + L("M367 174H246M472 174H598","f-reg"))
  + G("beat-c f-stamp",'<text class="f-hero" x="641" y="228" text-anchor="middle">½</text>'+label(580,257,"CRITICAL LINE")+end(41,369,"这不是又一次宣布。这一次，独立检查器也走到了尽头。")));
 scene("game","通关","Lumine 2 宣布打通现代 3A 游戏完整主线并开放权重","07 / END CREDITS","它不是只玩了一个关卡",
  "研究者报告，仅凭画面与通用键鼠输入，Lumine 2 跑完多个现代游戏的主线；通关成绩是作者报告，非独立测评。",
  label(41,31,"PIXELS IN")+label(656,31,"END CREDITS")
  + G("beat-a f-sheet",R(42,82,752,188)+[231,420,609].map(x=>L(`M${x} 82V270`,"f-reg")).join("")+P("52,223 124,123 211,223","f-ghost")+R(247,119,47,104,"f-mass")+R(302,140,51,83,"f-heavy")+R(367,103,32,120,"f-mass")+P("433,220 468,128 518,204 558,147 601,220","f-ghost")+L("M624 124H773M624 152H742M624 180H765M624 207H718","f-reg"))
  + G("beat-b f-game",L("M72 249L146 178L249 249L330 188L445 242L547 191L648 242L765 231","f-accent f-draw")+C(765,231,8,"f-fill"))
  + G("beat-c f-stamp",R(41,290,751,24,"f-ghost")+R(44,293,745,18,"f-heavy")+end(41,368,"从第一帧，走到演职员表")));
 const sphere=(x,warped)=>`<circle class="f-outline" cx="${x}" cy="185" r="89"/>`+(warped
  ? L(`M${x} 96c-41 46 68 42 20 91s-53 57 -20 87m-89 -89c48 -43 72 25 108 3s53 -24 70 -3`,"f-accent")
  : `<ellipse class="f-outline" cx="${x}" cy="185" rx="37" ry="89"/><ellipse class="f-outline" cx="${x}" cy="185" rx="89" ry="29"/>`);
 scene("sphere","四维","宣布证伪四维光滑庞加莱猜想（OpenAI）","08 / EPOCH · FOUR DIMENSIONS","同一个外形，不是同一种光滑",
  "两套独立开发通过复跑，核心存在陈述对齐。图形是概念隐喻，不覆盖手稿的其他结论。",
  label(41,31,"TOPOLOGY / SAME")+label(544,31,"SMOOTH STRUCTURE / ?")
  + G("beat-a f-sheet",sphere(220,false)+sphere(620,false)+L("M72 185H767M220 71V300M620 71V300","f-reg"))
  + G("beat-b f-fold",P("424,61 475,185 424,307 377,185","f-ghost")+L("M424 66V306","f-accent f-draw")+C(424,185,12,"f-fill"))
  + G("beat-c f-sphere",C(620,185,88,"f-paper")+sphere(620,true)+label(269,316,"SAME OUTLINE")+label(493,316,"DIFFERENT STRUCTURE")+end(41,369,"一个存在命题，改写了这道题的答案")));
 scene("crypto","底座","OpenAI 与 Anthropic 联合宣布未发布模型发现现行互联网密码学弱点","09 / THE FOUNDATION","警报从地基传来",
  "两家公司未公开方法，并称不影响现行 NIST 后量子标准、不构成立即威胁；画面不表示某个具体协议已被攻破。",
  label(41,31,"EXISTING TRUST")+label(586,31,"MIGRATION")
  + G("beat-a f-sheet",[0,1,2].map(i=>R(78+i*30,87+i*45,427-i*60,38,i===2?"f-heavy":"f-ghost")).join("")+R(53,248,491,43,"f-heavy")+grid(83,96,18,2,18))
  + G("beat-b f-fracture",L("M298 70l-23 52 41 38-37 39 29 39-24 53 18 28","f-accent f-draw")+L("M304 276H549L574 229","f-accent f-draw"))
  + G("beat-c f-stamp",R(571,92,222,198)+[118,162,206,250].map(y=>L(`M594 ${y}H766`,"f-ink")).join("")+P("682,125 734,151 720,206 682,235 644,206 630,151","f-ghost")+L("M655 181L674 201L711 160","f-accent")+end(41,367,"未公开的是发现；必须提前做的是迁移")));
 scene("dualroute","双轨","OpenAI 发布 GPT‑6.3 Astra，DeepSeek 开放 1214 权重","10 / TWO ROUTES","一个在继续做，一个能搬回家",
 "持续任务与可下载权重是不同维度的变化；图示不是能力或速度排名。",
 label(42,31,"01 / TWO RELEASES")+label(365,31,"02 / ROUTES")+label(656,31,"03 / CONTROL")
 + G("beat-a f-sheet", R(56,74,729,96)+R(56,187,729,96)+label(75,100,"ASTRA / TASK")+label(75,215,"DEEPSEEK / WEIGHTS"))
 + G("beat-b", L("M194 138H326c35 0 35-35 70-35s35 35 70 35H728","f-accent f-draw")+[231,317,445,568,693].map(x=>C(x,138,5,"f-fill")).join("")+Array.from({length:10},(_,i)=>R(237+i%5*53,226+Math.floor(i/5)*20,41,12,i%3===0?"f-heavy":"f-ghost")).join("")+L("M505 244H632","f-accent f-draw"))
 + G("beat-c f-stamp",R(634,215,102,49,"f-outline")+L("M650 230h70m-70 17h70","f-ink")+C(713,231,3,"f-fill")+G("f-pack-slide",R(647,224,33,11,"f-heavy")+R(653,240,33,11,"f-heavy"))+G("f-pulse-travel",C(706,138,8,"f-fill"))+label(645,158,"TASK CONTINUES")+end(42,367,"可持续执行，和可在本地运行，是两件事。")));
 scene("proofwave","证明潮","宣布证明扩展黎曼猜想、abc 猜想与 Schanuel 猜想等（OpenAI）","11 / INDEPENDENT CHECKS","公告不是验收单",
 "三个层次不能画等号：发表的声明、通过核对的形式化命题，以及手稿中其余尚未核对的主张。最后一轨是强 BSD：从零点阶数，到首个非零系数。",
 label(42,31,"01 / STATEMENT")+label(337,31,"02 / FORMAL TRACE")+label(626,31,"03 / REPLAY")
 + G("beat-a f-sheet",[105,154,203,252].map((y,i)=>R(57,y-19,145,39)+label(73,y+4,["EXTENDED RH","ABC","SCHANUEL","STRONG BSD"][i])).join(""))
 + G("beat-b", [105,154,203,252].map((y,i)=>L("M202 "+y+"H"+(285+i*25)+"l28 -24h70l26 24H588","f-accent f-draw")+C(420+i*18,y,4,"f-fill")).join("")+L("M350 81V263M490 81V263","f-reg"))
 + G("beat-c f-stamp", R(588,78,195,195)+[105,154,203,252].map((y,i)=>G("f-proof-lock f-proof-lock-"+i,L("M618 "+y+"l10 10 19 -21","f-accent")+L("M665 "+y+"h91","f-reg"))).join("")+L("M617 287H708","f-reg")+label(610,311,"OTHER CLAIMS: NOT SHOWN")+end(42,367,"重放的是命题，不是整份手稿")));
 scene("oversight","监督","AI 研究的人工监督开始跟不上","12 / OVERSIGHT","看得见结果，不等于跟得上过程",
 "左侧象征研究工作分支；右侧是发布门槛的政策示意。不是同一项实验，更不是对所有研究的量化。",
 label(42,31,"01 / RESEARCH")+label(358,31,"02 / VISIBILITY")+label(640,31,"03 / RELEASE")
 + G("beat-a f-sheet",R(54,75,731,208)+R(346,91,148,176,"f-ghost")+L("M346 105V91h18m130 14V91h-18M346 253v14h18m130-14v14h-18","f-ink")+C(119,179,13,"f-node"))
 + G("beat-b",L("M132 179H303L351 119H482L533 83H662M303 179H533L581 219H651M303 179l-28 62h137l59-39h61M460 179l51-39h92l47 39","f-accent f-draw")+[119,179,241].map(y=>C(408,y,4,"f-fill")).join(""))
 + G("beat-c f-stamp",G("f-gate-drop",R(653,95,12,174,"f-heavy")+R(673,95,12,174,"f-heavy"))+L("M698 181H752","f-reg")+label(695,212,"PLANNED")+end(42,367,"研究里的监督问题，和产品的发布门槛，需要分别判断。")));

 const coda=H.frames.find(f=>f.key==="coda");
 coda.short="尾声"; coda.film=true;
 coda.draw=corners+label(42,31,"THE PROJECTION IS OVER")+
  G("beat-a f-sheet",R(58,67,722,225)+L("M58 111H780M58 250H780","f-reg")+grid(79,87,34,1,20)+grid(79,269,34,1,20))+
  G("beat-b",L("M95 183H220L252 165L279 202L307 183H604","f-accent f-draw"))+
  G("beat-c f-stamp",C(605,183,7,"f-fill")+L("M631 183H751","f-reg")+end(43,367,"没有最后一个镜头。"));
 H.frames.splice(0,H.frames.length,...frames,coda);
})();
