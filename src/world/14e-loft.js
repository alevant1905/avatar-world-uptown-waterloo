
  // Props use the existing inventory so they can travel between rooms.
  const furniture={
    sofa:   ["Sofa",375,500,170,184,true],
    table:  ["Tea table",570,565,112,120,false],
    mirror: ["Salon",690,495,109,292,true],
    glow:   ["Lamp",110,501,80,246,true],
    tank:   ["Fish tank",110,445,110,150,true],
    canvas: ["Painting",111,318,88,135,true],
    dance:  ["Dance",108,574,78,126,false],
    fern:   ["Plant",179,520,119,196,true]
  };
  for (const [id,[name,x,y,w,h,behind]] of Object.entries(furniture)) {
    playItems[id]={name,x,y,decor:true,size:1,behind,art:PocketArt.furnishings[id],
      thumb:`${-w-6} ${-h-5} ${w*2+12} ${h+13}`};
  }
  function furnishLoft() {
    const st=GameAPI.state;
    if (st.loft.furnished) return;
    for (const [id,[,x,y]] of Object.entries(furniture)) {
      if (!st.playItems[id] && !["fern","canvas","glow"].includes(id)) st.playItems[id]={place:"loft",x,y,used:false};
    }
    st.loft.furnished=true;
    GameAPI.save();
  }
  function propPoint(id,x,y) {
    const data=furniture[id], size=playItems[id].size;
    const margin=data?data[3]*.83:size*30;
    const floor=data?(id==="canvas"?207:data[2]-72):id==="picnic"?445:220+size*45;
    return {x:Math.max(margin, Math.min(castWidth()-margin,x)),y:Math.max(floor,Math.min(id==="canvas"?405:582,y))};
  }
  function onTable(x,y) {
    const t=itemState("table");
    return inside && t.place===inside.id && Math.abs(t.x-x)<115 && Math.abs(t.y-100-y)<61;
  }
  function positionOnTable(x) {
    const t=itemState("table");
    return {x:t.x+Math.max(-85,Math.min(85,x-t.x)),y:t.y-100};
  }
  function moveWithTable(items,target,x,y) {
    const table=items.table;
    if (!table) return;
    for (const item of Object.values(items)) {
      if (item.onTable && item.place===table.place) {
        if (target===table.place && target!=="bag") {
          item.x+=x-table.x; item.y=y-100;
        } else delete item.onTable;
      }
    }
  }
  function isLounging(name) { return inside?.sofaSeats?.[name]!=null; }
  function leaveSofa(name) {
    if (!isLounging(name)) return;
    delete inside.sofaSeats[name];
    if (name==="You") inside.feetY=IFEET;
    else if (positions.has(name)) positions.get(name).y=560;
    redrawActors();
  }
  function seatPerson(name,x) {
    const seat=itemState("sofa");
    if (!inside || inside.id!==seat.place || inside.sleeper===name) return;
    if (name==="You" && (seatedTableSeat() || (inside.id==="mortys" && GameAPI.state.pose==="sit"))) return;
    const seats=inside.sofaSeats ||= {};
    const side=x<seat.x?-1:1;
    const taken=Object.values(seats);
    if (taken.includes(side) && taken.includes(-side) && !isLounging(name)) {
      toast("Both seats are taken. Drag a friend off the sofa first."); return;
    }
    cancelWalk();
    if (isLounging(name)) { leaveSofa(name); return; }
    seats[name]=taken.includes(side)?-side:side;
    const px=seat.x+seats[name]*71;
    if (name==="You") { inside.px=px; inside.feetY=seat.y; playerReaction=0; updateInsidePlayer(); }
    else { Object.assign(positions.get(name),{x:px,y:seat.y}); GameAPI.state.cast[name].reaction=0; GameAPI.save(); }
    redrawActors(); sfx.hit();
  }
  function sofaDrop(e,name) {
    const seat=itemState("sofa");
    if (!inside || seat.place!==inside.id || e.type!=="pointerup") return false;
    const pt=scenePoint(e,$("#inside-svg"));
    if (!pt || Math.abs(pt.x-seat.x)>166 || pt.y>seat.y+20 || pt.y<seat.y-193) return false;
    seatPerson(name,pt.x); return true;
  }
  function useFurniture(id) {
    if (id==="sofa") { seatPerson("You",heroX()); return; }
    if (id==="mirror") {
      hideCast(); kitMode="hair"; kitActor=activeActor; openKit();
    }
    const item=itemState(id);
    item.used=!item.used;
    if (id==="dance") {
      const n=item.used?4:0;
      if (n && inside.sofaSeats) {
        for (const name of Object.keys(inside.sofaSeats)) leaveSofa(name);
      }
      playerReaction=n;
      for (const name of castNames()) GameAPI.state.cast[name].reaction=n;
      if (n) confetti();
      redrawActors();
    } else drawItems();
    GameAPI.save(); sfx.hit();
  }

  // A shallow drawer leaves the rest of the scene available for drops.
  function shelfOpen() {
    const tray=$("#play-tray");
    return !tray.hidden && !!tray.dataset.shelf;
  }
  function showShelf(tab="toys") {
    if (busRide || railRide || !$("#modal").hidden) return;
    cancelWalk(); hideCast();
    const tray=$("#play-tray"), decor=inside && inside.id!=="kingNorth";
    if (!decor && tab==="decor") tab="toys";
    const scroll=tray.dataset.shelf===tab ? tray.querySelector(".kit-choices")?.scrollLeft || 0 : 0;
    tray.dataset.shelf=tab;
    tray.hidden=false;
    $("#open-bag").setAttribute("aria-expanded","true");
    $("#open-kit").setAttribute("aria-expanded","false");
    const tabs=[["toys","Toys"],...(decor?[["decor","Decorate"]]:[]),["friends","Friends"]];
    let buttons;
    if (tab==="friends") {
      buttons=roster().map(name=>{
        const look=actorLook(name);
        return `<button data-guest="${name}" aria-pressed="${positions.has(name)}">${miniArt("44 0 332 304",avatarHead(look,HAIR_STYLES[look.hairStyle].id))}<span>${positions.has(name)?"✓ ":"+"}${name}</span></button>`;
      }).join("");
    } else {
      const ids=Object.keys(playItems).filter(id=>{
        const item=playItems[id];
        return !!item.decor===(tab==="decor") && (!item.available || item.available()) &&
          (!snackSlots.includes(id) || GameAPI.state.snacks[id]?.length);
      });
      ids.sort((a,b)=>Number(!!furniture[b])-Number(!!furniture[a]));
      if (tab==="toys" && currentWish()) ids.unshift(...ids.splice(ids.indexOf(currentWish()),1));
      buttons=ids.map(id=>{
        const prop=playItems[id],state=itemState(id);
        const here=prop.decor?state.place===inside.id:state.place==="hand";
        return `<button data-pack="${id}" aria-pressed="${here}" title="${here?"Put away":prop.name}">${miniArt(prop.thumb||"-36 -68 72 74",prop.art(state.used))}<span>${prop.name}</span></button>`;
      }).join("");
    }
    const hint=tab==="toys" && currentWish()?wishText()+". Tap or drag it over!":tab==="friends"?"Drag a friend into the scene. Make more in Studio → Outfits.":
      tab==="decor"?"Drag furniture into place. Drag it back to Bag to pack it.":
      "Drag a toy to either hand, a friend or a table. Tap to hold or pack.";
    tray.innerHTML=`<div class="kit-pages">
      ${tabs.map(([id,label])=>`<button id="${id}-page" data-shelf-tab="${id}" aria-pressed="${tab===id}">${label}</button>`).join("")}
      <button id="shelf-all">All items</button><button id="kit-close" aria-label="Close bag">✕</button></div>
      <div class="kit-body"><button class="shelf-step" data-scroll="-1" aria-label="Previous">‹</button>
      <div class="kit-choices">${buttons}</div><button class="shelf-step" data-scroll="1" aria-label="Next">›</button></div>
      <small>${hint}</small>`;
    const strip=tray.querySelector(".kit-choices");
    strip.scrollLeft=currentWish() && tab==="toys"?0:scroll;
    if (strip.scrollWidth<=strip.clientWidth) tray.querySelectorAll(".shelf-step").forEach(btn=>btn.hidden=true);
  }
  function inviteGuest(name,point) {
    const st=GameAPI.state;
    if (!roster().includes(name)) return;
    activeActor=name;
    st.cast[name]={...st.cast[name],on:true};
    if (inside?.sleeper===name) inside.sleeper=null;
    if (isLounging(name)) delete inside.sofaSeats[name];
    const k=castScale();
    const x=point?castLimit(point.x):nextToHero(name);
    const y=point?Math.min(583,Math.max(k===SCALE?509:435,point.y+k*267)):inside && positions.size>=3?435:560;
    positions.set(name,{x,y});
    GameAPI.save(); redrawActors(); sfx.hit();
  }
  function shelfTap(btn) {
    const tab=$("#play-tray").dataset.shelf;
    if (btn.dataset.shelfTab) { showShelf(btn.dataset.shelfTab); return; }
    if (btn.id==="shelf-all") { closeKit(); openBag(tab==="decor"); return; }
    if (btn.dataset.scroll) {
      const row=$("#play-tray .kit-choices");
      row.scrollBy({left:Number(btn.dataset.scroll)*row.clientWidth*.82,behavior:"smooth"}); return;
    }
    if (btn.dataset.guest) { inviteGuest(btn.dataset.guest); closeKit(); return; }
    const id=btn.dataset.pack;
    if (!id) return;
    if (id===currentWish()) {
      moveItem(id,"cast-"+inside.date.name);
      if (currentWish()) showShelf();
      return;
    }
    const prop=playItems[id], item=itemState(id);
    if (prop.decor) {
      const x=Math.max(0,$("#inside-svg").viewBox.baseVal.x)+prop.x;
      moveItem(id,item.place===inside.id?"bag":inside.id,x,prop.y);
    } else moveItem(id,item.place==="hand"?"bag":"hand");
    closeKit();
  }
  function shelfDrop(btn,e) {
    const pt=scenePoint(e,$(inside?"#inside-svg":"#world-svg"));
    const tab=$("#play-tray").dataset.shelf;
    if (!pt || pt.y<100 || pt.y>640 || $("#play-tray").contains(document.elementFromPoint(e.clientX,e.clientY))) {
      showShelf(tab); return;
    }
    const name=btn.dataset.guest, id=btn.dataset.pack;
    if (name) {
      inviteGuest(name,pt);
      if (!sofaDrop(e,name)) bedDrop(e,name);
    } else if (playItems[id].decor) {
      const loc=propPoint(id,pt.x,pt.y+(furniture[id]?.[4]||playItems[id].size*44)/2);
      moveItem(id,inside.id,loc.x,loc.y);
    } else {
      placeToy({id,px:pt.x,py:pt.y+20});
    }
    if (shelfOpen()) showShelf(tab);
  }

  // A short pretend-play challenge. Leaving the loft ends the visit.
  const wishPool=["bear","ball","flowers","book","sundae","cocoa","camera","lantern"];
  const currentWish=()=>inside?.date?.queue[0];
  function wishText() {
    const d=inside.date;
    return `${d.name} wants the ${playItems[currentWish()].name} · ${4-d.queue.length}/3`;
  }
  function wishBadge(name) {
    if (inside?.date?.name!==name) return "";
    const icon=playItems[currentWish()].art(false);
    return `<g data-wish="${currentWish()}" cursor="pointer" transform="translate(210 -15)">
      <ellipse rx="74" ry="67" fill="white" stroke="#e96e9e" stroke-width="8"/>
      <circle cy="73" r="10" fill="white" stroke="#e96e9e" stroke-width="5"/>
      <g transform="translate(0 45) scale(1.55)">${icon}</g></g>`;
  }
  function startDate() {
    if (inside?.id!=="loft") return;
    if (inside.date) { showShelf(); return; }
    const name=positions.has(activeActor)?activeActor:castNames()[0] || "Pip";
    const pool=wishPool.slice();
    const queue=Array.from({length:3},()=>pool.splice(Math.floor(Math.random()*pool.length),1)[0]);
    leaveSofa("You");
    inside.date={name,queue};
    inviteGuest(name,{x:445,y:374});
    if (Math.abs(heroX()-445)<146) { inside.px=266; updateInsidePlayer(); }
    GameAPI.state.cast[name].reaction=0; GameAPI.save();
    cancelWalk(); sayLine(null,""); redrawActors(); syncClub(); showShelf();
  }
  function stopDate() {
    if (!inside?.date) return;
    delete inside.date;
    closeKit(); redrawActors(); syncClub();
  }
  function giveWish(id,owner) {
    if (!currentWish() || id!==currentWish() || owner!=="cast-"+inside.date.name) return;
    const {queue,name}=inside.date;
    queue.shift();
    if (queue.length) {
      sfx.hit(); redrawActors(); syncClub();
      return;
    }
    const st=GameAPI.state;
    st.playdates++;
    st.cast[name].reaction=2;
    delete inside.date;
    GameAPI.save(); closeKit(); redrawActors(); syncClub();
    confetti(); sfx.trophy();
    if (st.playdates===1) {
      moveItem("wand","hand");
      sayLine(name,"A star wand for you! Tap it!");
    } else {
      sayLine(name,"Let's play again!"); addCoins(5);
    }
  }
  playItems.wand={
    name:"Star wand",action:"Sparkle",available:()=>GameAPI.state.playdates>0,
    art:()=>`<g stroke-linejoin="round" stroke-linecap="round"><path d="M-14 -3L8 -41" stroke="#573869" stroke-width="11"/>
      <path d="M-14 -3L8 -41" stroke="#f9a3d0" stroke-width="6"/>
      <path d="M9 -65L15 -52L30 -50L19 -39L23 -24L9 -31L-5 -24L-2 -39L-13 -50L3 -52Z" fill="#ffe577" stroke="#794270" stroke-width="3"/>
      <circle cx="7" cy="-46" r="4" fill="white"/></g>`
  };
  function starMagic(place) {
    const name=place==="hand"?"You":place.slice(5);
    const st=GameAPI.state;
    const actor=actorLook(name);
    const colour=(actor.topColor+1)%OUTFIT_COLORS.length;
    changeClothes(name,{topColor:colour,shoeColor:colour});
    confetti();
    sayLine(null,"");
    if (inside?.id==="loft") {
      st.loft.theme=(st.loft.theme+1)%4; GameAPI.save(); refreshClub();
    }
  }
