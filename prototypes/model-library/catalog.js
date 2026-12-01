/* Cuba Virtual · biblioteca procedural de arquitectura y mobiliario
 * Three.js r128. Geometría reutilizable, materiales compartidos y catálogos separados
 * de los datos geográficos. Las huellas y coordenadas reales se asignan al integrarlo
 * en cada barrio; este archivo define únicamente modelos visuales.
 */
(function(root){
"use strict";
var HOUSES=[
{id:"h01",name:"Casa colonial con portal",era:"Colonial",floors:1,w:12,d:9,h:4.3,color:"#e8d7b5",trim:"#f4e8d0",roof:"flat",portal:true,columns:4,arch:true,windows:3,shutters:true,tank:true,fence:true,description:"Portal profundo, columnas, ventanas altas con contraventanas y azotea."},
{id:"h02",name:"Casa ecléctica habanera",era:"Ecléctica",floors:2,w:10,d:9,h:7.4,color:"#d9b7a0",trim:"#f0dfc9",roof:"flat",balcony:true,balconyFloors:[1],columns:2,arch:true,windows:3,ornament:true,description:"Dos plantas, molduras, cornisa y balcón de hierro."},
{id:"h03",name:"Casa art déco",era:"Art déco",floors:2,w:9,d:8,h:7.1,color:"#b9c9bd",trim:"#e6e4d8",roof:"flat",balcony:true,balconyFloors:[1],windows:3,vertical:true,description:"Volúmenes escalonados, líneas verticales y balcón geométrico."},
{id:"h04",name:"Casa republicana con jardín",era:"Republicana",floors:1,w:13,d:10,h:4.1,color:"#e1d3ad",trim:"#fff0d2",roof:"tile",portal:true,columns:4,windows:3,steps:true,fence:true,garden:true,description:"Chalet bajo con cubierta inclinada, jardín frontal y portal."},
{id:"h05",name:"Casa de placa",era:"Moderna",floors:1,w:10,d:8,h:3.6,color:"#d7d2c5",trim:"#f5eee0",roof:"flat",windows:3,tank:true,parapet:true,description:"Vivienda compacta de cubierta plana y pretil de hormigón."},
{id:"h06",name:"Casa biplanta",era:"Popular",floors:2,w:10,d:9,h:7.0,color:"#d7bb93",trim:"#f2e1c7",roof:"flat",balcony:true,balconyFloors:[1],windows:3,tank:true,description:"Dos viviendas apiladas, balcones y escalera exterior lateral."},
{id:"h07",name:"Casa de madera y zinc",era:"Rural",floors:1,w:9,d:8,h:3.4,color:"#b98252",trim:"#e5c28d",roof:"metal",windows:3,porch:true,columns:2,steps:true,description:"Tablas de madera, techo metálico a dos aguas y portal pequeño."},
{id:"h08",name:"Casa de esquina",era:"Urbana",floors:2,w:11,d:10,h:7.2,color:"#d6a99a",trim:"#f2ddc8",roof:"flat",balcony:true,wrapBalcony:true,windows:3,corner:true,description:"Fachada doble con balcón que gira por la esquina."},
{id:"h09",name:"Casa estrecha entre medianeras",era:"Urbana",floors:2,w:6.5,d:10,h:7.1,color:"#e1c5a0",trim:"#f4e5cc",roof:"flat",windows:2,shutters:true,tank:true,description:"Frente angosto, patio posterior sugerido y ventanas verticales."},
{id:"h10",name:"Casa con portal corrido",era:"Popular",floors:1,w:14,d:9,h:4.0,color:"#c8d1b0",trim:"#edf0d9",roof:"flat",portal:true,columns:5,windows:4,description:"Portal ancho a lo largo de casi toda la fachada."},
{id:"h11",name:"Casa con balcón corrido",era:"Urbana",floors:2,w:12,d:9,h:7.3,color:"#d7c2aa",trim:"#f4e8d7",roof:"flat",balcony:true,wrapBalcony:true,windows:4,description:"Balcón longitudinal con baranda metálica y puertas-ventana."},
{id:"h12",name:"Casa con garaje",era:"Contemporánea",floors:1,w:12,d:10,h:4.0,color:"#d1c8b7",trim:"#eee8da",roof:"flat",garage:true,windows:2,tank:true,description:"Garaje integrado, acceso peatonal independiente y azotea."},
{id:"h13",name:"Casa patio interior",era:"Colonial",floors:1,w:13,d:12,h:4.2,color:"#d8c5a7",trim:"#f2e5cf",roof:"flat",portal:true,columns:4,windows:3,arch:true,courtyard:true,description:"Cuerpo perimetral bajo con patio abierto sugerido en planta."},
{id:"h14",name:"Casa moderna de líneas limpias",era:"Moderna",floors:2,w:11,d:9,h:7.0,color:"#d8d8d1",trim:"#ffffff",roof:"flat",windows:3,vertical:true,garage:true,description:"Planos lisos, ventanas corridas y marquesina minimalista."},
{id:"h15",name:"Casa con marquesina",era:"Popular",floors:1,w:10,d:8,h:3.8,color:"#e2c9a8",trim:"#f6e8d3",roof:"flat",canopy:true,windows:3,steps:true,description:"Marquesina de hormigón sobre entrada y ventanas protegidas."},
{id:"h16",name:"Casa de techo a cuatro aguas",era:"Republicana",floors:1,w:11,d:9,h:4.0,color:"#e5d2ad",trim:"#fff0d5",roof:"hip",portal:true,columns:2,windows:3,description:"Cubierta inclinada a cuatro aguas, alero y portal."},
{id:"h17",name:"Dúplex adosado",era:"Contemporánea",floors:2,w:14,d:9,h:7.2,color:"#c7cdbf",trim:"#f1eee4",roof:"flat",windows:4,balcony:true,balconyFloors:[1],paired:true,description:"Dos accesos y composición simétrica para dos viviendas."},
{id:"h18",name:"Casa con rejas y persianas",era:"Popular",floors:1,w:9,d:9,h:3.8,color:"#d4b6a1",trim:"#f1e4d6",roof:"flat",windows:3,shutters:true,bars:true,fence:true,description:"Rejas exteriores, persianas y zócalo contrastado."},
{id:"h19",name:"Casa elevada con escalera",era:"Rural",floors:1,w:9,d:8,h:3.7,color:"#e1d3bc",trim:"#f7ead6",roof:"tile",raised:true,steps:true,porch:true,columns:2,windows:3,description:"Plataforma elevada, escalera frontal y cubierta de teja."},
{id:"h20",name:"Casa con azotea y depósitos",era:"Popular",floors:2,w:10,d:8,h:7.0,color:"#c7c4b9",trim:"#ece8dc",roof:"flat",tank:true,tankCount:2,windows:3,balcony:true,balconyFloors:[1],description:"Azotea funcional con dos depósitos y balcón sencillo."}
];
var BUILDINGS=[
{id:"b01",name:"Edificio de apartamentos",era:"Residencial",floors:4,w:15,d:10,h:13.2,color:"#d9d0bd",trim:"#f0e7d7",roof:"flat",windows:5,balcony:true,balconyFloors:[1,2,3],tank:true,description:"Bloque mediano con balcones repetidos y depósitos en cubierta."},
{id:"b02",name:"Edificio de microbrigada",era:"Residencial",floors:5,w:16,d:9,h:15.5,color:"#c8c9bb",trim:"#e6e5d9",roof:"flat",windows:6,balcony:true,balconyFloors:[1,3],vertical:true,tank:true,description:"Volumen funcional, ritmo modular y balcones compactos."},
{id:"b03",name:"Bloque soviético longitudinal",era:"Residencial",floors:5,w:24,d:9,h:15.5,color:"#c6bfae",trim:"#e2d9c7",roof:"flat",windows:8,balcony:true,balconyFloors:[2,4],tank:false,description:"Bloque largo de fachada repetitiva y huecos regulares."},
{id:"b04",name:"Edificio de esquina comercial",era:"Comercial",floors:3,w:14,d:12,h:10.5,color:"#d7b89a",trim:"#f4e3cd",roof:"flat",windows:4,shop:true,balcony:true,balconyFloors:[2],corner:true,description:"Locales acristalados abajo y viviendas en plantas superiores."},
{id:"b05",name:"Tienda de barrio",era:"Comercial",floors:1,w:10,d:8,h:4.2,color:"#d9c6a3",trim:"#f5e8d1",roof:"flat",windows:3,shop:true,awning:true,sign:true,description:"Frente comercial con escaparate, toldo y rótulo geométrico."},
{id:"b06",name:"Mercado agropecuario",era:"Comercial",floors:1,w:18,d:14,h:6.2,color:"#d1c8b6",trim:"#eee5d5",roof:"metal",windows:5,shop:true,awning:true,industrial:true,description:"Nave abierta, cubierta metálica y zona de carga."},
{id:"b07",name:"Escuela primaria",era:"Educativo",floors:2,w:20,d:13,h:7.4,color:"#e1c58c",trim:"#fff0cf",roof:"flat",windows:6,columns:4,portal:true,sign:true,description:"Edificio escolar con galería frontal, columnas y patio."},
{id:"b08",name:"Policlínico",era:"Salud",floors:3,w:17,d:12,h:10.8,color:"#d6ded4",trim:"#f6f5e9",roof:"flat",windows:5,balcony:true,balconyFloors:[2],canopy:true,description:"Centro de salud con acceso cubierto y fachada clara."},
{id:"b09",name:"Hospital",era:"Salud",floors:5,w:22,d:14,h:18,color:"#dce0d4",trim:"#f7f6ed",roof:"flat",windows:7,balcony:false,canopy:true,tank:true,description:"Volumen sanitario de varias plantas, entrada amplia y cubierta técnica."},
{id:"b10",name:"Almacén",era:"Industrial",floors:1,w:20,d:15,h:7.0,color:"#b9b9ad",trim:"#dedbd0",roof:"metal",windows:3,industrial:true,garage:true,description:"Nave de almacén, portones de carga y cubierta metálica."},
{id:"b11",name:"Nave industrial",era:"Industrial",floors:1,w:25,d:18,h:8.5,color:"#aebcb8",trim:"#d7e0d8",roof:"metal",windows:4,industrial:true,roofMonitor:true,description:"Nave amplia con cerchas sugeridas y lucernarios superiores."},
{id:"b12",name:"Edificio de oficinas",era:"Servicios",floors:6,w:16,d:12,h:21,color:"#c5c8c3",trim:"#e9eee9",roof:"flat",windows:5,glass:true,vertical:true,description:"Fachada de oficinas con paños de vidrio y bandas verticales."},
{id:"b13",name:"Hotel urbano",era:"Turístico",floors:7,w:17,d:13,h:24.5,color:"#d4c2a4",trim:"#f4e7d1",roof:"flat",windows:6,balcony:true,balconyFloors:[2,3,4,5,6],tank:false,description:"Hotel de altura media con balcones y marquesina de entrada."},
{id:"b14",name:"Cine o teatro",era:"Cultural",floors:2,w:19,d:13,h:9.0,color:"#c9b5a2",trim:"#f2e5d8",roof:"flat",windows:4,ornament:true,sign:true,canopy:true,description:"Fachada representativa con marquesina y rótulo luminoso simulado."},
{id:"b15",name:"Edificio institucional",era:"Cívico",floors:3,w:18,d:14,h:11.0,color:"#dfd2b7",trim:"#f6ebd3",roof:"flat",windows:5,columns:6,portal:true,arch:true,description:"Pórtico de columnas, escalera y composición simétrica."},
{id:"b16",name:"Iglesia de barrio",era:"Religioso",floors:1,w:14,d:20,h:8.0,color:"#e4d9c4",trim:"#fff1db",roof:"tile",windows:3,tower:true,description:"Nave principal, torre campanario, frontón y cubierta inclinada."},
{id:"b17",name:"Gimnasio deportivo",era:"Deportivo",floors:1,w:23,d:17,h:9.0,color:"#c7cfc8",trim:"#e8eee6",roof:"metal",windows:5,industrial:true,description:"Pabellón de gran luz, portones y cubierta alta."},
{id:"b18",name:"Terminal de ómnibus",era:"Transporte",floors:1,w:22,d:14,h:7.0,color:"#d3c7ad",trim:"#f0e5d0",roof:"flat",windows:5,canopy:true,sign:true,description:"Acceso amplio, marquesina de parada y fachada de servicio."},
{id:"b19",name:"Estación de servicio",era:"Servicios",floors:1,w:12,d:9,h:4.2,color:"#ded8c6",trim:"#f5eee0",roof:"flat",windows:3,canopy:true,shop:true,description:"Pabellón pequeño con marquesina independiente para surtidores."},
{id:"b20",name:"Edificio mixto con soportales",era:"Mixto",floors:4,w:17,d:12,h:14.0,color:"#d5b79d",trim:"#f1dfca",roof:"flat",windows:5,portal:true,columns:5,shop:true,balcony:true,balconyFloors:[2,3],description:"Soportales comerciales abajo y viviendas con balcones arriba."}
];

/* Paleta caribeña de alto contraste: cada volumen conserva su tipología,
 * pero las fachadas ganan color para una lectura de videojuego.
 */
var HOUSE_PALETTE=["#ff3b30","#00c9d8","#ff8a00","#42d62b","#c43cff","#ffe600","#ff4f9a","#168cff","#a8e000","#ff5a36","#00b7a8","#7a4dff","#ffb000","#e82d70","#00a6ff","#8fdc00","#ff6b00","#16c5ef","#d52bff","#ffd12a"];
var BUILDING_PALETTE=["#ff7a00","#00bfe8","#f04438","#65d62e","#bd42ff","#ffd400","#2878ff","#ff3d8e","#00c995","#ff9f1c","#345bff","#e7df00","#08a9c4","#fa4b24","#85d600","#a12cff","#00b3ff","#ffbd00","#e52d79","#36c95b"];
var TRIM_PALETTE=["#ffe45c","#ff6b35","#36e0d0","#ffdf38","#ff78b7","#52e34b","#42baff","#ff9c2a","#e8f34a","#45d9ff"];
HOUSES.forEach(function(item,index){item.color=HOUSE_PALETTE[index%HOUSE_PALETTE.length];item.trim=TRIM_PALETTE[index%TRIM_PALETTE.length];});
BUILDINGS.forEach(function(item,index){item.color=BUILDING_PALETTE[index%BUILDING_PALETTE.length];item.trim=TRIM_PALETTE[(index+3)%TRIM_PALETTE.length];});

var mats={};
function vividColor(THREE,color){
 var c=new THREE.Color(color),hsl={};c.getHSL(hsl);
 // Tratamiento cartoon: colores saturados, luminosos y legibles incluso en móvil.
 if(hsl.s>.06){hsl.s=Math.min(1,hsl.s*1.65);hsl.l=Math.min(.68,Math.max(.28,hsl.l*1.04));}
 else{hsl.h=.13;hsl.s=.78;hsl.l=Math.min(.76,Math.max(.34,hsl.l));}
 c.setHSL(hsl.h,hsl.s,hsl.l);return c;
}
function mat(THREE,color,extra){
 var key=color+"|"+(extra&&extra.key||"");
 if(!mats[key])mats[key]=new THREE.MeshLambertMaterial(Object.assign({color:vividColor(THREE,color),flatShading:true},extra&&extra.options||{}));
 return mats[key];
}
function box(THREE,parent,w,h,d,x,y,z,color,opts){
 var m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(THREE,color,opts));
 m.position.set(x,y,z);parent.add(m);return m;
}
function cylinder(THREE,parent,r1,r2,h,x,y,z,color,segments){
 var m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,segments||8),mat(THREE,color));
 m.position.set(x,y,z);parent.add(m);return m;
}
function architecture(THREE,config,isHouse){
 var g=new THREE.Group(),w=config.w,d=config.d,h=config.h,floors=config.floors,fh=h/floors;
 var wall=mat(THREE,config.color),trim=config.trim||"#f0e5d3",dark="#27333a",glass=config.glass?"#5b8790":"#527987";
 var raised=config.raised?0.75:0;
 box(THREE,g,w,h,d,0,raised+h/2,0,config.color);
 box(THREE,g,w+.16,.32,d+.16,0,raised+.16,0,"#8c8170");
 // Zócalo, bandas de entrepiso y cornisa: volúmenes reales, no textura pintada.
 for(var f=1;f<floors;f++)box(THREE,g,w+.20,.13,d+.20,0,raised+f*fh,0,trim);
 box(THREE,g,w+.42,.26,d+.42,0,raised+h+.08,0,trim);
 if(config.vertical){
  for(var vx=-1;vx<=1;vx+=2)box(THREE,g,.20,h+.18,.18,vx*(w/2-.35),raised+h/2, d/2+.07,trim);
 }
 if(config.ornament){
  for(var ox=-1;ox<=1;ox+=2){
   box(THREE,g,.32,.28,.24,ox*(w/2-.55),raised+h-.48,d/2+.13,trim);
   box(THREE,g,.18,h*.72,.18,ox*(w/2-.45),raised+h*.53,d/2+.12,trim);
  }
 }
 // Huecos de fachada, marcos, cristales, dinteles, alféizares y persianas.
 var cols=config.windows||3;
 var margin=Math.max(1.0,w*.10),usable=w-2*margin,winW=Math.min(1.55,usable/(cols*1.75)),winH=Math.min(1.72,fh*.48);
 var rowStart=raised+(config.raised?.85:.72);
 for(var fl=0;fl<floors;fl++){
  var cy=rowStart+fl*fh+Math.min(1.15,fh*.34);
  for(var c=0;c<cols;c++){
   var x=-usable/2+(c+.5)*usable/cols;
   var isShop=config.shop&&fl===0;
   var ww=isShop?Math.min(usable/(cols*1.12),2.25):winW;
   var wh=isShop?Math.min(2.55,fh*.68):winH;
   var yy=isShop?raised+1.75:cy;
   // Marco exterior y hueco oscuro detrás del vidrio.
   box(THREE,g,ww+.20,wh+.20,.17,x,yy,d/2+.08,trim);
   box(THREE,g,ww,wh,.09,x,yy,d/2+.18,dark);
   box(THREE,g,ww-.12,wh-.12,.045,x,yy,d/2+.235,glass);
   box(THREE,g,.055,wh-.10,.07,x,yy,d/2+.27,trim);
   box(THREE,g,ww-.08,.055,.08,x,yy,d/2+.27,trim);
   box(THREE,g,ww+.25,.11,.28,x,yy-wh/2-.11,d/2+.19,trim);
   box(THREE,g,ww+.24,.10,.22,x,yy+wh/2+.10,d/2+.16,trim);
   if(config.shutters||config.bars){
    for(var side=-1;side<=1;side+=2)box(THREE,g,.13,wh+.10,.12,x+side*(ww/2+.12),yy,d/2+.25,config.shutters?"#477b68":"#252c30");
   }
   if(config.bars){
    for(var bar=-1;bar<=1;bar++)box(THREE,g,.035,wh,.07,x+bar*ww*.27,yy,d/2+.31,"#303a3b");
   }
   if(config.arch){
    var arch=new THREE.Mesh(new THREE.TorusGeometry(ww*.49,.075,5,14,Math.PI),mat(THREE,trim));
    arch.position.set(x,yy+wh/2,d/2+.18);g.add(arch);
   }
  }
 }
 // Ventanas laterales más pequeñas para que la casa tenga volumen en las cuatro caras.
 var sideRows=Math.max(1,Math.min(3,Math.floor(d/4)));
 for(var sf=0;sf<floors;sf++){
  var sy=rowStart+sf*fh+Math.min(1.15,fh*.34);
  for(var sc=0;sc<sideRows;sc++){
   var zz=-d*.27+sc*(d*.54/Math.max(1,sideRows-1));
   for(var sideX=-1;sideX<=1;sideX+=2){
    box(THREE,g,.14,1.18,1.02,sideX*(w/2+.06),sy,zz,trim);
    box(THREE,g,.055,.98,.82,sideX*(w/2+.15),sy,zz,glass);
    box(THREE,g,.07,1.02,.07,sideX*(w/2+.19),sy,zz-.40,trim);
    box(THREE,g,.07,1.02,.07,sideX*(w/2+.19),sy,zz+.40,trim);
   }
  }
 }
 // Puerta principal y escalones.
 var doorX=config.paired?-w*.23:0,doorW=config.garage?1.05:1.15;
 if(config.garage){
  box(THREE,g,Math.min(w*.36,3.2),2.35,.16,w*.25,raised+1.25,d/2+.12,"#8d8c83");
  for(var sl=0;sl<4;sl++)box(THREE,g,Math.min(w*.35,3.1),.045,.18,w*.25,raised+.32+sl*.50,d/2+.22,"#c0b9aa");
 }
 box(THREE,g,doorW+.22,2.25,.18,doorX,raised+1.19,d/2+.10,trim);
 box(THREE,g,doorW,2.08,.10,doorX,raised+1.10,d/2+.20,"#664a38");
 box(THREE,g,doorW*.72,1.48,.045,doorX,raised+1.31,d/2+.26,"#8b5c3e");
 cylinder(THREE,g,.045,.045,.10,doorX+doorW*.34,raised+1.05,d/2+.31,"#d6bd78",8);
 if(config.steps||config.raised){
  for(var st=0;st<3;st++)box(THREE,g,2.15,.22,.42,doorX,raised-.11-st*.22,d/2+.37+st*.38,"#b9b1a2");
 }
 // Portal: losa saliente y columnas, repetidas de forma coherente.
 if(config.portal||config.porch){
  var depth=config.porch?1.35:1.75,px=d/2+depth*.48;
  box(THREE,g,w*.92,.20,depth,0,raised+2.95,px,trim);
  var n=config.columns||2;
  for(var pc=0;pc<n;pc++){
   var cx=-w*.40+pc*(w*.80/Math.max(1,n-1));
   cylinder(THREE,g,.14,.19,2.75,cx,raised+1.48,px+depth*.36,trim,8);
   cylinder(THREE,g,.24,.24,.18,cx,raised+.20,px+depth*.36,trim,8);
   cylinder(THREE,g,.22,.22,.14,cx,raised+2.86,px+depth*.36,trim,8);
  }
 }
 // Marquesina y toldos comerciales con faldón frontal.
 if(config.canopy||config.awning||config.shop){
  var canopyW=config.shop?w*.90:w*.72;
  box(THREE,g,canopyW,.20,1.65,0,raised+3.05,d/2+.77,config.shop?"#e0c18a":trim);
  box(THREE,g,canopyW,.16,.12,0,raised+2.94,d/2+1.58,config.shop?"#cf3f4d":"#b4a48a");
  if(config.shop&&config.sign){
   box(THREE,g,canopyW*.72,.45,.12,0,raised+3.55,d/2+.18,"#315b70");
   for(var si=-1;si<=1;si++)box(THREE,g,.055,.34,.04,si*canopyW*.22,raised+3.55,d/2+.26,"#f0d18a");
  }
 }
 // Balcones con losa, baranda superior y barrotes metálicos.
 if(config.balcony){
  var balconyLevels=config.balconyFloors||[floors-1];
  balconyLevels.forEach(function(level){
   var by=raised+level*fh+1.15,bw=config.wrapBalcony?w*.88:w*.58,bz=d/2+.62;
   box(THREE,g,bw,.18,1.22,0,by-.48,bz,trim);
   box(THREE,g,bw,.10,.10,0,by+.32,bz+.58,"#303b3b");
   for(var bi=0;bi<=8;bi++)box(THREE,g,.055,.78,.055,-bw/2+bi*bw/8,by-.08,bz+.58,"#3f5553");
   for(var bp=-1;bp<=1;bp+=2)box(THREE,g,.075,.78,.075,bp*bw/2,by-.08,bz+.58,"#3f5553");
   if(config.wrapBalcony)box(THREE,g,.10,.10,d*.60,w/2+.48,by+.32,0,"#303b3b");
  });
 }
 // Cubierta según tipología.
 if(config.roof==="tile"||config.roof==="metal"||config.roof==="hip"){
  var roofColor=config.roof==="tile"?"#a9573c":(config.roof==="metal"?"#727e7c":"#b46d48");
  var roofDepth=d*.64,angle=config.roof==="hip"?.30:.42;
  for(var rs=-1;rs<=1;rs+=2){
   var panel=box(THREE,g,w*1.08,.24,roofDepth,0,raised+h+.62,rs*d*.18,roofColor);
   panel.rotation.x=rs===1?angle:-angle;
  }
  box(THREE,g,w*1.08,.22,.32,0,raised+h+1.24,0,"#8f513b");
  // Aleros laterales para separar claramente el techo de la fachada.
  box(THREE,g,w*1.12,.15,.24,0,raised+h+.20,d*.48,roofColor);
 }else{
  var ph=.62;
  box(THREE,g,w+.12,ph,.18,0,raised+h+ph/2,d/2-.08,trim);
  box(THREE,g,w+.12,ph,.18,0,raised+h+ph/2,-d/2+.08,trim);
  box(THREE,g,.18,ph,d, w/2-.08,raised+h+ph/2,0,trim);
  box(THREE,g,.18,ph,d,-w/2+.08,raised+h+ph/2,0,trim);
 }
 if(config.tower){
  box(THREE,g,w*.28,h*.95,d*.28,-w*.26,raised+h*.48,-d*.18,config.color);
  box(THREE,g,w*.35,.24,d*.35,-w*.26,raised+h+.02,-d*.18,trim);
  var spire=new THREE.Mesh(new THREE.ConeGeometry(w*.20,2.0,4),mat(THREE,"#a85c42"));spire.position.set(-w*.26,raised+h+1.1,-d*.18);g.add(spire);
  for(var bell=0;bell<2;bell++)box(THREE,g,.12,.75,.08,-w*.26,raised+h*.68+bell*.85,-d*.18+d*.15,"#33434a");
 }
 // Depósitos de agua y cuarto técnico en azoteas cubanas.
 if(config.tank){
  var tanks=config.tankCount||1;
  for(var tk=0;tk<tanks;tk++){
   var tx=(tk-(tanks-1)/2)*1.65,tz=-d*.20;
   cylinder(THREE,g,.62,.68,1.15,tx,raised+h+1.30,tz,"#b6c0b7",10);
   cylinder(THREE,g,.64,.64,.12,tx,raised+h+1.92,tz,"#8c9c95",10);
   cylinder(THREE,g,.12,.12,.24,tx,raised+h+2.10,tz,"#687b77",8);
  }
 }
 if(config.roofMonitor){
  box(THREE,g,w*.48,.95,1.15,0,raised+h+.85,0,"#aeb6ad");
 }
 if(config.industrial){
  for(var tr=-1;tr<=1;tr++)box(THREE,g,.12,.12,d*.72,tr*w*.29,raised+h*.76,0,"#d7d1c5");
 }
 // Patio abierto sugerido en la casa de patio: un hueco en cubierta con borde bajo.
 if(config.courtyard){
  box(THREE,g,w*.30,.09,d*.28,0,raised+h+.36,-d*.10,"#6c9a61");
  for(var cp=-1;cp<=1;cp+=2)box(THREE,g,.12,.55,d*.30,cp*w*.16,raised+h+.55,-d*.10,trim);
 }
 if(config.fence){
  var fw=w*.78;
  box(THREE,g,fw,.48,.15,0,.35,d/2+3.0,"#d4c6ac");
  for(var fp=0;fp<=10;fp++)box(THREE,g,.08,.95,.08,-fw/2+fp*fw/10,.49,d/2+3.0,"#f0e5d2");
  box(THREE,g,.10,.10,.18,0,.98,d/2+3.0,"#aaa08e");
 }
 if(config.garden){
  box(THREE,g,w*.84,.12,2.0,0,.08,d/2+4.5,"#76a65a");
  for(var gt=-1;gt<=1;gt++)cylinder(THREE,g,.35,.42,.75,gt*w*.28,.48,d/2+4.45,"#7a9c4e",7);
 }
 if(config.paired){
  box(THREE,g,.12,h,d+.12,0,raised+h/2,0,trim);
  for(var pa=-1;pa<=1;pa+=2)box(THREE,g,.12,2.1,.12,pa*w*.22,raised+1.1,d/2+.25,"#a68b6e");
 }
 if(config.vertical){
  for(var vb=-1;vb<=1;vb+=2)box(THREE,g,.18,h*.82,.14,vb*w*.36,raised+h*.52,d/2+.27,trim);
 }
 if(config.sign&&!config.shop){
  box(THREE,g,w*.36,.55,.18,0,raised+h-.80,d/2+.16,"#31596a");
  box(THREE,g,w*.28,.06,.05,0,raised+h-.80,d/2+.27,"#f4d18a");
 }
 if(config.era==="Religioso"){
  var pediment=new THREE.Mesh(new THREE.ConeGeometry(w*.46,1.7,3),mat(THREE,trim));pediment.rotation.z=Math.PI;pediment.position.set(0,raised+h+.72,d/2+.05);g.add(pediment);
 }
 if(config.raised)box(THREE,g,w+.35,.32,d+.35,0,.38,0,"#978a79");
 g.userData={id:config.id,name:config.name,category:isHouse?"house":"building",dimensions:{width:w,depth:d,height:h},features:Object.keys(config).filter(function(k){return config[k]===true;})};
 return g;
}
function createHouse(THREE,id){var c=HOUSES.find(function(x){return x.id===id;})||HOUSES[0];return architecture(THREE,c,true);}
function createBuilding(THREE,id){var c=BUILDINGS.find(function(x){return x.id===id;})||BUILDINGS[0];return architecture(THREE,c,false);}
function ground(THREE,parent,w,d){box(THREE,parent,w,.12,d,0,-.16,0,"#7fb552");}
function roadMark(THREE,parent,x,z,angle,color,w,l){
 var m=box(THREE,parent,w,.035,l,x,.02,z,color);m.rotation.y=angle;return m;
}
function arrow(THREE,parent,x,z,angle,color){
 var shaft=box(THREE,parent,.18,.035,1.25,x,.04,z,color);shaft.rotation.y=angle;
 var a=new THREE.Mesh(new THREE.ConeGeometry(.43,.85,3),mat(THREE,color));a.rotation.x=Math.PI/2;a.position.set(x,.05,z+0.78);a.rotation.y=angle;parent.add(a);
}
function addRoadSide(THREE,g,xSide,length,sidewalkWidth,roadWidth){
 var sx=xSide*(roadWidth/2+sidewalkWidth/2+.08),inner=xSide*(roadWidth/2+.04);
 // Aceras anchas, elevadas y separadas de la calzada por un bordillo visible.
 box(THREE,g,sidewalkWidth,.28,length,sx,.04,0,"#ead8b5");
 box(THREE,g,.28,.36,length,inner,.08,0,"#f5e6c7");
 // Baldosas rectangulares: juntas longitudinales y transversales.
 for(var j=-length/2+1.2;j<length/2;j+=2.4){
  box(THREE,g,sidewalkWidth-.22,.035,.055,sx,.20,j,"#c6ad87");
 }
 for(var tx=-sidewalkWidth/2+.45;tx<sidewalkWidth/2;tx+=.9){
  box(THREE,g,.035,.032,length-.18,sx+tx,.20,0,"#d2bd96");
 }
 // Bordillo segmentado con piezas claras y tramos de pintura amarilla.
 for(var curb=-length/2+1;curb<length/2;curb+=2.2){
  box(THREE,g,.30,.12,1.95,inner,.27,curb,"#fff0d2");
 }
 for(var rampEnd=-1;rampEnd<=1;rampEnd+=2){
  var ramp=box(THREE,g,sidewalkWidth-.10,.10,1.35,sx,.17,rampEnd*(length/2-1.0),"#d7c39d");
  ramp.rotation.x=rampEnd*.12;
  box(THREE,g,sidewalkWidth-.40,.035,.70,sx,.25,rampEnd*(length/2-1.15),"#ffd34a");
  // Puntos táctiles contrastados para señalar el cruce accesible.
  for(var dot=-2;dot<=2;dot++)for(var row=0;row<2;row++){
   var tactile=new THREE.Mesh(new THREE.SphereGeometry(.07,6,4),mat(THREE,"#fff0ae"));
   tactile.position.set(sx+dot*.34,.31,rampEnd*(length/2-1.15)+row*.22);g.add(tactile);
  }
 }
 // Bolardos que protegen la acera y jardineras compactas.
 for(var boll=-1; boll<=1; boll+=2){
  cylinder(THREE,g,.13,.17,.75,sx-xSide*.35,.58,boll*10,"#f1c33e",8);
 }
 box(THREE,g,.95,.25,1.45,sx+xSide*.62,.34,12,"#c95c49");
 box(THREE,g,.82,.50,1.30,sx+xSide*.62,.68,12,"#4d9b54");
 box(THREE,g,.95,.25,1.45,sx+xSide*.62,.34,-12,"#c95c49");
 box(THREE,g,.82,.50,1.30,sx+xSide*.62,.68,-12,"#55a84f");
}
function createStreetSegment(THREE,kind){
 var oneWay=kind==="one-way",g=new THREE.Group(),length=42,sw=3.5,roadW=oneWay?7.0:10.4,total=roadW+2*sw+1.0;
 ground(THREE,g,total+3,length+4);
 // Calzada oscura, bordes limpios y aceras de 3,5 m con losas y rampas.
 box(THREE,g,roadW,.24,length,0,0,0,"#35424b");
 box(THREE,g,roadW-.22,.035,length-0.2,0,.14,0,"#3c4c54");
 addRoadSide(THREE,g,-1,length,sw,roadW);addRoadSide(THREE,g,1,length,sw,roadW);
 // Cunetas y sumideros.
 for(var side=-1;side<=1;side+=2){
  box(THREE,g,.13,.10,length,side*roadW/2,.12,0,"#d5cbb8");
  for(var drain=-17;drain<=17;drain+=10){
   box(THREE,g,.55,.035,.25,side*(roadW/2-.18),.13,drain,"#252d30");
   for(var grate=-2;grate<=2;grate++)box(THREE,g,.035,.02,.20,side*(roadW/2-.18)+grate*.10,.16,drain,"#9ba09a");
  }
 }
 // Marcas viales y flechas que explican el sentido del tránsito.
 if(oneWay){
  for(var mark=-15;mark<=15;mark+=8)roadMark(THREE,g,0,mark,0,"#e9e5d7",.12,3.1);
  for(var ar=-12;ar<=12;ar+=12)arrow(THREE,g,0,ar,0,"#f2eee0");
 }else{
  roadMark(THREE,g,0,0,0,"#d7bb58",.14,length-2);
  roadMark(THREE,g,-.13,0,0,"#d7bb58",.06,length-2);
  for(var lane=-1;lane<=1;lane+=2){
   for(var dash=-16;dash<=16;dash+=8)roadMark(THREE,g,lane*roadW*.25,dash,0,"#e8e5db",.10,3.0);
   for(var ar2=-12;ar2<=12;ar2+=12)arrow(THREE,g,lane*roadW*.25,ar2,lane===-1?Math.PI:0,"#f2eee0");
  }
 }
 // Paso peatonal en el extremo frontal.
 for(var stripe=-4;stripe<=4;stripe++)box(THREE,g,roadW*.76,.045,.48,0,.13,-length/2+3+stripe*.72,"#f3f0e7");
 box(THREE,g,roadW,.04,.18,0,.14,-length/2+5.0,"#d8bd5d");
 // Farolas, árboles de acera, bancos y papeleras: todos son geometría.
 for(var side2=-1;side2<=1;side2+=2){
  for(var p=-14;p<=14;p+=14){
   var lx=side2*(roadW/2+sw*.72);
   cylinder(THREE,g,.09,.13,5.4,lx,2.75,p,"#4f5b58",7);
   box(THREE,g,.95,.12,.12,lx+side2*.42,5.3,p,"#4f5b58");
   var bulb=new THREE.Mesh(new THREE.SphereGeometry(.22,7,5),mat(THREE,"#f4d99a"));bulb.position.set(lx+side2*.80,5.12,p);g.add(bulb);
   if(p===0){
    cylinder(THREE,g,.13,.20,2.8,lx,1.4,p+4,"#76523d",7);
    for(var leaf=0;leaf<5;leaf++){
     var lf=new THREE.Mesh(new THREE.ConeGeometry(.85,2.1,5),mat(THREE,"#39804a"));
     lf.position.set(lx,3.1+leaf*.30,p+4);lf.scale.set(1,1,.72);g.add(lf);
    }
   }
  }
  // Banco y papelera.
  var bx=side2*(roadW/2+sw*.55);
  box(THREE,g,1.55,.14,.48,bx,.65,8,"#835b3d");
  box(THREE,g,1.55,.12,.12,bx,.92,7.78,"#5e5146");
  box(THREE,g,1.55,.12,.12,bx,.92,8.22,"#5e5146");
  box(THREE,g,.48,.85,.48,bx+side2*.65,.55,11,"#47665d");
 }
 // Vehículos de silueta real, aparcados en carriles diferentes.
 var carX=-roadW/2+2.0,streetCar=createVehicle(THREE,oneWay?"almendron":"lada");
 streetCar.position.set(carX,0,7.5);g.add(streetCar);
 if(!oneWay){
  var secondCar=createVehicle(THREE,"taxi");
  secondCar.position.set(roadW/2-2.0,0,-7.0);secondCar.rotation.y=Math.PI;g.add(secondCar);
  var stopX=roadW/2+sw/2+.08;
  box(THREE,g,2.55,.12,3.6,stopX,.24,-7,"#b66e42");
  for(var post=-1;post<=1;post+=2)cylinder(THREE,g,.08,.08,2.5,stopX+post*.92,1.35,-7,"#334a53",7);
  box(THREE,g,2.55,.18,1.0,stopX,2.75,-7,"#ffce37");
 }
 g.userData={id:kind,name:oneWay?"Tramo de calle de un sentido":"Tramo de calle de dos sentidos",category:"street",dimensions:{length:length,roadWidth:roadW,sidewalkWidth:sw},features:oneWay?["calzada única","flechas en un sentido","paso peatonal","aceras anchas de 3,5 m","baldosas y bordillos segmentados","rampas táctiles","drenajes","farolas","árboles","jardineras","vehículo con cuatro ruedas visibles"]:["dos carriles opuestos","doble línea central","flechas opuestas","paso peatonal","aceras anchas de 3,5 m","baldosas y bordillos segmentados","rampas táctiles","drenajes","farolas","árboles","jardineras","dos vehículos diferentes"]};
 return g;
}
function createProp(THREE,id){
 var g=new THREE.Group();
 if(id==="palm"){
  cylinder(THREE,g,.20,.36,5.8,0,2.9,0,"#765139",7);
  for(var f=0;f<7;f++){var a=f*Math.PI*2/7;var leaf=new THREE.Mesh(new THREE.ConeGeometry(.58,4.1,5),mat(THREE,"#347d43"));leaf.position.set(Math.cos(a)*1.25,5.7,Math.sin(a)*1.25);leaf.rotation.z=-Math.PI/2;leaf.rotation.y=-a;leaf.scale.set(.62,1.0,.62);g.add(leaf);}
 }else if(id==="tree"){
  cylinder(THREE,g,.22,.34,3.3,0,1.65,0,"#795238",7);
  var crown=new THREE.Mesh(new THREE.IcosahedronGeometry(1.65,1),mat(THREE,"#3f8147"));crown.position.y=3.7;g.add(crown);
  for(var c=0;c<4;c++){var crown2=new THREE.Mesh(new THREE.IcosahedronGeometry(.9,1),mat(THREE,"#548f50"));crown2.position.set(Math.cos(c*Math.PI/2)*.9,3.3,Math.sin(c*Math.PI/2)*.9);g.add(crown2);}
 }else if(id==="lamp"){
  cylinder(THREE,g,.10,.15,5.6,0,2.8,0,"#4a5754",7);
  var arm=box(THREE,g,1.6,.13,.13,.62,5.42,0,"#4a5754");
  var bulb=new THREE.Mesh(new THREE.SphereGeometry(.26,8,6),mat(THREE,"#f5dfa4"));bulb.position.set(1.32,5.22,0);g.add(bulb);
 }else if(id==="bench"){
  box(THREE,g,1.8,.15,.55,0,.7,0,"#8a603f");
  for(var leg=-1;leg<=1;leg+=2)box(THREE,g,.12,.7,.12,leg*.70,.35,0,"#394746");
  box(THREE,g,1.8,.14,.14,0,1.35,-.22,"#8a603f");
 }else if(id==="bin"){
  box(THREE,g,.65,.95,.65,0,.48,0,"#3f665b");
  box(THREE,g,.72,.12,.72,0,1.0,0,"#263c39");
  box(THREE,g,.20,.22,.12,0,.83,.36,"#d1d4c8");
 }else if(id==="pole"){
  cylinder(THREE,g,.13,.20,7,0,3.5,0,"#5d625e",7);
  for(var wire=-1;wire<=1;wire++)box(THREE,g,2.7,.11,.12,0,6.2,wire*.35,"#5d625e");
  for(var ins=-1;ins<=1;ins++)cylinder(THREE,g,.09,.09,.7,ins*.95,6.55,0,"#ded8c7",6);
 }else if(id==="busstop"){
  box(THREE,g,3.8,.16,1.6,0,2.6,0,"#4c6c70");
  for(var post=-1;post<=1;post+=2)cylinder(THREE,g,.08,.08,2.5,post*1.65,1.25,0,"#4b5855",6);
  box(THREE,g,3.8,1.0,.10,0,1.55,-.72,"#78a5a1",{key:"glass",options:{transparent:true,opacity:.62}});
  box(THREE,g,1.4,.6,.14,0,.48,.1,"#815d40");
  box(THREE,g,1.6,.75,.16,-1.1,3.1,0,"#315c70");
 }else if(id==="fence"){
  for(var f2=-5;f2<=5;f2++)box(THREE,g,.10,1.25,.10,f2*.42,.63,0,"#d8d0bd");
  box(THREE,g,4.4,.10,.10,0,1.1,0,"#4b5b58");box(THREE,g,4.4,.10,.10,0,.35,0,"#4b5b58");
 }else if(id==="car"){
  g.add(createVehicle(THREE,"almendron"));
 }else if(id==="water-tank"){
  cylinder(THREE,g,.78,.86,1.55,0,.90,0,"#aebdb5",10);
  cylinder(THREE,g,.82,.82,.13,0,1.75,0,"#7d9087",10);
  cylinder(THREE,g,.12,.12,.35,0,1.98,0,"#61756f",8);
 }else if(id==="hydrant"){
  cylinder(THREE,g,.24,.30,.7,0,.38,0,"#c8483e",8);
  cylinder(THREE,g,.20,.20,.22,0,.85,0,"#d65c4a",8);
  for(var hs=-1;hs<=1;hs+=2)cylinder(THREE,g,.13,.13,.20,hs*.28,.48,0,"#d65c4a",7).rotation.z=Math.PI/2;
 }else{
  box(THREE,g,1,1,1,0,.5,0,"#b9b5a8");
 }
 g.userData={id:id,category:"prop"};return g;
}
/* === VEHÍCULOS CUBANOS: siluetas y ruedas en ambos laterales === */
var VEHICLES=[
{id:"almendron",name:"Almendrón clásico de los años 50",type:"Sedán americano clásico",description:"Capó largo, aletas traseras, cromados, faros redondos y cuatro ruedas con llantas visibles."},
{id:"station-wagon",name:"Almendrón familiar",type:"Station wagon",description:"Carrocería alargada, techo extendido, portaequipajes y ventanillas traseras."},
{id:"lada",name:"Lada 2107",type:"Sedán soviético",description:"Frente cuadrado, parrilla rectangular, faros dobles y cuatro ruedas laterales."},
{id:"moskvich",name:"Moskvich compacto",type:"Compacto clásico",description:"Carrocería corta y cuadrada, techo bajo y detalles cromados."},
{id:"taxi",name:"Taxi urbano amarillo",type:"Sedán moderno",description:"Carrocería amarilla intensa, franjas ajedrezadas y señal de taxi en el techo."},
{id:"coco-taxi",name:"Coco-taxi",type:"Motocarro de tres ruedas",description:"Carcasa redondeada amarilla, cabina abierta y rueda delantera independiente."},
{id:"bicitaxi",name:"Bicitaxi cubano",type:"Triciclo de pasajeros",description:"Dos ruedas traseras, rueda delantera, asiento doble y toldo de colores."},
{id:"guagua",name:"Guagua urbana",type:"Autobús rígido",description:"Autobús alto, ventanas corridas, puertas y tres ejes de ruedas."},
{id:"camion",name:"Camión de carga",type:"Camión de reparto",description:"Cabina independiente, caja de carga y seis ruedas en ambos laterales."}
];
function vehicleWheel(THREE,g,x,z,r,metal){
 var tire=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.42,14),mat(THREE,"#202a31"));
 tire.rotation.z=Math.PI/2;tire.position.set(x,r,z);g.add(tire);
 var faceX=x+(x>0?.225:-.225);
 var rim=new THREE.Mesh(new THREE.CylinderGeometry(r*.55,r*.55,.045,12),mat(THREE,metal||"#d5dce0"));
 rim.rotation.z=Math.PI/2;rim.position.set(faceX,r,z);g.add(rim);
 var hub=new THREE.Mesh(new THREE.CylinderGeometry(r*.20,r*.20,.06,10),mat(THREE,"#f4c94d"));
 hub.rotation.z=Math.PI/2;hub.position.set(faceX+(x>0?.03:-.03),r,z);g.add(hub);
}
function createVehicle(THREE,id){
 var g=new THREE.Group(),paint="#e64f43",glass="#2c7186",chrome="#e8e9dc",dark="#26343c",w=3.25,d=5.45,r=.52;
 function b(width,height,depth,x,y,z,color){var m=box(THREE,g,width,height,depth,x,y,z,color);return m;}
 function c(radius,height,x,y,z,color,segments){return cylinder(THREE,g,radius,radius,height,x,y,z,color,segments||10);}
 function wheelPair(z,offset,radius){vehicleWheel(THREE,g,-offset,z,radius||r,chrome);vehicleWheel(THREE,g,offset,z,radius||r,chrome);}
 function bumper(z,width){b(width,.20,.22,0,.60,z,"#dce2df");}
 function sideWindows(x,positions,width,height){
  positions.forEach(function(z){b(.075,height,width,x,1.85,z,glass);b(.09,.10,width+.12,x,2.38,z,"#f4c66b");});
 }
 if(id==="almendron"||id==="station-wagon"||id==="lada"||id==="moskvich"||id==="taxi"){
  var isWagon=id==="station-wagon",isLada=id==="lada",isCompact=id==="moskvich",isTaxi=id==="taxi";
  w=isCompact?3.0:3.3;d=isWagon?6.35:(isCompact?4.75:5.55);
  paint=id==="almendron"?"#e84b3e":isWagon?"#23b9c7":isLada?"#f2cf43":isCompact?"#477fca":"#ffd12f";
  b(w,.82,d,0,.91,0,paint);
  // Capó, maletero y aletas distinguen la silueta de cada carro.
  b(w*.92,.34,d*.27,0,1.39,d*.30,isLada?"#f0ca42":paint);
  b(w*.90,.30,d*.22,0,1.32,-d*.34,paint);
  var cabDepth=isWagon?d*.63:(isCompact?2.35:2.75),cabZ=isWagon?-.35:-.30;
  b(w*.77,1.12,cabDepth,0,1.80,cabZ,paint);
  b(w*.69,.68,.09,0,1.88,cabZ+cabDepth*.50+.05,glass);
  b(w*.69,.60,.09,0,1.87,cabZ-cabDepth*.50-.05,glass);
  sideWindows(-w*.39,[-.95,.35],.92,.66);sideWindows(w*.39,[-.95,.35],.92,.66);
  // Parabrisas, parrilla, cromados y faros frontales.
  bumper(d/2+.13,w+.18);
  bumper(-d/2-.12,w+.12);
  b(w*.38,.38,.12,0,.98,d/2+.10,dark);
  for(var grille=-2;grille<=2;grille++)b(.055,.34,.04,grille*.20,1.0,d/2+.19,chrome);
  for(var head=-1;head<=1;head+=2){
   var lamp=new THREE.Mesh(new THREE.SphereGeometry(isCompact?.25:.30,10,7),mat(THREE,"#fff19c"));
   lamp.position.set(head*(w*.34),1.12,d/2+.15);g.add(lamp);
   b(.20,.34,.11,head*(w*.39),.98,-d/2-.10,"#d84942");
  }
  // Línea de puerta y manillas cromadas en los dos costados.
  for(var side=-1;side<=1;side+=2){
   b(.045,.58,d*.37,side*(w/2+.025),.98,-.05,"#b7b7a8");
   for(var handle=-1;handle<=1;handle+=2)b(.07,.075,.24,side*(w/2+.06),1.38,handle*.55,chrome);
  }
  if(id==="almendron"){
   b(.24,.42,1.15,-w*.45,1.10,-d*.35,"#cf3e36");b(.24,.42,1.15,w*.45,1.10,-d*.35,"#f36b4a");
   b(w*.92,.11,.12,0,1.47,-d*.34,chrome);
   for(var fin=-1;fin<=1;fin+=2)b(.22,.62,.68,fin*w*.43,1.34,-d*.45,"#e65b48");
  }
  if(isWagon){
   b(w*.82,.18,.12,0,2.40,-d*.20,chrome);
   for(var rack=-1;rack<=1;rack+=2)b(.10,.16,d*.68,rack*w*.31,2.48,-.25,"#d8d9ce");
  }
  if(isLada){
   b(w*.82,.16,.15,0,1.48,d*.30,chrome);
   for(var grille2=-1;grille2<=1;grille2++)b(.12,.32,.05,grille2*.30,1.0,d/2+.21,"#f6e9bd");
  }
  if(isTaxi){
   b(1.05,.24,.46,0,2.43,-.35,"#f5df53");
   b(.92,.17,.08,0,2.58,-.35,"#fff4b0");
   for(var checker=-3;checker<=3;checker++)b(.16,.16,.035,checker*.14,1.04,-.10,checker%2?"#f6f0db":"#26343c");
  }
  wheelPair(d*.31,w*.53,.54);wheelPair(-d*.31,w*.53,.54);
 }else if(id==="coco-taxi"||id==="bicitaxi"){
  var bicycle=id==="bicitaxi";paint=bicycle?"#e84d46":"#f4c92f";w=bicycle?2.8:2.55;d=bicycle?4.1:3.8;
  b(w,.65,d*.82,0,1.0,-.1,paint);
  if(bicycle){
   b(2.35,.95,1.65,0,1.68,-.65,"#e9b63c");
   b(2.50,.14,1.9,0,2.30,-.65,"#ed514c");
   b(2.1,.12,1.45,0,.96,-.65,"#473b37");
   for(var roofPost=-1;roofPost<=1;roofPost+=2)b(.10,1.15,.10,roofPost*1.05,2.02,-.65,"#314b54");
   b(2.25,.13,1.65,0,2.65,-.65,"#21bed0");
   b(1.4,.8,.10,0,1.85,.95,glass);
  }else{
   var shell=new THREE.Mesh(new THREE.SphereGeometry(1.48,14,10),mat(THREE,"#ffd12f"));shell.scale.set(.85,.76,1.28);shell.position.set(0,1.45,-.05);g.add(shell);
   b(1.55,.72,.10,0,1.85,1.12,glass);
   b(1.8,.15,.35,0,.92,1.3,"#eaa324");
   for(var eye=-1;eye<=1;eye+=2){var light=new THREE.Mesh(new THREE.SphereGeometry(.18,8,6),mat(THREE,"#fff5a0"));light.position.set(eye*.82,1.28,1.20);g.add(light);}
   b(.10,1.4,.10,0,1.45,1.55,"#303e43");
  }
  // En los triciclos la rueda frontal va centrada y las dos traseras a ambos lados.
  vehicleWheel(THREE,g,0,bicycle?1.40:1.48,.50,chrome);
  wheelPair(bicycle?-1.25:-1.20,w*.49,.48);
 }else if(id==="guagua"){
  w=3.75;d=10.3;paint="#31aeca";
  b(w,3.10,d,0,1.72,0,paint);
  b(w*.94,.22,d*.96,0,3.34,0,"#f4d44b");
  b(w*.94,.70,.12,0,2.40,d/2+.08,glass);
  for(var win=-4;win<=3;win++)b(.08,.78,1.12,win*.43,2.45,1.45,"#d7f2e9");
  for(var side=-1;side<=1;side+=2){
   for(var i=0;i<8;i++)b(.08,.78,.94,side*(w/2+.04),2.42,-3.6+i*.98,"#b7e8df");
   b(.09,1.65,.06,side*(w/2+.05),1.48,-1.45,"#f9d44a");
  }
  b(w*.26,1.25,.12,0,1.40,d/2+.10,"#263c46");
  bumper(d/2+.18,w);bumper(-d/2-.15,w);
  for(var axle=-1;axle<=1;axle++)wheelPair(axle*3.65,w*.55,.56);
 }else if(id==="camion"){
  w=3.65;d=8.0;paint="#e8a33a";
  b(w,.92,3.1,0,.95,2.15,paint);
  b(w*.78,1.15,2.15,0,1.95,2.0,"#2d7086");
  b(w*.84,.14,.10,0,2.55,3.08,"#ffeab0");
  b(w,2.45,3.8,0,1.62,-1.65,"#4e9b61");
  b(w+.08,.18,3.9,0,.55,-1.65,"#d8d7c9");
  b(w+.05,.18,4.0,0,2.90,-1.65,"#f4bd46");
  for(var side2=-1;side2<=1;side2+=2){
   for(var z=-1.95;z<=-.6;z+=1.2)b(.08,2.20,.10,side2*(w/2+.05),1.65,z,"#f4d17a");
  }
  bumper(3.75,w);bumper(-3.95,w);
  wheelPair(2.45,w*.55,.58);wheelPair(-.85,w*.55,.58);wheelPair(-3.05,w*.55,.58);
 }
 g.userData={id:id,category:"vehicle",name:(VEHICLES.find(function(v){return v.id===id;})||{}).name||id,wheels:"left-and-right",dimensions:{width:w,depth:d}};
 return g;
}

