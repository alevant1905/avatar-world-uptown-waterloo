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
    const road="M-16 185H856C965 185 965 357 856 357H104C-5 357 -5 526 104 526H976";
    return `<svg class="town-land" viewBox="0 0 960 550" preserveAspectRatio="none" aria-hidden="true">
      ${rect(0,0,960,550,"#a1e5ff",0,"none")}
      ${oval(817,54,42,42,"#fff29a","none")+skylines}
      ${group(146,57,cloud)+group(735,38,cloud,.85)+group(460,68,cloud,1.25)}
      ${path("M0 120Q115 68 298 119Q454 53 600 130Q798 57 960 118V550H0Z","#98e4a1","none")}
      ${line(road,"#78c892",58)+line(road,"#fff6c7",51)+line(road,"#9285ad",38)}
      <path d="${road}" fill="none" stroke="#f9eada" stroke-width="3" stroke-dasharray="19 14"/>
      ${repeat(5,i=>rect(451,168+i*8,58,4,"#fff9ec",2,"none"))}
      ${repeat(15,i=>group([18,235,463,685,916][i%5],145+Math.floor(i/5)*171,tree,i%3===0?.8:1.07))}
      ${repeat(15,i=>group([0,192,407,632,864][i%5],155+Math.floor(i/5)*171,leaf,.82))}
      ${repeat(28,i=>group(27+i*168%930,i%2?299+i%3*7:167+i%5*6,oval(0,0,4,4,"#fff7d8","none")))}
      <g class="map-bus">${group(22,169,rect(0,1,85,35,"#ffb351",10)+rect(6,6,71,16,"#afecf5",4)+line("M22 7V21M40 7V21M60 7V21",ink,3)+oval(18,36,7,7,"#fff")+oval(68,36,7,7,"#fff"),.74)}</g>
    </svg>`;
  }
  function uprightLandscape() {
    const road="M-20 162H345Q391 162 391 220T345 278H62Q21 278 21 336T62 394H345Q391 394 391 452T345 510H62Q21 510 21 568T62 626H345Q391 626 391 684T345 742H-20";
    return `<svg class="town-land upright" viewBox="0 0 410 760" preserveAspectRatio="none" aria-hidden="true">
      ${rect(0,0,410,760,"#95e1ae",0,"none")}
      ${path("M0 0H410V133Q327 95 230 131Q113 76 0 126Z","#a1e5ff","none")}
      ${group(53,80,cloud,.84)+group(329,96,cloud,.69)}
      ${line(road,"#fff0b9",50)+line(road,"#9085af",36)}
      <path d="${road}" stroke="#fff9df" stroke-width="3" fill="none" stroke-dasharray="18 13"/>
      ${repeat(6,i=>group(203,134+i*116,tree,.68)+group(188,139+i*116,leaf,.72))}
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
  // Pals share a hand-drawn body with different ears, faces and markings.
  function pal(kind,c,hat="",happy=false,heart=false) {
    const pair=f=>f+`<g transform="scale(-1 1)">${f}</g>`;
    const cream="#fff6e6", pink="#ff9fb2";
    const ears={
      bun:pair(group(19,-79,oval(0,0,11,26,c)+oval(0,-1,5,17,pink,"none"))),
      bear:pair(oval(27,-69,14,14,c)+oval(27,-69,8,8,cream,"none")),
      kitten:pair(path("M12 -71L32 -89Q38 -86 39 -55Z",c)+path("M23 -72L31 -79L34 -66Z",pink,"none")),
      fox:pair(path("M5 -64L35 -94Q40 -65 31 -52Z",c)+path("M17 -67L31 -82L31 -61Z",cream,"none")),
      frog:pair(oval(22,-71,16,16,c)+oval(22,-73,7,6,"#ffffff91","none")),
      lamb:pair(oval(37,-56,14,9,c)+oval(36,-55,8,4,pink,"none")),
      panda:pair(oval(27,-69,14,14,ink)),
      pup:pair(path("M8 -63Q29 -96 41 -66T40 -35Q29 -32 30 -43Z","#aa665d")),
      axolotl:pair(path("M30 -63Q57 -88 48 -60Q67 -54 49 -45Q63 -31 31 -38Z","#fc789e")),
      chick:path("M-5 -71Q-18 -97 0 -83Q15 -99 8 -73",c),
      uni:pair(path("M16 -61L30 -88Q44 -82 35 -55Z",c))+path("M-10 -69L0 -105L10 -69Z","#ffc76e")+line("M-4 -88L6 -84",ink,2),
      penguin:path("M0 -71Q-12 -85 -4 -86L3 -81L12 -85L9 -72",c)
    };
    const body=oval(0,-22,28,20,c)+oval(0,-15,17,12,cream,"none")+
      pair(oval(19,-7,10,6,kind==="chick"?"#ffbe5b":c)+oval(25,-26,7,10,c));
    const head=path("M-37 -43Q-43 -80 0 -79Q43 -80 37 -43C36 -18 -36 -18 -37 -43Z",c);
    const detail={
      fox:pair(path("M-1 -30Q18 -63 35 -52Q39 -28 0 -26Z",cream,"none")),
      kitten:pair(line("M28 -43L43 -47M28 -37L43 -34",ink,2)),
      panda:pair(oval(17,-47,13,14,"#82637a","none")),
      penguin:pair(path("M-1 -61Q24 -80 33 -49Q37 -27 -1 -25Z",cream,"none")),
      uni:path("M-35 -61Q-39 -87 -13 -81Q6 -90 20 -76Q40 -69 28 -60Q15 -70 -6 -62Q-27 -71 -35 -61","#c499ff"),
      lamb:repeat(5,i=>oval(i*12-24,-69-Math.sin(i*.8)*8,10,9,cream,ink,1.5)),
      pup:oval(-17,-52,16,20,"#be7964","none"),
      bear:oval(0,-38,13,9,cream,"none"),
      axolotl:pair(oval(10,-68,4,3,"#fff8","none")),
      frog:pair(oval(4,-55,1.6,2,ink,"none"))
    }[kind] || "";
    const eyes=happy ? pair(line("M10 -47Q16 -55 22 -47",ink,4)) :
      pair(oval(16,-48,6,7,ink,"none")+oval(14,-51,2.4,2.4,"white","none"));
    const mouth=["chick","penguin"].includes(kind)?path("M-8 -42L0 -46L8 -42L0 -36Z","#ffad46",ink,2):
      happy ? path("M-6 -41H6Q0 -27 -6 -41","#ff6375",ink,2) :
      line("M-7 -40Q-4 -35 0 -40Q4 -35 7 -40",ink,2.3);
    const headwear={
      bow:path("M0 -75Q-29 -98 -23 -65Q-19 -57 0 -70Q30 -53 24 -78Q21 -91 0 -75Z","#ff629c")+oval(0,-73,6,6,"#ffe87a"),
      crown:path("M-22 -90L-9 -82L0 -96L9 -82L22 -90L17 -70H-17Z","#ffda4c")+oval(0,-79,4,5,"#ff73ac",ink,2),
      star:group(-20,-70,star,.9),
      cap:path("M-28 -71Q-30 -101 2 -99Q24 -99 25 -73Z","#64ded2")+rect(-9,-78,46,10,"#4db6b5",5)
    }[hat]||"";
    const charm=heart?line("M-21 -28Q0 -12 21 -28","#de3f74",5)+
      path("M0 -20C-10 -30 -16 -16 0 -8C16 -16 10 -30 0 -20","#ff417b","#ffe470",2)+oval(-4,-20,2,1.5,"white","none"):"";
    return `<g class="pal-body">${body+charm+ears[kind]+head+detail+pair(oval(26,-39,6,3.5,"#ff779aaa","none"))+eyes+mouth+headwear}</g>`;
  }
  function present(c) {
    return `<g class="parcel">${rect(-34,-47,68,45,c,8)+rect(-38,-58,76,19,c,6)+
      rect(-7,-58,14,55,"#fff5b7",2)+path("M0 -61Q-30 -89 -26 -64Q-24 -55 0 -58Q29 -53 26 -71Q18 -82 0 -61Z","#ff618b")+
      group(0,-33,star,.9)+group(-40,-69,star,.57)+group(39,-29,star,.45)}
      <rect x="-50" y="-90" width="100" height="94" fill="transparent"/></g>`;
  }

  // A folding toy house. Each wall and its working fixtures share one coordinate space.
  const sign=(x,y,label,size=20,c=ink)=>`<text x="${x}" y="${y}" fill="${c}" text-anchor="middle" font-family="Trebuchet MS,sans-serif" font-size="${size}" font-weight="900">${label}</text>`;
  const tap=(id,label,art)=>`<g data-club="${id}" role="button" aria-label="${label}" tabindex="0"><title>${label}</title>${art}</g>`;
  const candy=(x,y,w,label,fill)=>group(x,y,rect(-w/2,-20,w,44,"#be6f89",20)+rect(-w/2,-24,w,43,fill,20)+sign(0,5,label,19));
  function wall(id,dark) {
    const [paper,trim,carpet]=dark?["#75669e","#474679","#9789cd"]:({
      juice:["#fff4ca","#92dfce","#fd9d9c"], dream:["#ffdcf0","#c5aefc","#8fe0e4"], prize:["#ddd2ff","#89d8f3","#ff9fc7"]
    })[id];
    const window=rect(-100,0,200,248,"#fff8ef",78)+rect(-88,12,176,222,dark?"#423e80":"#a2e9ff",70)+
      oval(22,70,32,32,"#fff096","none")+(dark?oval(34,56,31,32,"#423e80","none")+group(-38,94,star,.6):group(-29,102,cloud,.9)+group(40,138,cloud,.85))+
      path("M-86 173Q-52 135 5 179Q50 134 86 167C86 254 -85 261 -86 173",dark?"#7062aa":"#96e7bc","none")+
      line("M0 13V234M-87 127H87","#fff9ec",10)+rect(-114,230,228,19,"#fff7e0",9);
    const plant=oval(0,0,66,13,"#81477432","none")+line("M0 -65Q-8 -111 -43 -154M4 -59L36 -181M3 -66L0 -200","#437970",6)+
      path("M0 -110C-167 -126 -96 -229 -48 -167Q-72 -220 -18 -218Q-50 -294 8 -276Q65 -301 26 -211C109 -251 72 -161 35 -147Q125 -209 88 -137Q70 -100 0 -110","#6bd0a0")+
      line("M-58 -154L-28 -136M5 -253V-209M67 -150L46 -136","#cdf0a4",7)+
      path("M-57 -85H57L43 -12Q37 4 -36 -5Z",carpet)+rect(-65,-106,130,29,"#fff2ca",9)+group(0,-45,star,.84);
    return rect(-303,0,1386,640,paper,0,"none")+
      repeat(25,i=>rect(i*57-303,0,26,355,"#fff9f344",0,"none"))+
      rect(-303,327,1386,123,trim,0,"none")+repeat(30,i=>rect(-300+i*48,336,38,91,"#fff8f738",12,"#58315930",2))+
      rect(-303,316,1386,20,"#fff9e9",5)+rect(-303,426,1386,24,"#ffefd1",5)+
      rect(-303,450,1386,210,dark?"#9c7da8":"#f4c699",0,"none")+
      repeat(4,i=>line("M-303 "+(455+i*52)+"h1386","#78475a44",3)+repeat(7,j=>rect(j*240-340+i%2*120,457+i*52,234,46,"#fff2cb55",10,"none")))+
      oval(390,533,368,76,carpet)+oval(390,530,350,64,"#ffffff28","#fff1d8",6)+
      repeat(12,i=>group(100+i*52,529+Math.sin(i*1.5)*27,star,.48))+
      group(-135,97,window)+group(915,97,window)+group(-105,496,plant,.83)+group(910,496,plant,1.06)+
      repeat(5,i=>group(-263+i*300,26,line("M0 0Q150 104 300 0",ink,4)+
        repeat(6,j=>group(25+j*50,14+42*Math.sin((j+.5)/6*Math.PI),path("M-18 0H18L0 35Z",[trim,"#ffc16d","#ffa4c4"][j%3])))));
  }
  const fruitColours=["#ff718d","#ffac4e","#8ed763","#9684fb"];
  function fruit(i) {
    const c=fruitColours[i];
    const face=oval(-9,1,2.5,3.5,ink,"none")+oval(9,1,2.5,3.5,ink,"none")+line("M-4 5Q0 11 4 5",ink,2)+oval(-14,7,4,2,"#ffb6bd","none")+oval(14,7,4,2,"#ffb6bd","none");
    const stem=path("M0 -15Q-24 -31 -10 -34L0 -27Q20 -40 14 -28Z","#7eca77");
    return (i===0?path("M0 25C-18 25 -41 -24 -9 -21L0 -18C43 -34 19 25 0 25",c):
      i===2?path("M0 -21C37 -38 29 27 6 23L0 21C-27 34 -42 -37 0 -21",c):oval(0,0,24,24,c))+
      (i===3?path("M-10 -22L-4 -26L3 -21L10 -23L5 -15L-4 -14Z","#7460c8"):stem)+
      line("M-15 -9L-11 -13","#fff5da",4)+face;
  }
  function drink(pair) {
    return line("M0 -32L5 -55L17 -58",ink,6)+line("M0 -32L5 -55L17 -58","#77eece",3)+
      path("M-21 -39H21L16 -4Q0 1 -16 -4Z",fruitColours[pair[0]])+
      path("M-19 -38H19L17 -22Q8 -17 0 -22Q-9 -28 -17 -22Z",fruitColours[pair[1]],"none")+
      rect(-24,-44,48,8,"#fff5df",4)+group(0,-21,star,.56)+line("M-13 -31L-11 -18","#fff9ed",3);
  }
  function kitchen(mix,order,drawer,treats) {
    const stocked=repeat(4,i=>tap("fruit"+i,["Strawberry","Orange","Apple","Blueberry"][i],group(65+88*(i%2),205+89*Math.floor(i/2),
      rect(-43,-43,86,85,"transparent",0,"none")+group(0,1,fruit(i),1.25))));
    const fridge=rect(8,116,204,349,"#53b3c4",31)+rect(8,109,204,336,"#86ece1",31)+
      rect(18,142,184,197,"#fffbe3",18)+rect(20,244,180,10,"#bce7f2",4)+
      rect(18,347,184,86,"#73d9cd",19)+rect(78,359,68,12,"#fff4e0",6)+
      group(50,391,star,.83)+sign(115,415,"fresh",21)+stocked;
    const table=rect(416,342,360,123,"#ec8c86",16)+rect(406,327,380,28,"#fff5db",12)+repeat(3,i=>{
      const open=drawer===i;
      const panel=rect(0,0,105,92,open?"#9d5561":"#ffb49a",13)+
        rect(28,open?68:10,49,12,"#fff2ce",6)+(open?"":rect(9,37,86,46,"#ffdac0",8,"#a84c7944")+group(52,59,star,.78));
      return group(430+i*112,359,tap("drawer"+i,open?"Close drawer":"Open drawer",panel)+
        (open?tap("snack"+i,["Take cocoa","Take sundae","Take tulips"][i],rect(4,2,96,64,"transparent",0,"none")+group(52,63,treats[i],.96)):""));
    });
    const blender=path("M620 173Q699 147 669 229Q655 257 620 253","#cdeffb")+path("M625 192Q673 170 652 224L630 232Z","#fff6df")+
      path("M485 150H645L622 271H509Z","#dffbff")+path("M505 214Q533 190 626 215L616 260H514Z",mix.length?fruitColours[mix[0]]:"#b5e7f2","none")+
      mix.map((i,j)=>group(535+j*59,223-j*14,fruit(i))).join("")+line("M507 169L511 192","white",8)+
      rect(480,135,170,25,"#face64",12)+rect(497,266,144,62,"#ff829d",17)+candy(569,298,120,"BLEND","#ffe481");
    return fridge+table+tap("blend","Blend a smoothie",blender)+tap("undo","Remove last fruit",candy(720,294,68,"↶","#fff3da"))+
      group(339,173,rect(-102,-56,204,121,"#bd835a",18)+rect(-95,-49,190,107,"#385d69",15)+sign(0,-19,"TODAY’S MIX",17,"#fff9dc")+
      group(-46,19,fruit(order[0]),.94)+sign(0,25,"+",26,"white")+group(46,19,fruit(order[1]),.94));
  }
  function dreamRoom(dark,head) {
    const curtains=rect(393,162,383,323,"#aa87ee",42)+rect(406,174,357,295,"#fff1e5",32)+
      repeat(7,i=>rect(417+i*48,190,46,215,"#ffbddf",22,"#d682b9",2))+
      rect(451,199,268,142,"#fffcef",38)+rect(465,210,240,114,"#fce8ef",34,"#ffd1dd",3);
    const quilt=rect(387,338,391,149,"#7862bd",33)+rect(390,331,385,130,"#b69cfe",28)+
      repeat(5,i=>group(439+i*72,407,star,1.25))+rect(388,331,389,42,"#fff4cc",19)+
      repeat(10,i=>oval(410+i*38,352,6,6,"#f3b29c","none"))+
      rect(413,469,44,28,"#835fa7",9)+rect(710,469,44,28,"#835fa7",9);
    const bed=tap("bed",head?"Wake up":"Tuck in",curtains+head+quilt+
      candy(582,469,152,head?"Wake up":"Tuck in","#ffcfed")+(head?sign(696,233,"z Z",30)+sign(732,196,"Z",38):""));
    const cupboard=rect(11,139,207,328,"#e994ac",22)+rect(8,134,209,321,"#fdb5be",24)+rect(16,150,192,202,"#b5709c",14)+
      line("M21 183H205","#fff2cd",8)+repeat(3,i=>group(54+i*58,223,
        line("M0 0V-22Q18 -44 0 -44Q-9 -43 -8 -36",ink,4)+
        path("M-19 -18Q0 0 19 -18L40 -2L30 22L20 17L34 96Q0 109 -34 96L-20 17L-30 22L-39 -2Z",["#85ecd9","#ffdd79","#beabff"][i])+group(0,27,star,.79)))+
      candy(113,403,172,"Try a look","#fff4cd");
    const lamp=line("M306 0V115",ink,5)+oval(306,175,65,66,"#fff8b666","none")+oval(306,179,27,35,dark?"#a1a4eb":"#ffef78")+
      path("M246 171L265 116Q303 89 346 116L365 171Q358 195 335 180Q305 196 279 180Q256 193 246 171Z","#8ee2e0")+group(306,146,star,1.2);
    return bed+tap("closet","Try a look",cupboard)+tap("lamp","Toggle night light",lamp)+
      (dark?'<g pointer-events="none">'+repeat(26,i=>group(-260+i*51,98+(i*151)%180,star,.35+(i%3)*.12))+'</g>':"");
  }
  const toys=[
    ["Peach bun","bun","#ffb4bc"],["Lilac cub","bear","#c9acf8"],["Sunny cat","kitten","#ffdd72"],
    ["Mint pup","pup","#8ee5be"],["Sky chick","chick","#8fdaff"]
  ];
  function toy(i,awake=false) {
    const [,kind,c]=toys[i];
    return group(0,-1,pal(kind,c,awake?"bow":"",awake,true),.55);
  }
  function arcade(won) {
    const box=rect(306,114,468,367,"#bc5b97",35)+rect(302,103,468,362,"#ff84ae",35)+
      rect(323,151,426,218,"#85cfef",26)+rect(333,160,406,204,"#ccf5fa",24,"none")+
      group(425,250,cloud)+group(660,220,cloud,.91)+
      repeat(8,i=>group(378+i*44,198+(i*73)%110,star,.5))+
      rect(332,351,410,22,"#ae89df",7)+
      repeat(5,i=>`<g data-plush="${i}">${group(370+i*83,350,toy(i),1.38)}</g>`)+
      `<g id="club-crane" transform="translate(370 0)">
        <path id="club-cord" d="M0 149V186" stroke="${ink}" stroke-width="7"/>
        <g id="club-grip" transform="translate(0 186)">
        ${line("M-4 0L-32 27L-19 48M4 0L32 27L19 48",ink,13)+line("M-4 0L-32 27L-19 48M4 0L32 27L19 48","#fff5df",7)+oval(0,1,16,14,"#fa9cbc")}
        <g id="club-catch"></g></g></g>`+
      rect(300,97,472,62,"#ffafc9",25)+sign(534,138,"PLUSH PARADE",29)+
      repeat(3,i=>group(327+i*25,129,star,.65)+group(691+i*25,129,star,.65))+
      candy(535,417,205,"DROP CLAW","#ffed82")+group(360,415,star,1.4)+group(710,415,star,1.4);
    const shelf=rect(8,113,269,136,"#725494",26)+rect(12,105,261,135,"#fff3cc",24)+sign(142,142,"My prizes",24)+
      repeat(5,i=>group(41+51*i,211,won.includes(i)?toy(i):oval(0,-21,20,23,"#d5c1e4","#af90c4",2)+sign(0,-13,"?",26,"#fff")));
    return tap("claw","Drop claw",box)+tap("prizes","Open my bag",shelf);
  }
  function clubRoom(id,state,head) {
    const dark=id==="dream" && state.dark;
    return wall(id,dark)+(id==="juice"?kitchen(state.mix,state.order,state.drawer,state.treats):id==="dream"?dreamRoom(dark,head):arcade(state.won));
  }
  // A toy apartment with a skylight and four paint schemes.
  function loft(theme,night) {
    const [paper,trim,shade]=[
      ["#ffe5db","#ff9eb5","#a8dfd5"],["#d5f7ed","#78cbd3","#bba7ee"],
      ["#ebe0ff","#b6a2e9","#ffbd8c"],["#fff3c8","#ffbe79","#a2deaf"]
    ][theme];
    const sky=night?"#43447b":"#8be0fb";
    const window=rect(-178,0,356,244,"#fff9de",44)+rect(-164,13,328,214,sky,34)+
      (night?oval(73,68,36,36,"#ffe494","none")+oval(87,56,32,32,sky,"none")+
        repeat(13,i=>group(-136+i*22,40+i*37%84,star,.35)):
        oval(75,68,37,37,"#ffec80","none")+group(-57,87,cloud,.93)+group(109,107,cloud,.76))+
      repeat(7,i=>group(-162+i*46,215,rect(0,-55-(i*43)%55,46,58+(i*43)%55,night?"#68609c":i%2?"#a7bedc":"#9fd6dd",5,"none")+
        repeat(4,j=>rect(8+(j%2)*19,-42+Math.floor(j/2)*18,10,11,night?"#ffebaf":"#ecffff",2,"none"))))+
      line("M-60 15V226M60 15V226M-163 127H163","#fff9f0",9)+rect(-189,224,378,18,"#fff7db",8)+
      [1,-1].map(k=>`<g transform="scale(${k} 1)">${path("M-202 -8H-83Q-100 71 -161 137L-129 240Q-158 257 -204 239Z",trim)+
      line("M-168 12Q-169 55 -187 105M-137 12Q-146 74 -173 111","#fff7",7)+rect(-209,120,55,24,"#ffdc87",9)+group(-170,132,star,.85)}</g>`).join("");
    const side=group(0,0,rect(-97,0,194,218,"#fff8f2",23)+rect(-84,12,168,192,shade,12)+
      oval(34,64,26,26,"#fff198","none")+path("M-83 130L-28 62L43 154L84 111V198H-83Z",trim,"none")+
      path("M-84 176L-20 142L10 166L84 95V199H-84Z","#fff4da","none")+group(-46,45,cloud,.52));
    const mat=oval(390,527,349,79,"#be755f66","none")+oval(390,519,347,76,shade)+
      oval(390,519,325,64,"none","#fffcdb",7)+repeat(17,i=>group(102+i*36,520+Math.sin(i*1.5)*19,star,.55));
    const light=night?"#ffe780":"#fffada";
    return rect(-303,0,1386,640,paper,0,"none")+repeat(32,i=>rect(-303+i*44,0,20,345,"#ffffff4a",1,"none"))+
      rect(-303,335,1386,122,shade,1,"none")+repeat(33,i=>rect(-302+i*44,349,32,93,"#fff4",7,"#55335022",2))+
      rect(-303,327,1386,16,"#fffbea",6)+rect(-303,437,1386,19,"#ffefcf",4)+
      rect(-303,456,1386,200,"#dfa377",1,"none")+
      repeat(4,i=>repeat(9,j=>rect(-398+j*184+i%2*92,459+i*50,181,47,(i+j)%3?"#ffd7a6":"#ffdfbd",5,"none")))+
      group(-152,149,side)+group(931,149,side)+group(390,98,window)+mat+
      repeat(4,i=>group(-290+i*342,17,line("M0 0Q171 161 342 0",ink,4)+
        repeat(8,j=>group(21+j*43,18+63*Math.sin((j+.5)*Math.PI/8),
          oval(0,0,20,20,"#fff7a74a","none")+oval(0,0,10,12,j%2?light:"#ffb4cb",ink,2)))))+
      (night?rect(-303,0,1386,640,"#322b7647",0,"none"):"")+
      tap("paint","Change the wallpaper",group(91,148,rect(-66,-33,132,66,"#fff9db",29)+repeat(3,i=>oval(-34+i*34,0,15,15,["#ff91b6","#77dbcd","#c19cf5"][i],ink,2))))+
      tap("sky","Day or night",group(674,145,rect(-45,-35,90,70,night?"#494887":"#a8ebff",31)+oval(0,0,23,23,"#ffe57f")+(night?oval(9,-7,21,20,"#494887","none"):group(15,17,cloud,.4))));
  }

  // The origin of each movable piece is the middle of its base.
  const furnishings={
    sofa:alt=>{
      const c=alt?"#73d7d0":"#ff94b6",p=alt?"#bbf5d8":"#ffc2cf";
      return oval(0,-6,163,16,"#7751643b","none")+[-119,119].map(x=>rect(x-12,-39,24,39,"#bb8164",8)).join("")+
        rect(-147,-176,294,136,c,41)+[-68,68].map(x=>rect(x-64,-161,128,95,p,23)+oval(x,-117,8,7,c,ink,2)).join("")+
        rect(-156,-84,312,68,c,23)+rect(-131,-99,262,48,p,20)+line("M0 -97V-52",ink,3)+
        [-141,141].map(x=>rect(x-27,-122,54,100,c,23)+oval(x,-100,25,20,p)+group(x,-59,star,.94)).join("");
    },
    table:alt=>oval(0,-5,106,12,"#8c625c3b","none")+[-69,69].map(x=>rect(x-11,-87,22,87,"#c58a64",9)).join("")+
      rect(-89,-78,178,38,alt?"#fb9aaf":"#86cabb",11)+oval(0,-59,7,7,"#ffda75")+
      rect(-112,-108,224,36,"#dc945e",16)+rect(-112,-113,224,27,alt?"#ffe0e6":"#fff2bf",13)+line("M-90 -102H88","#ffffffab",5),
    mirror:on=>oval(0,-5,92,13,"#68467344","none")+rect(-87,-286,174,276,"#eb94b1",52)+
      rect(-72,-271,144,218,on?"#f8e7ff":"#baeeff",48)+line("M-41 -153L22 -223M-26 -128L31 -194","#fff9",13)+
      [-76,76].map(x=>repeat(5,i=>oval(x,-229+i*39,10,10,on?"#fff197":"#ffffeb",ink,2))).join("")+
      rect(-98,-82,196,77,"#ffbfd2",15)+rect(-107,-91,214,24,"#fff9e8",10)+
      group(0,-39,star,1.19)+rect(-66,-132,34,40,"#9ddfd9",8)+rect(-60,-148,22,16,"#ffdf78",5)+
      rect(42,-117,25,25,"#ae8ddd",4)+path("M46 -117V-142L62 -151V-117Z","#ff6888"),
    tank:fed=>rect(-103,-137,206,131,"#c6f7ff",17)+path("M-97 -109Q-72 -118 -42 -108T14 -108T97 -111V-21H-97Z","#6dd8ef","none")+
      line("M-69 -17Q-42 -48 -77 -76M69 -19Q38 -36 63 -61","#4ca48c",9)+
      repeat(12,i=>oval(-90+i*16,-18,11,9,i%2?"#ffc3da":"#ffe2a4",ink,2))+
      `<g class="tank-fish">${group(fed?15:-18,fed?-87:-60,path("M-16 -2L-41 -16V15Z","#ff8069")+oval(0,0,24,17,"#ffab52")+
        oval(10,-4,4,4,ink,"none")+line("M-6 -12V11","#fff7cf",7))}</g>`+
      repeat(4,i=>oval(51+(i%2)*11,-72-i*11,4,4,"none","white",2))+
      (fed?repeat(6,i=>oval(-60+i*21,-97+(i%2)*11,4,4,"#bb7358","none")):"")+
      rect(-109,-144,218,22,"#9390dc",10)+rect(-108,-20,216,20,"#9286d9",9),
    glow:on=>(on?oval(0,-176,120,122,"#fff78a66","none"):"")+oval(0,-10,53,12,"#dea476")+rect(-8,-199,16,184,"#fff1b3",7)+
      oval(0,-138,22,27,on?"#fff58a":"white")+path("M-76 -146L-47 -243H47L76 -146Q48 -121 26 -143Q0 -121 -26 -143Q-48 -121 -76 -146Z",on?"#ffc371":"#b8a9ef")+
      group(0,-194,star,1.7)+line("M48 -143V-92",ink,3)+oval(48,-89,9,10,"#ffe481"),
    dance:on=>rect(-76,-122,152,118,"#8d66bf",20)+rect(-71,-117,142,103,"#a690ee",19)+
      [-39,39].map(x=>oval(x,-55,29,29,"#554b7d")+oval(x,-55,18,18,on?"#f9a9d1":"#98ecdf")+oval(x,-55,9,9,"#fff7d1")).join("")+
      repeat(9,i=>rect(-51+i*12,-92-(on?(i*7)%17:4),8,(on?(i*7)%17:4)+4,i%2?"#fff895":"#aafae2",3,"none"))+
      (on?sign(0,-139,"♪  ♫  ♪",38):""),
    fern:on=>repeat(5,i=>group(0,-58,`<g transform="rotate(${-57+i*29})">${path("M0 0Q-65 -71 0 -128Q61 -88 0 0Z",i%2?"#61c19b":"#84d490")+line("M0 -17V-99","#439677",4)}</g>`))+
      (on?repeat(4,i=>group(-75+i*49,-122-(i%2)*34,star,.85)):"")+path("M-57 -78H57L45 -8Q0 5 -45 -8Z","#ff998e")+
      rect(-64,-88,128,25,"#ffe8ad",9)+line("M-28 -35Q0 -12 28 -35",ink,4),
    canvas:night=>rect(-86,-133,172,133,"#c18d68",12)+rect(-77,-124,154,115,night?"#7466b9":"#a1e9ff",8)+
      oval(34,-96,17,17,"#fff287","none")+path("M-73 -36L-23 -98L1 -66L19 -85L73 -33V-14H-73Z",night?"#aca0ff":"#6fbca4","none")+
      (night?group(-41,-95,star,.7):group(-34,-89,cloud,.55))
  };
  // Fill the space around the playset on a tall phone with a roof and garden.
  function exterior() {
    return `<svg aria-hidden="true" id="club-roof" viewBox="0 0 780 350">
      ${group(88,119,cloud,1.35)+group(611,86,cloud,1.7)+rect(601,116,67,147,"#c87c86",8)+rect(589,103,91,26,"#ffe4ad",9)}
      ${path("M-32 339L390 70L812 339V371H-32Z","#ef9ab0")+repeat(5,i=>line(`M${350-i*67} ${133+i*42}H${430+i*67}`,"#c96787",7))}
      ${line("M-23 342L390 73L803 342",ink,35)+line("M-23 342L390 73L803 342","#fff1c8",24)}
      ${oval(390,233,78,78,"#fff5de")+oval(390,233,63,63,"#9cdded")+line("M390 170V297M327 233H453","#fff6dd",11)}
      ${rect(-5,326,790,24,"#fff0c7",7)}
    </svg><svg aria-hidden="true" id="club-garden" viewBox="0 0 780 530">
      ${path("M293 0H487L691 530H89Z","#ffe4b1","none")+repeat(4,i=>line(`M${292-18*i} ${10+32*i}H${488+18*i}`,"#e9aa7f",5))}
      ${repeat(12,i=>group(i<6?i*49:538+(i-6)*50,39+19*(i%2),leaf,1.7))}
      ${repeat(22,i=>group(i<11?i*25:525+(i-11)*25,16+(i*23)%73,star,.6+(i%2)*.25))}
    </svg>`;
  }
  return {exterior,loft,furnishings,clubRoom,toys,toy,fruit,drink,landscape,uprightLandscape,building,layer,stack,pal,present};
})();
