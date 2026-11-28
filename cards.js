/* Cartes et personnages de Tripote Party (dessins vectoriels). */
window.CARDS=(function(){
const INK = "#1b1530";
const eye = (x,y,r=8,px=1,py=1.5,p=3.8) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x+px}" cy="${y+py}" r="${p}" fill="${INK}"/><circle cx="${x+px+1.8}" cy="${y+py-1.4}" r="1.3" fill="#fff"/>`;
const smile = (x,y,w,h,sw=3.5,col=INK) =>
  `<path d="M${x-w} ${y} Q${x} ${y+h} ${x+w} ${y}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"/>`;
const blobs = (c1="#ffffff22", c2="#00000018") =>
  `<circle cx="30" cy="40" r="90" fill="${c1}"/><circle cx="190" cy="250" r="110" fill="${c2}"/><circle cx="170" cy="30" r="38" fill="${c1}"/>`;

const cards = [
/* 1 */ { n:1, name:"Papi Turbo", a:"#ff9248", b:"#bf1230", art:`
  ${blobs()}
  <defs><linearGradient id="f1" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffe066"/><stop offset="1" stop-color="#ff6b2c"/></linearGradient></defs>
  <path d="M142 200 Q205 170 214 232 Q205 286 142 262 Z" fill="url(#f1)"/>
  <path d="M150 218 Q190 205 194 232 Q188 258 150 248 Z" fill="#fff3b0"/>
  <path d="M170 150 h30 M176 168 h26 M182 280 h22" stroke="#ffffff88" stroke-width="4" stroke-linecap="round"/>
  <g transform="rotate(14 142 236)"><rect x="112" y="196" width="40" height="86" rx="20" fill="#eef2f8"/><rect x="112" y="220" width="40" height="12" fill="#e63946"/><circle cx="132" cy="206" r="6" fill="#4cc9f0"/></g>
  <path d="M46 290 Q50 182 100 170 Q150 182 154 290Z" fill="#2f4de0"/>
  <path d="M100 170 L84 200 L100 290 L116 200Z" fill="#fff"/><path d="M84 176 L100 210 L100 170Z" fill="#1f35a8"/>
  <circle cx="48" cy="246" r="40" fill="none" stroke="${INK}" stroke-width="10"/><circle cx="48" cy="246" r="7" fill="${INK}"/>
  <path d="M48 206v80M8 246h80M20 218l56 56M76 218l-56 56" stroke="${INK}" stroke-width="3"/>
  <circle cx="100" cy="94" r="42" fill="#f6c8a4"/>
  <circle cx="58" cy="92" r="13" fill="#fff"/><circle cx="142" cy="92" r="13" fill="#fff"/><circle cx="60" cy="116" r="8" fill="#fff"/><circle cx="140" cy="116" r="8" fill="#fff"/>
  <path d="M72 60 Q100 44 128 60" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>
  <circle cx="84" cy="94" r="14" fill="#ffffff66" stroke="${INK}" stroke-width="3.5"/><circle cx="116" cy="94" r="14" fill="#ffffff66" stroke="${INK}" stroke-width="3.5"/><path d="M98 94h4" stroke="${INK}" stroke-width="3.5"/>
  <circle cx="86" cy="95" r="4" fill="${INK}"/><circle cx="118" cy="95" r="4" fill="${INK}"/>
  <path d="M74 114 Q100 100 126 114 Q112 126 100 120 Q88 126 74 114Z" fill="#fff"/>
  <path d="M84 128 Q100 142 116 128" fill="#fff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`},

/* 2 */ { n:2, name:"Vomito", a:"#2bd68e", b:"#0a5e52", art:`
  ${blobs("#ffffff1f","#00000022")}
  <defs><linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d6f5a8"/><stop offset="1" stop-color="#7cc84a"/></linearGradient>
  <linearGradient id="s2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c8f23a"/><stop offset="1" stop-color="#8bd12b"/></linearGradient></defs>
  <path d="M84 134 C60 190 130 196 96 290 L140 290 C150 210 122 190 124 134Z" fill="url(#s2)"/>
  <circle cx="70" cy="196" r="7" fill="#c8f23a"/><circle cx="150" cy="214" r="9" fill="#8bd12b"/><circle cx="58" cy="236" r="5" fill="#c8f23a"/>
  <circle cx="100" cy="98" r="56" fill="url(#g2)"/>
  <circle cx="64" cy="112" r="11" fill="#ff8fab55"/><circle cx="136" cy="112" r="11" fill="#ff8fab55"/>
  <path d="M60 58 L84 70 M140 58 L116 70" stroke="#3b6b1c" stroke-width="6" stroke-linecap="round"/>
  ${eye(80,86,14,-3,3,5.5)}${eye(120,86,14,3,3,5.5)}
  <path d="M64 80 Q80 64 96 80 M104 80 Q120 64 136 80" fill="#9fd36a" stroke="none"/>
  <ellipse cx="100" cy="138" rx="26" ry="16" fill="#5a1f3a"/><ellipse cx="100" cy="146" rx="14" ry="8" fill="#ff6b8b"/>
  <path d="M30 70 q-8 14 0 22 q8 -8 0 -22Z" fill="#8ee3ff"/><path d="M170 54 q-8 14 0 22 q8 -8 0 -22Z" fill="#8ee3ff"/>`},

/* 3 */ { n:3, name:"Cavalier Gérard", a:"#e0a35c", b:"#6b3a1a", art:`
  ${blobs()}
  <path d="M-10 290 C0 200 40 170 92 176 L146 196 C172 200 176 232 146 236 L118 240 C106 262 108 280 120 290Z" fill="#b56a2c"/>
  <path d="M60 178 C40 150 64 120 96 130 C80 148 84 166 98 178Z" fill="#3b1f0e"/><path d="M14 230 C30 200 52 192 70 192 C50 206 40 224 36 250Z" fill="#3b1f0e"/>
  <path d="M120 196 L132 168 L148 192Z" fill="#9c5a24"/><circle cx="134" cy="208" r="6" fill="#1b1530"/><circle cx="136" cy="206" r="2" fill="#fff"/>
  <circle cx="158" cy="226" r="3.5" fill="#6b3a1a"/>
  <rect x="70" y="108" width="62" height="86" rx="22" fill="#27407a"/>
  <path d="M101 112 L92 134 L101 172 L110 134Z" fill="#fff"/><path d="M101 126 L96 138 L101 168 L106 138Z" fill="#e63946"/>
  <circle cx="101" cy="78" r="30" fill="#f6c8a4"/><path d="M71 74 Q74 44 104 46 Q132 46 132 76 Q118 58 96 62 Q80 62 71 74Z" fill="#3b2a1a"/>
  ${eye(90,82,6,0.5,1,2.8)}${eye(112,82,6,0.5,1,2.8)}${smile(101,94,9,8,3)}
  <path d="M132 134 l18 -4 l6 40 l-30 6Z" fill="#ff9f1c"/><path d="M136 132 q10 -26 18 -2" fill="none" stroke="#7a3f00" stroke-width="4"/>`},

/* 4 */ { n:4, name:"Chef Spaghetti", a:"#ff6a55", b:"#9b1226", art:`
  ${blobs()}
  <path d="M14 70 q22 -34 42 0 t42 0" fill="none" stroke="#ffd34d" stroke-width="8" stroke-linecap="round" transform="translate(-4 150)"/>
  <path d="M110 238 q22 -34 42 0 t42 0" fill="none" stroke="#ffd34d" stroke-width="8" stroke-linecap="round" transform="translate(-10 -40)"/>
  <circle cx="26" cy="236" r="13" fill="#7a1f12"/><circle cx="176" cy="150" r="11" fill="#7a1f12"/><circle cx="170" cy="232" r="9" fill="#7a1f12"/>
  <path d="M40 290 Q44 186 100 176 Q156 186 160 290Z" fill="#fff"/><path d="M100 176 L84 204 L100 224 L116 204Z" fill="#e63946"/>
  <circle cx="100" cy="98" r="40" fill="#f6c8a4"/>
  <circle cx="62" cy="40" r="24" fill="#fff"/><circle cx="100" cy="30" r="28" fill="#fff"/><circle cx="138" cy="40" r="24" fill="#fff"/>
  <rect x="66" y="42" width="68" height="34" rx="6" fill="#fff"/><rect x="66" y="64" width="68" height="12" fill="#e8ecf4"/>
  ${eye(86,96,6,0,1,3)}${eye(114,96,6,0,1,3)}
  <path d="M70 114 Q86 104 100 114 Q114 104 130 114 Q118 128 100 120 Q82 128 70 114Z" fill="#3b2a1a"/>
  <path d="M60 114 q-12 -2 -10 -14" fill="none" stroke="#3b2a1a" stroke-width="5" stroke-linecap="round"/><path d="M140 114 q12 -2 10 -14" fill="none" stroke="#3b2a1a" stroke-width="5" stroke-linecap="round"/>
  <path d="M86 128 Q100 140 114 128Z" fill="#7a1f12"/>`},

/* 5 */ { n:5, name:"Bob le Pigeon", a:"#6a86ff", b:"#1a2468", art:`
  ${blobs("#ffffff22","#00000026")}
  <defs><linearGradient id="g5" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2ec4b6"/><stop offset="1" stop-color="#b14bd8"/></linearGradient></defs>
  <circle cx="100" cy="214" r="84" fill="#8d99ae"/><path d="M20 230 Q30 160 80 196 Q60 250 20 230Z" fill="#6c7a92"/>
  <path d="M30 280 Q40 190 100 176 Q160 190 170 280Z" fill="#14102a"/><path d="M100 176 L82 200 L100 290 L118 200Z" fill="#2a2548"/><path d="M100 196 v90" stroke="#9aa5b8" stroke-width="3" stroke-dasharray="5 4"/>
  <ellipse cx="100" cy="150" rx="42" ry="30" fill="url(#g5)"/>
  <circle cx="98" cy="92" r="46" fill="#a6b2c6"/>
  <path d="M138 78 L192 92 L138 106Z" fill="#ffa62b"/><path d="M138 92 L192 92" stroke="#c77700" stroke-width="2.5"/>
  <rect x="152" y="96" width="38" height="10" rx="3" fill="#f4d58d"/><rect x="152" y="104" width="38" height="8" rx="3" fill="#6bbf59"/><rect x="152" y="110" width="38" height="8" rx="3" fill="#e5734a"/>
  <circle cx="116" cy="82" r="11" fill="#ff8a00"/><circle cx="116" cy="82" r="7" fill="#fff"/><circle cx="118" cy="83" r="3.6" fill="${INK}"/>
  <path d="M92 52 Q104 36 120 46" fill="none" stroke="#8793a8" stroke-width="6" stroke-linecap="round"/>`},

/* 6 */ { n:6, name:"Tonton Disco", a:"#ff52c8", b:"#6a0f7a", art:`
  ${blobs()}
  <g transform="translate(30 176)"><circle r="30" fill="#dfe6ee"/><path d="M-30 0h60M0 -30v60M-22 -22l44 44M22 -22l-44 44" stroke="#9aa8bb" stroke-width="2.5"/><circle r="30" fill="none" stroke="#fff" stroke-width="3"/><circle cx="-10" cy="-10" r="7" fill="#fff"/></g>
  
  <path d="M82 30 l3 -9 l3 9 l9 3 l-9 3 l-3 9 l-3 -9 l-9 -3Z" fill="#ffe066"/><path d="M170 120 l2 -6 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2Z" fill="#fff"/><path d="M20 140 l2 -6 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2Z" fill="#ffe066"/>
  <path d="M138 196 L172 58" stroke="#f72585" stroke-width="22" stroke-linecap="round"/><circle cx="174" cy="48" r="12" fill="#c68642"/><path d="M174 40 v-26" stroke="#c68642" stroke-width="9" stroke-linecap="round"/>
  <path d="M34 290 Q40 188 100 176 Q160 188 166 290Z" fill="#f72585"/><path d="M100 176 L72 206 L100 290 L128 206Z" fill="#ffd23f"/><path d="M72 206 L100 290 L60 290Z" fill="#d11a78"/>
  <circle cx="100" cy="70" r="50" fill="#2a1a14"/><circle cx="58" cy="48" r="22" fill="#2a1a14"/><circle cx="142" cy="48" r="22" fill="#2a1a14"/><circle cx="100" cy="30" r="24" fill="#2a1a14"/>
  <circle cx="100" cy="104" r="36" fill="#c68642"/>
  <rect x="62" y="92" width="34" height="22" rx="8" fill="#14102a"/><rect x="104" y="92" width="34" height="22" rx="8" fill="#14102a"/><path d="M96 100h8" stroke="#ffd23f" stroke-width="4"/>
  <path d="M68 98 l12 0 M110 98 l12 0" stroke="#ffffff66" stroke-width="3" stroke-linecap="round"/>
  <path d="M76 126 Q100 148 124 126Z" fill="#fff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`},

/* 7 */ { n:7, name:"Ninja Raté", a:"#4a4e69", b:"#0c0d16", win:true, art:`
  ${blobs("#ffffff18","#00000030")}
  <g fill="#b0583a"><rect x="150" y="-4" width="60" height="300"/></g>
  <path d="M150 40h60M150 100h60M150 160h60M150 220h60M180 -4v44M165 40v60M195 40v60M180 100v60M165 160v60M195 160v60M180 220v70" stroke="#7a3320" stroke-width="3" fill="none"/>
  <path d="M36 290 Q42 188 100 176 Q158 188 164 290Z" fill="#242438"/><path d="M100 176 L100 290" stroke="#3a3a58" stroke-width="3"/>
  <path d="M60 88 Q10 70 -4 110 Q30 96 62 112Z" fill="#e63946"/><path d="M60 96 Q16 100 0 140 Q34 120 62 124Z" fill="#c1121f"/>
  <circle cx="100" cy="96" r="46" fill="#1f1f33"/>
  <rect x="58" y="82" width="84" height="38" rx="19" fill="#f6c8a4"/>
  <path d="M54 76 H146 V94 H54Z" fill="#e63946"/><rect x="88" y="78" width="24" height="12" rx="3" fill="#ffd23f"/>
  <g fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"><path d="M78 104 m-9 0 a9 9 0 1 1 9 9 a5 5 0 1 1 -5 -5 a2 2 0 1 1 2 2"/><path d="M122 104 m-9 0 a9 9 0 1 1 9 9 a5 5 0 1 1 -5 -5 a2 2 0 1 1 2 2"/></g>
  <path d="M90 126 q10 -6 20 0" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M120 40 l5 -12 l5 12 l12 5 l-12 5 l-5 12 l-5 -12 l-12 -5Z" fill="#ffd23f"/><path d="M52 44 l4 -10 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4Z" fill="#ffd23f"/><path d="M26 118 l3 -7 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3Z" fill="#ffffffcc"/>
  <circle cx="138" cy="66" r="9" fill="#e86a8a"/><path d="M133 66h10M138 61v10" stroke="#fff" stroke-width="2"/>`},

/* 8 */ { n:8, name:"Docteur Pastèque", a:"#8be04e", b:"#13703a", art:`
  ${blobs("#ffffff26","#00000020")}
  <path d="M30 290 Q36 190 100 178 Q164 190 170 290Z" fill="#fff"/><path d="M100 178 L76 206 L100 232 L124 206Z" fill="#dfe8f2"/><path d="M100 232 V290" stroke="#c9d6e6" stroke-width="3"/>
  <path d="M70 188 Q60 236 100 244 Q140 236 130 188" fill="none" stroke="#3a86ff" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="248" r="10" fill="#cfd8e6" stroke="#8aa0bf" stroke-width="3"/>
  <circle cx="100" cy="96" r="54" fill="#2a9d55"/>
  <path d="M100 42 Q76 96 100 150 M100 42 Q124 96 100 150 M100 42 Q54 96 100 150 M100 42 Q146 96 100 150" stroke="#1d7a40" stroke-width="5" fill="none" opacity=".7"/>
  <circle cx="100" cy="96" r="47" fill="#f1f7cf"/><circle cx="100" cy="96" r="42" fill="#ff5470"/>
  <g fill="#1b1530"><ellipse cx="66" cy="76" rx="3" ry="5" transform="rotate(-30 66 76)"/><ellipse cx="134" cy="76" rx="3" ry="5" transform="rotate(30 134 76)"/><ellipse cx="72" cy="124" rx="3" ry="5" transform="rotate(30 72 124)"/><ellipse cx="130" cy="126" rx="3" ry="5" transform="rotate(-30 130 126)"/><ellipse cx="100" cy="66" rx="3" ry="5"/></g>
  ${eye(84,92,10,0,1,4.4)}${eye(116,92,10,0,1,4.4)}${smile(100,112,14,16,4,"#fff")}
  <circle cx="100" cy="46" r="15" fill="#e1e8f2"/><circle cx="100" cy="46" r="9" fill="#9fb3cc"/><path d="M82 52 Q100 34 118 52" fill="none" stroke="#3a3a4a" stroke-width="5"/>
  <path d="M168 60 h18 M177 51 v18" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`},

/* 9 */ { n:9, name:"Madame Dodo", a:"#a66bff", b:"#33109a", art:`
  ${blobs()}
  <text x="8" y="92" font-size="34" font-weight="900" fill="#ffffffcc" font-family="Inter,Segoe UI,sans-serif">Z</text><text x="16" y="66" font-size="24" font-weight="900" fill="#ffffff99" font-family="Inter,Segoe UI,sans-serif">z</text><text x="24" y="46" font-size="16" font-weight="900" fill="#ffffff77" font-family="Inter,Segoe UI,sans-serif">z</text>
  <path d="M34 290 Q40 190 100 178 Q160 190 166 290Z" fill="#c9a6ff"/><path d="M100 178 L80 204 L100 214 L120 204Z" fill="#fff"/>
  <path d="M60 220 l3 -7 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3Z M128 246 l3 -7 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3Z" fill="#ffe066"/>
  <circle cx="100" cy="82" r="56" fill="#c4553a"/><circle cx="56" cy="56" r="20" fill="#c4553a"/><circle cx="144" cy="54" r="20" fill="#c4553a"/><circle cx="100" cy="30" r="20" fill="#c4553a"/><circle cx="62" cy="110" r="16" fill="#c4553a"/><circle cx="140" cy="112" r="16" fill="#c4553a"/>
  <circle cx="100" cy="104" r="38" fill="#f6c8a4"/>
  <path d="M64 70 Q100 40 136 70 Q120 82 100 78 Q80 82 64 70Z" fill="#c4553a"/>
  <g><ellipse cx="82" cy="102" rx="10" ry="8" fill="#fff"/><ellipse cx="118" cy="102" rx="10" ry="8" fill="#fff"/><circle cx="82" cy="105" r="4" fill="${INK}"/><circle cx="118" cy="105" r="4" fill="${INK}"/>
  <path d="M70 100 Q82 90 94 100Z M106 100 Q118 90 130 100Z" fill="#f0a98a"/><path d="M70 100h24M106 100h24" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/></g>
  <path d="M74 114 q8 6 16 0 M110 114 q8 6 16 0" fill="none" stroke="#b97fd6" stroke-width="3" stroke-linecap="round"/>
  <ellipse cx="100" cy="132" rx="8" ry="10" fill="#7a2e4a"/>
  <g transform="translate(130 190)"><path d="M0 0 h46 v40 a22 22 0 0 1 -22 22 h-2 a22 22 0 0 1 -22 -22Z" fill="#fff"/><path d="M46 8 h8 a12 12 0 0 1 0 28 h-8" fill="none" stroke="#fff" stroke-width="7"/><path d="M0 12h46v10H0Z" fill="#6f4a2a"/>
  <path d="M12 -8 q-8 -12 0 -22 M26 -8 q-8 -12 0 -22 M40 -8 q-8 -12 0 -22" fill="none" stroke="#ffffffaa" stroke-width="4" stroke-linecap="round"/></g>`},

/* 10 */ { n:10, name:"Capitaine Canard", a:"#3dd0ff", b:"#0b45c0", art:`
  ${blobs()}
  <path d="M-10 190 q30 -14 60 0 t60 0 t60 0 t60 0 V290 H-10Z" fill="#ffffff2e"/><path d="M-10 214 q30 -14 60 0 t60 0 t60 0 t60 0 V290 H-10Z" fill="#ffffff2e"/>
  <path d="M34 290 Q40 188 100 178 Q160 188 166 290Z" fill="#f4f7ff"/>
  <path d="M38 214 H162 M36 238 H164 M34 262 H166" stroke="#1d4fc4" stroke-width="9"/>
  <circle cx="100" cy="100" r="40" fill="#f6c8a4"/>
  <path d="M62 112 Q66 176 100 184 Q134 176 138 112 Q120 132 100 128 Q80 132 62 112Z" fill="#f4f7ff"/>
  <path d="M76 124 Q100 138 124 124 Q112 118 100 120 Q88 118 76 124Z" fill="#e0e6f2"/>
  <path d="M72 82 q12 -8 22 0 M106 82 q12 -8 22 0" stroke="#f4f7ff" stroke-width="7" stroke-linecap="round" fill="none"/>
  ${eye(84,92,7,0.5,1,3.4)}${eye(116,92,7,0.5,1,3.4)}<ellipse cx="100" cy="104" rx="8" ry="6" fill="#e8a583"/>
  <path d="M54 70 Q56 22 100 22 Q144 22 146 70Z" fill="#102a6b"/><rect x="50" y="62" width="100" height="16" rx="8" fill="#f4f7ff"/><path d="M40 78 H160" stroke="#0a1c4d" stroke-width="7" stroke-linecap="round"/>
  <circle cx="100" cy="46" r="11" fill="#ffd23f"/><path d="M100 38v16M93 44h14" stroke="#b07a00" stroke-width="3"/>
  <circle cx="148" cy="240" r="34" fill="#ffd23f"/><circle cx="166" cy="198" r="22" fill="#ffd23f"/><path d="M182 196 q22 -2 22 8 q-8 8 -22 4Z" fill="#ff8a00"/><circle cx="170" cy="192" r="4" fill="${INK}"/><path d="M128 238 q16 12 34 -2" fill="none" stroke="#e6a800" stroke-width="5" stroke-linecap="round"/>`},

/* 11 */ { n:11, name:"Bébé Boss", a:"#ffbd2e", b:"#e0450a", art:`
  ${blobs("#ffffff2c","#00000020")}
  <path d="M26 290 Q32 190 100 178 Q168 190 174 290Z" fill="#14235a"/><path d="M100 178 L78 206 L100 290 L122 206Z" fill="#fff"/><path d="M100 196 L90 214 L100 262 L110 214Z" fill="#e63946"/>
  <path d="M78 180 L100 206 L56 196Z M122 180 L100 206 L144 196Z" fill="#0d1840"/>
  <rect x="130" y="228" width="58" height="44" rx="8" fill="#6d4c41"/><path d="M146 228 v-8 a8 8 0 0 1 8 -8 h8 a8 8 0 0 1 8 8 v8" fill="none" stroke="#4a3228" stroke-width="5"/><rect x="154" y="244" width="10" height="9" rx="2" fill="#ffd23f"/>
  <circle cx="54" cy="104" r="12" fill="#f7cfa8"/><circle cx="146" cy="104" r="12" fill="#f7cfa8"/>
  <circle cx="100" cy="96" r="48" fill="#ffd8b8"/>
  <path d="M96 50 Q100 30 116 36 Q104 38 108 52" fill="#6b3f26" stroke="#6b3f26" stroke-width="5" stroke-linejoin="round"/>
  <path d="M66 74 L92 84 M134 74 L108 84" stroke="#4a2c1a" stroke-width="8" stroke-linecap="round"/>
  ${eye(80,96,9,0,1.5,4.4)}${eye(120,96,9,0,1.5,4.4)}
  <circle cx="64" cy="112" r="9" fill="#ff8fab66"/><circle cx="136" cy="112" r="9" fill="#ff8fab66"/>
  <circle cx="100" cy="124" r="12" fill="#ff4d6d"/><circle cx="100" cy="124" r="5.5" fill="#ffd0da"/><path d="M100 136 q0 12 -8 14" stroke="#ff4d6d" stroke-width="5" fill="none" stroke-linecap="round"/>`},

/* 12 */ { n:12, name:"Monsieur Pastaga", a:"#ffe98a", b:"#f29a00", art:`
  ${blobs("#ffffff55","#c4730018")}
  <circle cx="170" cy="40" r="26" fill="#fff6c8"/>
  <path d="M-6 80 Q100 -50 206 80Z" fill="#ff5a5f"/>
  <path d="M100 -6 Q80 40 70 80 L100 80Z M100 -6 Q120 40 130 80 L100 80Z" fill="#fff"/><path d="M100 -6 Q40 30 28 80 L70 80Z M100 -6 Q160 30 172 80 L130 80Z" fill="#fff" opacity=".0"/>
  <path d="M100 -6 Q55 30 40 80 L70 80Q82 36 100 -6Z M100 -6 Q145 30 160 80 L130 80Q118 36 100 -6Z" fill="#fff"/>
  <path d="M100 80 V190" stroke="#8a5a2b" stroke-width="5"/>
  <path d="M30 290 Q36 196 100 184 Q164 196 170 290Z" fill="#14b8a6"/>
  <g fill="#ff8fab"><circle cx="64" cy="230" r="9"/><circle cx="132" cy="214" r="9"/><circle cx="100" cy="262" r="9"/><circle cx="150" cy="264" r="7"/></g><g fill="#ffe066"><circle cx="64" cy="230" r="3.5"/><circle cx="132" cy="214" r="3.5"/><circle cx="100" cy="262" r="3.5"/></g>
  <path d="M84 188 L100 208 L116 188Z" fill="#f6c8a4"/>
  <circle cx="100" cy="124" r="40" fill="#f1b88f"/>
  <path d="M66 96 q14 -12 28 -2 M106 94 q14 -10 28 2" stroke="#fff" stroke-width="9" stroke-linecap="round" fill="none"/>
  <circle cx="82" cy="112" r="14" fill="#14102a"/><circle cx="118" cy="112" r="14" fill="#14102a"/><path d="M96 112h8" stroke="#14102a" stroke-width="4"/><path d="M74 106 l10 -2 M110 106 l10 -2" stroke="#ffffff66" stroke-width="3" stroke-linecap="round"/>
  <path d="M72 138 Q100 126 128 138 Q116 154 100 146 Q84 154 72 138Z" fill="#fff"/>
  <path d="M86 152 Q100 164 114 152" fill="#fff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
  <g transform="translate(138 196)"><path d="M0 0 h40 l-6 64 a6 6 0 0 1 -6 6 h-16 a6 6 0 0 1 -6 -6Z" fill="#ffffffbb"/><path d="M3 14 h34 l-4 50 a4 4 0 0 1 -4 4 h-18 a4 4 0 0 1 -4 -4Z" fill="#ffd23f"/>
  <rect x="8" y="20" width="12" height="12" rx="3" fill="#ffffffcc" transform="rotate(12 14 26)"/><rect x="20" y="34" width="12" height="12" rx="3" fill="#ffffffcc" transform="rotate(-10 26 40)"/></g>`}
];


return cards;
})();