function createRoadPair(THREE){
 var g=new THREE.Group(),one=createStreetSegment(THREE,"one-way"),two=createStreetSegment(THREE,"two-way");
 one.position.x=-20;two.position.x=20;g.add(one,two);
 return g;
}

/* === COLECCIÓN EMBLEMÁTICA DE LA HABANA ===
 * Modelos de referencia a escala aproximada. Son recreaciones geométricas estilizadas,
 * no levantamientos arquitectónicos exactos. La colocación final depende de los datos
 * geográficos y de la validación visual de cada zona.
 */
var LANDMARKS=[
{id:"l01-capitolio",name:"Capitolio Nacional",area:"Habana Vieja / Centro",style:"Neoclásico",description:"Gran cuerpo monumental, escalinata, pórtico de columnas, tambor y cúpula dominante."},
{id:"l02-cristo",name:"Cristo de La Habana",area:"Casa Blanca",style:"Monumento escultórico",description:"Figura de Cristo con brazos abiertos sobre pedestal elevado, visible desde la bahía."},
{id:"l03-morro",name:"Castillo de los Tres Reyes del Morro",area:"Entrada de la bahía",style:"Fortaleza colonial",description:"Fortaleza de piedra con baluartes, murallas escalonadas y faro cilíndrico."},
{id:"l04-cabana",name:"Fortaleza de San Carlos de la Cabaña",area:"Loma de La Cabaña",style:"Fortificación abaluartada",description:"Conjunto defensivo extenso, muros bajos, bastiones, patio y garitas."},
{id:"l05-catedral",name:"Catedral de La Habana",area:"Plaza de la Catedral",style:"Barroco cubano",description:"Fachada de piedra, dos torres asimétricas, campanarios y plaza frontal."},
{id:"l06-gran-teatro",name:"Gran Teatro de La Habana Alicia Alonso",area:"Paseo del Prado",style:"Ecléctico monumental",description:"Fachada ornamentada, arcos, balcones, columnas y esculturas superiores."},
{id:"l07-plaza-revolucion",name:"Plaza de la Revolución y Memorial José Martí",area:"Plaza de la Revolución",style:"Conjunto monumental",description:"Explanada abierta, memorial vertical de estrella y edificios institucionales."},
{id:"l08-hotel-nacional",name:"Hotel Nacional de Cuba",area:"Vedado / Malecón",style:"Ecléctico art déco",description:"Volumen hotelero histórico, torreones, jardines, terrazas y palmeras."},
{id:"l09-focsa",name:"Edificio FOCSA",area:"Vedado",style:"Moderno",description:"Gran torre residencial de hormigón, alas escalonadas, balcones y podio."},
{id:"l10-bacardi",name:"Edificio Bacardí",area:"Habana Vieja",style:"Art déco",description:"Edificio de oficinas con torre escalonada y remate escultórico de murciélago."},
{id:"l11-universidad",name:"Universidad de La Habana",area:"Vedado",style:"Neoclásico",description:"Escalinata monumental, pórtico de columnas, frontón y cúpula."},
{id:"l12-cementerio-colon",name:"Necrópolis de Colón",area:"Vedado / Colón",style:"Neoclásico funerario",description:"Entrada monumental con arco, columnas, rejas y mausoleos."},
{id:"l13-palacio-capitanes",name:"Palacio de los Capitanes Generales",area:"Plaza de Armas",style:"Barroco colonial",description:"Palacio de dos plantas con arcadas, patio interior y balcones."},
{id:"l14-museo-revolucion",name:"Museo de la Revolución / antiguo Palacio Presidencial",area:"Habana Vieja",style:"Ecléctico",description:"Palacio institucional con cuerpo central, cúpula, escalinata y alas laterales."},
{id:"l15-real-fuerza",name:"Castillo de la Real Fuerza",area:"Plaza de Armas",style:"Fortaleza renacentista",description:"Fortín cuadrado, garitas en las esquinas y torre de la Giraldilla."},
{id:"l16-habana-libre",name:"Hotel Habana Libre",area:"La Rampa / Vedado",style:"Modernismo",description:"Torre hotelera alta, bandas de ventanas, marquesina y podio."},
{id:"l17-tropicana",name:"Cabaret Tropicana",area:"Marianao",style:"Jardín escénico",description:"Escenario al aire libre, pabellón, pista y vegetación tropical."},
{id:"l18-coppelia",name:"Heladería Coppelia",area:"La Rampa / Vedado",style:"Modernismo orgánico",description:"Pabellón circular abierto con gran cubierta discoidal y columnas."},
{id:"l19-estacion-central",name:"Estación Central de Ferrocarriles",area:"Avenida del Puerto",style:"Ecléctico ferroviario",description:"Terminal alargada con marquesinas, accesos y torre de reloj."},
{id:"l20-plaza-vieja",name:"Plaza Vieja",area:"Habana Vieja",style:"Conjunto colonial",description:"Plaza rectangular con pavimento, farolas y edificios de arcadas alrededor."},
{id:"l21-paseo-prado",name:"Paseo del Prado",area:"Centro / Habana Vieja",style:"Paseo urbano",description:"Tramo de paseo arbolado con bancos, farolas, esculturas y separador central."},
{id:"l22-malecon",name:"Malecón habanero",area:"Frente marítimo",style:"Paseo costero",description:"Tramo modular de muro rompeolas, acera, avenida, luminarias y mar."},
{id:"l23-estadio-latino",name:"Estadio Latinoamericano",area:"Cerro",style:"Deportivo",description:"Estadio de béisbol con graderías, campo, marcador y torres de iluminación."},
{id:"l24-quinta-molinos",name:"Quinta de los Molinos",area:"Centro Habana / Cerro",style:"Quinta histórica y jardín",description:"Casa histórica de dos plantas dentro de un jardín arbolado."}
];
function rod(THREE,parent,a,b,r,color){
 var start=new THREE.Vector3(a[0],a[1],a[2]),end=new THREE.Vector3(b[0],b[1],b[2]),dir=end.clone().sub(start),len=dir.length();
 var m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,len,8),mat(THREE,color));
 m.position.copy(start.add(end).multiplyScalar(.5));m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir.normalize());parent.add(m);return m;
}
function landmarkSteps(THREE,g,width,count,depth,color,x,z){
 for(var i=0;i<count;i++){var w=width*(1-i*.055),h=.30;box(THREE,g,w,h,depth,x,h/2+i*h,z+i*depth*.78,color);}
}
function landmarkColumns(THREE,g,count,width,height,z,color,y){
 for(var i=0;i<count;i++){
  var x=-width/2+(i+.5)*width/count;
  cylinder(THREE,g,.40,.52,height,x,y+height/2,z,color,10);
  cylinder(THREE,g,.62,.62,.22,x,y+.12,z,color,10);
  cylinder(THREE,g,.58,.58,.20,x,y+height-.12,z,color,10);
 }
}
function landmarkArch(THREE,g,x,y,z,r,color){
 var arch=new THREE.Mesh(new THREE.TorusGeometry(r,.22,8,24,Math.PI),mat(THREE,color));
 arch.rotation.z=Math.PI;arch.position.set(x,y,z);g.add(arch);return arch;
}
function createLandmark(THREE,id){
 var g=new THREE.Group(),stone="#e99b45",cream="#ffd447",white="#ffdf52",roof="#e84435",green="#31c943",gold="#ffe600",blue="#08bfe8",dark="#263b63";
 function b(w,h,d,x,y,z,c){return box(THREE,g,w,h,d,x,y,z,c);}
 function c(rt,rb,h,x,y,z,col,n){return cylinder(THREE,g,rt,rb,h,x,y,z,col,n||10);}
 function palm(x,z){var prop=createProp(THREE,"palm");prop.position.set(x,0,z);prop.scale.set(.9,.9,.9);g.add(prop);}
 switch(id){
 case "l01-capitolio":
  b(44,3,32,0,1.5,0,"#b9a98c");b(38,12,27,0,9,0,"#e1d1b3");b(34,4,25,0,17,0,cream);b(29,3,22,0,20,0,"#d4c2a4");
  landmarkColumns(THREE,g,14,30,10,13,white,3);
  b(34,1.1,4,0,15,14,"#cbb895");b(30,1.2,4,0,20,13,cream);
  c(8.2,8.2,2.2,0,22,0,cream,24);c(7.2,7.2,1.6,0,23.8,0,"#b8a98b",24);
  var dome=new THREE.Mesh(new THREE.SphereGeometry(7.1,24,14,0,Math.PI*2,0,Math.PI/2),mat(THREE,"#d8c6a8"));dome.position.set(0,24.6,0);g.add(dome);
  for(var dc=0;dc<20;dc++){var da=dc*Math.PI*2/20;rod(THREE,g,[Math.cos(da)*7.25,24.7,Math.sin(da)*7.25],[Math.cos(da)*7.25,30.2,Math.sin(da)*7.25],.10,white);}
  c(2.1,2.8,3,0,32,0,cream,16);c(1.15,1.6,2,0,34.5,0,gold,12);landmarkSteps(THREE,g,26,8,3,stone,0,19);
  b(6,.7,4,0,37.2,0,gold);break;
 case "l02-cristo":
  b(12,2,10,0,1,0,"#9b8d7c");b(9,5,8,0,4,0,stone);b(5,.8,5,0,6.7,0,cream);
  c(1.45,1.8,6.4,0,11,0,"#eee8d9",12);
  var robe=new THREE.Mesh(new THREE.ConeGeometry(2.8,5.5,8),mat(THREE,"#f1eee6"));robe.position.set(0,11,0);g.add(robe);
  new THREE.SphereGeometry(.95,10,8);var head=new THREE.Mesh(new THREE.SphereGeometry(.92,12,10),mat(THREE,"#e6c6a3"));head.position.set(0,15.2,0);g.add(head);
  rod(THREE,g,[-.4,13.6,0],[-5.4,13.4,0],.45,"#f5f0e7");rod(THREE,g,[.4,13.6,0],[5.4,13.4,0],.45,"#f5f0e7");
  rod(THREE,g,[-.45,12.2,0],[-1.4,8.7,0],.48,"#f5f0e7");rod(THREE,g,[.45,12.2,0],[1.4,8.7,0],.48,"#f5f0e7");
  c(.12,.2,1.4,0,16.3,0,gold,8);break;
 case "l03-morro":
  b(28,3,24,0,1.5,0,"#9c927d");b(23,5,19,0,5,0,"#b7a88c");b(20,3,16,0,9,0,stone);
  for(var mx=-1;mx<=1;mx+=2){for(var mz=-1;mz<=1;mz+=2){var bast=new THREE.Mesh(new THREE.CylinderGeometry(4.5,5.2,6,5),mat(THREE,"#c3b28f"));bast.position.set(mx*10,6,mz*8);bast.rotation.y=Math.PI/5;g.add(bast);}}
  b(9,5,8,0,12,0,cream);c(2.3,2.8,5,0,16,0,white,16);c(2.6,2.6,.4,0,18.6,0,roof,16);c(1.5,1.8,2.2,0,20,0,dark,12);
  b(2.6,.35,2.6,0,21.2,0,gold);for(var cr=-12;cr<=12;cr+=3)b(1,.8,.9,cr,11,10,"#c8b894");
  break;
 case "l04-cabana":
  b(34,1,28,0,.5,0,"#88a85a");b(31,3,25,0,2,0,stone);
  for(var side=-1;side<=1;side+=2){b(3,4,25,side*15,4,0,"#bdad8d");b(25,4,3,0,4,side*11,"#c8b894");}
  for(var q=0;q<4;q++){var bx=(q%2?1:-1)*14,bz=(q<2?1:-1)*10;var bast2=new THREE.Mesh(new THREE.CylinderGeometry(4,4.8,4,5),mat(THREE,"#a99672"));bast2.position.set(bx,4,bz);g.add(bast2);}
  b(12,.3,10,0,4,0,"#72944c");b(4,3,4,0,5,9,cream);b(4,.4,4,0,6.8,9,roof);
  for(var gar=-13;gar<=13;gar+=4)b(.8,1,.8,gar,4.5,-11,"#a18b65");break;
 case "l05-catedral":
  b(21,2,18,0,1,0,"#9e907a");b(17,12,13,0,8,0,"#d8c7a8");b(19,1,15,0,14,0,cream);
  for(var tw=-1;tw<=1;tw+=2){b(5,16,6,tw*7,9,6,stone);b(5.5,1,6.5,tw*7,17,6,cream);b(4,4,5,tw*7,19.5,6,"#c7b494");c(1.9,2.2,3,tw*7,23,6,white,12);c(1.35,1.5,2,tw*7,25.5,6,roof,10);}
  b(13,3,1,0,15,7,cream);landmarkArch(THREE,g,0,10,7.2,3.0,white);
  for(var ww=-1;ww<=1;ww++)b(1.1,3,.25,ww*4,8,7.2,"#597b87");break;
 case "l06-gran-teatro":
  b(30,2,18,0,1,0,"#958a76");b(28,13,15,0,8,0,"#e2d2bb");b(30,1.2,16,0,14.8,0,cream);
  landmarkColumns(THREE,g,10,24,9,7.9,white,2.7);
  for(var gx=-12;gx<=12;gx+=4){landmarkArch(THREE,g,gx,11,7.8,1.2,white);b(1.2,3,.3,gx,8,7.8,"#547887");}
  for(var st=-2;st<=2;st++){var statue=new THREE.Mesh(new THREE.SphereGeometry(.6,7,6),mat(THREE,gold));statue.position.set(st*5,16,5);g.add(statue);rod(THREE,g,[st*5,15.5,5],[st*5,17.4,5],.28,cream);}
  b(24,1,3,0,16,0,white);break;
 case "l07-plaza-revolucion":
  b(56,.3,56,0,.15,0,"#c7c0ad");b(19,2,19,0,1,0,stone);b(13,3,13,0,3.5,0,cream);
  var ob=new THREE.Mesh(new THREE.CylinderGeometry(2.8,4.2,26,4),mat(THREE,"#d7d4c7"));ob.position.set(0,17,0);ob.rotation.y=Math.PI/4;g.add(ob);
  var star=new THREE.Mesh(new THREE.ConeGeometry(3.1,4,5),mat(THREE,"#e5c04e"));star.position.set(0,32,0);g.add(star);
  b(32,8,9,0,4,20,"#d9d1bc");b(28,2,3,0,9,20,white);
  for(var pm=-13;pm<=13;pm+=4)b(1,5,.7,pm,3,24,"#60777c");break;
 case "l08-hotel-nacional":
  b(32,2,24,0,1,0,"#719a56");b(24,22,12,0,12,0,"#d9c7a8");b(31,12,12,0,8,-9,"#e0cfb6");b(31,12,12,0,8,9,"#e0cfb6");
  for(var hn=-1;hn<=1;hn+=2){b(7,7,7,hn*11,26,0,cream);c(2.8,2.8,2,hn*11,30,0,roof,12);c(2,2,2,hn*11,32,0,gold,12);}
  for(var row=0;row<5;row++)for(var col=-5;col<=5;col++)b(1.3,1.5,.18,col*2.4,4+row*3,6.1,"#54818e");
  for(var hp=-4;hp<=4;hp+=2)palm(hp*2,17);break;
 case "l09-focsa":
  b(28,3,22,0,1.5,0,"#8e9b94");b(20,54,11,0,30,0,"#b8c3bc");b(15,46,11,-10,26,0,"#aab8b0");b(15,46,11,10,26,0,"#c2c9bd");
  for(var fl=0;fl<15;fl++){b(20,.20,11,0,5+fl*3.2,5.65,cream);for(var win=-4;win<=4;win++)b(1.1,1.5,.10,win*2,6+fl*3.2,5.8,"#4d7c8b");}
  b(32,2,20,0,3,0,"#d3c6ac");break;
 case "l10-bacardi":
  b(18,3,16,0,1.5,0,"#b09a7a");b(16,24,13,0,14,0,"#e4d1a8");b(12,9,11,0,30,0,"#d4b98b");b(10,3,9,0,36,0,"#9d6a42");
  for(var bf=0;bf<7;bf++)for(var bc=-3;bc<=3;bc++)b(1,1.8,.18,bc*2,5+bf*3,6.7,"#486d79");
  var bat=new THREE.Mesh(new THREE.SphereGeometry(1.25,10,7),mat(THREE,"#c69a35"));bat.position.set(0,39,0);g.add(bat);
  rod(THREE,g,[-.5,39,0],[-2.2,40,0],.22,gold);rod(THREE,g,[.5,39,0],[2.2,40,0],.22,gold);
  for(var wing=-1;wing<=1;wing+=2){var ear=new THREE.Mesh(new THREE.ConeGeometry(.55,1.8,4),mat(THREE,"#c69a35"));ear.position.set(wing*.8,40,0);g.add(ear);}break;
 case "l11-universidad":
  b(36,1,26,0,.5,0,"#9fa184");landmarkSteps(THREE,g,34,12,2.2,"#c5b69a",0,12);
  b(25,10,17,0,16,0,"#e0d4bd");landmarkColumns(THREE,g,9,21,9,9,white,11);
  b(27,1,3,0,21,8,cream);var ped=new THREE.Mesh(new THREE.ConeGeometry(13,4,3),mat(THREE,white));ped.rotation.z=Math.PI;ped.position.set(0,24,5);g.add(ped);
  c(3.5,4.4,2.2,0,22,0,gold,16);var cup=new THREE.Mesh(new THREE.SphereGeometry(3.3,16,8,0,Math.PI*2,0,Math.PI/2),mat(THREE,"#d7c49f"));cup.position.set(0,23,0);g.add(cup);break;
 case "l12-cementerio-colon":
  b(32,1,26,0,.5,0,"#9ba37d");b(23,8,3,0,4,-10,stone);b(3,10,3,-10,5,-10,cream);b(3,10,3,10,5,-10,cream);
  landmarkArch(THREE,g,0,9,-8,5,white);b(3,2,2,0,15,-10,gold);
  for(var cx=-12;cx<=12;cx+=4){b(2,3,2,cx,2,5,"#d2c3a8");c(1.2,1.2,2,cx,4,5,cream,8);}
  break;
 case "l13-palacio-capitanes":
  b(26,2,22,0,1,0,"#9f927d");b(24,11,20,0,7.5,0,"#d5c3a4");b(26,.8,22,0,13,0,cream);
  for(var floor=0;floor<2;floor++)for(var pc=-5;pc<=5;pc++){var x=pc*2.1;b(.8,3,.25,x,4+floor*5,10.15,white);b(.7,.7,.3,x,6.1+floor*5,10.3,"#527887");}
  b(18,.5,14,0,2,0,"#7ca064");b(2,2,2,0,3,0,stone);break;
 case "l14-museo-revolucion":
  b(30,2,22,0,1,0,"#9f947f");b(25,13,17,0,8.5,0,"#ded0b8");b(9,17,9,0,16,0,"#d6c4a5");c(4.3,4.3,1.5,0,25,0,cream,20);
  var md=new THREE.Mesh(new THREE.SphereGeometry(4,16,10,0,Math.PI*2,0,Math.PI/2),mat(THREE,"#d6c4a5"));md.position.set(0,25.5,0);g.add(md);
  landmarkColumns(THREE,g,9,21,8,8.7,white,2);landmarkSteps(THREE,g,18,7,2,stone,0,13);break;
 case "l15-real-fuerza":
  b(24,2,22,0,1,0,"#a59a83");b(21,5,19,0,4,0,"#c0b18f");
  for(var rf=-1;rf<=1;rf+=2)for(var rz=-1;rz<=1;rz+=2){var ba=new THREE.Mesh(new THREE.CylinderGeometry(3.5,4,6,4),mat(THREE,"#d0bd9b"));ba.position.set(rf*9,4,rz*8);g.add(ba);}
  b(8,7,7,0,8,0,stone);c(1.8,1.8,3,0,13,0,roof,12);b(1.2,1.2,1.2,0,15,0,gold);break;
 case "l16-habana-libre":
  b(28,3,20,0,1.5,0,"#b5a88d");b(22,46,12,0,25,0,"#c3c9c2");b(25,3,17,0,48,0,cream);
  for(var hf=0;hf<14;hf++)for(var hc=-5;hc<=5;hc++)b(1.35,1.35,.12,hc*1.8,5+hf*3,6.1,"#517f8d");
  b(30,2,18,0,3,0,"#e1cfac");break;
 case "l17-tropicana":
  b(36,1,30,0,.5,0,"#538e47");b(18,.5,13,0,1.2,0,"#d6b65b");b(12,4,2,0,3,5,"#c84945");
  for(var tp=-1;tp<=1;tp+=2){palm(tp*13,-5);palm(tp*14,7);}
  for(var tc=-8;tc<=8;tc+=4){c(.35,.35,5,tc,3,0,gold,8);c(.5,.5,.3,tc,5.6,0,"#f8d46b",10);}
  b(18,.7,8,0,8,-7,"#cf5445");break;
 case "l18-coppelia":
  b(24,.8,22,0,.4,0,"#8aaf6a");c(11,11,.8,0,4,0,"#e6e0d1",32);
  var saucer=new THREE.Mesh(new THREE.CylinderGeometry(13,9,1.4,32),mat(THREE,"#5bb9c9"));saucer.position.set(0,6,0);g.add(saucer);
  c(8,8,.25,0,6.8,0,"#e6d5b7",32);
  for(var cp=0;cp<16;cp++){var ca=cp*Math.PI/8;c(.16,.16,4,Math.cos(ca)*8.7,2.5,Math.sin(ca)*8.7,white,8);}
  c(1.1,1.4,4,0,2,0,"#dbb68c",12);break;
 case "l19-estacion-central":
  b(38,2,18,0,1,0,"#9f927e");b(34,12,14,0,8,0,"#d5c4a8");b(38,1.2,17,0,14,0,cream);
  b(9,17,8,0,15,0,"#c9b896");c(2.8,2.8,1,0,24,0,gold,16);b(2,.8,.3,0,24,4.2,dark);
  for(var ec=-6;ec<=6;ec+=3){b(1.7,2,.25,ec,6,7.2,"#527b8b");}
  for(var rail=-1;rail<=1;rail++){b(.22,.2,26,rail*2,.2,-17,"#4d5354");}break;
 case "l20-plaza-vieja":
  b(36,.5,36,0,.25,0,"#cbbd9b");b(25,.3,25,0,.6,0,"#aa9d82");
  for(var px=-1;px<=1;px+=2)for(var pz=-1;pz<=1;pz+=2){b(8,8,7,px*13,4,pz*13,"#d4b28a");b(8,.8,7,px*13,8.4,pz*13,roof);
   for(var win=-1;win<=1;win++)b(1.5,2,.15,px*13+win*2,3.5,pz*16.6,"#527c8b");}
  for(var lf=-1;lf<=1;lf+=2)for(var lz=-1;lz<=1;lz+=2){c(.10,.12,4,lf*9,2,lz*9,dark,8);c(.35,.35,.3,lf*9,4.1,lz*9,gold,8);}break;
 case "l21-paseo-prado":
  b(28,.25,54,0,.12,0,"#6fa84a");b(18,.15,54,0,.22,0,"#c4b99e");
  for(var pp=-22;pp<=22;pp+=8){palm(-7,pp);palm(7,pp);c(.1,.12,5,-11,2.5,pp,dark,8);c(.1,.12,5,11,2.5,pp,dark,8);}
  for(var pb=-20;pb<=20;pb+=10){b(2,.2,.55,-3,.65,pb,"#8f5f3b");b(2,.2,.55,3,.65,pb,"#8f5f3b");}
  break;
 case "l22-malecon":
  b(18,.3,52,0,.15,-1,"#c7c0ad");b(1.7,2.4,52,10,1.2,-1,"#b5a68e");b(6,.2,52,6,1.35,-1,"#454e52");
  for(var mw=-22;mw<=22;mw+=6){b(1.6,.28,.8,9.2,2.65,mw,"#ded4bf");c(.1,.12,5,5,2.5,mw,dark,8);}
  b(40,.2,14,-12,.05,-1,"#288cbd");
  for(var wave=-18;wave<=18;wave+=6)b(2,.12,1,-12,.2,wave,"#66d0e2");break;
 case "l23-estadio-latino":
  b(40,1,36,0,.5,0,"#668d4d");
  var stadium=new THREE.Mesh(new THREE.CylinderGeometry(17,19,7,32,1,true),mat(THREE,"#d1bfa0"));stadium.position.y=4;g.add(stadium);
  c(13,13,.3,0,1.4,0,"#61a94d",32);b(8,.12,1,0,1.6,0,"#d7c6a6");
  for(var sl=-1;sl<=1;sl+=2){b(1,16,1,sl*18,11,0,"#4c6064");c(.8,.8,.5,sl*18,19,0,gold,10);}
  b(12,4,1,0,14,-18,"#32677d");break;
 case "l24-quinta-molinos":
  b(38,.3,32,0,.15,0,"#6b9b4d");b(19,2,15,0,1,0,stone);b(16,9,12,0,6.5,0,"#d8c6a8");b(18,1,14,0,11.5,0,cream);
  b(6,12,6,0,12,-2,"#b8a789");c(2,2,2,0,19,-2,roof,12);
  for(var qt=-12;qt<=12;qt+=6){palm(qt,12);palm(qt,-12);}
  b(1,.6,12,-10,.4,0,"#b5a487");b(1,.6,12,10,.4,0,"#b5a487");break;
 }
 // Colorida base de diorama para lectura de videojuego.
 // Refuerzos arquitectónicos específicos para que cada icono tenga una silueta
 // y detalles propios, no una caja genérica con una etiqueta.
 if(id==="l01-capitolio"){
  for(var floor=0;floor<2;floor++)for(var bay=-5;bay<=5;bay++){
   b(1.20,2.0,.18,bay*2.7,6+floor*7,13.72,"#3f7180");
   b(1.42,.16,.24,bay*2.7,7.12+floor*7,13.78,gold);
  }
  for(var wing=-1;wing<=1;wing+=2){b(8,1.0,4,wing*17,15,7,cream);for(var pil=-1;pil<=1;pil++)b(.22,4,.22,wing*17+pil*2,12,9,white);}
 }else if(id==="l02-cristo"){
  b(10,.65,9,0,2.2,0,"#c6a77e");b(6,.28,6,0,6.95,0,gold);
  b(3.2,1.35,.20,0,4.15,4.12,"#7b6047");b(2.6,.12,.24,0,4.82,4.20,gold);
 }else if(id==="l03-morro"){
  for(var wallX=-12;wallX<=12;wallX+=2.4){b(1.0,.85,.95,wallX,12.0,10.2,cream);b(1.0,.85,.95,wallX,12.0,-10.2,cream);}
  for(var wallZ=-8;wallZ<=8;wallZ+=2.4){b(.95,.85,1.0,10.2,12,wallZ,cream);b(.95,.85,1.0,-10.2,12,wallZ,cream);}
  c(2.0,2.0,7,7,17,-6,"#f0dbad",14);c(1.2,1.2,2,7,21.2,-6,gold,12);
  for(var ray=0;ray<8;ray++){var angle=ray*Math.PI/4;rod(THREE,g,[7+Math.cos(angle)*1.4,22,-6+Math.sin(angle)*1.4],[7+Math.cos(angle)*1.4,24,-6+Math.sin(angle)*1.4],.07,white);}
 }else if(id==="l04-cabana"){
  for(var mer=-13;mer<=13;mer+=2.6){b(1.15,1.0,.9,mer,6.4,-11.7,cream);b(1.15,1.0,.9,mer,6.4,11.7,cream);}
  for(var gate=-1;gate<=1;gate++)b(1.8,2.1,.4,gate*2.2,4.4,12.75,"#6f6a55");
  b(5,.25,1,0,7.1,13,"#e6c85b");palm(-9,-7);palm(9,-7);
 }else if(id==="l05-catedral"){
  for(var bay2=-2;bay2<=2;bay2++){b(1.45,2.8,.18,bay2*3.0,8.0,6.75,"#3d7181");b(1.7,.18,.25,bay2*3.0,9.55,6.80,gold);}
  b(7,.42,.3,0,15.2,7.2,gold);b(2.4,3.2,.25,0,11.0,7.48,"#704a39");
  c(1.0,1.0,2.5,-7,28.3,6,"#d4b78f",10);
 }else if(id==="l06-gran-teatro"){
  for(var bx=-4;bx<=4;bx++){b(1.55,2.2,.20,bx*2.65,5.0,7.7,"#497d8b");b(1.8,.18,.24,bx*2.65,6.2,7.8,gold);}
  for(var statue2=-2;statue2<=2;statue2++)c(.58,.58,1.2,statue2*5,17.2,5.4,"#f4d27c",8);
  b(28,.32,1.0,0,15.6,8.0,white);
 }else if(id==="l07-plaza-revolucion"){
  for(var pl=-1;pl<=1;pl+=2){b(2,2,2,pl*16,1.1,0,gold);b(1.3,5,1.3,pl*16,3.7,0,"#d9d6c7");}
  b(8,.5,4,0,6.0,25,"#d4c6a9");
 }else if(id==="l08-hotel-nacional"){
  for(var nf=0;nf<5;nf++)for(var nc=-5;nc<=5;nc++){b(1.35,1.25,.12,nc*2.1,5+nf*3,6.12,"#367e92");b(1.55,.10,.16,nc*2.1,5.68+nf*3,6.18,cream);}
  b(16,.28,9,0,1.0,16,"#2e9fbd");b(18,.25,10,0,.45,16,"#f1d49a");
 }else if(id==="l09-focsa"){
  for(var sy=0;sy<14;sy++)for(var sz=-3;sz<=3;sz++){b(.12,1.6,1.2,10.08,5.5+sy*3.2,sz*1.45,"#357f92");b(.12,1.6,1.2,-10.08,5.5+sy*3.2,sz*1.45,"#357f92");}
  b(31,.35,20,0,4.4,0,gold);
 }else if(id==="l10-bacardi"){
  for(var rf2=-3;rf2<=3;rf2++)for(var rr=0;rr<6;rr++)b(1.15,1.55,.16,rf2*2,5+rr*3.1,6.62,"#41798a");
  b(9,5,8,0,41.0,0,"#d3aa51");c(1.0,1.0,2.8,0,43.3,0,"#f7ce4a",10);
 }else if(id==="l11-universidad"){
  for(var up=-4;up<=4;up++){b(1.25,2.3,.18,up*2.3,15.5,8.75,"#3b7182");b(1.6,.16,.22,up*2.3,16.8,8.8,gold);}
  b(28,.35,2,0,21.5,8.5,white);b(3.5,.55,1,0,24.8,5,gold);
 }else if(id==="l12-cementerio-colon"){
  for(var cg=-3;cg<=3;cg++){c(.18,.18,5,cg*3,2.5,-10,white,8);b(.95,1.5,.2,cg*3,6,-10.3,gold);}
  for(var mz=-1;mz<=1;mz+=2){b(4,3,4,mz*8,3,3,"#e0d1b7");c(1.0,1.0,2,mz*8,5.5,3,white,10);}
 }else if(id==="l13-palacio-capitanes"){
  for(var pc2=-5;pc2<=5;pc2++){b(.32,4.5,.30,pc2*2.1,7,10.45,white);b(1.3,.12,.35,pc2*2.1,9.5,10.55,gold);}
  b(5,4,.3,0,4.5,10.7,"#704a39");b(22,.28,.6,0,13.7,10,white);
 }else if(id==="l14-museo-revolucion"){
  for(var mf=-4;mf<=4;mf++){b(1.4,2.2,.18,mf*2.35,7.8,8.7,"#3b7182");b(1.65,.16,.2,mf*2.35,9.0,8.78,gold);}
  c(4.6,4.6,.35,0,26.0,0,gold,24);
 }else if(id==="l15-real-fuerza"){
  for(var batt=-8;batt<=8;batt+=2.6){b(1.0,.9,.85,batt,7.0,9.5,cream);b(1.0,.9,.85,batt,7.0,-9.5,cream);}
  for(var bside=-1;bside<=1;bside+=2){b(.8,5,.8,bside*11,7,0,gold);}
  c(.38,.38,1.2,0,16.0,0,"#f2d264",8);
 }else if(id==="l16-habana-libre"){
  for(var lf=0;lf<14;lf++)for(var lc=-5;lc<=5;lc++){b(1.10,1.0,.12,lc*1.8,5.8+lf*3,6.12,"#347e92");}
  b(15,.35,2.0,0,50.0,6.5,"#f4c93e");
 }else if(id==="l17-tropicana"){
  for(var light=-6;light<=6;light+=2){c(.16,.16,7,light,4.5,2,"#e74fbd",8);var bulb2=new THREE.Mesh(new THREE.SphereGeometry(.42,8,6),mat(THREE,"#fff07e"));bulb2.position.set(light,8,2);g.add(bulb2);}
  b(14,.4,3,0,8.6,-7,"#ffd04d");
 }else if(id==="l18-coppelia"){
  for(var cp2=0;cp2<20;cp2++){var a2=cp2*Math.PI/10;c(.20,.20,4.6,Math.cos(a2)*9,2.7,Math.sin(a2)*9,"#f7f0d9",8);}
  c(2.1,2.1,2.6,0,2.0,0,"#e6ae77",14);
 }else if(id==="l19-estacion-central"){
  for(var ew=-5;ew<=5;ew++){b(1.7,2.2,.18,ew*3,6.5,7.1,"#3f7586");b(1.9,.16,.2,ew*3,7.8,7.2,gold);}
  b(8,.45,2,0,25.8,0,white);c(1.1,1.1,.25,0,27.2,0,"#fff0ab",16);
 }else if(id==="l20-plaza-vieja"){
  for(var fx=-1;fx<=1;fx+=2)for(var fz=-1;fz<=1;fz+=2){for(var archBay=-2;archBay<=2;archBay++){b(1.3,2.5,.18,fx*13+archBay*1.45,3.2,fz*16.62,"#477d89");b(1.6,.16,.22,fx*13+archBay*1.45,4.65,fz*16.7,gold);}}
  c(.65,.65,.5,0,1.2,0,"#d6b35a",14);
 }else if(id==="l21-paseo-prado"){
  for(var lamp=-20;lamp<=20;lamp+=8){c(.15,.15,5,-11,2.5,lamp,"#263a44",8);c(.38,.38,.3,-11,5.0,lamp,gold,8);c(.15,.15,5,11,2.5,lamp,"#263a44",8);c(.38,.38,.3,11,5.0,lamp,gold,8);}
  for(var fountain=-1;fountain<=1;fountain+=2){c(1.0,1.2,.55,fountain*3,.5,0,"#48b9d3",16);}
 }else if(id==="l22-malecon"){
  for(var wallTop=-22;wallTop<=22;wallTop+=2.2){b(.22,.28,.55,9.0,2.65,wallTop,"#f5e8d2");}
  b(10,.12,52,-1,.18,-1,"#3c4c55");
 }else if(id==="l23-estadio-latino"){
  for(var tier=0;tier<4;tier++){var ring=new THREE.Mesh(new THREE.TorusGeometry(17+tier*1.1,.34,6,32),mat(THREE,tier%2?"#e4c46d":"#dbd2bd"));ring.rotation.x=Math.PI/2;ring.position.y=7+tier*1.5;g.add(ring);}
  for(var pole2=-1;pole2<=1;pole2+=2){c(.16,.16,19,pole2*19,19,-8,"#43566a",8);c(.55,.55,.3,pole2*19,29,-8,gold,10);}
 }else if(id==="l24-quinta-molinos"){
  for(var win2=-3;win2<=3;win2++){b(1.2,2,.18,win2*2.1,6,6.1,"#487b86");b(1.45,.16,.25,win2*2.1,7.1,6.17,gold);}
  for(var garden=-1;garden<=1;garden+=2){c(1.0,1.1,.4,garden*13,.25,6,"#e8bb52",12);palm(garden*13,6);}
 }
 var bounds=new THREE.Box3().setFromObject(g),size=bounds.getSize(new THREE.Vector3());
 var padW=Math.max(24,size.x+8),padD=Math.max(24,size.z+8),palette=["#ffca3a","#28c5d7","#ff765e","#8bd448","#b58bea"],accent=palette[parseInt(id.slice(1,3),10)%palette.length];
 var plinth=new THREE.Mesh(new THREE.BoxGeometry(padW,.65,padD),mat(THREE,"#f7d65b"));plinth.position.set(0,-.34,0);g.add(plinth);
 var rim=new THREE.Mesh(new THREE.BoxGeometry(padW+.8,.22,padD+.8),mat(THREE,accent));rim.position.set(0,-.76,0);g.add(rim);
 for(var corner=-1;corner<=1;corner+=2){var marker=new THREE.Mesh(new THREE.CylinderGeometry(.38,.52,1.35,7),mat(THREE,"#fff0a3"));marker.position.set(corner*(padW/2-2),.55,corner*(padD/2-2));g.add(marker);var cap=new THREE.Mesh(new THREE.SphereGeometry(.48,8,6),mat(THREE,accent));cap.position.set(corner*(padW/2-2),1.35,corner*(padD/2-2));g.add(cap);}
 g.scale.set(1.48,1.48,1.48);
 g.userData={id:id,category:"landmark",name:(LANDMARKS.find(function(x){return x.id===id;})||{}).name||id,detailPass:true,visualTier:"enhanced-cartoon",scaleBoost:1.48};
 return g;
}
/* Catálogo de piezas todavía necesarias para dar variedad a toda La Habana.
 * Estas fichas son una lista de producción, no modelos marcados como terminados.
 */
