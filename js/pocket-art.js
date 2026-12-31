/* Small original illustrated props and the play map. All coordinates belong to
   the SVG that contains them, so the map also works in an offline file. */
const PocketArt = (() => {
  const ink="#543755";
  const rect=(x,y,w,h,c,r=4,stroke=ink,sw=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const oval=(x,y,w,h,c,stroke=ink,sw=3)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}" stroke="${stroke}" stroke-width="${sw}"/>`;
  const path=(d,c,stroke=ink,sw=3)=>`<path d="${d}" fill="${c}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const line=(d,c,w)=>path(d,"none",c,w);
  const group=(x,y,art,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${art}</g>`;
  const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join("");
  const star=path("M0 -15L5 -6L16 -4L8 4L10 15L0 10L-10 15L-8 4L-16 -4L-5 -6Z","#ffdf64");
  const leaf=path("M-4 0Q-15 -23 3 -17Q15 -32 21 -14Q40 -16 33 0Z","#71c48a");
  const tree=rect(-4,-38,8,38,"#bd7859")+path("M-16 -28C-33 -33 -24 -57 -16 -59Q-13 -89 2 -87Q17 -88 20 -57Q36 -29 16 -26Q-2 -20 -16 -28","#65c992")+
    line("M-10 -54Q-8 -71 1 -74","#c1ef83",7)+line("M0 -18V-42M0 -27L10 -37","#467871",3);
  const cloud=path("M-52 0Q-63 -19 -34 -20Q-13 -63 19 -25Q45 -31 53 0Z","#fff","none");
  function landscape() {
    const skylines=repeat(19,i=>group(i*56-10,24+(i*41)%62,
      rect(0,0,49,132,"#99c9e7",6,"none")+repeat(6,j=>rect(9+j%2*20,12+Math.floor(j/2)*20,11,13,"#c6eff9",2,"none"))));
    const road="M-16 240H824C992 240 998 505 810 505H-16";
    return `<svg class="town-land" viewBox="0 0 960 550" preserveAspectRatio="none" aria-hidden="true">
      ${rect(0,0,960,550,"#a1e5ff",0,"none")}
      ${oval(817,54,42,42,"#fff29a","none")+skylines}
      ${group(146,57,cloud)+group(735,38,cloud,.85)+group(460,68,cloud,1.25)}
      ${path("M0 120Q115 68 298 119Q454 53 600 130Q798 57 960 118V550H0Z","#98e4a1","none")}
      ${line(road,"#78c892",104)+line(road,"#fff6c7",95)+line(road,"#9285ad",70)}
      <path d="${road}" fill="none" stroke="#f9eada" stroke-width="5" stroke-dasharray="27 18"/>
      ${repeat(5,i=>rect(448,211+i*12,64,7,"#fff9ec",2,"none"))}
      ${repeat(10,i=>group([18,235,474,720,923][i%5],i<5?180:447,tree,i%3===0?.8:1.07))}
      ${repeat(9,i=>group([0,192,407,632,864][i%5],i<5?189:451,leaf,.82))}
      ${repeat(28,i=>group(27+i*168%930,i%2?299+i%3*7:167+i%5*6,oval(0,0,4,4,"#fff7d8","none")))}
      <g class="map-bus">${group(32,219,rect(0,1,85,35,"#ffb351",10)+rect(6,6,71,16,"#afecf5",4)+line("M22 7V21M40 7V21M60 7V21",ink,3)+oval(18,36,7,7,"#fff")+oval(68,36,7,7,"#fff"))}</g>
    </svg>`;
  }
  function uprightLandscape() {
    const road="M-20 206H345Q391 206 391 295T345 384H62Q21 384 21 473T62 562H345Q391 562 391 650T345 738H-20";
    return `<svg class="town-land upright" viewBox="0 0 410 760" preserveAspectRatio="none" aria-hidden="true">
      ${rect(0,0,410,760,"#95e1ae",0,"none")}
      ${path("M0 0H410V133Q327 95 230 131Q113 76 0 126Z","#a1e5ff","none")}
      ${group(53,80,cloud,.84)+group(329,96,cloud,.69)}
      ${line(road,"#fff0b9",50)+line(road,"#9085af",36)}
      <path d="${road}" stroke="#fff9df" stroke-width="3" fill="none" stroke-dasharray="18 13"/>
      ${repeat(4,i=>group(203,163+i*177,tree,.77)+group(188,171+i*177,leaf,.8))}
      ${repeat(20,i=>group(48+(i*37)%302,246+(i%3)*178,oval(0,0,4,4,"#fff5c4","none")))}
    </svg>`;
  }
  function building(id) {
    const [wall,roof]=({
      home:["#ffe3a4","#fa7680"],library:["#a1ede0","#4fb8be"],princessTwin:["#b3a7ff","#8464cf"],
      seven:["#ffe6c0","#f39064"],shop:["#ffcada","#eb66a2"],fourall:["#fcdf9c","#85e0cd"],
      books:["#fbaf80","#c85c72"],mill:["#fae7ce","#73a5bc"],
      /* round 359: four more uptown landmarks on the map */
      mortys:["#f0cfa0","#3e6b4f"],hotel:["#f5dfc0","#7a4a35"],oldfirehall:["#f2b49b","#c0392b"],macgregor:["#e9b98c","#4a6f8f"]
    })[id];
    const glass=(x,y,w,h)=>rect(x,y,w,h,"#9bdeef",5)+line(`M${x+5} ${y+h*.63}l${w*.54} -${w*.56}M${x+w*.45} ${y+h*.75}l${w*.3} -${w*.32}`,"#dffaff",4);
    const cone=path("M76 30H108L92 57Z","#e4a154")+oval(92,26,19,15,"#fff4c7")+oval(82,19,14,12,"#ff91bb")+oval(102,19,14,12,"#8ce4d0");
    const roofArt={
      home:rect(132,19,14,45,"#e99970")+path("M12 60L90 6L168 60V69L90 23L12 69Z",roof)+
        path("M31 59L90 20L149 59Z",wall)+oval(90,45,11,11,"#9ce1ed")+line("M90 35V54M80 45H100",ink,2),
      library:path("M10 57L90 12L170 57Z",roof)+rect(9,54,162,11,"#fff3ce")+
        path("M90 52Q79 45 66 47V26Q80 25 90 32Q100 25 114 26V47Q101 45 90 52","#fff5e1")+line("M90 33V50",ink,2),
      princessTwin:rect(23,25,134,48,roof,10)+rect(14,38,152,28,"#ffe492",6)+
        repeat(10,i=>oval(24+14.5*i,51,4,4,"#fff9eb","none"))+group(90,30,star,1.65),
      seven:oval(108,30,16,12,"#fff9e4")+path("M65 22H112Q112 52 89 52Q65 52 65 22","#fff9e4")+
        oval(89,22,23,5,"#86534a")+line("M83 13Q78 7 84 3M95 13Q90 7 96 3","white",4),
      shop:rect(24,40,132,24,roof,10)+path("M89 36Q48 61 54 21Q53 7 89 24Q125 7 124 21Q130 61 89 36","#fc86c2")+oval(89,30,10,10,"#fff1b5"),
      fourall:cone,
      books:rect(43,43,94,15,"#ffc369")+rect(51,29,82,14,"#a6e5ce")+rect(37,15,94,14,"#eb889c")+line("M48 22H102M62 36H120M55 51H117","#fff4dd",5),
      mill:path("M9 61L52 16H129L170 61Z",roof)+path("M54 60L90 23L126 60Z",wall)+glass(83,41,14,17),
      /* round 359: the wing pub's plate of drumsticks, the Huether's flag, the fire hall's clock tower, the school bell */
      mortys:path("M12 60L90 6L168 60V69L90 23L12 69Z",roof)+oval(90,38,32,12,"#fff8e8")+
        group(76,30,`<g transform="rotate(-22 14 8)"><ellipse cx="14" cy="4" rx="8" ry="10" fill="#c97b3f" stroke="${ink}" stroke-width="2"/><line x1="14" y1="14" x2="14" y2="22" stroke="${ink}" stroke-width="3"/><circle cx="11" cy="23" r="2.5" fill="#fff" stroke="${ink}" stroke-width="1.5"/><circle cx="17" cy="23" r="2.5" fill="#fff" stroke="${ink}" stroke-width="1.5"/></g>`)+
        group(92,30,`<g transform="rotate(22 12 8)"><ellipse cx="12" cy="4" rx="8" ry="10" fill="#c97b3f" stroke="${ink}" stroke-width="2"/><line x1="12" y1="14" x2="12" y2="22" stroke="${ink}" stroke-width="3"/><circle cx="9" cy="23" r="2.5" fill="#fff" stroke="${ink}" stroke-width="1.5"/><circle cx="15" cy="23" r="2.5" fill="#fff" stroke="${ink}" stroke-width="1.5"/></g>`),
      hotel:path("M12 60L90 6L168 60V69L90 23L12 69Z",roof)+line("M90 24V4",ink,3)+path("M90 4 L116 10 L90 17 Z","#e5533d")+oval(90,40,10,10,"#9ce1ed"),
      oldfirehall:rect(30,10,30,50,roof,3)+path("M26 12L45 0L64 12Z","#8f2b20")+rect(30,22,30,6,"#fff3cf",1)+
        oval(45,40,9,9,"#fff")+line("M45 40V34",ink,2)+line("M45 40L49 42",ink,2)+
        rect(100,30,44,30,roof,4)+rect(104,34,36,22,"#fff3cf",2)+repeat(3,i=>line(`M104 ${40+i*6}H140`,"#e8b49e",2)),
      macgregor:rect(76,12,28,36,"#fff3cf",3)+path("M70 14L90 0L110 14Z",roof)+
        path("M84 30 Q90 20 96 30 Z","#e0a33c",ink,2)+line("M90 30V36",ink,2)+oval(90,38,3,3,"#e0a33c",ink,1.5)
    }[id];
    const awning=["seven","shop","fourall","books"].includes(id);
    const trim=awning ? repeat(8,i=>group(10+i*20,52,path("M3 0H17L20 23Q10 35 0 23Z",i%2?"#fff8df":roof,ink,2))) :
      (id==="library"?repeat(4,i=>rect(24+i*41,66,10,62,"#fff3cf",2)):"");
    const wheel=oval(144,103,32,32,"#bd795a")+oval(144,103,24,24,"#f3c77f")+
      repeat(4,i=>`<g transform="rotate(${i*45} 144 103)">${line("M144 77V129",ink,4)}</g>`)+oval(144,103,7,7,"#ffdf9e");
    return `<svg viewBox="0 0 180 144" aria-hidden="true">
      ${oval(90,133,81,8,"#42958066","none")+rect(23,53,134,79,wall,5)}
      ${rect(23,118,134,14,roof,1)+glass(33,79,32,32)+glass(115,79,32,32)}
      ${rect(74,77,32,55,roof,5)+glass(80,83,20,24)+oval(99,115,2,2,"#ffdf80",ink,1)}
      ${roofArt+trim+group(11,133,leaf,.8)+(id==="mill"?wheel:group(137,133,leaf,.86))}
    </svg>`;
  }

  const berry = oval(0,-3,6,6,"#fb5282",ink,1.6)+path("M-6 -9L0 -7L6 -9L1 -12Z","#44be8e",ink,1);
  const layer = {
    cake:rect(-25,-7,50,10,"#e69a49",5,ink,1.6)+oval(0,-6,25,6,"#ffd680",ink,1.6)+line("M-18 -6Q-14 -9 -5 -9","#fff3ba",2),
    /* round 363: the waffle iron joins the kitchen — grid and all */
    waffle:rect(-25,-7,50,10,"#e8b054",5,ink,1.6)+repeat(4,i=>line(`M${-16+i*11} -6V2`,"#c98a2e",2))+repeat(2,i=>line(`M-23 ${-4+i*5}H23`,"#c98a2e",2)),
    cream:path("M-24 0Q-28 -7 -13 -9Q-11 -14 3 -15Q7 -9 17 -10Q31 -8 23 0Q14 5 8 0Q-1 5 -9 0Q-18 4 -24 0","#fffbee",ink,1.6),
    berries:group(-13,-1,berry)+group(0,-5,berry)+group(13,-1,berry),
    banana:repeat(3,i=>oval(-13+i*13,i===1?-6:-2,8,5,"#fff89e","#d3914a",1.4)+oval(-13+i*13,i===1?-6:-2,2,1.3,"#d3914a","none")),
    fudge:path("M-24 -2C-23 -11 24 -11 24 -2Q27 9 18 4L16 1Q12 0 11 7Q9 14 5 6L4 2Q-5 -1 -11 5Q-16 9 -18 1Z","#9e523f",ink,1.6)+line("M-15 -4L-9 -5","#f6ad85",2),
    sprinkles:repeat(10,i=>group(i*17%38-19,-i*7%11,line("M-1 -1L2 1",["#ff528b","#44bece","#8944ae","#ffb037"][i%4],2.7))),
    /* round 361: maple drizzle and choc chips join the shelf */
    maple:line("M-20 -4 Q-10 -10 0 -4 Q10 2 20 -4","#c97b3f",4)+line("M-16 1 Q-6 -4 4 1 Q12 5 18 1","#b5651d",3),
    choc:repeat(6,i=>oval((i*13)%38-19,-(i*7)%9-2,3,2.5,"#6b4226",ink,1))
  };
  function stack(layers) {
    const plate=oval(0,-5,30,6,"#abe9e8",ink,2)+oval(0,-7,27,4,"#fffcef",ink,1.3);
    return plate+layers.map((key,i)=>group(0,-10-i*8,layer[key])).join("");
  }
  return {landscape,uprightLandscape,building,layer,stack};
})();
