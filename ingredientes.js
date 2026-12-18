/* Ingredientes desenhados em código. Cada perfume usa só as notas dele (lista PE em dados.js). */
const Ing=(()=>{
const E=(x,y,a,b,c,r=0,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" ${r?`transform="rotate(${r} ${x} ${y})"`:''} ${o}/>`;
const T=(d,c,o='')=>`<path d="${d}" fill="${c}" ${o}/>`,LI=(d,c,w,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
const R=(n,f,g0=0)=>Array.from({length:n},(_,i)=>`<g transform="rotate(${g0+i*360/n} 50 50)">${f(i)}</g>`).join('');
const br=(x,y,r=3)=>E(x,y,r*1.5,r,'#ffffffb0',-35);
/* moldes */
const fatia=(casca,polpa,clara='#fff3cf')=>E(50,50,46,46,casca)+E(50,50,40,40,clara)+R(8,()=>T('M50 46L42 20Q50 11 58 20Z',polpa))+R(8,()=>E(48,24,1.3,4,'#ffffff90'));
const flor=(n,p,s,m,a=13,b=21,r=0)=>R(n,()=>E(50,27,a,b,p)+E(50,36,a*.38,b*.5,s),r)+E(50,50,9,9,m)+E(47,47,3,3,'#ffffff80');
const ramo=(c,s,a,b,n=4)=>LI('M50 96Q46 55 50 12',s,4)+Array.from({length:n},(_,i)=>{const y=84-i*(62/n),k=1-i*.11;return E(50-a*.82*k,y-8,a*k,b*k,c,32)+LI(`M50 ${y}L${50-a*1.4*k} ${y-8-a*.55*k}`,s,1.5)+E(50+a*.82*k,y-14,a*k,b*k,c,-32)+LI(`M50 ${y-6}L${50+a*1.4*k} ${y-14-a*.55*k}`,s,1.5)}).join('')+E(50,14,b*.9,a*.8,c);
const bolas=(c,s,l)=>l.map(([x,y,r])=>E(x,y,r,r,s)+E(x-r*.1,y-r*.12,r*.84,r*.82,c)+br(x-r*.35,y-r*.4,r*.2)).join('');
const graos=(c,s,l,a=15,b=9)=>l.map(([x,y,r])=>`<g transform="rotate(${r} ${x} ${y})">${E(x,y,a,b,s)+E(x,y-1,a*.9,b*.8,c)+LI(`M${x-a*.7} ${y}H${x+a*.7}`,s,1.8)}</g>`).join('');
const tora=(c,s,m)=>`<g transform="rotate(-18 50 50)">${T('M18 24H80Q90 40 80 56H18Z',c)+LI('M30 31H72M36 40H82M30 49H70',s,2.5)+E(18,40,10,16,m)+E(18,40,6,10,s)+E(18,40,4,7,m)+T('M30 56H92Q102 72 92 88H30Z',c)+LI('M44 64H84M50 73H92M44 81H82',s,2.5)+E(30,72,10,16,m)+E(30,72,6,10,s)+E(30,72,4,7,m)}</g>`;
const fruta=(c,s,f='#4fa84a')=>T('M50 28C34 14 8 24 10 54C12 82 34 96 50 90C66 96 88 82 90 54C92 24 66 14 50 28Z',c)+T('M50 90C66 96 88 82 90 54C91 38 84 28 74 25C84 56 70 80 50 90Z',s)+LI('M50 30Q50 16 56 8','#5b3a22',5)+E(69,14,14,7,f,-18)+br(27,42,5);
const pedra=(c,s,l)=>T('M50 8L84 30L88 66L54 94L16 74L12 32Z',c)+T('M50 8L84 30L58 42Z',l)+T('M88 66L54 94L58 42L84 30Z',s)+T('M12 32L50 8L58 42L34 56Z',l,'opacity=".55"')+T('M34 56L58 42L54 94L16 74Z',c);
const lagrima=(x,y,k,c,s)=>`<g transform="translate(${x} ${y}) scale(${k})">${T('M0-24C14-6 20 4 20 14A20 20 0 0 1-20 14C-20 4-14-6 0-24Z',s)+T('M-2-18C9-4 14 5 14 13A16 16 0 0 1-17 13C-17 4-11-5-2-18Z',c)+br(-7,8,3)}</g>`;
const misto=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-k)+parseInt(b.slice(i,i+2),16)*k).toString(16).padStart(2,'0')).join('');
const rosa=(c,s)=>[[7,30,19],[6,23,17],[5,16,14],[4,10,11],[3,5,8]].map(([n,d,r],j)=>R(n,i=>E(50,50-d,r,r*.82,misto(s,c,.25+.15*((i+j)%3)+.12*(4-j)),0)+LI(`M${50-r*.7} ${50-d-r*.5}Q50 ${50-d-r*1.02} ${50+r*.7} ${50-d-r*.5}`,misto(c,'#ffffff',.22),1.6),j*31)).join('')+LI('M47 51A4 4 0 1 1 53 53',s,2);
/* [chave, regex sobre a nota sem acento, cor do fundo, desenho] — a primeira regra que casar vale */
const G=[
['laranjeira',/laranjeira|neroli/,'#e8853a',flor(5,'#fffdf4','#f6dfb4','#ffb52e',15,22)+E(78,82,18,8,'#4e9c4a',-30)],
['pimentarosa',/pimenta rosa/,'#d8577c',LI('M50 6Q52 30 34 50M50 26Q64 36 70 50','#7a9b4c',3)+bolas('#ff6f91','#c93a62',[[32,54,15],[66,52,14],[48,76,16],[78,76,11],[18,78,10]])],
['pimentaverde',/pimenta verde/,'#5c9a3d',LI('M50 6Q52 30 34 50M50 26Q64 36 70 50','#5c7d37',3)+bolas('#9ccb4e','#5f8f2c',[[32,54,15],[66,52,14],[48,76,16],[78,76,11],[18,78,10]])],
['pimenta',/pimenta/,'#7d4a44',bolas('#57423f','#2a1c1d',[[30,34,16],[64,28,14],[46,62,17],[78,58,14],[22,74,12],[66,84,12]])],
['paurosa',/pau rosa|madeira cacau/,'#a3484e',tora('#b9605c','#8b3f44','#f0b79f')],
['violetafolha',/folhas? de violeta|folha de ruibarbo|petitgrain|galban|verde$|verdes|trevo|terrosas|louro|eucalipto|aromaticas?$/,'#3f9a58',ramo('#5cc26a','#2f7d42',17,9)],
['violeta',/violeta/,'#7d55d8',flor(5,'#9b74f2','#6b43c9','#ffd34d',16,21,36)],
['vale',/lirio do vale|muguet/,'#58a878',LI('M28 96Q34 40 78 12','#3f8c4c',4)+T('M28 96C4 60 10 24 22 10C38 34 40 66 28 96Z','#57b565')+[[42,52],[54,38],[68,28],[82,24]].map(([x,y])=>LI(`M${x-3} ${y-8}L${x} ${y+2}`,'#3f8c4c',2)+T(`M${x-9} ${y+20}C${x-10} ${y-2} ${x+10} ${y-2} ${x+9} ${y+20}L${x+5} ${y+16}L${x} ${y+21}L${x-5} ${y+16}Z`,'#fffef8')).join('')],
['lirio',/lirio/,'#d982a8',R(6,()=>T('M50 50C36 34 42 12 50 4C58 12 64 34 50 50Z','#fffafc')+LI('M50 44V18','#f3a3c2',3))+R(6,()=>LI('M50 50V33','#b9d060',1.8)+E(50,32,2,4,'#c8622a'),30)],
['iris',/\biris/,'#5c62d6',T('M50 52C20 40 22 8 50 6C78 8 80 40 50 52Z','#8f93ff')+T('M50 46C2 40 2 78 24 88C42 84 50 66 50 46Z','#5f63e0')+T('M50 46C98 40 98 78 76 88C58 84 50 66 50 46Z','#5f63e0')+LI('M46 54Q32 62 26 76M54 54Q68 62 74 76','#ffd34d',5)],
['orquidea',/orquidea/,'#c94fa6',R(3,()=>E(50,24,11,20,'#f7a6dc'))+E(26,44,23,17,'#ff83cf',-12)+E(74,44,23,17,'#ff83cf',12)+T('M50 48C36 54 38 74 50 80C62 74 64 54 50 48Z','#c41f7d')+E(50,54,5,5,'#ffd34d')],
['mimosa',/mimosa/,'#d9a520',LI('M14 92Q50 70 82 12','#6b8f3f',4)+bolas('#ffdf4a','#e0ac1b',[[22,66,12],[42,48,13],[58,30,12],[44,82,13],[64,62,13],[78,42,12],[80,16,10]])],
['heliotropio',/heliotropio/,'#7a4cc2',LI('M50 98V50','#4e8c45',5)+[[34,32],[52,22],[68,34],[30,52],[50,44],[70,54],[50,64]].map(([x,y])=>R(5,()=>'').slice(0,0)+[0,72,144,216,288].map(a=>`<g transform="rotate(${a} ${x} ${y})">${E(x,y-7,4.5,6,'#b48cff')}</g>`).join('')+E(x,y,3,3,'#fff2b8')).join('')],
['ylang',/ylang/,'#c9a21f',R(6,i=>LI(`M50 50Q${i%2?66:36} 30 50 5`,'#ffe25a',11)+LI(`M50 48Q${i%2?62:40} 30 50 10`,'#e3b92c',2))+E(50,50,7,7,'#8fb04a')],
['tuberosa',/tuberosa|gardenia|flores brancas/,'#c987b4',R(7,()=>T('M50 50C32 38 36 12 50 4C64 12 68 38 50 50Z','#fffaf2'))+R(6,()=>T('M50 50C38 42 40 26 50 20C60 26 62 42 50 50Z','#f7e6d6'),25)+R(3,()=>E(50,44,5,8,'#fffdf7'))+E(50,50,4,4,'#f4cf6a')],
['rosanegra',/rosa negra/,'#7a1c3c',rosa('#a02450','#4a0a22')],
['rosa',/rosa|rose/,'#d6336c',rosa('#ff5f95','#c01c58')],
['jasmim',/jasm|hedione/,'#5d9a83',flor(6,'#ffffff','#e4ecd9','#ffe27a',10,22)+E(20,84,16,7,'#4e9c4a',25)],
['geranio',/geranio|davana/,'#d85a86',flor(5,'#ff8fb4','#d9447a','#fff0b8',16,20)],
['cravoflor',/cravo das|flores de pess|floral|florais|fresia|osmanthus/,'#d96b9a',flor(8,'#ffb3d0','#ee6f9f','#ffd76a',10,21)],
['lavanda',/lavanda/,'#7a5cd0',[[32,-10],[50,0],[68,10]].map(([x,r],j)=>`<g transform="rotate(${r} 50 96)">${LI('M50 97V30','#6f9a58',3)+[0,1,2,3,4,5].map(i=>E(43,56-i*8.5,7,5,'#9c7bf0',30)+E(57,56-i*8.5,7,5,'#8462dc',-30)).join('')+E(50,8,5,8,'#b79cff')}</g>`).join('')],
['bergamota',/bergamota|cidra/,'#a9b52a',fatia('#b7c928','#e6ea6a')],
['limao',/limao|limon/,'#d3b51c',fatia('#f5d21f','#ffec70')],
['toranja',/toranja|grapefruit|sanguinea/,'#e0604f',fatia('#ffa04d','#ff6a66')],
['tangerina',/tangerina|mandarim|clementina/,'#e57a1c',fruta('#ff9a2e','#ee7714')],
['laranja',/laranja|citric|hesperides|orange/,'#e88a1c',fatia('#ff9416','#ffb545')],
['maracuja',/maracuja|passiflora/,'#a3487c',E(50,50,45,44,'#7a2a63')+E(50,50,38,37,'#fff1d6')+E(50,50,31,30,'#ffb51f')+[[40,38],[56,36],[66,50],[58,64],[42,64],[34,52],[50,51]].map(([x,y])=>E(x,y,4,5.5,'#2b1a1e',x)).join('')],
['maca',/maca/,'#c93440',fruta('#f04545','#c22a38')],
['pera',/pera|marmelo/,'#a4b33a',T('M50 14C64 14 64 34 70 46C82 58 84 92 50 94C16 92 18 58 30 46C36 34 36 14 50 14Z','#cfdb55')+T('M50 94C84 92 82 58 70 46C66 38 65 30 62 22C64 60 66 80 50 94Z','#a9bd3a')+LI('M50 16Q50 8 56 3','#5b3a22',5)+br(34,60,5)],
['abacaxi',/abacaxi/,'#d99a1e',R(5,()=>'')+[-38,-19,0,19,38].map(r=>`<g transform="rotate(${r} 50 38)">${T('M44 40L50 2L56 40Z','#3f9a50')}</g>`).join('')+E(50,66,25,31,'#f3b02a')+LI('M30 52L64 92M42 40L74 78M70 52L36 92M58 40L26 78','#c47e14',3)],
['manga',/manga|papaia/,'#e8872a',T('M30 22C60 6 94 34 86 62C78 90 36 98 18 74C6 56 12 32 30 22Z','#ffae2e')+T('M30 22C60 6 94 34 86 62C82 76 70 85 57 88C76 60 62 30 30 22Z','#f2602f')+E(30,14,15,6,'#4fa84a',-28)+br(28,46,5)],
['morango',/morango/,'#d42f4c',T('M50 24C74 14 92 30 86 52C80 76 62 92 50 96C38 92 20 76 14 52C8 30 26 14 50 24Z','#f5375a')+[[32,44],[50,42],[68,44],[40,60],[60,60],[50,76]].map(([x,y])=>E(x,y,2.4,4,'#ffe08a')).join('')+R(5,()=>T('M45 22L50 4L55 22Z','#4fa84a')).replace(/50 50/g,'50 22')],
['cereja',/cereja/,'#b8203c',LI('M32 62Q40 28 64 10Q66 36 70 58','#5c7d37',4)+bolas('#ea2447','#a30f30',[[30,72,19],[72,68,18]])+E(78,13,15,7,'#4fa84a',15)],
['pessego',/pessego/,'#f08a5c',fruta('#ffb07a','#f7805c')],
['lichia',/lichia/,'#d9506c',bolas('#f0607c','#bd3454',[[34,58,25]])+E(70,66,23,23,'#fff6f2')+E(70,66,9,12,'#6b3a24')+LI('M36 34Q44 18 60 8','#5b3a22',4)],
['coco',/coco/,'#8a5a3a',E(50,52,45,42,'#6b4226')+E(50,50,39,35,'#fffdf7')+E(50,54,28,23,'#e7eef0')+br(38,46,5)],
['kiwi',/kiwi/,'#7fa32e',E(50,50,46,42,'#7a5a34')+E(50,50,41,37,'#8fca3c')+R(14,()=>E(50,30,1.8,4,'#1d2a12'))+E(50,50,12,10,'#f0f6cf')],
['figo',/figo/,'#7a4470',T('M50 8C56 26 88 40 86 64C84 88 64 94 50 94C36 94 16 88 14 64C12 40 44 26 50 8Z','#6a3a78')+E(50,66,26,21,'#f3d6b8')+E(50,66,19,15,'#e0566e')],
['vermelhas',/cassis|groselha|amora|uva|ameixa|vermelhas|frutal/,'#7a2f8f',bolas('#7c3fb0','#4b1f78',[[34,42,15],[62,38,15],[48,64,16],[76,62,13],[22,68,12],[60,86,10]])+E(50,16,17,8,'#4fa84a',-12)],
['anisestrelado',/anis estrelado|badia/,'#9a5228',R(8,()=>T('M50 50L41 22L50 4L59 22Z','#8a4a22')+E(50,24,3.4,7,'#d98a42'))+E(50,50,8,8,'#6b3416')],
['canela',/canela/,'#b0562a',`<g transform="rotate(-28 50 50)">${[[30,0],[46,6],[62,-2]].map(([y,x])=>`<rect x="${8+x}" y="${y}" width="80" height="13" rx="6" fill="#b5622f"/><rect x="${14+x}" y="${y+3}" width="66" height="3" rx="1.5" fill="#e09a5c"/>`+E(88+x,y+6.500,5,6.500,'#7d3c18')+E(88+x,y+6.500,2.500,3.500,'#4e220c')).join('')}</g>`],
['nozmoscada',/noz|nozes/,'#a0693c',E(36,44,27,32,'#8f5a34',-15)+LI('M24 30Q40 40 30 66M40 18Q54 42 42 72','#6b3f22',3)+E(69,66,25,22,'#d9a873')+LI('M54 60Q64 70 58 78M66 50Q80 62 68 84M80 56Q88 66 82 76','#8f5a34',3)],
['cardamomo',/cardamom|cardamon/,'#7f9c3e',graos('#b5cc6c','#75913a',[[32,30,-35],[66,40,20],[36,66,10],[72,76,-30]],20,12)],
['cravo',/cravo/,'#8a4526',[[30,-25],[52,5],[72,28]].map(([x,r])=>`<g transform="rotate(${r} ${x} 60)">${T(`M${x-4} 34H${x+4}L${x+2} 92H${x-2}Z`,'#7a3c1e')+T(`M${x-13} 24L${x} 38L${x+13} 24L${x+5} 42H${x-5}Z`,'#8f4a26')+E(x,23,8,8,'#c47a40')}</g>`).join('')],
['gengibre',/gengibre/,'#c9964a',T('M14 60C8 44 26 40 34 44C34 24 52 18 56 34C60 42 58 46 66 44C82 34 98 50 86 64C76 74 70 68 64 74C64 92 44 96 42 80C34 72 20 76 14 60Z','#dcae66')+LI('M30 50Q34 58 30 66M52 36Q46 44 50 52M70 50Q74 58 70 64M48 74Q54 78 58 74','#b07c36',2.500)+E(86,55,7,9,'#fbe6a4')],
['acafrao',/acafrao/,'#c23a24',LI('M50 92Q26 60 20 18M50 92Q44 50 42 8M50 92Q58 52 64 10M50 92Q76 62 84 24','#e23a1c',5)+[[20,17],[42,8],[64,10],[84,23]].map(([x,y])=>E(x,y,4.500,7,'#ff7a2e')).join('')],
['zimbro',/zimbro|baga/,'#41609a',LI('M14 88Q50 60 86 14M36 72L22 54M36 72L52 84M56 52L40 36M56 52L76 60M72 32L58 18M72 32L90 38','#3f7d52',4)+bolas('#5a7fc9','#31508f',[[34,50,13],[58,66,14],[70,40,12]])],
['graos',/coentro|coriander|cominho|especia|erva-doce|^anis$|elemi/,'#b08040',bolas('#d9ad6a','#a87a3a',[[28,34,13],[56,28,12],[78,44,12],[42,58,14],[68,70,13],[24,74,12]])],
['baunilha',/baunilha|vanilla/,'#c99a4e',LI('M18 92Q34 50 80 14M34 96Q54 56 92 34M8 78Q22 40 58 10','#4a2a1a',6)+LI('M20 88Q36 50 78 17M36 92Q56 56 88 37','#7a4a2c',1.8)+`<g transform="translate(24 36) scale(.62)">${R(6,()=>T('M50 50C38 38 42 12 50 4C58 12 62 38 50 50Z','#fff8dc'))+E(50,50,12,12,'#f4c93e')}</g>`],
['tonka',/tonka/,'#7d4638',graos('#5e3430','#2e1718',[[34,28,-20],[66,46,25],[34,66,12],[72,80,-15]],23,11)],
['caramelo',/caramelo|praline/,'#c4721f',T('M50 12L88 30L50 48L12 30Z','#ffc266')+T('M12 30L50 48V92L12 72Z','#e08a2a')+T('M88 30L50 48V92L88 72Z','#b9641a')+LI('M28 30L50 20','#ffe9bd',4)],
['mel',/\bmel\b/,'#d98f14',T('M50 6L72 18V44L50 56L28 44V18Z','#ffc933')+T('M27 48L49 60V86L27 98L5 86V60Z','#f5ad18')+T('M73 48L95 60V86L73 98L51 86V60Z','#ffbc24')+E(50,30,12,12,'#d98a0c')+E(27,73,12,12,'#b96f08')+E(73,73,12,12,'#d98a0c')],
['cafe',/cafe/,'#6b3f28',graos('#6f4023','#3a1d10',[[32,32,-40],[66,34,30],[36,68,15],[72,74,-25]],20,14)],
['cacau',/cacau|chocolate/,'#7a3f22',T('M14 60C14 30 54 8 88 14C92 46 72 88 40 90C24 90 14 78 14 60Z','#a3532a')+LI('M20 66Q44 38 84 18M34 82Q62 56 88 22','#6f3216',4)+E(52,52,24,13,'#fff0dc',-42)+[[42,62],[52,52],[62,42]].map(([x,y])=>E(x,y,6,5,'#5e2d18',-42)).join('')],
['amendoa',/amendoa/,'#b87840',[[34,40,-25],[66,62,20]].map(([x,y,r])=>`<g transform="rotate(${r} ${x} ${y})">${T(`M${x} ${y-32}C${x+26} ${y-8} ${x+20} ${y+28} ${x} ${y+28}C${x-20} ${y+28} ${x-26} ${y-8} ${x} ${y-32}Z`,'#c98548')+LI(`M${x-6} ${y-10}V${y+18}M${x+6} ${y-10}V${y+18}`,'#94582a',2.500)}</g>`).join('')],
['hortela',/hortela|manjericao/,'#2fa06a',ramo('#4fd38c','#1f8a56',20,13,3)],
['alecrim',/alecrim|tomilho|estragao/,'#4c8a6a',LI('M50 96Q46 50 54 8','#6b5a3a',4)+Array.from({length:11},(_,i)=>LI(`M${49+i*.3} ${88-i*7}L${24+i*1.5} ${74-i*7}M${49+i*.3} ${88-i*7}L${76-i*1.2} ${74-i*7}`,i%2?'#6fae86':'#4b8f69',5)).join('')],
['pinheiro',/pinheiro|abeto|cipreste/,'#2f7a58',LI('M50 96V10','#6b4a2a',5)+Array.from({length:8},(_,i)=>LI(`M50 ${88-i*9}L${14+i*4} ${80-i*9}M50 ${88-i*9}L${86-i*4} ${80-i*9}`,i%2?'#3fa36e':'#2a7d52',6)).join('')],
['salvia',/salvia|sage|artemisia|armoise|absinto|erva/,'#6f9a86',ramo('#a9cdb4','#5f8f74',18,10)],
['patchouli',/patchouli/,'#4f7d3a',ramo('#7fb24c','#47752c',22,15,3)],
['tabaco',/tabaco/,'#94602a',T('M50 96C6 74 10 28 50 4C90 28 94 74 50 96Z','#b8782f')+LI('M50 94V14M50 76L26 60M50 76L74 60M50 56L24 40M50 56L76 40M50 38L34 26M50 38L66 26','#7d4a18',3)],
['couro',/couro/,'#7d3f28',T('M18 18Q30 26 50 14Q70 26 84 16Q78 36 92 50Q78 64 84 84Q66 78 50 90Q34 78 16 86Q24 64 8 50Q22 36 18 18Z','#9c5230')+LI('M26 28Q36 32 50 24Q64 32 74 27Q72 40 82 50Q72 62 75 74Q62 70 50 79Q38 70 25 75Q30 62 18 50Q28 38 26 28Z','#e0a070',2.500,'stroke-dasharray="5 5"')],
['mar',/marinh|aquatic|mar$|calone/,'#1c86b8',T('M38 78H62L70 92H30Z','#f3c9a8')+[-64,-48,-32,-16,0,16,32,48,64].map((r,i)=>`<g transform="rotate(${r} 50 84)">${T('M47 84L40 '+(20+Math.abs(r)*.16)+'Q50 '+(6+Math.abs(r)*.16)+' 60 '+(20+Math.abs(r)*.16)+'L53 84Z',i%2?'#ffdcc2':'#f7b99a')}</g>`).join('')],
['incenso',/incenso|olibano|fumaca/,'#80609a',LI('M50 48C30 36 70 24 50 4M62 50C50 40 78 32 66 16','#efe4ff',5,'opacity=".75"')+LI('M50 54V88','#8a5a34',5)+E(50,52,4,6,'#ff7a3c')+T('M22 80H78Q74 98 50 98Q26 98 22 80Z','#d99a3a')],
['resina',/benjoim|mirra|ladano|landano|labdanum|opoponax|balsamo|resina/,'#b5601c',lagrima(34,38,1.15,'#f09a34','#b5601c')+lagrima(70,56,1,'#ffb547','#c4721f')+lagrima(40,80,.75,'#e07a1e','#9a4a12')],
['ambar',/\bambar|amber|ambroxan/,'#d27a14',pedra('#f59a1c','#c4680c','#ffd06a')],
['vetiver',/vetiver|papyrus/,'#8a8a3c',LI('M50 46Q40 22 26 6M50 46Q48 22 46 2M50 46Q58 22 70 6M50 46Q66 30 88 20M50 46Q34 32 12 22','#93b84a',5)+LI('M50 48Q36 66 40 96M50 48Q52 70 54 98M50 48Q64 66 68 92M50 48Q26 60 22 82M50 48Q76 58 82 78','#c9a468',3.500)],
['musgo',/musgo|carvalho/,'#5a8a3c',T('M4 84Q8 66 22 66Q24 48 40 52Q50 36 62 50Q80 46 80 64Q96 66 96 84Q50 96 4 84Z','#5f9a3c')+bolas('#8cc653','#5f9a3c',[[24,70,11],[42,60,12],[62,60,12],[78,72,11],[52,76,12]])],
['sandalo',/sandalo/,'#b5713c',tora('#d09458','#a3683a','#f6d3a0')],
['cedro',/cedro/,'#a04a30',tora('#b45a38','#83381f','#eba878')],
['madeira',/madeira|amadeirad|woody/,'#7d5230',tora('#8c5c38','#603a20','#d9ab78')],
['almiscar',/almiscar|musk|aldeido|atalcad/,'#9a8ad0',E(34,58,25,21,'#ece6ff')+E(64,60,27,22,'#f7f3ff')+E(50,42,25,22,'#ffffff')+E(50,68,30,14,'#ffffff')+LI('M34 52Q40 44 48 50M58 62Q66 56 72 63','#c9bdf0',3)]];
const semAc=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const idx={};G.forEach(g=>idx[g[0]]=g);
const chave=n=>{const s=semAc(n),g=G.find(g=>g[1].test(s));return g?g[0]:null};
const parte=t=>(t||'').split(',').map(x=>x.trim()).filter(Boolean);
const cont={},dados=PE.map((e,i)=>{let t=[1,2,3].map(k=>parte(e[k]).map(n=>({n,k:chave(n)})));
 if(!t.flat().length&&/marinh|aquatic/.test(semAc(D[i][5]+e[0])))t=[[{n:'Notas marinhas',k:'mar'}],[],[]];
 new Set(t.flat().map(x=>x.k)).forEach(k=>{if(k)cont[k]=(cont[k]||0)+1});return t});
/* até 6 desenhos por frasco: os mais raros de cada fase primeiro, para cada perfume ter a sua cara */
const esc6=dados.map(t=>{const fs=t.map(f=>[...new Set(f.map(x=>x.k).filter(Boolean))].sort((a,b)=>cont[a]-cont[b])),r=[];for(let v=0;v<9&&r.length<6;v++)for(const f of fs){if(f[v]&&!r.includes(f[v])&&r.length<6)r.push(f[v])}return r.sort((a,b)=>cont[a]-cont[b])});
const icone=k=>`<img src="img/ing/${k}.webp" alt="" loading="lazy">`;
return{dados,icone,svg:Object.fromEntries(G.map(g=>[g[0],g[3]])),doPerfume:i=>esc6[i],tem:(i,k)=>dados[i].flat().some(x=>x.k===k),texto:i=>semAc(dados[i].flat().map(x=>x.n).join(' ')),
 cor:i=>esc6[i].length?idx[esc6[i][0]][2]:null,
 semDesenho:()=>[...new Set(dados.flat(2).filter(x=>!x.k).map(x=>x.n))]}
})();