var ASSET_ROADMAP=[
{group:"Transporte",items:[
["Almendrón clásico · sedán 1950", "Alta","Carrocería vintage, cromados, ruedas, interior simplificado y variantes de color."],
["Almendrón familiar · station wagon","Media","Carrocería larga y portaequipajes."],
["Lada 2101 / 2105 / 2107","Alta","Tres siluetas de Lada para tráfico y aparcamiento."],
["Moskvich / Polski Fiat","Media","Automóviles compactos históricos."],
["Taxi moderno amarillo","Alta","Taxi urbano con señal de techo."],
["Coco-taxi","Alta","Motocarro amarillo de tres ruedas."],
["Bicitaxi cubano","Alta","Triciclo de pasajeros con toldo."],
["Motocicleta y motorina","Alta","Motos ligeras, eléctricas y con sidecar."],
["Bicicleta y bicicleta de carga","Media","Bicicletas de paseo y transporte."],
["Carretón y coche de caballo","Media","Tracción animal y carreta de carga."],
["Guagua rígida urbana","Alta","Autobús cubano de línea con puertas y ventanas."],
["Guagua articulada","Alta","Autobús articulado de gran capacidad."],
["Microbús / rutero","Alta","Minibús y taxi colectivo."],
["Tren de pasajeros y vagones","Media","Locomotora, coches y bogies."],
["Ferry de la bahía y lancha","Media","Embarcación de pasajeros."],
["Camión de carga y camión cisterna","Media","Vehículos de servicio y distribución."]
]},
{group:"Calles e infraestructura",items:[
["Semáforo vehicular","Alta","Semáforo de poste y semáforo suspendido."],
["Semáforo peatonal","Alta","Señal peatonal luminosa."],
["Señales de tránsito cubanas","Alta","Pare, dirección, velocidad, estacionamiento y advertencia."],
["Rótulos de calles y numeración","Alta","Placas de esquina, números de portal y señalética."],
["Marquesina de parada de guagua","Alta","Variantes modernas y tradicionales."],
["Cabina telefónica y teléfono público","Baja","Mobiliario urbano histórico."],
["Transformador y caja eléctrica","Alta","Postes, transformadores, cajas y cableado."],
["Antena y torre de telecomunicaciones","Media","Antenas de azotea y torres."],
["Alcantarilla, registro y drenaje","Alta","Tapas, rejillas, cunetas y sumideros variados."],
["Contenedor y punto de basura","Alta","Contenedores, depósitos y papeleras grandes."],
["Quiosco de prensa y dulces","Media","Puestos pequeños de acera."],
["Carrito de comida y vendedor ambulante","Media","Carritos, sombrillas y vitrinas."],
["Bomba de gasolina y estación completa","Alta","Surtidores, cubierta, compresor y rótulos."],
["Puente urbano y pasarela","Media","Puentes de carretera, peatonales y barandas."]
]},
{group:"Comercio y servicios",items:[
["Bodega de barrio","Alta","Mostrador, rejas, estanterías y rótulo."],
["Panadería y dulcería","Alta","Escaparate, horno y mostrador."],
["Cafetería con portal","Alta","Mesas, sillas, toldo y barra."],
["Restaurante y paladar","Alta","Fachada, terraza y mobiliario."],
["Taller de mecánica","Alta","Portón, elevador, herramientas y piezas."],
["Barbería y peluquería","Media","Sillones, espejos y rótulo."],
["Farmacia","Alta","Mostrador, estantes y cruz identificativa."],
["Banco y cajero automático","Media","Acceso, cajero y señalización."],
["Correos y oficina de servicios","Media","Mostrador y ventanillas."],
["Estación de bomberos","Media","Garaje, torre y camión de bomberos."],
["Estación de policía","Media","Edificio de servicio y señalética."],
["Mercado agropecuario","Alta","Puestos, cajas, toldos y básculas."],
["Fábrica de tabaco y almacén","Media","Naves, chimeneas, carga y descarga."]
]},
{group:"Espacios públicos, costa y vegetación",items:[
["Parque de barrio completo","Alta","Caminos, bancos, pérgolas, juegos y jardineras."],
["Parque infantil y columpios","Media","Tobogán, columpios y balancines."],
["Cancha de baloncesto y fútbol sala","Media","Pistas, porterías, aros y gradas."],
["Plaza con fuente ornamental","Alta","Fuentes, esculturas, bancos y pavimentos."],
["Jardineras, setos y césped","Alta","Variantes para aceras, patios y parques."],
["Árboles urbanos cubanos","Alta","Almácigo, flamboyán, jagüey, ficus y laurel."],
["Palmeras reales en variantes","Alta","Palma joven, adulta y grupos."],
["Playa y acceso al mar","Media","Arena, rocas, sombrillas y escaleras."],
["Muelle, grúa y almacén portuario","Media","Infraestructura del puerto y carga."],
["Malecón: curvas, esquinas y escaleras","Alta","Módulos para construir el litoral sin cortes."],
["Pérgola, glorieta y kiosco de parque","Media","Pabellones abiertos para plazas y jardines."]
]},
{group:"Personajes y vida urbana",items:[
["Peatón adulto · variantes","Alta","Cuerpos low-poly con ropa y colores variados."],
["Niño y adolescente","Media","Escalas corporales diferenciadas."],
["Ciclista y pasajero de bicitaxi","Media","Personajes con poses de conducción."],
["Vendedor y trabajador de servicios","Media","Animaciones y vestuario de oficio."],
["Músicos y artistas callejeros","Baja","Grupos pequeños para plazas y paseos."],
["Animales urbanos","Baja","Perros, gatos y aves comunes."]
]},
{group:"Detalles arquitectónicos y patrimonio",items:[
["Casa solar o ciudadela habanera","Alta","Patio común, pasillos, cuarterías y escaleras."],
["Portal corrido de Centro Habana","Alta","Módulos de columnas, techos y locales."],
["Rejas, cancelas y portones coloniales","Alta","Variantes de hierro, madera y mampostería."],
["Balcones de hierro y balcones corridos","Alta","Piezas combinables por fachada."],
["Aires acondicionados y tendederas","Alta","Detalles habituales de fachadas y patios."],
["Tanques de agua y casetas de azotea","Alta","Depósitos, bases, tuberías y cuartos técnicos."],
["Murales, grafitis y carteles","Media","Paneles intercambiables y anuncios urbanos."],
["Monumentos, bustos y tarjas locales","Media","Piezas específicas para parques y esquinas."],
["Cúpulas, torres y campanarios modulares","Media","Piezas arquitectónicas intercambiables."],
["Interior básico de viviendas y comercios","Baja","Muebles y elementos visibles desde puertas/ventanas."]
]},
{group:"Otros hitos patrimoniales de La Habana",items:[
["Castillo de San Salvador de la Punta","Alta","Fortaleza que cierra el lado occidental de la entrada de la bahía."],
["Hotel Habana Riviera","Alta","Hotel moderno histórico frente al Malecón, con torre y piscina."],
["Hotel Iberostar Grand Packard","Alta","Hotel contemporáneo en el frente del Paseo del Prado."],
["Hotel Inglaterra","Media","Hotel histórico del Parque Central, con balcones y marquesinas."],
["Hotel Sevilla","Media","Hotel histórico de patio y torre en el entorno de Prado."],
["Hotel Ambos Mundos","Media","Hotel de esquina en la Plaza de Armas, con torre y terrazas."],
["Hotel Saratoga","Alta","Edificio hotelero histórico de fachada ecléctica frente al Capitolio."],
["Edificio López Serrano","Alta","Torre residencial art déco del Vedado."],
["Palacio Aldama","Media","Palacete monumental neoclásico con patio y fachada simétrica."],
["Palacio de las Convenciones","Media","Complejo institucional moderno con pabellones y jardines."],
["Teatro Nacional de Cuba","Alta","Conjunto teatral con cuerpos altos, salas y plaza."],
["Edificio Seguro Médico","Media","Edificio moderno singular de oficinas y servicios."],
["Fábrica de Tabacos Partagás","Alta","Fábrica histórica y chimeneas/volúmenes industriales."],
["Iglesia y Convento de San Francisco de Asís","Alta","Iglesia monumental, claustro y torre campanario."],
["Iglesia de Paula","Media","Iglesia histórica junto al puerto."],
["El Templete","Media","Pequeño templo neoclásico con columnas y verja."],
["Fuente de la India","Media","Fuente monumental con figura central y pedestal."],
["Monumento a los Ocho Estudiantes de Medicina","Media","Conjunto escultórico y plaza memorial."],
["Antiguos Almacenes San José","Media","Nave portuaria de estructura industrial y cubierta amplia."],
["Palacio del Segundo Cabo","Media","Palacio histórico junto a la Plaza de Armas."],
["Casa Natal de José Martí","Media","Casa histórica estrecha de fachada colonial."],
["Fábrica de Arte Cubano","Media","Antigua fábrica adaptada como complejo cultural."],
["Edificio Radiocentro y Cine Yara","Media","Edificio moderno con sala de cine y marquesina urbana."]
]}
];
function createRoadmapPreview(THREE,id){
 var g=new THREE.Group(),colors=["#ffbd38","#28b9d2","#ed6658","#78c94a","#aa83dc"];
 var accent=colors[id.length%colors.length];
 function add(m){g.add(m);return m;}
 function box(w,h,d,x,y,z,color){var m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(THREE,color));m.position.set(x,y,z);return add(m);}
 function cyl(rt,rb,h,x,y,z,color,n){var m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,n||10),mat(THREE,color));m.position.set(x,y,z);return add(m);}
 box(16,.7,12,0,-.25,0,"#f7d44b");
 if(id.indexOf("transporte")>=0){
  box(7,1.5,3.1,0,1.35,0,"#ed594c");box(3.8,1.25,2.8,-.3,2.55,0,"#35b9d1");
  for(var w=-1;w<=1;w+=2){var wheel=cyl(.72,.72,.5,w*2.35,.75,1.35,"#273541",12);wheel.rotation.z=Math.PI/2;}
  box(3.8,.22,2.8,-.3,3.28,0,accent);
 }else if(id.indexOf("calles-e-infraestructura")>=0){
  box(13,.25,5,0,.25,0,"#414b55");for(var l=-1;l<=1;l++)box(1.1,.08,.25,l*3,.42,0,"#fff3cf");
  for(var s=-1;s<=1;s+=2){box(13,.45,2,0,.45,s*4,"#d8c6a2");cyl(.18,.2,3,s*5.6,1.8,s*4,"#f5d24d",8);}
 }else if(id.indexOf("comercio-y-servicios")>=0){
  box(7,3.5,5,0,2,0,accent);box(7.5,.5,5.5,0,4,0,"#ffcf42");box(3.4,1.8,.18,0,1.8,2.58,"#72d8e9");
  for(var a=-1;a<=1;a++)box(2,.45,1.1,a*2.2,3.2,3.1,"#ff765e");
 }else if(id.indexOf("espacios-publicos")>=0){
  box(12,.25,8,0,.3,0,"#78c94c");for(var t=-1;t<=1;t+=2){cyl(.22,.35,2,t*3,1.3,0,"#98613b",7);var crown=new THREE.Mesh(new THREE.IcosahedronGeometry(1.5,1),mat(THREE,"#25b86a"));crown.position.set(t*3,3,0);add(crown);}box(3,.35,.7,0,1.15,2,"#9b633d");
 }else if(id.indexOf("personajes")>=0){
  for(var p=-1;p<=1;p++){cyl(.48,.55,1.5,p*2,1.1,0,p===0?"#ff765e":"#287fc5",8);var head=new THREE.Mesh(new THREE.SphereGeometry(.48,8,6),mat(THREE,"#f2bd8c"));head.position.set(p*2,2.15,0);add(head);}
 }else if(id.indexOf("detalles-arquitectonicos")>=0){
  box(8,2.5,4,0,1.7,0,"#f2b94b");box(6,.35,.35,0,3.1,2.1,"#28b9d2");for(var d=-2;d<=2;d+=2)cyl(.12,.12,2,d,1.5,2.15,"#fff0b2",8);
 }else{
  box(7,3.2,5,0,2,0,"#e5a45a");box(7.5,.45,5.5,0,3.85,0,accent);box(2.5,4.2,2.5,0,5.8,0,"#f3d9a1");cyl(1.3,1.6,1.2,0,8.5,0,"#ffcf42",8);
 }
 g.userData={id:id,category:"planned-asset",status:"pending-model"};return g;
}

