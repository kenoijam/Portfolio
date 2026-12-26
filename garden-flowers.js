/* ========================================
   GARDEN-FLOWERS.JS
   The flowers from the Gratitude Garden landing page, copied unchanged from
   https://kenoijam.github.io/Gratitude-Garden/v2/index.html
   Each row: x (of 1440), stem length, stem width, bloom, size, hue, sat, light, id
   ======================================== */
(function () {
  'use strict';
  var ctx, GY = 0, STEM_BURY = 16;

  function leaf(x0,y0,c1x,c1y,c2x,c2y,x3,y3,t,side){
      var bPt=function(p0,p1,p2,p3,t){return Math.pow(1-t,3)*p0+3*Math.pow(1-t,2)*t*p1+3*(1-t)*t*t*p2+t*t*t*p3;};
      var bTan=function(p0,p1,p2,p3,t){return 3*Math.pow(1-t,2)*(p1-p0)+6*(1-t)*t*(p2-p1)+3*t*t*(p3-p2);};
      var px=bPt(x0,c1x,c2x,x3,t), py=bPt(y0,c1y,c2y,y3,t);
      var tx=bTan(x0,c1x,c2x,x3,t), ty=bTan(y0,c1y,c2y,y3,t);
      var stemAngle=Math.atan2(ty,tx);
      var flareDeg=55;
      var angle=stemAngle+side*(flareDeg*Math.PI/180);
      var w=28, h=w*0.45;
      ctx.save(); ctx.translate(px,py); ctx.rotate(angle);
      // Leaf shape: quadratic bezier approximated via cubic (Canvas has no quadraticVertex in path mode, use quadraticCurveTo)
      ctx.fillStyle='rgb(120,210,90)';
      ctx.beginPath();
      ctx.moveTo(0,0);
      ctx.quadraticCurveTo(w*0.15,-h*0.06, w*0.40,-h*0.30);
      // simulate second quadratic from w*0.40,-h*0.30 through w*0.80,-h*0.55 to w,-h*0.05
      ctx.quadraticCurveTo(w*0.80,-h*0.55, w,-h*0.05);
      ctx.quadraticCurveTo(w*0.82, h*0.22,  w*0.35, h*0.16);
      ctx.quadraticCurveTo(w*0.10, h*0.04,  0, 0);
      ctx.fill();
      // Midrib vein
      ctx.strokeStyle='rgb(70,150,85)'; ctx.lineWidth=1.3; ctx.lineCap='round';
      ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(w*0.9,0); ctx.stroke();
      ctx.restore();
    }

  function stem(bx,sl,sw,sway){
      sway = sway || 0;
      var x0=bx,y0=GY+STEM_BURY,
          c1x=bx+10+sway*0.35,c1y=GY-sl*.40,
          c2x=bx-6+sway*0.75,c2y=GY-sl*.70,
          x3=bx+sway,y3=GY-sl;
      ctx.strokeStyle='hsl(140,52%,32%)'; ctx.lineWidth=sw; ctx.lineCap='round';
      ctx.beginPath(); ctx.moveTo(x0,y0); ctx.bezierCurveTo(c1x,c1y,c2x,c2y,x3,y3); ctx.stroke();
      leaf(x0,y0,c1x,c1y,c2x,c2y,x3,y3,.60,-1);
      leaf(x0,y0,c1x,c1y,c2x,c2y,x3,y3,.60, 1);
      return [x3,y3];
    }

  function hsl(h,s,l,a){ return 'hsla('+h+','+s+'%,'+l+'%,'+(a==null?1:a)+')'; }

  function drawDaisy(R,hue,sat,light){
      var Rd=R*.8,w=Rd*.55,h=Rd*1.1;
      for(var i=0;i<16;i++){
        ctx.save(); ctx.rotate(i*22.5*Math.PI/180);
        ctx.fillStyle=hsl(hue,sat*.9,light+10,.85);
        ctx.beginPath(); ctx.ellipse(0,-Rd*.7,w/2,h/2,0,0,Math.PI*2); ctx.fill(); ctx.restore();
      }
      ctx.fillStyle=hsl(50,80,70); ctx.beginPath(); ctx.arc(0,0,Rd*.5/2,0,Math.PI*2); ctx.fill();
      ctx.fillStyle=hsl(45,70,75); ctx.beginPath(); ctx.arc(0,0,Rd*.35/2,0,Math.PI*2); ctx.fill();
    }

  function drawSunflower(R,hue,sat,light){
      var w=R*.45,h=R*1.25;
      for(var i=0;i<18;i++){
        ctx.save(); ctx.rotate(i*20*Math.PI/180);
        ctx.fillStyle=hsl(hue,sat*.9,light+12,.95);
        ctx.beginPath(); ctx.ellipse(0,-R*.72,w/2,h/2,0,0,Math.PI*2); ctx.fill(); ctx.restore();
      }
      ctx.fillStyle=hsl(28,45,42); ctx.beginPath(); ctx.arc(0,0,R*1.35/2,0,Math.PI*2); ctx.fill();
      ctx.fillStyle=hsl(23,40,58); ctx.beginPath(); ctx.arc(0,0,R*1.05/2,0,Math.PI*2); ctx.fill();
    }

  function drawTulip(R,hue,sat,light){
      /* one connected tulip, see bouquet-sketch.js */
      var Rt=R*1.15;
      ctx.fillStyle = hsl(hue, sat, light - 7, 1);
      ctx.beginPath();
      ctx.moveTo(Rt * 0, Rt * 0.8);
      ctx.bezierCurveTo(Rt * -0.34, Rt * 0.8, Rt * -0.54, Rt * 0.58, Rt * -0.53, Rt * 0.24);
      ctx.bezierCurveTo(Rt * -0.52, Rt * -0.08, Rt * -0.44, Rt * -0.4, Rt * -0.3, Rt * -0.62);
      ctx.bezierCurveTo(Rt * -0.24, Rt * -0.5, Rt * -0.14, Rt * -0.4, Rt * 0, Rt * -0.36);
      ctx.bezierCurveTo(Rt * 0.14, Rt * -0.4, Rt * 0.24, Rt * -0.5, Rt * 0.3, Rt * -0.62);
      ctx.bezierCurveTo(Rt * 0.44, Rt * -0.4, Rt * 0.52, Rt * -0.08, Rt * 0.53, Rt * 0.24);
      ctx.bezierCurveTo(Rt * 0.54, Rt * 0.58, Rt * 0.34, Rt * 0.8, Rt * 0, Rt * 0.8);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = hsl(hue, sat, light, 1);
      ctx.beginPath();
      ctx.moveTo(Rt * 0, Rt * 0.8);
      ctx.bezierCurveTo(Rt * -0.26, Rt * 0.78, Rt * -0.4, Rt * 0.5, Rt * -0.38, Rt * 0.14);
      ctx.bezierCurveTo(Rt * -0.36, Rt * -0.2, Rt * -0.2, Rt * -0.48, Rt * 0, Rt * -0.66);
      ctx.bezierCurveTo(Rt * 0.2, Rt * -0.48, Rt * 0.36, Rt * -0.2, Rt * 0.38, Rt * 0.14);
      ctx.bezierCurveTo(Rt * 0.4, Rt * 0.5, Rt * 0.26, Rt * 0.78, Rt * 0, Rt * 0.8);
      ctx.closePath(); ctx.fill();
      /* NO HIGHLIGHT on the tulip. It was the set's only translucent fill and its only asymmetric marking; see CLAUDE.md. */
    }

  function drawRose(R,hue,sat,light){
      var sc=R/70; ctx.save(); ctx.scale(sc,sc);
      function petal(rot,dist,w,h,sM,lM){
        ctx.save(); ctx.rotate(rot*Math.PI/180); ctx.translate(0,-dist);
        ctx.fillStyle=hsl(hue,sat*sM,light+lM,1);
        ctx.beginPath(); ctx.moveTo(0,12);
        ctx.bezierCurveTo(-w/3.2,5,-w/1.4,-h/3.5,-w/4.5,-h*.75);
        ctx.bezierCurveTo(-w/12,-h*.82,w/12,-h*.82,w/4.5,-h*.75);
        ctx.bezierCurveTo(w/1.4,-h/3.5,w/3.2,5,0,12);
        ctx.fill(); ctx.restore();
      }
      for(var i=0;i<8;i++) petal(i*45,   35,75,44,1.00,-10);
      for(var i=0;i<8;i++) petal(i*45+22.5,26,65,38,.95,-5);
      for(var i=0;i<6;i++) petal(i*60+15,18,52,32,.90, 0);
      for(var i=0;i<5;i++) petal(i*72+20,11,40,26,.85, 5);
      for(var i=0;i<5;i++) petal(i*72+56, 6,30,22,.80,10);
      [[24,-10],[19,-5],[14,0],[9,5],[5,10]].forEach(function(p){
        ctx.fillStyle=hsl(hue,sat,light+p[1]);
        ctx.beginPath(); ctx.arc(0,0,p[0]/2,0,Math.PI*2); ctx.fill();
      });
      ctx.restore();
    }

  function drawLily(R,hue,sat,light){
      var Rl=R*1.08;
      for(var i=0;i<6;i++){
        ctx.save(); ctx.rotate(i*60*Math.PI/180);
        ctx.fillStyle=hsl(hue,sat*.85,light+8,.9);
        ctx.beginPath(); ctx.moveTo(0,-Rl);
        ctx.bezierCurveTo(Rl*.30,-Rl*.72,Rl*.42,-Rl*.30,Rl*.22,Rl*.04);
        ctx.bezierCurveTo(Rl*.12,Rl*.20,0,Rl*.26,-Rl*.12,Rl*.20);
        ctx.bezierCurveTo(-Rl*.22,Rl*.04,-Rl*.42,-Rl*.30,-Rl*.30,-Rl*.72);
        ctx.fill(); ctx.restore();
      }
      ctx.fillStyle=hsl(hue,sat*.65,light-5); ctx.beginPath(); ctx.arc(0,0,Rl*.36,0,Math.PI*2); ctx.fill();
      ctx.fillStyle=hsl(hue,sat*.45,light+10); ctx.beginPath(); ctx.arc(0,0,Rl*.20,0,Math.PI*2); ctx.fill();
    }

  function drawHibiscus(R,hue,sat,light){
  ctx.save();
  ctx.fillStyle=hsl(hue,Math.min(100,sat),Math.max(10,Math.min(96,light-2)));
  ctx.beginPath(); ctx.ellipse(R*0,R*-0.44,R*0.46,R*0.53,0,0,Math.PI*2); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.rotate(72*Math.PI/180);
  ctx.fillStyle=hsl(hue,Math.min(100,sat),Math.max(10,Math.min(96,light-2)));
  ctx.beginPath(); ctx.ellipse(R*0,R*-0.44,R*0.46,R*0.53,0,0,Math.PI*2); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.rotate(144*Math.PI/180);
  ctx.fillStyle=hsl(hue,Math.min(100,sat),Math.max(10,Math.min(96,light-2)));
  ctx.beginPath(); ctx.ellipse(R*0,R*-0.44,R*0.46,R*0.53,0,0,Math.PI*2); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.rotate(216*Math.PI/180);
  ctx.fillStyle=hsl(hue,Math.min(100,sat),Math.max(10,Math.min(96,light-2)));
  ctx.beginPath(); ctx.ellipse(R*0,R*-0.44,R*0.46,R*0.53,0,0,Math.PI*2); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.rotate(288*Math.PI/180);
  ctx.fillStyle=hsl(hue,Math.min(100,sat),Math.max(10,Math.min(96,light-2)));
  ctx.beginPath(); ctx.ellipse(R*0,R*-0.44,R*0.46,R*0.53,0,0,Math.PI*2); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.fillStyle=hsl(hue,Math.min(100,sat+14),Math.max(10,Math.min(96,light-14)));
  ctx.beginPath(); ctx.ellipse(R*0,R*-0.45,R*0.0225,R*0.35,0,0,Math.PI*2); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.rotate(72*Math.PI/180);
  ctx.fillStyle=hsl(hue,Math.min(100,sat+14),Math.max(10,Math.min(96,light-14)));
  ctx.beginPath(); ctx.ellipse(R*0,R*-0.45,R*0.0225,R*0.35,0,0,Math.PI*2); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.rotate(144*Math.PI/180);
  ctx.fillStyle=hsl(hue,Math.min(100,sat+14),Math.max(10,Math.min(96,light-14)));
  ctx.beginPath(); ctx.ellipse(R*0,R*-0.45,R*0.0225,R*0.35,0,0,Math.PI*2); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.rotate(216*Math.PI/180);
  ctx.fillStyle=hsl(hue,Math.min(100,sat+14),Math.max(10,Math.min(96,light-14)));
  ctx.beginPath(); ctx.ellipse(R*0,R*-0.45,R*0.0225,R*0.35,0,0,Math.PI*2); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.rotate(288*Math.PI/180);
  ctx.fillStyle=hsl(hue,Math.min(100,sat+14),Math.max(10,Math.min(96,light-14)));
  ctx.beginPath(); ctx.ellipse(R*0,R*-0.45,R*0.0225,R*0.35,0,0,Math.PI*2); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.fillStyle=hsl(hue,Math.min(100,sat+16),Math.max(10,Math.min(96,light-24)));
  ctx.beginPath(); ctx.ellipse(R*0,R*0,R*0.29,R*0.29,0,0,Math.PI*2); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.fillStyle=hsl(hue,Math.min(100,sat+22),Math.max(10,Math.min(96,light-34)));
  ctx.beginPath(); ctx.ellipse(R*0,R*0,R*0.16,R*0.16,0,0,Math.PI*2); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.rotate(128*Math.PI/180);
  ctx.fillStyle=hsl(hue,Math.min(100,sat*0.42),Math.max(10,Math.min(96,light+24)));
  ctx.beginPath(); ctx.ellipse(R*0,R*-0.7,R*0.029,R*0.61,0,0,Math.PI*2); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.rotate(128*Math.PI/180);
  ctx.fillStyle=hsl(46,74,60);
  ctx.beginPath(); ctx.ellipse(R*0.04,R*-0.95,R*0.0425,R*0.0425,0,0,Math.PI*2); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.rotate(128*Math.PI/180);
  ctx.fillStyle=hsl(46,74,60);
  ctx.beginPath(); ctx.ellipse(R*-0.04,R*-1.03,R*0.0425,R*0.0425,0,0,Math.PI*2); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.rotate(128*Math.PI/180);
  ctx.fillStyle=hsl(46,74,60);
  ctx.beginPath(); ctx.ellipse(R*0.04,R*-1.11,R*0.0425,R*0.0425,0,0,Math.PI*2); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.rotate(128*Math.PI/180);
  ctx.fillStyle=hsl(46,74,60);
  ctx.beginPath(); ctx.ellipse(R*-0.04,R*-1.19,R*0.0425,R*0.0425,0,0,Math.PI*2); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.rotate(128*Math.PI/180);
  ctx.fillStyle=hsl(46,74,60);
  ctx.beginPath(); ctx.ellipse(R*0,R*-1.26,R*0.0425,R*0.0425,0,0,Math.PI*2); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.rotate(128*Math.PI/180);
  ctx.fillStyle=hsl(hue,Math.min(100,sat+18),Math.max(10,Math.min(96,light-30)));
  ctx.beginPath(); ctx.ellipse(R*0,R*-1.385,R*0.0475,R*0.0475,0,0,Math.PI*2); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.rotate(128*Math.PI/180);
  ctx.fillStyle=hsl(hue,Math.min(100,sat+18),Math.max(10,Math.min(96,light-30)));
  ctx.beginPath(); ctx.ellipse(R*0.0713,R*-1.3332,R*0.0475,R*0.0475,0,0,Math.PI*2); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.rotate(128*Math.PI/180);
  ctx.fillStyle=hsl(hue,Math.min(100,sat+18),Math.max(10,Math.min(96,light-30)));
  ctx.beginPath(); ctx.ellipse(R*0.0441,R*-1.2493,R*0.0475,R*0.0475,0,0,Math.PI*2); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.rotate(128*Math.PI/180);
  ctx.fillStyle=hsl(hue,Math.min(100,sat+18),Math.max(10,Math.min(96,light-30)));
  ctx.beginPath(); ctx.ellipse(R*-0.0441,R*-1.2493,R*0.0475,R*0.0475,0,0,Math.PI*2); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.rotate(128*Math.PI/180);
  ctx.fillStyle=hsl(hue,Math.min(100,sat+18),Math.max(10,Math.min(96,light-30)));
  ctx.beginPath(); ctx.ellipse(R*-0.0713,R*-1.3332,R*0.0475,R*0.0475,0,0,Math.PI*2); ctx.fill();
  ctx.restore();
    }

  function drawOrchid(R,hue,sat,light){
      var Ro=R*1.28;
      function lobe(ang,len,wid,sa,li,al,pinch,oy,ox){
        ctx.save(); ctx.translate(ox||0,oy||0); ctx.rotate((ang+90)*Math.PI/180);
        ctx.fillStyle=hsl(hue,sa,li,al);
        ctx.beginPath(); ctx.moveTo(0,0);
        ctx.bezierCurveTo(wid,-len*(pinch||.22),wid,-len*.82,0,-len);
        ctx.bezierCurveTo(-wid,-len*.82,-wid,-len*(pinch||.22),0,0);
        ctx.fill(); ctx.restore();
      }
      lobe(-90,Ro*.97,Ro*.34,sat*.72,light+13,.95,.34);
      lobe(50,Ro*.96,Ro*.38,sat*.72,light+13,.95,.40);
      lobe(130,Ro*.96,Ro*.38,sat*.72,light+13,.95,.40);
      lobe(-22,Ro*1.00,Ro*.66,sat*.8,light+17,1.00,.52);
      lobe(-158,Ro*1.00,Ro*.66,sat*.8,light+17,1.00,.52);
      /* the centre, off the flat reference: the lip's side lobes are ONE
         horseshoe curling in round the column, drawn as a thick arc with
         round caps and a gap left at the top for the pale anther cap to
         sit in, with the midlobe flaring below */
      ctx.save(); ctx.beginPath();
      ctx.ellipse(0,Ro*.02,Ro*.155,Ro*.135,0,316.00*Math.PI/180,584.00*Math.PI/180);
      ctx.lineWidth = Ro * .10; ctx.lineCap = "round"; ctx.strokeStyle = hsl(hue,sat+24,light-26);
      ctx.stroke(); ctx.restore();
      ctx.fillStyle=hsl(hue,sat+24,light-26);
      ctx.beginPath(); ctx.ellipse(0,Ro*.12,Ro*.045,Ro*.115,0,0,Math.PI*2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(0,Ro*.25,Ro*.13,Ro*.09,0,0,Math.PI*2); ctx.fill();
      ctx.fillStyle=hsl(hue,sat*.35,light+27);
      ctx.beginPath(); ctx.ellipse(0,-Ro*.12,Ro*.075,Ro*.075,0,0,Math.PI*2); ctx.fill();
    }

  function drawLavender(R,hue,sat,light){
      var h=R*2.5*1.5;
      var levels=8, sp=(h/levels)*1.15;
      for(var i=0;i<levels;i++){
        var t=i/(levels-1);
        var y=-10-i*sp;
        var pW=14-t*7, pH=pW*1.6;
        var xO=7-t*5;
        var bL=light-10+t*20;
        ctx.save(); ctx.translate(-xO,y); ctx.rotate(-40*Math.PI/180);
        ctx.fillStyle=hsl(hue,sat,bL-5,.9);
        ctx.beginPath(); ctx.ellipse(0,0,pW/2,pH/2,0,0,Math.PI*2); ctx.fill(); ctx.restore();
        ctx.save(); ctx.translate(xO,y); ctx.rotate(40*Math.PI/180);
        ctx.fillStyle=hsl(hue,sat,bL-2,.9);
        ctx.beginPath(); ctx.ellipse(0,0,pW/2,pH/2,0,0,Math.PI*2); ctx.fill(); ctx.restore();
        if(i<levels-1){
          ctx.fillStyle=hsl(hue,sat-5,bL+5,.8);
          ctx.beginPath(); ctx.ellipse(0,y-sp*0.45,pW*0.65/2,pH*0.85/2,0,0,Math.PI*2); ctx.fill();
        }
        if(i===levels-1){
          ctx.fillStyle=hsl(hue,sat+5,light+15,1);
          ctx.beginPath(); ctx.ellipse(0,y-10,3,5.5,0,0,Math.PI*2); ctx.fill();
        }
      }
    }

  var allFlowers=[
      [100, 95,3,  drawDaisy,    16, 15,55,76, 'daisy'],
      [222,115,3,  drawSunflower,19, 44,62,65, 'sunflower'],
      [348,130,3.5,drawTulip,    19,290,52,62, 'tulip'],
      [476,100,3,  drawRose,     17,350,58,55, 'rose'],
      [608,150,4,  drawSunflower,23, 18,62,60, 'sunflower'],
      [735,112,3.5,drawLily,     17,185,42,70, 'lily'],
      [858, 96,3,  drawHibiscus, 16,352,62,58, 'hibiscus'],
      [985,142,4,  drawOrchid,   17,305,50,68, 'orchid'],
      [1105,108,3, drawLavender, 14,268,56,68, 'lavender'],
      [1226,136,3.5,drawSunflower,21, 62,58,64, 'sunflower'],
      [1340, 92,3, drawDaisy,    15, 52,52,74, 'daisy']
    ];

  // Paints one flower into its own canvas, rooted at the bottom centre
  function paint(canvas, row) {
    var w = 110, h = row[1] + 95, dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr; canvas.height = h * dpr;
    canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
    ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    GY = h;
    var tip = stem(w / 2, row[1], row[2], 0);
    ctx.translate(tip[0], tip[1]);
    row[3](row[4], row[5], row[6], row[7]);
  }

  window.GardenFlowers = { rows: allFlowers, paint: paint };
})();