let _k=0;
window.artSvg=function(num,vb){
  const c=window.CARDS[num-1]; const k=++_k;
  const a=c.art.replace(/id="(\w+)"/g,'id="$1_'+k+'"').replace(/url\(#(\w+)\)/g,'url(#$1_'+k+')');
  return '<svg class="art" viewBox="'+(vb||"0 0 200 280")+'" preserveAspectRatio="xMidYMid slice"><g transform="translate(0 -16)">'+a+'</g></svg>';
};

/* Personnage seul (sans le fond de la carte), pour le faire « sortir » de sa carte. */
window.charSvg = function (num) {
  const c = window.CARDS[num - 1]; const k = ++_k;
  let a = c.art.replace(/<circle cx="(30|190|170)" cy="(40|250|30)" r="(90|110|38)" fill="[^"]*"\/>/g, '');
  if (num === 7) a = a.replace(/<g fill="#b0583a">.*?<\/g>/s, '').replace(/<path d="M150 40h60[^>]*\/>/, '');
  if (num === 10) a = a.replace(/<path d="M-10 (190|214) q30[^>]*\/>/g, '');
  if (num === 4) a = a.replace(/<path d="[^"]*" fill="none" stroke="#ffd34d"[^>]*\/>/g, '').replace(/<circle [^>]*fill="#7a1f12"\/>/g, (m) => (/cy="(236|150|232)"/.test(m) ? '' : m));
  a = a.replace(/id="(\w+)"/g, 'id="$1_c' + k + '"').replace(/url\(#(\w+)\)/g, 'url(#$1_c' + k + ')');
  return '<svg class="chr" viewBox="0 16 200 280" overflow="visible">' + a + '</svg>';
};