function metadata(list){return list.map(function(x){return {id:x.id,name:x.name,era:x.era,description:x.description,dimensions:{width:x.w,depth:x.d,height:x.h},floors:x.floors};});}
root.CubaVirtualModelLibrary={
 version:"1.2.0",
 houses:metadata(HOUSES),
 buildings:metadata(BUILDINGS),
 vehicles:VEHICLES,
 landmarks:LANDMARKS,
 assetRoadmap:ASSET_ROADMAP.reduce(function(out,group){group.items.forEach(function(item,i){out.push({id:"plan-"+group.group.toLowerCase().replace(/[^a-z0-9]+/g,"-")+"-"+i,name:item[0],group:group.group,priority:item[1],description:item[2]});});return out;},[]),
 createLandmark:function(THREE,id){return createLandmark(THREE,id);},
 createRoadmapPreview:function(THREE,id){return createRoadmapPreview(THREE,id);},
 props:[{id:"palm",name:"Palmera tropical"},{id:"tree",name:"Árbol de copa"},{id:"lamp",name:"Farola"},{id:"bench",name:"Banco"},{id:"bin",name:"Papelera"},{id:"pole",name:"Poste eléctrico"},{id:"busstop",name:"Parada de ómnibus"},{id:"fence",name:"Reja de jardín"},{id:"car",name:"Automóvil"},{id:"water-tank",name:"Depósito de agua"},{id:"hydrant",name:"Hidrante"}],
 createHouse:function(THREE,id){return createHouse(THREE,id);},
 createBuilding:function(THREE,id){return createBuilding(THREE,id);},
 createStreetSegment:function(THREE,kind){return createStreetSegment(THREE,kind);},
 createRoadPair:function(THREE){return createRoadPair(THREE);},
 createProp:function(THREE,id){return createProp(THREE,id);},
 createVehicle:function(THREE,id){return createVehicle(THREE,id);}
};
})(window);
