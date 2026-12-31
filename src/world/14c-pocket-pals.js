
  /* Pocket pals. The boxes are fantasy play objects, independent of the
     venue models and their interaction markers. One pal travels at a time. */
  const palHomes = {
    home:        ["Mochi","bun","#fff2ec",580,432],
    library:     ["Fern","frog","#8ee8a0",627,359],
    princessTwin:["Pop","chick","#ffdc60",307,427],
    seven:       ["Cinnamon","bear","#eba66e",468,401],
    shop:        ["Miso","kitten","#ffb78c",485,353],
    fourall:     ["Fizz","axolotl","#ffc0db",352,392],
    books:       ["Patches","panda","#fff9ee",570,371],
    mill:        ["Ember","fox","#ff8d48",248,391],
    mortys:      ["Scout","pup","#ffda9e",416,394],
    hotel:       ["Cloud","lamb","#f9dbff",527,425],
    oldfirehall: ["Nova","uni","#f4dafa",303,369],
    macgregor:   ["Pebble","penguin","#82b7eb",583,329]
  };
  const palTreats = {
    home:"berries", library:"banana", princessTwin:"sprinkles", seven:"fudge",
    shop:"cream", fourall:"sprinkles", books:"choc", mill:"maple",
    mortys:"banana", hotel:"cream", oldfirehall:"choc", macgregor:"berries"
  };
  function palWish(id) {
    const name=palHomes[id][0];
    return GameAPI.state.palHearts[id]?name+" ♥":name+" loves "+toppings[palTreats[id]].toLowerCase();
  }
  function feedPal(layers) {
    const id=palData().active, hearts=GameAPI.state.palHearts;
    const earned=!hearts[id] && layers.includes(palTreats[id]);
    if (earned) {
      hearts[id]=true;
      GameAPI.save(); renderPals(); confetti();
    }
    palCheer();
    closeKit();
    toast(earned?palHomes[id][0]+" earned a friendship heart!":palWish(id)+"!");
  }
  const palData = () => GameAPI.state.pals;
  const palIcon = (art,cls="") => `<svg class="${cls}" viewBox="-62 -114 124 120" aria-hidden="true">${art}</svg>`;
  const hatFor = room => palData().hats[room] || "";
  function palArt(room,happy=false) {
    const [,kind,c]=palHomes[room];
    return PocketArt.pal(kind,c,hatFor(room),happy,GameAPI.state.palHearts[room]);
  }
  let palPos=null, palGrab=null;
  function renderPals() {
    const st=palData(), room=inside?.id || "home", selected=st.active;
    const svg=$(inside?"#inside-svg":"#world-svg");
    document.querySelectorAll("#pocket-pal,#pal-present").forEach(n=>n.remove());
    $("#btn-pals").innerHTML=palIcon(selected?palArt(selected):PocketArt.present("#ff9ab6"))+
      `<span>Pals ${st.found.length}/${Object.keys(palHomes).length}</span>`;
    if (palHomes[room] && !st.found.includes(room)) {
      const [, ,c,x,y]=palHomes[room], home=SPOTS.find(s=>s.id==="home");
      const at=inside?`${x} ${y}`:`${home.x+142} ${FEET}`;
      svg.insertAdjacentHTML("beforeend",`<g id="pal-present" transform="translate(${at}) scale(${inside?.id?1:.89})">
        <title>Open surprise</title><ellipse rx="39" ry="7" fill="#47234245"/>
        ${PocketArt.present(c)}</g>`);
    }
    palGrab=null;
    if (!selected) { palPos=null; return; }
    if (!palPos || palPos.room!==inside || palPos.id!==selected) {
      palPos={room:inside,id:selected,x:palTarget(),y:565,joy:0};
    }
    svg.insertAdjacentHTML("beforeend",`<g id="pocket-pal"><title>${palHomes[selected][0]} · Tap to play</title>
      <ellipse rx="38" ry="7" fill="#47234244"/>
      <g id="pal-jump">${palArt(selected,palPos.joy>0)}</g>
      <rect x="-47" y="-98" width="94" height="105" fill="transparent"/></g>`);
    palPos.node=$("#pocket-pal");
    framePal(0);
  }
  function palTarget() {
    const gap=castScale()*286;
    const hero=heroX();
    const dir=(inside?.dir || player.dir)===1?-1:1;
    for (const i of [dir,-dir,2*dir,-2*dir,3*dir,-3*dir]) {
      const x=castLimit(hero+gap*i);
      if (Math.abs(x-hero)>gap*.65 && [...positions.values()].every(p=>Math.abs(p.x-x)>gap*.66)) return x;
    }
    return castLimit(hero+gap*dir);
  }
  function framePal(dt) {
    const p=palPos;
    if (!p?.node?.isConnected || p.room!==inside) return;
    const riding=!!(busRide || railRide);
    if (riding!==p.riding) {
      p.riding=riding;
      p.node.style.display=riding?"none":"";
    }
    if (riding) return;
    if (p.joy>0) {
      p.joy=Math.max(0,p.joy-dt);
      if (!p.joy) $("#pal-jump").innerHTML=palArt(p.id);
    }
    const k=castScale(), dx=Math.abs(p.x-heroX());
    if (!palGrab && dx>k*545) {
      const target=palTarget();
      p.x+= (target-p.x)*(dx>800 ? 1 : 1-Math.exp(-dt*9));
      p.y=565;
    }
    const attr=`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) scale(${k===SCALE ? .79 : 1.18})`;
    if (p.node.getAttribute("transform")!==attr) p.node.setAttribute("transform",attr);
  }
  function palCheer() {
    if (!palPos) return;
    const jump=$("#pal-jump");
    palPos.joy=1.4;
    jump.innerHTML=palArt(palPos.id,true)+
      '<path fill="#ff508a" stroke="white" stroke-width="3" d="M0 -121C-26 -152 -38 -111 0 -97C38 -111 26 -152 0 -121"/>';
    jump.animate?.([{transform:"translateY(0)"},{transform:"translateY(-24px)"},{transform:"translateY(0)"}],{duration:480,easing:"ease-out"});
    sfx.hit();
  }
  function grabPal(e) {
    const svg=e.currentTarget;
    palGrab={svg,pointer:e.pointerId,start:scenePoint(e,svg),x:palPos.x,y:palPos.y};
    svg.setPointerCapture(e.pointerId);
    e.preventDefault();
  }
  function dragPal(e) {
    const d=palGrab;
    if (!d || d.pointer!==e.pointerId) return;
    const pt=scenePoint(e,d.svg);
    if (!pt || !d.start) return;
    const dx=pt.x-d.start.x,dy=pt.y-d.start.y;
    if (!d.moved && Math.hypot(dx,dy)<7) return;
    d.moved=true;
    palPos.x=castLimit(d.x+dx);
    palPos.y=Math.max(inside?313:510,Math.min(575,d.y+dy));
  }
  function releasePal(e) {
    const d=palGrab;
    if (!d || d.pointer!==e.pointerId) return;
    palGrab=null;
    if (e.type==="pointercancel") { palPos.x=d.x; palPos.y=d.y; return; }
    palCheer();
    if (!d.moved) openPals();
  }
  function petAtPoint(e) {
    const pt=scenePoint(e,$(inside?"#inside-svg":"#world-svg"));
    return pt && petAt(pt.x,pt.y);
  }
  function petAt(x,y) {
    if (!palPos || palPos.riding) return false;
    const k=castScale()===SCALE ? .79 : 1.18;
    return Math.abs(x-palPos.x)<49*k && y>palPos.y-102*k && y<palPos.y+22;
  }
  function discoverPal() {
    const id=inside?.id || "home", st=palData();
    if (!palHomes[id] || st.found.includes(id)) return;
    st.found.push(id); st.active=id;
    GameAPI.save(); renderPals(); confetti(); sfx.trophy();
    showModal(`<div class="pal-welcome">
      <div class="pal-count">${st.found.length} of ${Object.keys(palHomes).length} pals</div>
      ${palIcon(palArt(id,true))}
      <h2>${st.found.length===Object.keys(palHomes).length?"You found everyone!":"Meet "+palHomes[id][0]+"!"}</h2>
      <p>${palWish(id)}! Add some to a pancake to earn a friendship heart.</p>
      <div><button class="big-btn" id="pal-keep">Come with me</button>
      <button class="pill" id="pal-pop">Bubble pop</button></div>
    </div>`);
    $("#pal-keep").onclick=closeModal;
    $("#pal-pop").onclick=popGame;
  }
  function openPals() {
    if (busRide || railRide) return;
    closeKit(); hideCast();
    const st=palData(), selected=st.active;
    const hats=[["","Plain"],["bow","Bow"],["cap","Cap"],["star","Star"],["crown","Crown"]];
    showModal(`<section class="pal-book">
      <h2>Pocket pals · ${st.found.length}/${Object.keys(palHomes).length}</h2>
      <div class="pal-index">${mapDoors.filter(([, ,room])=>palHomes[room]).map(([id,label,room])=>{
        const known=st.found.includes(room);
        return `<button data-pal-room="${room}" aria-pressed="${room===selected}" title="${known?"Take "+palHomes[room][0]+" along":"Look for a present at "+label}">
         ${palIcon(known?palArt(room):PocketArt.present(palHomes[room][2]))}<span>${known?palHomes[room][0]:label}</span></button>`;
      }).join("")}</div>
      ${selected ? `<div class="pal-hats">${hats.map(([hat,label])=>`<button data-hat="${hat}" aria-pressed="${hatFor(selected)===hat}" ${hat==="crown" && st.best<12?"disabled":""}>${hat==="crown" && st.best<12?"Crown · 12 pts":label}</button>`).join("")}</div>`:""}
      <p>${selected ? palWish(selected)+" · "+Object.keys(GameAPI.state.palHearts).length+" of "+Object.keys(palHomes).length+" friendship hearts" : "Tap a present, then find it in the room."}</p>
      <div class="pal-actions">${selected ? '<button class="pill" id="pal-rest">Stay home</button><button class="pill on" id="pal-cook">Cook</button>' : ""}
      <button class="big-btn" id="pal-pop">Bubble pop · Best ${st.best}</button></div></section>`);
    $(".pal-index").onclick=e=>{
      const room=e.target.closest("[data-pal-room]")?.dataset.palRoom;
      if (!room) return;
      if (!st.found.includes(room)) {
        visitMapDoor(mapDoors.find(([, ,key])=>key===room)[0]);
        toast("Find the bouncing present!");
        return;
      }
      st.active=room; GameAPI.save(); renderPals(); palCheer(); openPals();
    };
    if (selected) {
      $("#pal-cook").onclick=()=>{ closeModal(); kitMode="snack"; openKit(); };
      $("#pal-rest").onclick=()=>{ st.active=null; GameAPI.save(); renderPals(); closeModal(); };
      $(".pal-hats").onclick=e=>{
        if (!e.target.matches("button[data-hat]:enabled")) return;
        st.hats[selected]=e.target.dataset.hat; GameAPI.save(); renderPals(); palCheer(); openPals();
      };
    }
    $("#pal-pop").onclick=popGame;
  }

  /* A short replayable round. Rainbow bubbles are worth three. */
  function popGame() {
    const st=palData(), pal=st.active||"home";
    showModal(`<section class="pop-game">
      <div class="pop-header">Bubble pop <b id="pop-count">0 points</b><b id="pop-left">20s</b></div>
      <div class="pop-field"><div class="pop-floor"></div>
        <div id="pop-mascot">${palIcon(palArt(pal,true))}</div>
        <div class="pop-start"><strong>Pop the floating bubbles!</strong>
          <span>Stars score 3. Reach 12 to unlock the crown.</span>
          <button id="pop-start" class="big-btn">Play for 20 seconds</button></div>
      </div></section>`);
    const field=$(".pop-field"), sprites=[], duration=20;
    let request,score=0,elapsed=0,last,spawn=0,playing=false;
    modalCleanup=()=>{ playing=false; cancelAnimationFrame(request); };
    function makeBubble(seed) {
      const large=seed%5===4, size=large?62:52;
      const el=document.createElement("button");
      el.type="button";
      el.className="pop-orb"+(large?" rainbow":"");
      el.style.width=el.style.height=size+"px";
      el.textContent=large?"★":"";
      el.setAttribute("aria-label",large?"Pop star":"Pop bubble");
      const sprite={el,size,lane:(seed*3)%5,age:0,speed:3+Math.random()*1.8};
      const hit=()=>{
        if (!playing || sprite.hit) return;
        sprite.hit=true; score+=large?3:1;
        $("#pop-count").textContent=score+" points";
        el.classList.add("popped"); el.textContent=large?"+3":"+1";
        beep(large?1030:480+Math.random()*250,.05,"sine",.035);
        $("#pop-mascot").animate?.([{transform:"translateY(0)"},{transform:"translateY(-14px)"},{transform:"translateY(0)"}],{duration:230});
      };
      el.onpointerdown=hit; el.onclick=hit;
      field.append(el); sprites.push(sprite);
    }
    function finish() {
      const record=score>st.best, crown=st.best<12 && score>=12;
      st.best=Math.max(st.best,score); GameAPI.save();
      closeModal();
      if (crown || record) confetti();
      showModal(`<div class="pal-welcome">${palIcon(palArt(pal,true))}
        <h2>${score} points${record?" · New best!":""}</h2>
        <p>${crown?"Crown unlocked! Put it on any of your pals.":st.best<12?"Reach 12 points to unlock the crown.":"Best score · "+st.best}</p>
        <div><button class="big-btn" id="pop-again">Play again</button><button class="pill" id="pop-book">My pals</button></div></div>`);
      $("#pop-again").onclick=popGame; $("#pop-book").onclick=openPals;
    }
    function tick(t) {
      if (!playing) return;
      const dt=Math.max(0,(t-last)/1000); last=t; elapsed+=dt;
      if (elapsed>=duration) { finish(); return; }
      $("#pop-left").textContent=Math.ceil(duration-elapsed)+"s";
      if (elapsed>=spawn*.55) makeBubble(spawn++);
      const w=field.clientWidth,h=field.clientHeight;
      for (let i=sprites.length-1;i>=0;i--) {
        const b=sprites[i]; b.age+=dt;
        if (b.hit) b.fade=(b.fade||0)+dt;
        const progress=b.age/b.speed;
        if (progress>1.05 || b.fade>.28) { b.el.remove(); sprites.splice(i,1); continue; }
        const x=(w-b.size-16)*b.lane/4+8+Math.sin(b.age*3+b.lane)*8;
        b.el.style.transform=`translate(${x}px,${h-22-progress*(h+b.size)}px)`;
      }
      request=requestAnimationFrame(tick);
    }
    $("#pop-start").onclick=()=>{
      $(".pop-start").remove(); playing=true; last=performance.now();
      request=requestAnimationFrame(tick);
    };
  }
