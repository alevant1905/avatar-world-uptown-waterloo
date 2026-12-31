
  // The Clubhouse is a portable playset. It has no real street address.
  const clubRooms={loft:"My Loft", juice:"Smoothies", dream:"Sleepover", prize:"Claw game"};
  const fruitOrders=[[0,1],[2,3],[0,3],[1,2],[0,2],[1,3]];
  const clubState=()=>GameAPI.state.clubhouse;
  const clubOrder=()=>fruitOrders[clubState().drinks%fruitOrders.length];
  const inClub=()=>!!inside && Object.hasOwn(clubRooms,inside.id);
  const toyKey=i=>"plush"+i;
  PocketArt.toys.forEach(([name],i)=>{
    playItems[toyKey(i)]={name,action:"Cuddle",again:"Play",art:happy=>PocketArt.toy(i,happy),
      available:()=>clubState().won.includes(i)};
  });
  playItems.smoothie={name:"Smoothie",action:"Sip",art:()=>PocketArt.drink(clubState().cup || [0,1]),
    available:()=>!!clubState().cup};

  function clubWall(id) {
    if (id==="loft") {
      furnishLoft();
      const {theme,night}=GameAPI.state.loft;
      return PocketArt.loft(theme,night);
    }
    const {dark,won}=clubState(), name=inside.sleeper;
    const head=name ? `<g transform="translate(487 192) scale(.47)">${figure({...actorLook(name),eyes:3,mouth:0})}</g>` : "";
    const treats=id==="juice"?["cocoa","sundae","flowers"].map(key=>playItems[key].art(false)):null;
    return PocketArt.clubRoom(id,{dark,won,mix:inside.mix||[],order:clubOrder(),drawer:inside.drawer,treats},head);
  }
  function clubInterior(id) {
    return {svg:()=>`<g id="club-wall">${clubWall(id)}</g>`,hotspots:()=>[]};
  }
  function visitClub(id) {
    if (!$("#modal").hidden || busRide || railRide || !Object.hasOwn(clubRooms,id)) return;
    if (inside && !inClub()) leaveMapRoom();
    enterInterior(id,id==="prize"?221:id==="loft"?273:311);
  }
  function syncClub() {
    const nav=$("#club-nav");
    nav.hidden=!inClub();
    if (nav.hidden) {
      $("#club-roof")?.remove(); $("#club-garden")?.remove(); return;
    }
    if (!$("#club-roof")) $("#inside-svg").insertAdjacentHTML("beforebegin",PocketArt.exterior());
    const st=clubState();
    const tips={
      loft:"Drag furniture or tap it. Open Bag for more.",
      juice:st.cup?"Tap your drink or share it with a friend.":
        `Match the two fruits, then blend! · ${st.drinks} served`,
      dream:inside.sleeper ? (st.dark?"Sweet dreams! Tap the bed to wake up.":"Tap the lamp to turn out the lights.") :
        "Try a look or drag someone onto the bed.",
      prize:st.won.length===5?"All five! Find your plushies in the Bag.":`Tap Drop when the claw lines up · ${st.won.length}/5`
    };
    nav.innerHTML=`<button data-visit-club="exit" aria-label="Back to street">←<span> Street</span></button>`+
      Object.entries(clubRooms).map(([id,label])=>`<button data-visit-club="${id}" aria-pressed="${inside.id===id}">${label}</button>`).join("")+
      (inside.id==="loft"?`<button id="club-date">${inside.date?wishText():"★ Play date"}</button>${inside.date?'<button id="date-close" aria-label="End play date">✕</button>':""}`:
        `<div class="club-hint">${tips[inside.id]}</div>`);
    const sleeper=inside.sleeper;
    $("#if-player").classList.toggle("club-nap",sleeper==="You");
    for (const [name,p] of positions) p.node.classList.toggle("club-nap",name===sleeper);
  }
  function refreshClub() {
    if (!inClub()) return;
    $("#club-wall").innerHTML=clubWall(inside.id);
    if (inside.sleeper) lightFigures();
    syncClub();
  }
  function blendFruit() {
    const st=clubState(), mix=inside.mix;
    if (mix?.length!==2) { toast("Pick two fruits first."); return; }
    if (st.cup) { toast("Finish your smoothie first. Find it in the Bag."); return; }
    const matched=[...mix].sort().join()===clubOrder().join();
    if (matched) st.drinks++;
    st.cup=mix;
    inside.mix=[];
    moveItem("smoothie","hand");
    refreshClub();
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      $('[data-club="blend"]').animate?.([{transform:"translateX(-5px)"},{transform:"translateX(5px)"}],{duration:70,iterations:6,direction:"alternate"});
    }
    if (matched) { confetti(); sfx.trophy(); addCoins(3); }
    else { sfx.hit(); toast("Your own recipe! Tap your cup to drink."); }
  }
  function sipJuice(place) {
    const name=place==="hand"?"You":place.slice(5);
    clubState().cup=null;
    delete GameAPI.state.playItems.smoothie;
    if (name==="You") playerReaction=3;
    else GameAPI.state.cast[name].reaction=3;
    GameAPI.save(); redrawActors(); sayLine(name,"Mmm!"); sfx.hit();
    if (inside?.id==="juice") syncClub();
  }
  function tuckIn(name) {
    if (inside?.id!=="dream") return;
    cancelWalk();
    inside.sleeper=name;
    if (name) {
      if (name==="You") { inside.px=310; inside.feetY=IFEET; }
      else Object.assign(positions.get(name),{x:145,y:550});
      sayLine(null,"");
    }
    refreshClub(); sfx.hit();
    bedtimeReward();
  }
  function bedtimeReward() {
    const st=clubState();
    if (st.dark && inside.sleeper && !st.sleepover) {
      st.sleepover=true; GameAPI.save(); confetti(); addCoins(5);
    }
  }
  function bedDrop(e,name) {
    if (inside?.id!=="dream" || e.type!=="pointerup") return;
    const pt=scenePoint(e,$("#inside-svg"));
    if (pt && pt.x>=387 && pt.x<=780 && pt.y>155 && pt.y<501) tuckIn(name);
  }
  function clubAction(action) {
    if (!inClub() || !$("#modal").hidden) return;
    cancelWalk(); closeKit(); hideCast();
    if (action.startsWith("drawer")) {
      const i=+action.slice(-1);
      inside.drawer=inside.drawer===i ? null : i;
      sfx.hit(); refreshClub(); return;
    }
    if (action.startsWith("snack")) {
      const item=["cocoa","sundae","flowers"][+action.slice(-1)];
      moveItem(item,"hand",undefined,undefined,false);
      inside.drawer=null; refreshClub(); sfx.hit(); return;
    }
    if (inside.id==="loft") {
      const loft=GameAPI.state.loft;
      if (action==="paint") loft.theme=(loft.theme+1)%4;
      else if (action==="sky") loft.night=!loft.night;
      GameAPI.save(); refreshClub(); sfx.hit(); return;
    }
    if (inside.id==="juice") {
      const mix=inside.mix ||= [];
      if (action==="blend") { blendFruit(); return; }
      if (action==="undo") mix.pop();
      else if (/^fruit[0-3]$/.test(action)) {
        if (mix.length===2) { toast("Blend or tap ↶ to remove a fruit."); return; }
        mix.push(+action.slice(-1));
      }
      refreshClub(); sfx.hit();
    } else if (inside.id==="dream") {
      const st=clubState();
      if (action==="lamp") {
        st.dark=!st.dark; GameAPI.save(); refreshClub(); sfx.hit(); bedtimeReward();
      } else if (action==="closet") {
        const target=inside.sleeper || "You";
        const looks=availableLooks();
        inside.styleIndex=((inside.styleIndex??2)+1)%looks.length;
        changeClothes(target,looks[inside.styleIndex].look);
      } else if (action==="bed") tuckIn(inside.sleeper?null:"You");
    } else if (action==="prizes") openBag();
    else if (action==="claw" && !inside.drop) {
      inside.clawX ??= 370;
      inside.drop={age:0,x:inside.clawX};
      sfx.hit();
    }
  }

  // Catch a fruit with the same pointer until it lands in the pitcher.
  let fruitDrag=null;
  function startFruit(e,key) {
    const svg=e.currentTarget;
    svg.setPointerCapture(e.pointerId);
    fruitDrag={id:e.pointerId,x:e.clientX,y:e.clientY,key,room:inside};
    e.preventDefault();
  }
  function moveFruit(e) {
    const d=fruitDrag;
    if (!d || d.id!==e.pointerId || d.room!==inside) return;
    if (!d.node && Math.hypot(e.clientX-d.x,e.clientY-d.y)<6) return;
    const svg=$("#inside-svg"),pt=scenePoint(e,svg);
    if (!pt) return;
    if (!d.node) {
      svg.insertAdjacentHTML("beforeend",`<g pointer-events="none">${PocketArt.fruit(+d.key.slice(-1))}</g>`);
      d.node=svg.lastElementChild;
      $('[data-club="blend"]').classList.add("kit-target");
    }
    d.node.setAttribute("transform",`translate(${pt.x} ${pt.y-15}) scale(1.5)`);
  }
  function releaseFruit(e) {
    const d=fruitDrag;
    if (!d || d.id!==e.pointerId) return;
    fruitDrag=null; d.node?.remove();
    $('[data-club="blend"]')?.classList.remove("kit-target");
    if (e.type!=="pointerup" || inside!==d.room) return;
    const pt=scenePoint(e,$("#inside-svg"));
    if (!d.node || (pt && pt.x>456 && pt.x<687 && pt.y>104 && pt.y<349)) clubAction(d.key);
  }

  function clubFrame(dt,walking) {
    if (inside.id==="dream" && inside.sleeper==="You" && (walking || keys.left || keys.right)) tuckIn(null);
    if (inside.id!=="prize" || !$("#modal").hidden) return;
    const drop=inside.drop;
    let y=186;
    if (!drop) {
      inside.phase=((inside.phase||0)+dt*126)%664;
      inside.clawX=370+332-Math.abs(332-inside.phase);
    } else {
      drop.age+=dt;
      y+=94*Math.max(0,1-Math.abs(drop.age/.56-1));
      if (drop.age>=.56 && drop.index==null) {
        const i=Math.round((drop.x-370)/83);
        drop.index=Math.abs(drop.x-(370+83*i))<28 ? i : -1;
        if (drop.index>=0) {
          const prize=$('[data-plush="'+i+'"]');
          prize.style.visibility="hidden";
          $("#club-catch").innerHTML=`<g transform="translate(0 70) scale(1.38)">${PocketArt.toy(i,true)}</g>`;
          sfx.hit();
        }
      }
      if (drop.age>=1.24) {
        inside.drop=null;
        const i=drop.index, st=clubState();
        if (i>=0) {
          const first=!st.won.includes(i);
          if (first) st.won.push(i);
          const place=itemState(toyKey(i)).place;
          if (first || place==="bag") moveItem(toyKey(i),"hand");
          if (first) { confetti(); sfx.trophy(); }
          toast(PocketArt.toys[i][0]+(first?" is yours!":" is in your collection."));
        } else toast("So close! Try again.");
        refreshClub();
      }
    }
    $("#club-crane").setAttribute("transform","translate("+inside.clawX+" 0)");
    $("#club-cord").setAttribute("d","M0 149V"+y);
    $("#club-grip").setAttribute("transform","translate(0 "+y+")");
  }
