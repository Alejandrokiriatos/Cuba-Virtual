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
var mats={};
function mat(THREE,color,extra){
 var key=color+"|"+(extra&&extra.key||"");
 if(!mats[key])mats[key]=new THREE.MeshLambertMaterial(Object.assign({color:color},extra&&extra.options||{}));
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
 var sx=xSide*(roadWidth/2+sidewalkWidth/2+.08);
 box(THREE,g,sidewalkWidth,.24,length,sx,.03,0,"#c9c1b1");
 box(THREE,g,.20,.30,length,xSide*(roadWidth/2+.04),.06,0,"#8d8b80");
 for(var j=-length/2+2;j<length/2;j+=3.5){
  box(THREE,g,sidewalkWidth-.12,.025,.045,sx,.17,j,"#b6ad9d");
 }
 // Bandas táctiles en ambos extremos del tramo.
 for(var end=-1;end<=1;end+=2)box(THREE,g,sidewalkWidth-.25,.035,.75,sx,.19,end*(length/2-1.15),"#b49b68");
}
function createStreetSegment(THREE,kind){
 var oneWay=kind==="one-way",g=new THREE.Group(),length=42,sw=2.3,roadW=oneWay?6.2:9.2,total=roadW+2*sw+1.0;
 ground(THREE,g,total+3,length+4);
 // Calzada continua y aceras modulares separadas del pavimento por un bordillo.
 box(THREE,g,roadW,.20,length,0,0,0,"#41494d");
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
 // Vehículo aparcado y parada ligera de transporte.
 var carX=-roadW/2+1.20;
 box(THREE,g,2.0,.82,4.1,carX,.68,2,"#c75c43");
 box(THREE,g,1.65,.65,2.05,carX,1.27,2,"#35515b");
 box(THREE,g,.10,.15,4.05,carX,.40,2,"#d3d1c6");
 if(!oneWay){
  var stopX=roadW/2+sw/2+.08;
  box(THREE,g,2.55,.08,3.6,stopX,.22,-7,"#9f6c43");
  for(var post=-1;post<=1;post+=2)cylinder(THREE,g,.07,.07,2.2,stopX+post*.92,1.25,-7,"#4f5b58",6);
 }
 g.userData={id:kind,name:oneWay?"Tramo de calle de un sentido":"Tramo de calle de dos sentidos",category:"street",dimensions:{length:length,roadWidth:roadW,sidewalkWidth:sw},features:oneWay?["calzada única","flechas en un sentido","paso peatonal","aceras y bordillos","drenajes","farolas","árboles","banco","papelera","vehículo"]:["dos carriles opuestos","doble línea central","flechas opuestas","paso peatonal","aceras y bordillos","drenajes","farolas","árboles","banco","papelera","vehículos"]};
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
  box(THREE,g,2.0,.72,4.0,0,.62,0,"#c95645");
  box(THREE,g,1.68,.72,1.95,-.10,1.28,-.08,"#375766");
  box(THREE,g,1.78,.10,1.92,-.10,1.68,-.08,"#b8c8c5");
  for(var wx=-1;wx<=1;wx+=2)for(var wz=-1;wz<=1;wz+=2){var wheel=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.22,10),mat(THREE,"#20272a"));wheel.rotation.z=Math.PI/2;wheel.position.set(wx*1.02,.34,wz*1.30);g.add(wheel);}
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
function createRoadPair(THREE){
 var g=new THREE.Group(),one=createStreetSegment(THREE,"one-way"),two=createStreetSegment(THREE,"two-way");
 one.position.x=-16;two.position.x=16;g.add(one,two);
 return g;
}
function metadata(list){return list.map(function(x){return {id:x.id,name:x.name,era:x.era,description:x.description,dimensions:{width:x.w,depth:x.d,height:x.h},floors:x.floors};});}
root.CubaVirtualModelLibrary={
 version:"1.0.1",
 houses:metadata(HOUSES),
 buildings:metadata(BUILDINGS),
 props:[{id:"palm",name:"Palmera tropical"},{id:"tree",name:"Árbol de copa"},{id:"lamp",name:"Farola"},{id:"bench",name:"Banco"},{id:"bin",name:"Papelera"},{id:"pole",name:"Poste eléctrico"},{id:"busstop",name:"Parada de ómnibus"},{id:"fence",name:"Reja de jardín"},{id:"car",name:"Automóvil"},{id:"water-tank",name:"Depósito de agua"},{id:"hydrant",name:"Hidrante"}],
 createHouse:function(THREE,id){return createHouse(THREE,id);},
 createBuilding:function(THREE,id){return createBuilding(THREE,id);},
 createStreetSegment:function(THREE,kind){return createStreetSegment(THREE,kind);},
 createRoadPair:function(THREE){return createRoadPair(THREE);},
 createProp:function(THREE,id){return createProp(THREE,id);}
};
})(window);
